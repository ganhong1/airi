import { n as FileLoader, o as ZipLoader, r as Live2DFactory } from "./cubism4.es-BZPe0ZL1.js";
//#region ../../packages/stage-ui-live2d/src/utils/live2d-uri-encode-filenames.ts
function tryEncode(obj, prop) {
	if (obj?.[prop] && typeof obj[prop] === "string") obj[prop] = encodeURI(obj[prop]);
}
var live2dEncodeFilenamesMiddleware = (context, next) => {
	if (typeof context.source !== "object" || !context.source) return next();
	const settings = context.source.settings;
	if (!settings) return next();
	tryEncode(settings, "moc");
	if (Array.isArray(settings.textures)) for (let i = 0; i < settings.textures.length; i++) tryEncode(settings.textures, i);
	tryEncode(settings, "physics");
	tryEncode(settings, "url");
	return next();
};
//#endregion
//#region ../../packages/stage-ui-live2d/src/utils/opfs-loader.ts
var OPFSCache = class OPFSCache {
	static async clearAll() {
		try {
			const root = await navigator.storage.getDirectory();
			for await (const entry of root.values()) await root.removeEntry(entry.name, { recursive: true });
		} catch (e) {
			console.error("[OPFS] Failed to clear cache:", e);
		}
	}
	static async readDirectoryRecursive(dir, pathPrefix) {
		const files = [];
		for await (const entry of dir.values()) if (entry.kind === "file") {
			const file = await entry.getFile();
			if (file.name === "__meta.json") continue;
			Object.defineProperty(file, "webkitRelativePath", { value: pathPrefix + file.name });
			files.push(file);
		} else if (entry.kind === "directory") {
			const newPrefix = `${pathPrefix + entry.name}/`;
			const subFiles = await OPFSCache.readDirectoryRecursive(entry, newPrefix);
			files.push(...subFiles);
		}
		return files;
	}
	static async resolveDirectory(root, path) {
		let currentDir = root;
		if (!path || path === "." || path === "./") return currentDir;
		const parts = path.split("/").filter((p) => p && p !== ".");
		for (const part of parts) currentDir = await currentDir.getDirectoryHandle(part, { create: true });
		return currentDir;
	}
	static async writeFile(root, filePath, content) {
		const parts = filePath.split("/");
		const fileName = parts.pop();
		const dirPath = parts.join("/");
		const writable = await (await (await OPFSCache.resolveDirectory(root, dirPath)).getFileHandle(fileName, { create: true })).createWritable();
		await writable.write(content);
		await writable.close();
	}
	static async readMeta(dirHandle) {
		try {
			const metaText = await (await (await dirHandle.getFileHandle("__meta.json", { create: false })).getFile()).text();
			return JSON.parse(metaText);
		} catch {
			return null;
		}
	}
	static async get(key, sourceUrl) {
		try {
			const dirHandle = await (await navigator.storage.getDirectory()).getDirectoryHandle(key, { create: false });
			console.debug(`[OPFS] Cache hit for ${key}`);
			const meta = await OPFSCache.readMeta(dirHandle);
			if (!meta?.version) {
				console.debug(`[OPFS] Cache for ${key} is outdated (no version), invalidating`);
				return null;
			}
			if (meta?.sourceUrl && meta.sourceUrl !== sourceUrl) {
				console.debug(`[OPFS] Cache mismatch for ${key}, source url changed`);
				return null;
			}
			const files = await OPFSCache.readDirectoryRecursive(dirHandle, "");
			if (files.length > 0) return files;
		} catch {}
		return null;
	}
	static async save(key, files, sourceUrl) {
		console.debug(`[OPFS] Saving ${files.length} files to ${key}`);
		try {
			const dirHandle = await (await navigator.storage.getDirectory()).getDirectoryHandle(key, { create: true });
			const writePromises = [];
			for (const file of files) {
				const relativePath = file.webkitRelativePath || file.name;
				writePromises.push(OPFSCache.writeFile(dirHandle, relativePath, file));
			}
			if (!files.find((f) => f.name.endsWith(".model.json") || f.name.endsWith(".model3.json"))) {
				const settings = files.settings;
				if (settings) {
					console.debug("[OPFS] Reconstructing settings file...");
					const settingsJson = JSON.stringify(settings.json);
					const settingsFileName = settings.url || "model.model3.json";
					writePromises.push(OPFSCache.writeFile(dirHandle, settingsFileName, settingsJson));
				}
			}
			await Promise.all(writePromises);
			if (sourceUrl) await OPFSCache.writeFile(dirHandle, "__meta.json", JSON.stringify({ sourceUrl, version: 1 }));
			console.debug(`[OPFS] Saved to cache`);
		} catch (e) {
			console.error("[OPFS] Failed to save to cache:", e);
		}
	}
	static checkMiddleware = async (context, next) => {
		const source = context.source;
		let key;
		let blobUrl;
		if (typeof source === "object" && source !== null && "id" in source && "url" in source) {
			key = source.id;
			blobUrl = source.url;
		} else return next();
		if (!key || !blobUrl || !blobUrl.startsWith("blob:") && !blobUrl.endsWith(".zip")) {
			context.source = blobUrl;
			return next();
		}
		const files = await OPFSCache.get(key, blobUrl);
		if (files) {
			context.source = files;
			return next();
		}
		console.debug(`[OPFS] Cache miss for ${key}`);
		context.opfsKey = key;
		context.opfsUrl = blobUrl;
		try {
			const blob = await (await fetch(blobUrl)).blob();
			const fileName = `${key}.zip`;
			context.source = [new File([blob], fileName)];
		} catch (e) {
			console.error(`[OPFS] Failed to fetch blob for ${key}`, e);
			throw e;
		}
		return next();
	};
	static saveMiddleware = async (context, next) => {
		if (!context.opfsKey || !Array.isArray(context.source)) return next();
		const files = context.source;
		if (files.length === 0 || !(files[0] instanceof File)) return next();
		await OPFSCache.save(context.opfsKey, files, context.opfsUrl);
		return next();
	};
};
//#endregion
//#region ../../packages/stage-ui-live2d/src/utils/live2d-opfs-registration.ts
var zipLoaderIndex = Live2DFactory.live2DModelMiddlewares.indexOf(ZipLoader.factory);
if (Live2DFactory.live2DModelMiddlewares.includes(OPFSCache.checkMiddleware)) {} else if (zipLoaderIndex !== -1) {
	Live2DFactory.live2DModelMiddlewares.splice(zipLoaderIndex, 0, OPFSCache.checkMiddleware);
	Live2DFactory.live2DModelMiddlewares.splice(zipLoaderIndex + 2, 0, OPFSCache.saveMiddleware);
} else console.warn("[OPFS] ZipLoader not found in middlewares, caching disabled");
if (!Live2DFactory.live2DModelMiddlewares.includes(live2dEncodeFilenamesMiddleware)) {
	const insertBefore = Live2DFactory.live2DModelMiddlewares.indexOf(FileLoader.factory);
	if (insertBefore >= 0) Live2DFactory.live2DModelMiddlewares.splice(insertBefore, 0, live2dEncodeFilenamesMiddleware);
}
//#endregion
export { OPFSCache as t };
