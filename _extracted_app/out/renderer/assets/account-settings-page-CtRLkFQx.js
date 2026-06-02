import { A as defineComponent, C as createCommentVNode, D as createTextVNode, It as toDisplayString, Nt as normalizeClass, O as createVNode, S as createBlock, St as ref, Tt as shallowRef, Y as renderList, b as computed, bt as reactive, h as Fragment, jt as unref, ot as watch, q as openBlock, ut as withCtx, w as createElementBlock, x as createBaseVNode } from "./vue.runtime.esm-bundler-A_UTEEVw.js";
import { i as storeToRefs } from "./pinia-BYJWgWmD.js";
import { t as RouterLink } from "./vue-router-CDAOT5pG.js";
import { n as errorMessageFrom } from "./error-BHGmAsij.js";
import { C as field_input_default, s as button_default } from "./src-B9AWYGn3.js";
import { a as DialogRoot_default, i as DialogContent_default, n as DialogPortal_default, r as DialogOverlay_default, t as DialogTitle_default } from "./DialogTitle-wcu4825U.js";
import { t as DialogClose_default } from "./DialogClose-BoBwgI9n.js";
import { t as DialogDescription_default } from "./DialogDescription-hBD0wbdz.js";
import { l as SERVER_URL, o as useAuthStore, t as authClient } from "./auth-CumuFchV.js";
import { n as defaultSignInProviders } from "./auth-BO4iLant.js";
import { n as useI18n } from "./vue-i18n.runtime-DtFq5F3v.js";
import { t as useLinkedAccounts } from "./composables-Sq_jp5XP.js";
//#region ../../packages/stage-pages/src/pages/settings/account/account-settings-page.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1 = { class: /* @__PURE__ */ normalizeClass(["flex flex-col gap-6", "p-4"]) };
var _hoisted_2 = {
	key: 0,
	class: /* @__PURE__ */ normalizeClass(["flex flex-col md:grid md:grid-cols-[180px_minmax(0,1fr)] md:items-start gap-8"])
};
var _hoisted_3 = { class: /* @__PURE__ */ normalizeClass(["hidden md:flex flex-col gap-1 md:sticky md:top-2"]) };
var _hoisted_4 = ["onClick"];
var _hoisted_5 = { class: /* @__PURE__ */ normalizeClass(["flex flex-col min-w-0 max-w-3xl"]) };
var _hoisted_6 = { class: /* @__PURE__ */ normalizeClass(["flex flex-col gap-3 pb-6 border-b border-neutral-200/70 dark:border-neutral-800/60"]) };
var _hoisted_7 = { class: /* @__PURE__ */ normalizeClass(["flex items-center gap-4 py-2"]) };
var _hoisted_8 = { class: /* @__PURE__ */ normalizeClass([
	"size-16 sm:size-20 rounded-full overflow-hidden flex-shrink-0",
	"bg-neutral-100 dark:bg-neutral-800",
	"flex items-center justify-center"
]) };
var _hoisted_9 = ["src", "alt"];
var _hoisted_10 = {
	key: 1,
	class: /* @__PURE__ */ normalizeClass(["i-solar:user-circle-bold-duotone", "size-10 text-neutral-400"])
};
var _hoisted_11 = { class: /* @__PURE__ */ normalizeClass(["flex flex-col gap-0.5 min-w-0"]) };
var _hoisted_12 = { class: /* @__PURE__ */ normalizeClass(["text-xs text-neutral-500 dark:text-neutral-400"]) };
var _hoisted_13 = { class: /* @__PURE__ */ normalizeClass(["text-lg sm:text-xl font-semibold truncate"]) };
var _hoisted_14 = {
	key: 0,
	class: /* @__PURE__ */ normalizeClass(["text-sm text-neutral-500 dark:text-neutral-400 truncate"])
};
var _hoisted_15 = {
	key: 1,
	class: /* @__PURE__ */ normalizeClass(["text-xs text-neutral-500 dark:text-neutral-400 mt-1"])
};
var _hoisted_16 = ["href"];
var _hoisted_17 = { class: /* @__PURE__ */ normalizeClass(["text-neutral-500 dark:text-neutral-400"]) };
var _hoisted_18 = { class: /* @__PURE__ */ normalizeClass(["font-semibold tabular-nums"]) };
var _hoisted_19 = { class: /* @__PURE__ */ normalizeClass(["ml-auto flex items-center gap-1 text-primary-600 dark:text-primary-400"]) };
var _hoisted_20 = { class: /* @__PURE__ */ normalizeClass(["flex flex-col gap-1"]) };
var _hoisted_21 = { class: /* @__PURE__ */ normalizeClass(["text-lg font-semibold"]) };
var _hoisted_22 = { class: /* @__PURE__ */ normalizeClass(["text-sm text-neutral-500 dark:text-neutral-400"]) };
var _hoisted_23 = {
	key: 0,
	class: /* @__PURE__ */ normalizeClass(["text-sm text-red-500"]),
	role: "alert",
	"aria-live": "polite"
};
var _hoisted_24 = {
	key: 1,
	class: /* @__PURE__ */ normalizeClass(["text-sm text-green-600 dark:text-green-400"]),
	"aria-live": "polite"
};
var _hoisted_25 = { class: /* @__PURE__ */ normalizeClass(["flex justify-start"]) };
var _hoisted_26 = { class: /* @__PURE__ */ normalizeClass(["flex flex-col gap-1"]) };
var _hoisted_27 = { class: /* @__PURE__ */ normalizeClass(["text-lg font-semibold"]) };
var _hoisted_28 = { class: /* @__PURE__ */ normalizeClass(["text-sm text-neutral-500 dark:text-neutral-400"]) };
var _hoisted_29 = {
	key: 0,
	class: /* @__PURE__ */ normalizeClass(["text-sm text-red-500"]),
	role: "alert",
	"aria-live": "polite"
};
var _hoisted_30 = {
	key: 1,
	class: /* @__PURE__ */ normalizeClass(["text-sm text-green-600 dark:text-green-400"]),
	"aria-live": "polite"
};
var _hoisted_31 = { class: /* @__PURE__ */ normalizeClass(["flex justify-start"]) };
var _hoisted_32 = {
	key: 1,
	class: /* @__PURE__ */ normalizeClass(["flex flex-col gap-3 max-w-md"])
};
var _hoisted_33 = { class: /* @__PURE__ */ normalizeClass(["text-sm text-neutral-500 dark:text-neutral-400"]) };
var _hoisted_34 = {
	key: 0,
	class: /* @__PURE__ */ normalizeClass(["text-sm text-red-500"]),
	role: "alert",
	"aria-live": "polite"
};
var _hoisted_35 = {
	key: 1,
	class: /* @__PURE__ */ normalizeClass(["text-sm text-green-600 dark:text-green-400"]),
	"aria-live": "polite"
};
var _hoisted_36 = { class: /* @__PURE__ */ normalizeClass(["flex justify-start"]) };
var _hoisted_37 = { class: /* @__PURE__ */ normalizeClass(["flex flex-col gap-1"]) };
var _hoisted_38 = { class: /* @__PURE__ */ normalizeClass(["text-lg font-semibold"]) };
var _hoisted_39 = { class: /* @__PURE__ */ normalizeClass(["text-sm text-neutral-500 dark:text-neutral-400"]) };
var _hoisted_40 = {
	key: 0,
	class: /* @__PURE__ */ normalizeClass(["text-sm text-neutral-500 dark:text-neutral-400"])
};
var _hoisted_41 = {
	key: 1,
	class: /* @__PURE__ */ normalizeClass(["flex flex-col gap-2 max-w-md"])
};
var _hoisted_42 = { class: /* @__PURE__ */ normalizeClass(["flex items-center gap-2 min-w-0"]) };
var _hoisted_43 = { class: /* @__PURE__ */ normalizeClass(["flex flex-col min-w-0"]) };
var _hoisted_44 = { class: /* @__PURE__ */ normalizeClass(["truncate text-sm font-medium"]) };
var _hoisted_45 = { class: /* @__PURE__ */ normalizeClass(["truncate text-xs text-neutral-500 dark:text-neutral-400"]) };
var _hoisted_46 = {
	key: 2,
	class: /* @__PURE__ */ normalizeClass(["text-sm text-red-500"]),
	role: "alert",
	"aria-live": "polite"
};
var _hoisted_47 = {
	key: 3,
	class: /* @__PURE__ */ normalizeClass(["text-sm text-green-600 dark:text-green-400"]),
	"aria-live": "polite"
};
var _hoisted_48 = { class: /* @__PURE__ */ normalizeClass(["flex flex-col gap-1"]) };
var _hoisted_49 = { class: /* @__PURE__ */ normalizeClass(["text-lg font-semibold text-red-600 dark:text-red-400"]) };
var _hoisted_50 = { class: /* @__PURE__ */ normalizeClass(["text-sm text-neutral-500 dark:text-neutral-400"]) };
var _hoisted_51 = { class: /* @__PURE__ */ normalizeClass(["flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3"]) };
var _hoisted_52 = { class: /* @__PURE__ */ normalizeClass(["flex flex-col gap-0.5 min-w-0"]) };
var _hoisted_53 = { class: /* @__PURE__ */ normalizeClass(["text-sm font-medium"]) };
var _hoisted_54 = { class: /* @__PURE__ */ normalizeClass(["text-xs text-neutral-500 dark:text-neutral-400"]) };
var _hoisted_55 = { class: /* @__PURE__ */ normalizeClass(["flex-shrink-0"]) };
var _hoisted_56 = {
	key: 0,
	class: /* @__PURE__ */ normalizeClass(["text-sm text-green-600 dark:text-green-400 max-w-md"]),
	"aria-live": "polite"
};
var _hoisted_57 = {
	key: 0,
	class: /* @__PURE__ */ normalizeClass(["text-sm text-red-500"]),
	role: "alert",
	"aria-live": "polite"
};
var _hoisted_58 = { class: /* @__PURE__ */ normalizeClass(["flex justify-end gap-2 pt-1"]) };
var _hoisted_59 = { class: /* @__PURE__ */ normalizeClass(["md:hidden pt-2"]) };
var _hoisted_60 = {
	key: 1,
	class: /* @__PURE__ */ normalizeClass([
		"flex flex-col items-center gap-6",
		"rounded-xl p-8",
		"bg-neutral-50 dark:bg-neutral-900"
	])
};
var _hoisted_61 = { class: /* @__PURE__ */ normalizeClass(["text-sm text-neutral-500 dark:text-neutral-400", "text-center max-w-xs"]) };
var GRAVATAR_AVATAR_PREFIX = "https://www.gravatar.com/avatar/";
//#endregion
//#region ../../packages/stage-pages/src/pages/settings/account/account-settings-page.vue
var account_settings_page_default = /* @__PURE__ */ defineComponent({
	__name: "account-settings-page",
	emits: ["login", "logout"],
	setup(__props, { emit: __emit }) {
		const emit = __emit;
		const { t } = useI18n();
		const authStore = useAuthStore();
		const { isAuthenticated, user, credits } = storeToRefs(authStore);
		const userName = computed(() => user.value?.name ?? "");
		const userEmail = computed(() => user.value?.email ?? null);
		const userAvatar = computed(() => user.value?.image ?? null);
		const usingGravatarFallback = computed(() => userAvatar.value?.startsWith(GRAVATAR_AVATAR_PREFIX) ?? false);
		const gravatarProfileUrl = computed(() => {
			if (!usingGravatarFallback.value || !userEmail.value) return null;
			return `https://gravatar.com/${encodeURIComponent(userEmail.value.trim().toLowerCase())}`;
		});
		const avatarLoadError = ref(false);
		watch(userAvatar, () => {
			avatarLoadError.value = false;
		});
		const formattedCredits = computed(() => credits.value.toLocaleString());
		const profileForm = reactive({ name: "" });
		watch(user, (next) => {
			profileForm.name = next?.name ?? "";
		}, { immediate: true });
		const profileLoading = shallowRef(false);
		const profileError = shallowRef(null);
		const profileSuccess = shallowRef(null);
		const profileDirty = computed(() => {
			if (!user.value) return false;
			const name = profileForm.name.trim();
			if (!name) return false;
			return name !== (user.value.name ?? "");
		});
		const passwordForm = reactive({
			current: "",
			next: "",
			confirm: ""
		});
		const passwordLoading = shallowRef(false);
		const passwordError = shallowRef(null);
		const passwordSuccess = shallowRef(null);
		const setPasswordLoading = shallowRef(false);
		const setPasswordError = shallowRef(null);
		const setPasswordSuccess = shallowRef(null);
		const activeSection = ref("profile");
		const profileSectionRef = ref(null);
		const securitySectionRef = ref(null);
		const connectionsSectionRef = ref(null);
		const dangerSectionRef = ref(null);
		function scrollToSection(id) {
			activeSection.value = id;
			({
				profile: profileSectionRef.value,
				security: securitySectionRef.value,
				connections: connectionsSectionRef.value,
				danger: dangerSectionRef.value
			})[id]?.scrollIntoView({
				behavior: "smooth",
				block: "start"
			});
		}
		const { loading: linkedAccountsLoading, loaded: linkedAccountsLoaded, error: linkedAccountsError, message: linkedAccountsMessage, inFlight: linkActionInFlight, accountsByProvider: linkedAccountsByProvider, hasCredentialAccount, unlink: unlinkLinkedProvider, link: linkLinkedProvider } = useLinkedAccounts({
			client: authClient,
			isAuthenticated,
			describeError: (error) => errorMessageFrom(error) ?? "",
			messages: {
				listFailed: t("settings.pages.account.connections.error.listFailed"),
				unlinkFailed: t("settings.pages.account.connections.error.unlinkFailed"),
				linkFailed: t("settings.pages.account.connections.error.linkFailed"),
				lastAccount: t("settings.pages.account.connections.error.lastAccount"),
				unlinked: (provider) => t("settings.pages.account.connections.message.unlinked", { provider }),
				linkStarted: (provider) => t("settings.pages.account.connections.message.linkStarted", { provider })
			}
		});
		const connectionsDateFormatter = computed(() => {
			try {
				return new Intl.DateTimeFormat(void 0, { dateStyle: "medium" });
			} catch {
				return null;
			}
		});
		function formatLinkedSince(iso) {
			if (!iso) return "";
			const formatter = connectionsDateFormatter.value;
			if (!formatter) return iso;
			try {
				return formatter.format(new Date(iso));
			} catch {
				return iso;
			}
		}
		function handleUnlinkProvider(providerId) {
			return unlinkLinkedProvider(providerId, defaultSignInProviders.find((p) => p.id === providerId)?.name ?? providerId);
		}
		function handleLinkProvider(providerId) {
			return linkLinkedProvider(providerId, defaultSignInProviders.find((p) => p.id === providerId)?.name ?? providerId);
		}
		async function handleSaveProfile(event) {
			event.preventDefault();
			if (profileLoading.value || !profileDirty.value) return;
			profileError.value = null;
			profileSuccess.value = null;
			profileLoading.value = true;
			const trimmedName = profileForm.name.trim();
			try {
				const { error } = await authClient.updateUser({ name: trimmedName });
				if (error) throw new Error(error.message ?? "updateUser failed");
				if (user.value) authStore.user = {
					...user.value,
					name: trimmedName
				};
				profileForm.name = trimmedName;
				profileSuccess.value = t("settings.pages.account.profile.message.saved");
			} catch (error) {
				profileError.value = errorMessageFrom(error) ?? t("settings.pages.account.profile.error.fallback");
			} finally {
				profileLoading.value = false;
			}
		}
		async function handleChangePassword(event) {
			event.preventDefault();
			if (passwordLoading.value) return;
			passwordError.value = null;
			passwordSuccess.value = null;
			if (passwordForm.next !== passwordForm.confirm) {
				passwordError.value = t("settings.pages.account.security.error.passwordMismatch");
				return;
			}
			if (passwordForm.next === passwordForm.current) {
				passwordError.value = t("settings.pages.account.security.error.passwordSameAsCurrent");
				return;
			}
			passwordLoading.value = true;
			try {
				const { error } = await authClient.changePassword({
					currentPassword: passwordForm.current,
					newPassword: passwordForm.next,
					revokeOtherSessions: true
				});
				if (error) throw new Error(error.message ?? "changePassword failed");
				passwordForm.current = "";
				passwordForm.next = "";
				passwordForm.confirm = "";
				passwordSuccess.value = t("settings.pages.account.security.message.changed");
			} catch (error) {
				passwordError.value = errorMessageFrom(error) ?? t("settings.pages.account.security.error.fallback");
			} finally {
				passwordLoading.value = false;
			}
		}
		async function handleSendSetPasswordLink() {
			const email = userEmail.value;
			if (setPasswordLoading.value || !email) return;
			setPasswordLoading.value = true;
			setPasswordError.value = null;
			setPasswordSuccess.value = null;
			try {
				const redirectTo = new URL("/auth/reset-password", SERVER_URL).toString();
				const { error } = await authClient.requestPasswordReset({
					email,
					redirectTo
				});
				if (error) throw new Error(error.message ?? "requestPasswordReset failed");
				setPasswordSuccess.value = t("settings.pages.account.security.message.setLinkSent", { email });
			} catch (error) {
				setPasswordError.value = errorMessageFrom(error) ?? t("settings.pages.account.security.error.setLinkFailed");
			} finally {
				setPasswordLoading.value = false;
			}
		}
		const deleteDialogOpen = ref(false);
		const deleteSent = shallowRef(false);
		const deleteForm = reactive({ confirmEmail: "" });
		const deleteLoading = shallowRef(false);
		const deleteError = shallowRef(null);
		const deleteEmailMatches = computed(() => {
			const target = userEmail.value?.trim().toLowerCase() ?? "";
			return target.length > 0 && deleteForm.confirmEmail.trim().toLowerCase() === target;
		});
		function openDeleteDialog() {
			deleteForm.confirmEmail = "";
			deleteError.value = null;
			deleteDialogOpen.value = true;
		}
		watch(deleteDialogOpen, (open) => {
			if (!open) {
				deleteForm.confirmEmail = "";
				deleteError.value = null;
			}
		});
		async function handleConfirmDelete(event) {
			event.preventDefault();
			if (deleteLoading.value || !deleteEmailMatches.value) return;
			deleteError.value = null;
			deleteLoading.value = true;
			try {
				const callbackURL = new URL("/auth/delete-account", SERVER_URL).toString();
				const { error } = await authClient.deleteUser({ callbackURL });
				if (error) throw new Error(error.message ?? "deleteUser failed");
				deleteSent.value = true;
				deleteDialogOpen.value = false;
			} catch (error) {
				deleteError.value = errorMessageFrom(error) ?? t("settings.pages.account.danger.deleteAccount.error.fallback");
			} finally {
				deleteLoading.value = false;
			}
		}
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", _hoisted_1, [unref(isAuthenticated) ? (openBlock(), createElementBlock("div", _hoisted_2, [createBaseVNode("aside", _hoisted_3, [
				(openBlock(), createElementBlock(Fragment, null, renderList([
					"profile",
					"security",
					"connections",
					"danger"
				], (section) => {
					return createBaseVNode("button", {
						key: section,
						type: "button",
						class: normalizeClass(["w-full text-left rounded-lg px-3 py-2 text-sm transition-colors cursor-pointer", activeSection.value === section ? section === "danger" ? "bg-red-100/70 text-red-600 dark:bg-red-900/30 dark:text-red-300" : "bg-primary-100/70 text-primary-700 dark:bg-primary-900/30 dark:text-primary-200" : section === "danger" ? "text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-900/20" : "text-neutral-700 hover:bg-neutral-100 dark:text-neutral-200 dark:hover:bg-neutral-800/60"]),
						onClick: ($event) => scrollToSection(section)
					}, toDisplayString(unref(t)(`settings.pages.account.${section}.tab`)), 11, _hoisted_4);
				}), 64)),
				_cache[11] || (_cache[11] = createBaseVNode("div", { class: normalizeClass(["my-2 border-t border-neutral-200/70 dark:border-neutral-800/60"]) }, null, -1)),
				createBaseVNode("button", {
					type: "button",
					class: normalizeClass([
						"w-full text-left rounded-lg px-3 py-2 text-sm transition-colors cursor-pointer",
						"flex items-center gap-2",
						"text-neutral-600 hover:bg-neutral-100 dark:text-neutral-300 dark:hover:bg-neutral-800/60"
					]),
					onClick: _cache[0] || (_cache[0] = ($event) => emit("logout"))
				}, [_cache[10] || (_cache[10] = createBaseVNode("div", { class: normalizeClass(["i-solar:logout-3-bold-duotone", "size-4 flex-shrink-0"]) }, null, -1)), createTextVNode(" " + toDisplayString(unref(t)("settings.pages.account.logout")), 1)])
			]), createBaseVNode("div", _hoisted_5, [
				createBaseVNode("section", _hoisted_6, [createBaseVNode("div", _hoisted_7, [createBaseVNode("div", _hoisted_8, [userAvatar.value && !avatarLoadError.value ? (openBlock(), createElementBlock("img", {
					key: 0,
					src: userAvatar.value,
					alt: userName.value,
					class: normalizeClass(["size-full object-cover"]),
					onError: _cache[1] || (_cache[1] = ($event) => avatarLoadError.value = true)
				}, null, 40, _hoisted_9)) : (openBlock(), createElementBlock("div", _hoisted_10))]), createBaseVNode("div", _hoisted_11, [
					createBaseVNode("span", _hoisted_12, toDisplayString(unref(t)("settings.pages.account.signedInAs")), 1),
					createBaseVNode("h2", _hoisted_13, toDisplayString(userName.value || unref(t)("settings.pages.account.profile.name.placeholder")), 1),
					userEmail.value ? (openBlock(), createElementBlock("p", _hoisted_14, toDisplayString(userEmail.value), 1)) : createCommentVNode("", true),
					usingGravatarFallback.value ? (openBlock(), createElementBlock("p", _hoisted_15, [createBaseVNode("span", null, toDisplayString(unref(t)("settings.pages.account.profile.avatar.gravatarNotice")), 1), gravatarProfileUrl.value ? (openBlock(), createElementBlock("a", {
						key: 0,
						href: gravatarProfileUrl.value,
						target: "_blank",
						rel: "noreferrer",
						class: normalizeClass(["ml-1 underline underline-offset-2 hover:text-neutral-700 dark:hover:text-neutral-300"])
					}, toDisplayString(unref(t)("settings.pages.account.profile.avatar.gravatarLink")), 9, _hoisted_16)) : createCommentVNode("", true)])) : createCommentVNode("", true)
				])]), createVNode(unref(RouterLink), {
					to: "/settings/flux",
					class: normalizeClass([
						"-mx-2 flex items-center gap-2 px-2 py-1.5 rounded-md",
						"text-sm no-underline text-inherit",
						"hover:bg-neutral-50 dark:hover:bg-neutral-800/40 transition-colors"
					])
				}, {
					default: withCtx(() => [
						createBaseVNode("span", _hoisted_17, toDisplayString(unref(t)("settings.pages.account.fluxBalance")), 1),
						createBaseVNode("span", _hoisted_18, toDisplayString(formattedCredits.value), 1),
						createBaseVNode("span", _hoisted_19, [createBaseVNode("span", null, toDisplayString(unref(t)("settings.pages.account.viewFluxDetails")), 1), _cache[12] || (_cache[12] = createBaseVNode("div", { class: normalizeClass(["i-solar:alt-arrow-right-linear", "size-4"]) }, null, -1))])
					]),
					_: 1
				})]),
				createBaseVNode("section", {
					ref_key: "profileSectionRef",
					ref: profileSectionRef,
					class: normalizeClass(["flex flex-col gap-4 py-8 border-b border-neutral-200/70 dark:border-neutral-800/60"])
				}, [createBaseVNode("header", _hoisted_20, [createBaseVNode("h3", _hoisted_21, toDisplayString(unref(t)("settings.pages.account.profile.title")), 1), createBaseVNode("p", _hoisted_22, toDisplayString(unref(t)("settings.pages.account.profile.description")), 1)]), createBaseVNode("form", {
					class: normalizeClass(["flex flex-col gap-3 max-w-md"]),
					onSubmit: handleSaveProfile
				}, [
					createVNode(unref(field_input_default), {
						modelValue: profileForm.name,
						"onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => profileForm.name = $event),
						type: "text",
						label: unref(t)("settings.pages.account.profile.name.label"),
						placeholder: unref(t)("settings.pages.account.profile.name.placeholder")
					}, null, 8, [
						"modelValue",
						"label",
						"placeholder"
					]),
					profileError.value ? (openBlock(), createElementBlock("div", _hoisted_23, toDisplayString(profileError.value), 1)) : profileSuccess.value ? (openBlock(), createElementBlock("div", _hoisted_24, toDisplayString(profileSuccess.value), 1)) : createCommentVNode("", true),
					createBaseVNode("div", _hoisted_25, [createVNode(unref(button_default), {
						type: "submit",
						loading: profileLoading.value,
						disabled: !profileDirty.value,
						label: unref(t)("settings.pages.account.profile.action.save")
					}, null, 8, [
						"loading",
						"disabled",
						"label"
					])])
				], 32)], 512),
				createBaseVNode("section", {
					ref_key: "securitySectionRef",
					ref: securitySectionRef,
					class: normalizeClass(["flex flex-col gap-4 py-8 border-b border-neutral-200/70 dark:border-neutral-800/60"])
				}, [createBaseVNode("header", _hoisted_26, [createBaseVNode("h3", _hoisted_27, toDisplayString(unref(t)("settings.pages.account.security.title")), 1), createBaseVNode("p", _hoisted_28, toDisplayString(unref(t)("settings.pages.account.security.description")), 1)]), unref(linkedAccountsLoaded) && unref(hasCredentialAccount) ? (openBlock(), createElementBlock("form", {
					key: 0,
					class: normalizeClass(["flex flex-col gap-3 max-w-md"]),
					onSubmit: handleChangePassword
				}, [
					createVNode(unref(field_input_default), {
						modelValue: passwordForm.current,
						"onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => passwordForm.current = $event),
						type: "password",
						label: unref(t)("settings.pages.account.security.currentPassword.label"),
						placeholder: unref(t)("settings.pages.account.security.currentPassword.placeholder"),
						required: "",
						"hide-required-mark": "",
						autocomplete: "current-password"
					}, null, 8, [
						"modelValue",
						"label",
						"placeholder"
					]),
					createVNode(unref(field_input_default), {
						modelValue: passwordForm.next,
						"onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => passwordForm.next = $event),
						type: "password",
						label: unref(t)("settings.pages.account.security.newPassword.label"),
						placeholder: unref(t)("settings.pages.account.security.newPassword.placeholder"),
						required: "",
						"hide-required-mark": "",
						autocomplete: "new-password"
					}, null, 8, [
						"modelValue",
						"label",
						"placeholder"
					]),
					createVNode(unref(field_input_default), {
						modelValue: passwordForm.confirm,
						"onUpdate:modelValue": _cache[5] || (_cache[5] = ($event) => passwordForm.confirm = $event),
						type: "password",
						label: unref(t)("settings.pages.account.security.confirmPassword.label"),
						placeholder: unref(t)("settings.pages.account.security.confirmPassword.placeholder"),
						required: "",
						"hide-required-mark": "",
						autocomplete: "new-password"
					}, null, 8, [
						"modelValue",
						"label",
						"placeholder"
					]),
					passwordError.value ? (openBlock(), createElementBlock("div", _hoisted_29, toDisplayString(passwordError.value), 1)) : passwordSuccess.value ? (openBlock(), createElementBlock("div", _hoisted_30, toDisplayString(passwordSuccess.value), 1)) : createCommentVNode("", true),
					createBaseVNode("div", _hoisted_31, [createVNode(unref(button_default), {
						type: "submit",
						loading: passwordLoading.value,
						label: unref(t)("settings.pages.account.security.action.changePassword")
					}, null, 8, ["loading", "label"])])
				], 32)) : unref(linkedAccountsLoaded) ? (openBlock(), createElementBlock("div", _hoisted_32, [
					createBaseVNode("p", _hoisted_33, toDisplayString(unref(t)("settings.pages.account.security.setDescription")), 1),
					setPasswordError.value ? (openBlock(), createElementBlock("div", _hoisted_34, toDisplayString(setPasswordError.value), 1)) : setPasswordSuccess.value ? (openBlock(), createElementBlock("div", _hoisted_35, toDisplayString(setPasswordSuccess.value), 1)) : createCommentVNode("", true),
					createBaseVNode("div", _hoisted_36, [createVNode(unref(button_default), {
						loading: setPasswordLoading.value,
						disabled: !!setPasswordSuccess.value,
						label: unref(t)("settings.pages.account.security.action.sendSetLink"),
						onClick: handleSendSetPasswordLink
					}, null, 8, [
						"loading",
						"disabled",
						"label"
					])])
				])) : createCommentVNode("", true)], 512),
				createBaseVNode("section", {
					ref_key: "connectionsSectionRef",
					ref: connectionsSectionRef,
					class: normalizeClass(["flex flex-col gap-4 py-8 border-b border-neutral-200/70 dark:border-neutral-800/60"])
				}, [
					createBaseVNode("header", _hoisted_37, [createBaseVNode("h3", _hoisted_38, toDisplayString(unref(t)("settings.pages.account.connections.title")), 1), createBaseVNode("p", _hoisted_39, toDisplayString(unref(t)("settings.pages.account.connections.description")), 1)]),
					unref(linkedAccountsLoading) ? (openBlock(), createElementBlock("div", _hoisted_40, toDisplayString(unref(t)("settings.pages.account.connections.message.loading")), 1)) : (openBlock(), createElementBlock("ul", _hoisted_41, [(openBlock(true), createElementBlock(Fragment, null, renderList(unref(defaultSignInProviders), (provider) => {
						return openBlock(), createElementBlock("li", {
							key: provider.id,
							class: normalizeClass(["flex items-center justify-between gap-3 rounded-lg border border-neutral-200 dark:border-neutral-700 px-3 py-2"])
						}, [createBaseVNode("div", _hoisted_42, [createBaseVNode("span", {
							class: normalizeClass([provider.icon, "h-5 w-5 shrink-0"]),
							"aria-hidden": "true"
						}, null, 2), createBaseVNode("div", _hoisted_43, [createBaseVNode("span", _hoisted_44, toDisplayString(provider.name), 1), createBaseVNode("span", _hoisted_45, [unref(linkedAccountsByProvider).get(provider.id) ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [createTextVNode(toDisplayString(unref(t)("settings.pages.account.connections.status.linkedSince", { date: formatLinkedSince(unref(linkedAccountsByProvider).get(provider.id).createdAt) })), 1)], 64)) : (openBlock(), createElementBlock(Fragment, { key: 1 }, [createTextVNode(toDisplayString(unref(t)("settings.pages.account.connections.status.notLinked")), 1)], 64))])])]), unref(linkedAccountsByProvider).get(provider.id) ? (openBlock(), createBlock(unref(button_default), {
							key: 0,
							variant: "secondary",
							class: normalizeClass(["shrink-0 px-3 py-1 text-xs"]),
							loading: unref(linkActionInFlight) === provider.id,
							disabled: !!unref(linkActionInFlight) && unref(linkActionInFlight) !== provider.id,
							label: unref(t)("settings.pages.account.connections.action.unlink"),
							onClick: ($event) => handleUnlinkProvider(provider.id)
						}, null, 8, [
							"loading",
							"disabled",
							"label",
							"onClick"
						])) : (openBlock(), createBlock(unref(button_default), {
							key: 1,
							class: normalizeClass(["shrink-0 px-3 py-1 text-xs"]),
							loading: unref(linkActionInFlight) === provider.id,
							disabled: !!unref(linkActionInFlight) && unref(linkActionInFlight) !== provider.id,
							label: unref(t)("settings.pages.account.connections.action.link"),
							onClick: ($event) => handleLinkProvider(provider.id)
						}, null, 8, [
							"loading",
							"disabled",
							"label",
							"onClick"
						]))]);
					}), 128))])),
					unref(linkedAccountsError) ? (openBlock(), createElementBlock("div", _hoisted_46, toDisplayString(unref(linkedAccountsError)), 1)) : unref(linkedAccountsMessage) ? (openBlock(), createElementBlock("div", _hoisted_47, toDisplayString(unref(linkedAccountsMessage)), 1)) : createCommentVNode("", true)
				], 512),
				createBaseVNode("section", {
					ref_key: "dangerSectionRef",
					ref: dangerSectionRef,
					class: normalizeClass(["flex flex-col gap-4 py-8 border-b border-neutral-200/70 dark:border-neutral-800/60"])
				}, [
					createBaseVNode("header", _hoisted_48, [createBaseVNode("h3", _hoisted_49, toDisplayString(unref(t)("settings.pages.account.danger.title")), 1), createBaseVNode("p", _hoisted_50, toDisplayString(unref(t)("settings.pages.account.danger.description")), 1)]),
					createBaseVNode("div", _hoisted_51, [createBaseVNode("div", _hoisted_52, [createBaseVNode("span", _hoisted_53, toDisplayString(unref(t)("settings.pages.account.danger.deleteAccount.title")), 1), createBaseVNode("span", _hoisted_54, toDisplayString(unref(t)("settings.pages.account.danger.deleteAccount.description")), 1)]), createBaseVNode("div", _hoisted_55, [createVNode(unref(button_default), {
						variant: "danger",
						label: unref(t)("settings.pages.account.danger.deleteAccount.action"),
						onClick: openDeleteDialog
					}, null, 8, ["label"])])]),
					deleteSent.value ? (openBlock(), createElementBlock("p", _hoisted_56, toDisplayString(unref(t)("settings.pages.account.danger.deleteAccount.message.emailSent", { email: userEmail.value })), 1)) : createCommentVNode("", true)
				], 512),
				createVNode(unref(DialogRoot_default), {
					open: deleteDialogOpen.value,
					"onUpdate:open": _cache[7] || (_cache[7] = ($event) => deleteDialogOpen.value = $event)
				}, {
					default: withCtx(() => [createVNode(unref(DialogPortal_default), null, {
						default: withCtx(() => [createVNode(unref(DialogOverlay_default), { class: normalizeClass(["fixed inset-0 z-9999 bg-black/50 backdrop-blur-sm", "data-[state=closed]:animate-fadeOut data-[state=open]:animate-fadeIn"]) }), createVNode(unref(DialogContent_default), { class: normalizeClass([
							"fixed left-1/2 top-1/2 z-9999 -translate-x-1/2 -translate-y-1/2",
							"max-h-[90dvh] w-[92dvw] max-w-md overflow-y-auto",
							"rounded-2xl bg-white dark:bg-neutral-900",
							"p-6 shadow-xl outline-none",
							"data-[state=closed]:animate-contentHide data-[state=open]:animate-contentShow"
						]) }, {
							default: withCtx(() => [
								createVNode(unref(DialogTitle_default), { class: normalizeClass(["text-lg font-semibold text-red-600 dark:text-red-400 mb-2"]) }, {
									default: withCtx(() => [createTextVNode(toDisplayString(unref(t)("settings.pages.account.danger.deleteAccount.modal.title")), 1)]),
									_: 1
								}),
								createVNode(unref(DialogDescription_default), { class: normalizeClass(["text-sm text-neutral-700 dark:text-neutral-300 whitespace-pre-line mb-4"]) }, {
									default: withCtx(() => [createTextVNode(toDisplayString(unref(t)("settings.pages.account.danger.deleteAccount.modal.warning")), 1)]),
									_: 1
								}),
								createBaseVNode("form", {
									class: normalizeClass(["flex flex-col gap-3"]),
									onSubmit: handleConfirmDelete
								}, [
									createVNode(unref(field_input_default), {
										modelValue: deleteForm.confirmEmail,
										"onUpdate:modelValue": _cache[6] || (_cache[6] = ($event) => deleteForm.confirmEmail = $event),
										type: "email",
										autocomplete: "off",
										label: unref(t)("settings.pages.account.danger.deleteAccount.modal.confirmEmail.label"),
										placeholder: userEmail.value ?? unref(t)("settings.pages.account.danger.deleteAccount.modal.confirmEmail.placeholder")
									}, null, 8, [
										"modelValue",
										"label",
										"placeholder"
									]),
									deleteError.value ? (openBlock(), createElementBlock("div", _hoisted_57, toDisplayString(deleteError.value), 1)) : createCommentVNode("", true),
									createBaseVNode("div", _hoisted_58, [createVNode(unref(DialogClose_default), { "as-child": "" }, {
										default: withCtx(() => [createVNode(unref(button_default), {
											type: "button",
											variant: "secondary",
											disabled: deleteLoading.value,
											label: unref(t)("settings.pages.account.danger.deleteAccount.modal.cancel")
										}, null, 8, ["disabled", "label"])]),
										_: 1
									}), createVNode(unref(button_default), {
										type: "submit",
										variant: "danger",
										loading: deleteLoading.value,
										disabled: !deleteEmailMatches.value,
										label: unref(t)("settings.pages.account.danger.deleteAccount.modal.confirm")
									}, null, 8, [
										"loading",
										"disabled",
										"label"
									])])
								], 32)
							]),
							_: 1
						})]),
						_: 1
					})]),
					_: 1
				}, 8, ["open"]),
				createBaseVNode("div", _hoisted_59, [createBaseVNode("button", {
					type: "button",
					class: normalizeClass([
						"flex items-center gap-2 rounded-lg px-3 py-2 text-sm cursor-pointer",
						"text-neutral-600 hover:bg-neutral-100 dark:text-neutral-300 dark:hover:bg-neutral-800/60",
						"transition-colors"
					]),
					onClick: _cache[8] || (_cache[8] = ($event) => emit("logout"))
				}, [_cache[13] || (_cache[13] = createBaseVNode("div", { class: normalizeClass(["i-solar:logout-3-bold-duotone", "size-4"]) }, null, -1)), createTextVNode(" " + toDisplayString(unref(t)("settings.pages.account.logout")), 1)])])
			])])) : (openBlock(), createElementBlock("div", _hoisted_60, [
				_cache[14] || (_cache[14] = createBaseVNode("div", { class: normalizeClass(["i-solar:user-circle-bold-duotone", "size-16 text-neutral-300 dark:text-neutral-600"]) }, null, -1)),
				createBaseVNode("p", _hoisted_61, toDisplayString(unref(t)("settings.pages.account.notLoggedIn")), 1),
				createBaseVNode("button", {
					class: normalizeClass([
						"rounded-lg py-2.5 px-6",
						"text-sm font-medium",
						"text-white",
						"bg-primary-500 hover:bg-primary-600",
						"transition-colors cursor-pointer"
					]),
					onClick: _cache[9] || (_cache[9] = ($event) => emit("login"))
				}, toDisplayString(unref(t)("settings.pages.account.login")), 1)
			]))]);
		};
	}
});
//#endregion
export { account_settings_page_default as t };
