import ProtectedRoute from "../ProtectedRoute";

export default function UserRoute() {
    return <ProtectedRoute allowedRoles={["BUSINESS_USER","MANAGER", "TEAM_MEMBER"]} />;
}
