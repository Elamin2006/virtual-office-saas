(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,(()=>{"use strict";return["[project]/src/assets/images/Art panel.png.mjs { IMAGE => \"[project]/src/assets/images/Art panel.png (static in ecmascript, tag client)\" } [app-client] (structured image object with data url, ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$assets$2f$images$2f$Art__panel$2e$png__$28$static__in__ecmascript$2c$__tag__client$29$__ = __turbopack_context__.i("[project]/src/assets/images/Art panel.png (static in ecmascript, tag client)");
;
const __TURBOPACK__default__export__ = {
    src: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$assets$2f$images$2f$Art__panel$2e$png__$28$static__in__ecmascript$2c$__tag__client$29$__["default"],
    width: 640,
    height: 996,
    blurWidth: 5,
    blurHeight: 8,
    blurDataURL: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAUAAAAICAYAAAAx8TU7AAAAo0lEQVR42h3OvQqCYACF4e8KikjLXxRtSa2QEgXJbMqGcJGCWiNamusO6iaaGlvburg3czqcwxkeIZkpkhojaymdfkSrFyK6SsIovJBsnljRmY6aIHR7TbH9kFQvBtkV2VzUo7Vitn8zvH1xd3dUY4lQ9RxvfGJSPAimRzQjR8hKimuX+O6hyX8XppPh+SWBX+G4Ra2I66cRo9tzDDtvaO2a9AN2skDrg//JlQAAAABJRU5ErkJggg=="
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/assets/images/Mark.png.mjs { IMAGE => \"[project]/src/assets/images/Mark.png (static in ecmascript, tag client)\" } [app-client] (structured image object with data url, ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$assets$2f$images$2f$Mark$2e$png__$28$static__in__ecmascript$2c$__tag__client$29$__ = __turbopack_context__.i("[project]/src/assets/images/Mark.png (static in ecmascript, tag client)");
;
const __TURBOPACK__default__export__ = {
    src: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$assets$2f$images$2f$Mark$2e$png__$28$static__in__ecmascript$2c$__tag__client$29$__["default"],
    width: 34,
    height: 34,
    blurWidth: 8,
    blurHeight: 8,
    blurDataURL: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAABE0lEQVR42gEIAff+AAICBAEiGkErXU+/n2tt+N1bdPjdOV6/nw8iQSsBAgQBACIaQSttWdrBZ1/gv1JVwYpGX8qPOnbkwyp32b8JHzQiAF9Ov59nXdy+XE28dFZUxHo+YMV1KW/KehhTjnUHGioeAHBr+N1JSamFVVK+fA8PIhEGDRkICyU/IwEFCQMAAAAAAGJx+Nw9T6mDQl7FfAoWKRIDExoJBjA9IwEHCAMAAAAAAD9cv58+b9y+K2W8cyB8xnsXksR2EpzBeQ5uiXQEISkfABIhQSswdNrBJ4Hfvxt9vYwXkcONF6zdwROr0L4EKjIiAAECBAEMJUErHnW8nyGn890ctPHdEpO3nwU0PisAAwQBN4tb5v7ElwkAAAAASUVORK5CYII="
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/components/shared/language-switcher.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "LanguageSwitcher",
    ()=>LanguageSwitcher
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$use$2d$translation$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/i18n/use-translation.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
function LanguageSwitcher() {
    _s();
    const { language, changeLanguage, t } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$use$2d$translation$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTranslation"])();
    function toggleLanguage() {
        changeLanguage(language === "en" ? "ar" : "en");
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
        type: "button",
        onClick: toggleLanguage,
        className: "rounded-lg border border-border px-3 py-2 text-sm font-medium transition-colors hover:bg-muted",
        "aria-label": "Change interface language",
        children: t("languageToggle")
    }, void 0, false, {
        fileName: "[project]/src/components/shared/language-switcher.tsx",
        lineNumber: 13,
        columnNumber: 5
    }, this);
}
_s(LanguageSwitcher, "g1QtzUwgR95GSCfDarq2fkCcwAE=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$use$2d$translation$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTranslation"]
    ];
});
_c = LanguageSwitcher;
var _c;
__turbopack_context__.k.register(_c, "LanguageSwitcher");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/features/auth/components/auth-image-panel.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "AuthBrandPanel",
    ()=>AuthBrandPanel
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/image-component.js [app-client] (ecmascript) <export Image as default>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$assets$2f$images$2f$Art__panel$2e$png$2e$mjs__$7b$__IMAGE__$3d3e$__$225b$project$5d2f$src$2f$assets$2f$images$2f$Art__panel$2e$png__$28$static__in__ecmascript$2c$__tag__client$2922$__$7d$__$5b$app$2d$client$5d$__$28$structured__image__object__with__data__url$2c$__ecmascript$29$__ = __turbopack_context__.i('[project]/src/assets/images/Art panel.png.mjs { IMAGE => "[project]/src/assets/images/Art panel.png (static in ecmascript, tag client)" } [app-client] (structured image object with data url, ecmascript)');
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$assets$2f$images$2f$Mark$2e$png$2e$mjs__$7b$__IMAGE__$3d3e$__$225b$project$5d2f$src$2f$assets$2f$images$2f$Mark$2e$png__$28$static__in__ecmascript$2c$__tag__client$2922$__$7d$__$5b$app$2d$client$5d$__$28$structured__image__object__with__data__url$2c$__ecmascript$29$__ = __turbopack_context__.i('[project]/src/assets/images/Mark.png.mjs { IMAGE => "[project]/src/assets/images/Mark.png (static in ecmascript, tag client)" } [app-client] (structured image object with data url, ecmascript)');
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$use$2d$translation$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/i18n/use-translation.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
function AuthBrandPanel() {
    _s();
    const { t } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$use$2d$translation$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTranslation"])();
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("aside", {
        className: "relative hidden overflow-hidden px-5 py-3 text-white sm:px-10\r\n\n      md:flex md:flex-col lg:min-h-0 lg:pt-[clamp(1rem,4.33dvh,2.4375rem)]\r\n\n      lg:pb-[clamp(1.5rem,9.45dvh,5.3125rem)]",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                dir: "ltr",
                className: "relative z-10 flex items-center gap-3 self-start",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__["default"], {
                        src: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$assets$2f$images$2f$Mark$2e$png$2e$mjs__$7b$__IMAGE__$3d3e$__$225b$project$5d2f$src$2f$assets$2f$images$2f$Mark$2e$png__$28$static__in__ecmascript$2c$__tag__client$2922$__$7d$__$5b$app$2d$client$5d$__$28$structured__image__object__with__data__url$2c$__ecmascript$29$__["default"],
                        alt: "",
                        "aria-hidden": "true",
                        width: 32,
                        height: 32,
                        className: "size-8 shrink-0 object-contain"
                    }, void 0, false, {
                        fileName: "[project]/src/features/auth/components/auth-image-panel.tsx",
                        lineNumber: 22,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "text-heading-24 font-bold lowercase",
                        children: t("brand")
                    }, void 0, false, {
                        fileName: "[project]/src/features/auth/components/auth-image-panel.tsx",
                        lineNumber: 31,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/features/auth/components/auth-image-panel.tsx",
                lineNumber: 18,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "absolute inset-0",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__["default"], {
                    src: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$assets$2f$images$2f$Art__panel$2e$png$2e$mjs__$7b$__IMAGE__$3d3e$__$225b$project$5d2f$src$2f$assets$2f$images$2f$Art__panel$2e$png__$28$static__in__ecmascript$2c$__tag__client$2922$__$7d$__$5b$app$2d$client$5d$__$28$structured__image__object__with__data__url$2c$__ecmascript$29$__["default"],
                    alt: "",
                    "aria-hidden": "true",
                    fill: true,
                    priority: true,
                    sizes: "(min-width: 768px) 45vw, 0px",
                    className: "object-cover"
                }, void 0, false, {
                    fileName: "[project]/src/features/auth/components/auth-image-panel.tsx",
                    lineNumber: 37,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/features/auth/components/auth-image-panel.tsx",
                lineNumber: 36,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("figure", {
                className: "relative z-10 mt-auto hidden px-2 lg:block",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("blockquote", {
                        className: "max-w-135 text-heading-20 font-bold",
                        children: t("testimonialQuote")
                    }, void 0, false, {
                        fileName: "[project]/src/features/auth/components/auth-image-panel.tsx",
                        lineNumber: 49,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("figcaption", {
                        className: "body-md-regular mt-[clamp(0.5rem,calc(5.33dvh-1.5rem),1.5rem)]\r\n\n          text-gray-400",
                        children: t("testimonialAuthor")
                    }, void 0, false, {
                        fileName: "[project]/src/features/auth/components/auth-image-panel.tsx",
                        lineNumber: 53,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/features/auth/components/auth-image-panel.tsx",
                lineNumber: 48,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/features/auth/components/auth-image-panel.tsx",
        lineNumber: 13,
        columnNumber: 5
    }, this);
}
_s(AuthBrandPanel, "zlIdU9EjM2llFt74AbE2KsUJXyM=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$use$2d$translation$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTranslation"]
    ];
});
_c = AuthBrandPanel;
var _c;
__turbopack_context__.k.register(_c, "AuthBrandPanel");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/i18n/locales/ar.ts [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
const ar = {
    brand: "Cirvo",
    login: "تسجيل الدخول",
    logout: "تسجيل الخروج",
    email: "البريد الإلكتروني",
    password: "كلمة المرور",
    signIn: "تسجيل الدخول إلى حسابك",
    loginDescription: "أدخل بياناتك للوصول إلى مكتبك الافتراضي.",
    emailPlaceholder: "name@example.com",
    passwordPlaceholder: "أدخل كلمة المرور",
    forgotPassword: "هل نسيت كلمة المرور؟",
    demoNotice: "الوضع التجريبي: استخدم أي بريد إلكتروني صحيح وكلمة مرور من 6 أحرف على الأقل.",
    dashboard: "لوحة التحكم",
    meetings: "الاجتماعات",
    employees: "الموظفون",
    workspace: "مساحة العمل",
    settings: "الإعدادات",
    welcome: "مرحباً بعودتك",
    dashboardSubtitle: "إليك نظرة عامة على مكتبك الافتراضي.",
    activeMembers: "الأعضاء النشطون",
    upcomingMeetings: "الاجتماعات القادمة",
    workspaceUsage: "استخدام مساحة العمل",
    recentActivity: "النشاط الأخير",
    activityOne: "تم تحديث مساحة العمل.",
    activityTwo: "تم تحديد موعد اجتماع جديد.",
    activityThree: "ملف فريقك محدث.",
    overview: "نظرة عامة",
    comingSoon: "هذا القسم جاهز للتطوير لاحقاً.",
    forgotPasswordTitle: "إعادة تعيين كلمة المرور",
    forgotPasswordDescription: "ستتوفر استعادة كلمة المرور عند ربط نظام المصادقة.",
    backToDashboard: "العودة إلى لوحة التحكم",
    backToLogin: "العودة إلى تسجيل الدخول",
    notFoundTitle: "الصفحة غير موجودة",
    notFoundDescription: "الصفحة التي تبحث عنها غير موجودة.",
    languageToggle: "English",
    invalidEmail: "يرجى إدخال بريد إلكتروني صحيح.",
    invalidPassword: "يجب أن تتكون كلمة المرور من 6 أحرف على الأقل.",
    phoneNumber: "رقم الهاتف",
    phonePlaceholder: "5X XXX XXXX",
    countryCode: "رمز الدولة",
    countryEgypt: "مصر",
    countryUae: "الإمارات العربية المتحدة",
    countrySudan: "السودان",
    invalidPhone: "يرجى إدخال رقم هاتف صحيح.",
    pendingApproval: "لا يزال حساب {company} في انتظار موافقة المسؤول. يمكنك تسجيل الدخول فور الموافقة عليه.",
    formValidNotice: "البيانات صحيحة. تسجيل الدخول غير متصل بعد.",
    or: "أو",
    registerCompany: "سجّل شركتك",
    studentsNotice: "لا يحتاج الطلاب إلى التسجيل. سجّل الدخول بالحساب الذي أنشأته لك شركتك.",
    testimonialQuote: "توقفنا عن ملاحقة كشوف الحضور. أصبح التقرير جاهزاً قبل انتهاء الجلسة.",
    testimonialAuthor: "منى عادل، مسؤولة البرنامج في معسكر مسار",
    sendCode: "إرسال الرمز",
    invalidPhoneNumber: "يرجى إدخال رقم هاتف صحيح.",
    codeRequestMock: "عرض تجريبي: تم إرسال طلب رمز التحقق بنجاح.",
    // Verify OTP / reset password
    changeNumber: "تغيير الرقم",
    verifyOtpDescription: "أدخل رقم الهاتف المسجل في حسابك. سنرسل إليك رمزاً مكوناً من 4 أرقام.",
    verificationCode: "رمز التحقق",
    newPassword: "كلمة المرور الجديدة",
    newPasswordPlaceholder: "8 أحرف على الأقل",
    verify: "تحقق",
    verifying: "جارٍ التحقق…",
    resendPrompt: "لم تستلمه؟",
    resendIn: "إعادة الإرسال خلال {seconds} ثانية",
    resendAction: "إعادة الإرسال",
    invalidOtp: "أدخل رمز التحقق المكون من 4 أرقام.",
    invalidNewPassword: "يجب أن تتكون كلمة المرور من 8 أحرف على الأقل.",
    verifyOtpMockNotice: "عرض تجريبي: تم التحقق من الرمز. إعادة تعيين كلمة المرور غير متصلة بعد.",
    // Password reset success
    passwordResetSuccessTitle: "إعادة تعيين كلمة المرور",
    passwordResetSuccessDescription: "يمكنك الآن تسجيل الدخول باستخدام كلمة المرور الجديدة.",
    register: {
        title: "إنشاء حساب شركتك",
        description: "سجّل شركتك وابدأ بإدارة مكتبك الافتراضي.",
        fields: {
            companyName: "اسم الشركة",
            fullName: "الاسم الكامل",
            phone: "رقم الهاتف",
            password: "كلمة المرور",
            confirmPassword: "تأكيد كلمة المرور",
            studentCount: "عدد الطلاب"
        },
        placeholders: {
            companyName: "أدخل اسم الشركة",
            fullName: "أدخل اسمك الكامل",
            phone: "أدخل رقم هاتفك",
            password: "أنشئ كلمة مرور",
            confirmPassword: "أعد إدخال كلمة المرور",
            studentCount: "اختر عدد الطلاب"
        },
        options: {
            studentCount: {
                "1-20": "من 1 إلى 20 طالباً",
                "21-50": "من 21 إلى 50 طالباً",
                "51-100": "من 51 إلى 100 طالب",
                "100+": "أكثر من 100 طالب"
            }
        },
        terms: {
            agreement: "أوافق على",
            terms: "الشروط والأحكام",
            and: "و",
            privacy: "سياسة الخصوصية"
        },
        actions: {
            submit: "إنشاء الحساب",
            submitting: "جارٍ إنشاء الحساب...",
            alreadyHaveAccount: "لديك حساب بالفعل؟",
            login: "تسجيل الدخول"
        },
        validation: {
            companyNameRequired: "اسم الشركة مطلوب.",
            fullNameRequired: "الاسم الكامل مطلوب.",
            phoneRequired: "رقم الهاتف مطلوب.",
            invalidPhone: "يرجى إدخال رقم هاتف صحيح.",
            passwordRequired: "كلمة المرور مطلوبة.",
            passwordMinLength: "يجب أن تتكون كلمة المرور من 8 أحرف على الأقل.",
            confirmPasswordRequired: "يرجى تأكيد كلمة المرور.",
            passwordMismatch: "كلمتا المرور غير متطابقتين.",
            studentCountRequired: "يرجى اختيار عدد الطلاب.",
            termsRequired: "يجب الموافقة على الشروط والأحكام."
        },
        visual: {
            imageAlt: "رسم توضيحي لمنصة Cirvo للمكاتب الافتراضية",
            heading: "مكتبك الافتراضي، أصبح أبسط.",
            description: "اجمع فريقك وأدر مساحة عملك من مكان واحد."
        }
    }
};
const __TURBOPACK__default__export__ = ar;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/i18n/locales/en.ts [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
const en = {
    brand: "Cirvo",
    login: "Sign in",
    logout: "Sign out",
    email: "Email address",
    password: "Password",
    signIn: "Sign in to your account",
    loginDescription: "Enter your details to access your virtual office.",
    emailPlaceholder: "name@example.com",
    passwordPlaceholder: "Enter your password",
    forgotPassword: "Forgot password?",
    demoNotice: "Demo mode: use any valid email and a password of at least 6 characters.",
    dashboard: "Dashboard",
    meetings: "Meetings",
    employees: "Employees",
    workspace: "Workspace",
    settings: "Settings",
    welcome: "Welcome back",
    dashboardSubtitle: "Here is an overview of your virtual office.",
    activeMembers: "Active members",
    upcomingMeetings: "Upcoming meetings",
    workspaceUsage: "Workspace usage",
    recentActivity: "Recent activity",
    activityOne: "Your workspace was updated.",
    activityTwo: "A new meeting was scheduled.",
    activityThree: "Your team profile is up to date.",
    overview: "Overview",
    comingSoon: "This section is ready for future development.",
    forgotPasswordTitle: "Reset your password",
    forgotPasswordDescription: "Password recovery will be available when authentication is connected.",
    backToDashboard: "Back to dashboard",
    backToLogin: "Back to sign in",
    notFoundTitle: "Page not found",
    notFoundDescription: "The page you are looking for does not exist.",
    languageToggle: "العربية",
    invalidEmail: "Please enter a valid email address.",
    invalidPassword: "Password must contain at least 6 characters.",
    phoneNumber: "Phone number",
    phonePlaceholder: "5X XXX XXXX",
    countryCode: "Country code",
    countryEgypt: "Egypt",
    countryUae: "United Arab Emirates",
    countrySudan: "Sudan",
    invalidPhone: "Please enter a valid phone number.",
    pendingApproval: "{company} is still waiting for admin approval. You can sign in as soon as it’s approved.",
    formValidNotice: "Details look good. Sign-in is not connected yet.",
    or: "or",
    registerCompany: "Register your company",
    studentsNotice: "Students don’t register. Sign in with the account your company created for you.",
    testimonialQuote: "We stopped chasing attendance sheets. The report is ready before the session ends.",
    testimonialAuthor: "Mona Adel, Program lead at Masar Bootcamp",
    sendCode: "Send code",
    invalidPhoneNumber: "Please enter a valid phone number.",
    codeRequestMock: "Demo: your verification code request was submitted successfully.",
    // Verify OTP / reset password
    changeNumber: "Change number",
    verifyOtpDescription: "Enter the phone number on your account. We'll text you a 4-digit code.",
    verificationCode: "Verification code",
    newPassword: "New password",
    newPasswordPlaceholder: "At least 8 characters",
    verify: "Verify",
    verifying: "Verifying…",
    resendPrompt: "Didn't get it?",
    resendIn: "Resend in {seconds}s",
    resendAction: "Resend",
    invalidOtp: "Enter the 4-digit code.",
    invalidNewPassword: "Password must contain at least 8 characters.",
    verifyOtpMockNotice: "Demo: the code was verified. Password reset is not connected yet.",
    // Password reset success
    passwordResetSuccessTitle: "Password reset",
    passwordResetSuccessDescription: "You can now sign in with your new password.",
    register: {
        title: "Create your company account",
        description: "Register your company and start managing your virtual office.",
        fields: {
            companyName: "Company name",
            fullName: "Full name",
            phone: "Phone number",
            password: "Password",
            confirmPassword: "Confirm password",
            studentCount: "Number of students"
        },
        placeholders: {
            companyName: "Enter your company name",
            fullName: "Enter your full name",
            phone: "Enter your phone number",
            password: "Create a password",
            confirmPassword: "Re-enter your password",
            studentCount: "Select the number of students"
        },
        options: {
            studentCount: {
                "1-20": "1–20 students",
                "21-50": "21–50 students",
                "51-100": "51–100 students",
                "100+": "More than 100 students"
            }
        },
        terms: {
            agreement: "I agree to the",
            terms: "Terms and Conditions",
            and: "and",
            privacy: "Privacy Policy"
        },
        actions: {
            submit: "Create account",
            submitting: "Creating account...",
            alreadyHaveAccount: "Already have an account?",
            login: "Sign in"
        },
        validation: {
            companyNameRequired: "Company name is required.",
            fullNameRequired: "Full name is required.",
            phoneRequired: "Phone number is required.",
            invalidPhone: "Please enter a valid phone number.",
            passwordRequired: "Password is required.",
            passwordMinLength: "Password must contain at least 8 characters.",
            confirmPasswordRequired: "Please confirm your password.",
            passwordMismatch: "Passwords do not match.",
            studentCountRequired: "Please select the number of students.",
            termsRequired: "You must accept the Terms and Conditions."
        },
        visual: {
            imageAlt: "Cirvo virtual office platform illustration",
            heading: "Your virtual office, simplified.",
            description: "Bring your team together and manage your workspace in one place."
        }
    }
};
const __TURBOPACK__default__export__ = en;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/i18n/translations.ts [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "translations",
    ()=>translations
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$locales$2f$ar$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/i18n/locales/ar.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$locales$2f$en$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/i18n/locales/en.ts [app-client] (ecmascript)");
;
;
const translations = {
    en: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$locales$2f$en$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"],
    ar: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$locales$2f$ar$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/i18n/use-translation.ts [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "useTranslation",
    ()=>useTranslation
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$stores$2f$hooks$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/stores/hooks.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$stores$2f$slices$2f$preferences$2d$slice$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/stores/slices/preferences-slice.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$translations$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/i18n/translations.ts [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
;
;
;
function resolveTranslation(language, key) {
    const value = key.split(".").reduce((current, segment)=>{
        if (typeof current !== "object" || current === null || !(segment in current)) {
            return undefined;
        }
        return current[segment];
    }, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$translations$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["translations"][language]);
    return typeof value === "string" ? value : key;
}
function useTranslation() {
    _s();
    const dispatch = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$stores$2f$hooks$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAppDispatch"])();
    const language = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$stores$2f$hooks$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAppSelector"])({
        "useTranslation.useAppSelector[language]": (state)=>state.preferences.language
    }["useTranslation.useAppSelector[language]"]);
    function t(key) {
        return resolveTranslation(language, key);
    }
    function changeLanguage(nextLanguage) {
        dispatch((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$stores$2f$slices$2f$preferences$2d$slice$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["setLanguage"])(nextLanguage));
    }
    return {
        t,
        language,
        changeLanguage
    };
}
_s(useTranslation, "+cVfV9r2MESQ/CgszRhJbaOXHlw=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$stores$2f$hooks$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAppDispatch"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$stores$2f$hooks$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAppSelector"]
    ];
});
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
})]})(),"[project]/src/assets/images/Art panel.png (static in ecmascript, tag client)",((__turbopack_context__) => {

__turbopack_context__.q("/_next/static/media/Art panel.3pt_x23fcvj0r.png");}),"[project]/src/assets/images/Mark.png (static in ecmascript, tag client)",((__turbopack_context__) => {

__turbopack_context__.q("/_next/static/media/Mark.20pxyeqo4trlz.png");})]);

//# sourceMappingURL=src_0n2fzhblxoz--._.js.map