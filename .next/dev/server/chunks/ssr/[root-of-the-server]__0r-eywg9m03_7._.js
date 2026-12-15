module.exports=[(()=>{"use strict";return["[project]/src/app/providers/app-providers.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "AppProviders",
    ()=>AppProviders,
    "useAppHydration",
    ()=>useAppHydration
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$redux$2f$dist$2f$react$2d$redux$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react-redux/dist/react-redux.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$stores$2f$hooks$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/stores/hooks.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$stores$2f$store$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/stores/store.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$stores$2f$slices$2f$auth$2d$slice$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/stores/slices/auth-slice.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$stores$2f$slices$2f$authorization$2d$slice$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/stores/slices/authorization-slice.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$stores$2f$slices$2f$preferences$2d$slice$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/stores/slices/preferences-slice.ts [app-ssr] (ecmascript)");
"use client";
;
;
;
;
;
;
;
;
const HydrationContext = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["createContext"])(false);
function useAppHydration() {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useContext"])(HydrationContext);
}
function readStoredValue(key, validator) {
    try {
        const storedValue = localStorage.getItem(key);
        if (!storedValue) {
            return null;
        }
        const parsedValue = JSON.parse(storedValue);
        return validator(parsedValue) ? parsedValue : null;
    } catch  {
        return null;
    }
}
function readStoredLanguage() {
    try {
        const storedLanguage = localStorage.getItem(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$stores$2f$slices$2f$preferences$2d$slice$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["LANGUAGE_STORAGE_KEY"]);
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$stores$2f$slices$2f$preferences$2d$slice$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["isLanguage"])(storedLanguage) ? storedLanguage : "en";
    } catch  {
        return "en";
    }
}
function LanguageSync() {
    const language = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$stores$2f$hooks$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useAppSelector"])((state)=>state.preferences.language);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        document.documentElement.lang = language;
        document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
    }, [
        language
    ]);
    return null;
}
function AppProviders({ children }) {
    const [store] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$stores$2f$store$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["makeStore"]);
    const [isHydrated, setIsHydrated] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const authUser = readStoredValue(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$stores$2f$slices$2f$auth$2d$slice$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["AUTH_STORAGE_KEY"], __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$stores$2f$slices$2f$auth$2d$slice$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["isAuthUser"]);
        const authorizationSession = readStoredValue(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$stores$2f$slices$2f$authorization$2d$slice$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["AUTHORIZATION_STORAGE_KEY"], __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$stores$2f$slices$2f$authorization$2d$slice$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["isAuthorizationSession"]);
        const language = readStoredLanguage();
        store.dispatch((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$stores$2f$slices$2f$auth$2d$slice$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["restoreAuthUser"])(authUser));
        store.dispatch((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$stores$2f$slices$2f$authorization$2d$slice$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["restoreAuthorizationSession"])(authorizationSession));
        store.dispatch((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$stores$2f$slices$2f$preferences$2d$slice$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["restoreLanguage"])(language));
        const persistState = ()=>{
            const { auth, authorization, preferences } = store.getState();
            try {
                if (auth.user) {
                    localStorage.setItem(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$stores$2f$slices$2f$auth$2d$slice$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["AUTH_STORAGE_KEY"], JSON.stringify(auth.user));
                } else {
                    localStorage.removeItem(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$stores$2f$slices$2f$auth$2d$slice$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["AUTH_STORAGE_KEY"]);
                }
                if (authorization.session) {
                    localStorage.setItem(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$stores$2f$slices$2f$authorization$2d$slice$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["AUTHORIZATION_STORAGE_KEY"], JSON.stringify(authorization.session));
                } else {
                    localStorage.removeItem(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$stores$2f$slices$2f$authorization$2d$slice$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["AUTHORIZATION_STORAGE_KEY"]);
                }
                localStorage.setItem(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$stores$2f$slices$2f$preferences$2d$slice$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["LANGUAGE_STORAGE_KEY"], preferences.language);
            } catch  {
            // Ignore storage errors when localStorage is unavailable.
            }
        };
        const unsubscribe = store.subscribe(persistState);
        // Normalize persisted values after restoring and subscribing.
        persistState();
        setIsHydrated(true);
        return unsubscribe;
    }, [
        store
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$redux$2f$dist$2f$react$2d$redux$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Provider"], {
        store: store,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(HydrationContext.Provider, {
            value: isHydrated,
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(LanguageSync, {}, void 0, false, {
                    fileName: "[project]/src/app/providers/app-providers.tsx",
                    lineNumber: 134,
                    columnNumber: 9
                }, this),
                children
            ]
        }, void 0, true, {
            fileName: "[project]/src/app/providers/app-providers.tsx",
            lineNumber: 133,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/app/providers/app-providers.tsx",
        lineNumber: 132,
        columnNumber: 5
    }, this);
}
}),"[project]/src/lib/authorization/permissions.ts [app-ssr] (ecmascript)",((__turbopack_context__) => {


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
}),"[project]/src/stores/hooks.ts [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "useAppDispatch",
    ()=>useAppDispatch,
    "useAppSelector",
    ()=>useAppSelector
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$redux$2f$dist$2f$react$2d$redux$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react-redux/dist/react-redux.mjs [app-ssr] (ecmascript)");
;
const useAppDispatch = ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$redux$2f$dist$2f$react$2d$redux$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useDispatch"])();
const useAppSelector = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$redux$2f$dist$2f$react$2d$redux$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useSelector"];
}),"[project]/src/stores/slices/auth-slice.ts [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "AUTH_STORAGE_KEY",
    ()=>AUTH_STORAGE_KEY,
    "default",
    ()=>__TURBOPACK__default__export__,
    "isAuthUser",
    ()=>isAuthUser,
    "loginSuccess",
    ()=>loginSuccess,
    "logout",
    ()=>logout,
    "restoreAuthUser",
    ()=>restoreAuthUser
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/@reduxjs/toolkit/dist/redux-toolkit.modern.mjs [app-ssr] (ecmascript) <locals>");
;
const AUTH_STORAGE_KEY = "cirvo.mock-auth";
function isAuthUser(value) {
    if (typeof value !== "object" || value === null) {
        return false;
    }
    const user = value;
    return typeof user.id === "string" && typeof user.name === "string" && typeof user.email === "string";
}
const initialState = {
    user: null,
    isAuthenticated: false
};
const authSlice = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createSlice"])({
    name: "auth",
    initialState,
    reducers: {
        loginSuccess (state, action) {
            state.user = action.payload;
            state.isAuthenticated = true;
        },
        restoreAuthUser (state, action) {
            state.user = action.payload;
            state.isAuthenticated = action.payload !== null;
        },
        logout (state) {
            state.user = null;
            state.isAuthenticated = false;
        }
    }
});
const { loginSuccess, restoreAuthUser, logout } = authSlice.actions;
const __TURBOPACK__default__export__ = authSlice.reducer;
}),"[project]/src/stores/slices/authorization-slice.ts [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "AUTHORIZATION_STORAGE_KEY",
    ()=>AUTHORIZATION_STORAGE_KEY,
    "clearAuthorizationSession",
    ()=>clearAuthorizationSession,
    "default",
    ()=>__TURBOPACK__default__export__,
    "isAuthorizationSession",
    ()=>isAuthorizationSession,
    "restoreAuthorizationSession",
    ()=>restoreAuthorizationSession,
    "setAuthorizationSession",
    ()=>setAuthorizationSession
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/@reduxjs/toolkit/dist/redux-toolkit.modern.mjs [app-ssr] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$authorization$2f$permissions$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/authorization/permissions.ts [app-ssr] (ecmascript)");
;
;
const AUTHORIZATION_STORAGE_KEY = "cirvo.mock-authorization";
function isAuthorizationSession(value) {
    if (typeof value !== "object" || value === null) {
        return false;
    }
    const session = value;
    if (typeof session.user !== "object" || session.user === null || !(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$authorization$2f$permissions$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["isRole"])(session.role) || !Array.isArray(session.permissions)) {
        return false;
    }
    const user = session.user;
    const validUser = typeof user.id === "string" && typeof user.name === "string" && typeof user.email === "string";
    const validPermissions = session.permissions.every(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$authorization$2f$permissions$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["isPermission"]);
    const validOrganization = session.organization === null || typeof session.organization === "object" && session.organization !== null && typeof session.organization.id === "string" && typeof session.organization.name === "string";
    return validUser && validPermissions && validOrganization;
}
const initialState = {
    session: null
};
const authorizationSlice = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createSlice"])({
    name: "authorization",
    initialState,
    reducers: {
        setAuthorizationSession (state, action) {
            state.session = action.payload;
        },
        restoreAuthorizationSession (state, action) {
            state.session = action.payload;
        },
        clearAuthorizationSession (state) {
            state.session = null;
        }
    }
});
const { setAuthorizationSession, restoreAuthorizationSession, clearAuthorizationSession } = authorizationSlice.actions;
const __TURBOPACK__default__export__ = authorizationSlice.reducer;
}),"[project]/src/stores/slices/preferences-slice.ts [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "LANGUAGE_STORAGE_KEY",
    ()=>LANGUAGE_STORAGE_KEY,
    "default",
    ()=>__TURBOPACK__default__export__,
    "isLanguage",
    ()=>isLanguage,
    "restoreLanguage",
    ()=>restoreLanguage,
    "setLanguage",
    ()=>setLanguage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/@reduxjs/toolkit/dist/redux-toolkit.modern.mjs [app-ssr] (ecmascript) <locals>");
