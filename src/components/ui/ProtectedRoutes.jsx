import { Navigate, Outlet } from "react-router-dom";
import { tokenStorage } from "../../services/authService";


export default function ProtectedRoutes() {
 const token= tokenStorage.getToken();
 if(!token)
 {
   return <Navigate to="/login" replace/>
 }
 return <Outlet/>;
}
