import { Navigate, Outlet } from "react-router"; 

interface ProtectedRoutePros {
    allowedRoles? : string[] ; // Optional: e.g., ["ADMIN"] ya ["BUSINESS_USER", "TEAM_MEMBER"]
}

export default function ProtectedRoute ({allowedRoles} : ProtectedRoutePros) {
    const token = localStorage.getItem("token");
    const userString = localStorage.getItem("user");

    // 1. check : is user logged-in ? 
    if ((!token || !userString )) {
        return <Navigate to="/auth/login" replace/>;
    }

    // 2. role check 
    if (allowedRoles && allowedRoles.length > 0 ) {
        try {
            const user = JSON.parse(userString);

            if (!allowedRoles.includes(user.role)) {
                return user.role == "ADMIN" ? (<Navigate to="/admin/dashboard" replace/>)
                : (<Navigate to="/dashboard" replace />);
            }
        } catch (error) {
            // if json is corrupt 
            localStorage.removeItem("token");
            localStorage.removeItem("user");
            return <Navigate to="/auth/login" replace/>;
        }
    }

    // 3. all right  
    return <Outlet />;
}