;
const LANGUAGE_STORAGE_KEY = "cirvo.language";
function isLanguage(value) {
    return value === "en" || value === "ar";
}
const initialState = {
    language: "en"
};
const preferencesSlice = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createSlice"])({
    name: "preferences",
    initialState,
    reducers: {
        setLanguage (state, action) {
            state.language = action.payload;
        },
        restoreLanguage (state, action) {
            state.language = action.payload;
        }
    }
});
const { setLanguage, restoreLanguage } = preferencesSlice.actions;
const __TURBOPACK__default__export__ = preferencesSlice.reducer;
}),"[project]/src/stores/store.ts [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "makeStore",
    ()=>makeStore
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/@reduxjs/toolkit/dist/redux-toolkit.modern.mjs [app-ssr] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$stores$2f$slices$2f$auth$2d$slice$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/stores/slices/auth-slice.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$stores$2f$slices$2f$authorization$2d$slice$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/stores/slices/authorization-slice.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$stores$2f$slices$2f$preferences$2d$slice$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/stores/slices/preferences-slice.ts [app-ssr] (ecmascript)");
;
;
;
;
const makeStore = ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["configureStore"])({
        reducer: {
            auth: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$stores$2f$slices$2f$auth$2d$slice$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"],
            authorization: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$stores$2f$slices$2f$authorization$2d$slice$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"],
            preferences: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$stores$2f$slices$2f$preferences$2d$slice$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"]
        }
    });
})]})(),"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),"[externals]/next/dist/server/app-render/action-async-storage.external.js [external] (next/dist/server/app-render/action-async-storage.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/action-async-storage.external.js", () => require("next/dist/server/app-render/action-async-storage.external.js"));

module.exports = mod;
}),"[externals]/next/dist/server/app-render/after-task-async-storage.external.js [external] (next/dist/server/app-render/after-task-async-storage.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/after-task-async-storage.external.js", () => require("next/dist/server/app-render/after-task-async-storage.external.js"));

module.exports = mod;
}),"[externals]/next/dist/server/app-render/dynamic-access-async-storage.external.js [external] (next/dist/server/app-render/dynamic-access-async-storage.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/dynamic-access-async-storage.external.js", () => require("next/dist/server/app-render/dynamic-access-async-storage.external.js"));

module.exports = mod;
}),"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}),"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}),"[externals]/next/dist/server/runtime-reacts.external.js [external] (next/dist/server/runtime-reacts.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/runtime-reacts.external.js", () => require("next/dist/server/runtime-reacts.external.js"));

module.exports = mod;
})];

//# sourceMappingURL=%5Broot-of-the-server%5D__0r-eywg9m03_7._.js.map