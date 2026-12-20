import { type RouteConfig, index, route, layout } from "@react-router/dev/routes";

export default [
    // Public Routes
    index("routes/home.tsx"),
    route("auth", "routes/auth.tsx", [
        route("login", "components/login.tsx"),
        route("register", "components/register.tsx")
    ]),

    // Protected Business & Team Routes
    layout("components/protectcheck/UserProtected.tsx", [
        route("dashboard", "routes/UserDashboard.tsx"),
        // Baaki business pages yahan add karte jaana
    ]),

    // Protected Admin Routes (Alag guard wrapper)
    layout("components/protectcheck/AdminProtected.tsx", [
        route("admin/dashboard", "routes/AdminDashboard.tsx"),
    ])
] satisfies RouteConfig;