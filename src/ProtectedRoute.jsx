import { Navigate } from "react-router-dom";
import { auth } from "./firebaseConfig";

function ProtectedRoute({ children }) {
  const user = auth.currentUser;

  if (!user) return <Navigate to="/login" />;
  <Route
  path="/profil"
  element={
    <ProtectedRoute>
      <Profile />
    </ProtectedRoute>
  }
/>


  return children;
}

export default ProtectedRoute;
