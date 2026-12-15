module.exports=[(()=>{"use strict";return["[project]/app/(dashboard)/dashboard/[[...section]]/page.tsx [app-rsc] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>DashboardPage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$api$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/next/dist/api/navigation.react-server.js [app-rsc] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/components/navigation.react-server.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$dashboard$2f$pages$2f$dashboard$2d$permission$2d$page$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/features/dashboard/pages/dashboard-permission-page.tsx [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$layouts$2f$dashboard$2d$layout$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/layouts/dashboard-layout.tsx [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$authorization$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/authorization/permissions.ts [app-rsc] (ecmascript)");
;
;
;
;
;
const DASHBOARD_SECTIONS = {
    platform: {
        title: "Platform management",
        permission: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$authorization$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["PERMISSIONS"].PLATFORM_MANAGE
    },
    members: {
        title: "Members",
        permission: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$authorization$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["PERMISSIONS"].MEMBERS_VIEW
    },
    schedules: {
        title: "Schedules",
        permission: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$authorization$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["PERMISSIONS"].SCHEDULES_VIEW_OWN
    },
    workspaces: {
        title: "Workspaces",
        permission: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$authorization$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["PERMISSIONS"].WORKSPACES_VIEW
    },
    "guest-space": {
        title: "Guest space",
        permission: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$authorization$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["PERMISSIONS"].GUEST_SPACE_JOIN
    },
    attendance: {
        title: "Attendance",
        permission: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$authorization$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["PERMISSIONS"].ATTENDANCE_VIEW_OWN
    },
    reports: {
        title: "Reports",
        permission: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$authorization$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["PERMISSIONS"].REPORTS_VIEW
    },
    sessions: {
        title: "Sessions",
        permission: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$authorization$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["PERMISSIONS"].SESSIONS_JOIN
    },
    settings: {
        title: "Settings",
        permission: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$authorization$2f$permissions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["PERMISSIONS"].POLICIES_MANAGE
    }
};
async function DashboardPage({ params }) {
    const { section } = await params;
    if (!section || section.length === 0) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$layouts$2f$dashboard$2d$layout$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["DashboardOverview"], {}, void 0, false, {
            fileName: "[project]/app/(dashboard)/dashboard/[[...section]]/page.tsx",
            lineNumber: 56,
            columnNumber: 12
        }, this);
    }
    if (section.length !== 1) {
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["notFound"])();
    }
    const currentSection = DASHBOARD_SECTIONS[section[0]];
    if (!currentSection) {
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["notFound"])();
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$dashboard$2f$pages$2f$dashboard$2d$permission$2d$page$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["DashboardPermissionPage"], {
        section: currentSection.title,
        permission: currentSection.permission
    }, void 0, false, {
        fileName: "[project]/app/(dashboard)/dashboard/[[...section]]/page.tsx",
        lineNumber: 71,
        columnNumber: 5
    }, this);
}
}),"[project]/src/features/dashboard/pages/dashboard-permission-page.tsx [app-rsc] (client reference proxy)",((__turbopack_context__) => {


__turbopack_context__.s([
    "DashboardPermissionPage",
    ()=>DashboardPermissionPage
]);
// This file is generated by next-core EcmascriptClientReferenceModule.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-server-dom-turbopack-server.js [app-rsc] (ecmascript)");
;
const DashboardPermissionPage = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call DashboardPermissionPage() from the server but DashboardPermissionPage is on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/src/features/dashboard/pages/dashboard-permission-page.tsx", "DashboardPermissionPage");
}),"[project]/src/features/dashboard/pages/dashboard-permission-page.tsx [app-rsc] (ecmascript)",((__turbopack_context__) => {


var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$dashboard$2f$pages$2f$dashboard$2d$permission$2d$page$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__ = __turbopack_context__.i("[project]/src/features/dashboard/pages/dashboard-permission-page.tsx [app-rsc] (client reference proxy)");
;
__turbopack_context__.n(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$dashboard$2f$pages$2f$dashboard$2d$permission$2d$page$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__);
}),"[project]/src/lib/authorization/permissions.ts [app-rsc] (ecmascript)",((__turbopack_context__) => {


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
})]})(),"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),"[project]/app/(dashboard)/dashboard/[[...section]]/page.tsx [app-rsc] (ecmascript, Next.js Server Component)",(function(__turbopack_context__){

__turbopack_context__.n(__turbopack_context__.i("[project]/app/(dashboard)/dashboard/[[...section]]/page.tsx [app-rsc] (ecmascript)"));
})];

//# sourceMappingURL=%5Broot-of-the-server%5D__1i3892udqjapn._.js.map