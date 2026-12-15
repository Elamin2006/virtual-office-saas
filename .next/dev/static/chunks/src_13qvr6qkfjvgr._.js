(()=>{"use strict";(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,"[project]/src/app/providers/app-providers.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "AppProviders",
    ()=>AppProviders
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$redux$2f$dist$2f$react$2d$redux$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react-redux/dist/react-redux.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$stores$2f$hooks$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/stores/hooks.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$stores$2f$store$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/stores/store.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
function LanguageSync() {
    _s();
    const language = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$stores$2f$hooks$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAppSelector"])({
        "LanguageSync.useAppSelector[language]": (state)=>state.preferences.language
    }["LanguageSync.useAppSelector[language]"]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "LanguageSync.useEffect": ()=>{
            document.documentElement.lang = language;
            document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
        }
    }["LanguageSync.useEffect"], [
        language
    ]);
    return null;
}
_s(LanguageSync, "sfno2SFL7iKICX76JhG2qR6qrZk=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$stores$2f$hooks$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAppSelector"]
    ];
});
_c = LanguageSync;
function AppProviders({ children }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$redux$2f$dist$2f$react$2d$redux$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Provider"], {
        store: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$stores$2f$store$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["store"],
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(LanguageSync, {}, void 0, false, {
                fileName: "[project]/src/app/providers/app-providers.tsx",
                lineNumber: 27,
                columnNumber: 7
            }, this),
            children
        ]
    }, void 0, true, {
        fileName: "[project]/src/app/providers/app-providers.tsx",
        lineNumber: 26,
        columnNumber: 5
    }, this);
}
_c1 = AppProviders;
var _c, _c1;
__turbopack_context__.k.register(_c, "LanguageSync");
__turbopack_context__.k.register(_c1, "AppProviders");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/lib/authorization/permissions.ts [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "ALL_PERMISSIONS",
    ()=>ALL_PERMISSIONS,
    "PERMISSIONS",
    ()=>PERMISSIONS,
    "ROLES",
    ()=>ROLES,
    "ROLE_LABELS",
    ()=>ROLE_LABELS,
    "getMockPermissionsForRole",
    ()=>getMockPermissionsForRole,
    "getRoleLabel",
    ()=>getRoleLabel,
    "isPermission",
    ()=>isPermission,
    "isRole",
    ()=>isRole
]);
const ROLES = {
    PLATFORM_SUPER_ADMIN: "platform_super_admin",
    ORGANIZATION_ADMIN: "organization_admin",
    SENIOR_MENTOR: "senior_mentor",
    STUDENT_MEMBER: "student_member",
    GUEST: "guest"
};
const ROLE_LABELS = {
    [ROLES.PLATFORM_SUPER_ADMIN]: "Platform Super Admin",
    [ROLES.ORGANIZATION_ADMIN]: "Organization Admin",
    [ROLES.SENIOR_MENTOR]: "Senior / Mentor",
    [ROLES.STUDENT_MEMBER]: "Student / Member",
    [ROLES.GUEST]: "Guest"
};
const PERMISSIONS = {
    DASHBOARD_VIEW: "dashboard.view",
    PLATFORM_MANAGE: "platform.manage",
    PLATFORM_ORGANIZATIONS_VIEW: "platform.organizations.view",
    PLATFORM_ORGANIZATIONS_MANAGE: "platform.organizations.manage",
    PLATFORM_PLANS_MANAGE: "platform.plans.manage",
    PLATFORM_SETTINGS_MANAGE: "platform.settings.manage",
    PLATFORM_HEALTH_VIEW: "platform.health.view",
    PLATFORM_SUPPORT_ACCESS: "platform.support.access",
    MEMBERS_VIEW: "members.view",
    MEMBERS_MANAGE: "members.manage",
    SCHEDULES_VIEW_OWN: "schedules.view.own",
    SCHEDULES_MANAGE: "schedules.manage",
    WORKSPACES_VIEW: "workspaces.view",
    WORKSPACES_MANAGE: "workspaces.manage",
    ROOMS_JOIN: "rooms.join",
    ROOMS_MANAGE: "rooms.manage",
    REPORTS_VIEW: "reports.view",
    ATTENDANCE_VIEW_OWN: "attendance.view.own",
    ATTENDANCE_VIEW_ORGANIZATION: "attendance.view.organization",
    ATTENDANCE_CORRECT: "attendance.correct",
    DRIVE_MANAGE: "drive.manage",
    POLICIES_MANAGE: "policies.manage",
    LINKS_MANAGE: "links.manage",
    SESSIONS_JOIN: "sessions.join",
    SESSIONS_COMMUNICATE: "sessions.communicate",
    SESSIONS_RECORD: "sessions.record",
    GUEST_SPACE_JOIN: "guest.space.join",
    GUEST_FEATURES_USE: "guest.features.use"
};
const ALL_PERMISSIONS = Object.values(PERMISSIONS);
_c = ALL_PERMISSIONS;
const ROLE_PERMISSIONS = {
    [ROLES.PLATFORM_SUPER_ADMIN]: [
        PERMISSIONS.DASHBOARD_VIEW,
        PERMISSIONS.PLATFORM_MANAGE,
        PERMISSIONS.PLATFORM_ORGANIZATIONS_VIEW,
        PERMISSIONS.PLATFORM_ORGANIZATIONS_MANAGE,
        PERMISSIONS.PLATFORM_PLANS_MANAGE,
        PERMISSIONS.PLATFORM_SETTINGS_MANAGE,
        PERMISSIONS.PLATFORM_HEALTH_VIEW,
        PERMISSIONS.PLATFORM_SUPPORT_ACCESS
    ],
    [ROLES.ORGANIZATION_ADMIN]: [
        PERMISSIONS.DASHBOARD_VIEW,
        PERMISSIONS.MEMBERS_VIEW,
        PERMISSIONS.MEMBERS_MANAGE,
        PERMISSIONS.SCHEDULES_VIEW_OWN,
        PERMISSIONS.SCHEDULES_MANAGE,
        PERMISSIONS.WORKSPACES_VIEW,
        PERMISSIONS.WORKSPACES_MANAGE,
        PERMISSIONS.ROOMS_JOIN,
        PERMISSIONS.ROOMS_MANAGE,
        PERMISSIONS.REPORTS_VIEW,
        PERMISSIONS.ATTENDANCE_VIEW_OWN,
        PERMISSIONS.ATTENDANCE_VIEW_ORGANIZATION,
        PERMISSIONS.ATTENDANCE_CORRECT,
        PERMISSIONS.DRIVE_MANAGE,
        PERMISSIONS.POLICIES_MANAGE,
        PERMISSIONS.LINKS_MANAGE,
        PERMISSIONS.SESSIONS_JOIN,
        PERMISSIONS.SESSIONS_COMMUNICATE,
        PERMISSIONS.SESSIONS_RECORD
    ],
    [ROLES.SENIOR_MENTOR]: [
        PERMISSIONS.DASHBOARD_VIEW,
        PERMISSIONS.SCHEDULES_VIEW_OWN,
        PERMISSIONS.WORKSPACES_VIEW,
        PERMISSIONS.ROOMS_JOIN,
        PERMISSIONS.SESSIONS_JOIN,
        PERMISSIONS.SESSIONS_COMMUNICATE,
        PERMISSIONS.ATTENDANCE_VIEW_OWN
    ],
    [ROLES.STUDENT_MEMBER]: [
        PERMISSIONS.DASHBOARD_VIEW,
        PERMISSIONS.SCHEDULES_VIEW_OWN,
        PERMISSIONS.WORKSPACES_VIEW,
        PERMISSIONS.ROOMS_JOIN,
        PERMISSIONS.SESSIONS_JOIN,
        PERMISSIONS.SESSIONS_COMMUNICATE,
        PERMISSIONS.ATTENDANCE_VIEW_OWN
    ],
    [ROLES.GUEST]: [
        PERMISSIONS.DASHBOARD_VIEW,
        PERMISSIONS.GUEST_SPACE_JOIN,
        PERMISSIONS.GUEST_FEATURES_USE
    ]
};
function getMockPermissionsForRole(role) {
    return [
        ...ROLE_PERMISSIONS[role]
    ];
}
function isRole(value) {
    return typeof value === "string" && Object.values(ROLES).includes(value);
}
function isPermission(value) {
    return typeof value === "string" && ALL_PERMISSIONS.includes(value);
}
function getRoleLabel(role) {
    return ROLE_LABELS[role];
}
var _c;
__turbopack_context__.k.register(_c, "ALL_PERMISSIONS");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/stores/hooks.ts [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "useAppDispatch",
    ()=>useAppDispatch,
    "useAppSelector",
    ()=>useAppSelector
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$redux$2f$dist$2f$react$2d$redux$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react-redux/dist/react-redux.mjs [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
;
const useAppDispatch = ()=>{
    _s();
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$redux$2f$dist$2f$react$2d$redux$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useDispatch"])();
};
_s(useAppDispatch, "jI3HA1r1Cumjdbu14H7G+TUj798=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$redux$2f$dist$2f$react$2d$redux$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useDispatch"]
    ];
});
const useAppSelector = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$redux$2f$dist$2f$react$2d$redux$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSelector"];
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/stores/slices/auth-slice.ts [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__,
    "loginSuccess",
    ()=>loginSuccess,
    "logout",
    ()=>logout
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/@reduxjs/toolkit/dist/redux-toolkit.modern.mjs [app-client] (ecmascript) <locals>");
;
const AUTH_STORAGE_KEY = "cirvo.mock-auth";
function isAuthUser(value) {
    if (typeof value !== "object" || value === null) {
        return false;
    }
    const user = value;
    return typeof user.id === "string" && typeof user.name === "string" && typeof user.email === "string";
}
function getInitialUser() {
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    try {
        const storedUser = localStorage.getItem(AUTH_STORAGE_KEY);
        if (!storedUser) {
            return null;
        }
        const parsedUser = JSON.parse(storedUser);
        return isAuthUser(parsedUser) ? parsedUser : null;
    } catch  {
        return null;
    }
}
const initialUser = getInitialUser();
const initialState = {
    user: initialUser,
    isAuthenticated: initialUser !== null
};
const authSlice = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createSlice"])({
    name: "auth",
    initialState,
    reducers: {
        loginSuccess (state, action) {
            state.user = action.payload;
            state.isAuthenticated = true;
        },
        logout (state) {
            state.user = null;
            state.isAuthenticated = false;
        }
    }
});
const { loginSuccess, logout } = authSlice.actions;
const __TURBOPACK__default__export__ = authSlice.reducer;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/stores/slices/authorization-slice.ts [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "clearAuthorizationSession",
    ()=>clearAuthorizationSession,
    "default",
    ()=>__TURBOPACK__default__export__,
    "setAuthorizationSession",
    ()=>setAuthorizationSession
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/@reduxjs/toolkit/dist/redux-toolkit.modern.mjs [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$authorization$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/authorization/permissions.ts [app-client] (ecmascript)");
;
;
const AUTHORIZATION_STORAGE_KEY = "cirvo.mock-authorization";
function isAuthorizationSession(value) {
    if (typeof value !== "object" || value === null) {
        return false;
    }
    const session = value;
    if (typeof session.user !== "object" || session.user === null || !(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$authorization$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isRole"])(session.role) || !Array.isArray(session.permissions)) {
        return false;
    }
    const user = session.user;
    const validUser = typeof user.id === "string" && typeof user.name === "string" && typeof user.email === "string";
    const validPermissions = session.permissions.every(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$authorization$2f$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isPermission"]);
    const validOrganization = session.organization === null || typeof session.organization === "object" && session.organization !== null && typeof session.organization.id === "string" && typeof session.organization.name === "string";
    return validUser && validPermissions && validOrganization;
}
function getInitialSession() {
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    try {
        const storedSession = localStorage.getItem(AUTHORIZATION_STORAGE_KEY);
        if (!storedSession) {
            return null;
        }
        const parsedSession = JSON.parse(storedSession);
        return isAuthorizationSession(parsedSession) ? parsedSession : null;
    } catch  {
        return null;
    }
}
const initialState = {
    session: getInitialSession()
};
const authorizationSlice = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createSlice"])({
    name: "authorization",
    initialState,
    reducers: {
        setAuthorizationSession (state, action) {
            state.session = action.payload;
        },
        clearAuthorizationSession (state) {
            state.session = null;
        }
    }
});
const { setAuthorizationSession, clearAuthorizationSession } = authorizationSlice.actions;
const __TURBOPACK__default__export__ = authorizationSlice.reducer;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/stores/slices/preferences-slice.ts [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__,
    "setLanguage",
    ()=>setLanguage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/@reduxjs/toolkit/dist/redux-toolkit.modern.mjs [app-client] (ecmascript) <locals>");
;
function getInitialLanguage() {
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    try {
        return localStorage.getItem("cirvo.language") === "ar" ? "ar" : "en";
    } catch  {
        return "en";
    }
}
const initialState = {
    language: getInitialLanguage()
};
const preferencesSlice = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createSlice"])({
    name: "preferences",
    initialState,
    reducers: {
        setLanguage (state, action) {
            state.language = action.payload;
        }
    }
});
const { setLanguage } = preferencesSlice.actions;
const __TURBOPACK__default__export__ = preferencesSlice.reducer;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/stores/store.ts [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "store",
    ()=>store
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/@reduxjs/toolkit/dist/redux-toolkit.modern.mjs [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$stores$2f$slices$2f$auth$2d$slice$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/stores/slices/auth-slice.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$stores$2f$slices$2f$authorization$2d$slice$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/stores/slices/authorization-slice.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$stores$2f$slices$2f$preferences$2d$slice$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/stores/slices/preferences-slice.ts [app-client] (ecmascript)");
;
;
;
;
const store = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["configureStore"])({
    reducer: {
        auth: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$stores$2f$slices$2f$auth$2d$slice$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"],
        authorization: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$stores$2f$slices$2f$authorization$2d$slice$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"],
        preferences: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$stores$2f$slices$2f$preferences$2d$slice$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]
    }
});
if ("TURBOPACK compile-time truthy", 1) {
    store.subscribe(()=>{
        const { auth, authorization, preferences } = store.getState();
        try {
            if (auth.user) {
                localStorage.setItem("cirvo.mock-auth", JSON.stringify(auth.user));
            } else {
                localStorage.removeItem("cirvo.mock-auth");
            }
            if (authorization.session) {
                localStorage.setItem("cirvo.mock-authorization", JSON.stringify(authorization.session));
            } else {
                localStorage.removeItem("cirvo.mock-authorization");
            }
            localStorage.setItem("cirvo.language", preferences.language);
        } catch  {
        // Ignore storage errors when localStorage is unavailable.
        }
    });
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
})]);})()

//# sourceMappingURL=src_13qvr6qkfjvgr._.js.map