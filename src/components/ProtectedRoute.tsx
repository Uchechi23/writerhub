import { Navigate } from "react-router-dom";

export default function ProtectedRoute({
  user,
  children,
}: {
  user: any;
  children: React.ReactNode;
}) {
  console.log("Protected Route User:", user);

  if (user === undefined) {
    return <p>Loading...</p>;
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return <>{children}</>;
}