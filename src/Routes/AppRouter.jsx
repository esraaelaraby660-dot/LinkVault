import { Route, Routes } from "react-router-dom";
import Home from './../pages/Home';
import ForgetPassword from './../pages/auth/ForgetPassword';
import Login from './../pages/auth/Login';
import Register from './../pages/auth/Register';
import OTP from "../pages/auth/OTP";
import ResetPassword from './../pages/auth/ResetPassword';
import AuthLayout from "../layouts/AuthLayout";
import ProtectedRoutes from "../components/ui/ProtectedRoutes";

export default function AppRouter() {
  return (
    <>
      <Routes>
       <Route element={<ProtectedRoutes/>}>
         <Route path="/" element={<Home/>} />
       </Route>
        <Route element={<AuthLayout paddingy="lg:py-auth-141-47"/>}>
        <Route path="/forgetpassword" element={<ForgetPassword/>} />
        </Route>
        <Route element={<AuthLayout/>}>
          <Route path="/login" element={<Login/>} />
          <Route path="/register" element={<Register/>} />
        </Route>
        <Route element={<AuthLayout paddingy="lg:py-auth-82-88"/>}>
          <Route path="/otp" element={<OTP/>} />
        </Route>
         <Route element={<AuthLayout paddingy="lg:py-auth-60-86"/>}>
          <Route path="/resetpassword" element={<ResetPassword/>} />
         </Route>
      </Routes>
    </>
  )
}
