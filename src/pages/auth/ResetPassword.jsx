import AuthHeader from "../../components/ui/AuthHeader";
import { IoKeyOutline } from "react-icons/io5";
import Input from "../../components/ui/Input";
import { MdOutlineMail } from "react-icons/md";
import { Link, useNavigate } from "react-router-dom";
import { GoShieldCheck } from "react-icons/go";
import { RxLockClosed } from "react-icons/rx";
import Button from "../../components/ui/Button";
import { FaArrowRightLong } from "react-icons/fa6";
import { useFormik } from "formik";
import { resetPasswordSchema } from "../../validations/authValidation";
import { useContext, useState } from "react";
import { AuthEmailContext } from "../../context/emailContext";
import { authService } from "../../services/authService";
import toast from "react-hot-toast";


export default function ResetPassword() {
  const navigate= useNavigate();
   const [apiError, setApiError] = useState("");
  const {email,setEmail}= useContext(AuthEmailContext);
  const formik= useFormik({
    initialValues: {email: email || "", digits: ["", "", "", ""],newPassword: "", confirmNewPassword:""},
    onSubmit: async(values,{setSubmitting})=>{console.log("values",values);
      setApiError("");
    try {
       await authService.resetPassword({
        email: values.email.trim().toLowerCase(),
        otp: values.digits.join("").trim(),
        newPassword: values.newPassword,
        confirmNewPassword: values.confirmNewPassword
       });
       setEmail("");
       toast.success("Password reset successfully! Please sign in.");
      navigate("/login");
    } catch (error) {
       console.log(error);
        const serverMessage =
          error?.response?.data?.message ||
          error?.response?.data?.error ||
          error?.message ||
          "Something went wrong. Please try again.";
        setApiError(serverMessage);
    }
    finally{
      setSubmitting(false);
    }
    
    },
    validationSchema: resetPasswordSchema

  });
  
  return (
    <div className=" flex flex-col gap-6 items-center justify-center">
      <AuthHeader icon={<IoKeyOutline />} badgeText="Security Verification" title="Reset Your Password" subTitle="Enter your 4-digit OTP code and choose a new secure
       password for your vault."/>
       <form onSubmit={formik.handleSubmit} className=" w-full bg-bg-auth-card border border-border-auth-card shadow-auth-card p-auth-card-32-8 rounded-auth-card flex flex-col gap-4">
        {apiError && (
          <p className="text-caption text-red-500">{apiError}</p>
          )}
           <div className="flex gap-3 items-center justify-center">
            {formik.values.digits.map((digit,index)=>(
              <input type="text" name={`digits[${index}]`} value={digit} onChange={formik.handleChange} key={index} inputMode="numeric" maxLength={1} className="w-12 h-14 bg-bg-input-auth rounded-pages border border-border-input-auth shadow-auth-digit text-center"  />
            ))}

          </div>
        <Input leftIcon={<MdOutlineMail />} rightAction={<Link className="text-text-auth-email-verify flex items-center gap-0.5" to="/forgetpassword"> <GoShieldCheck />Verified Email</Link>}  placeholder="alex@example.com" type="email" name="email" value={formik.values.email} onChange={formik.handleChange} onBlur={formik.handleBlur}/>
        <div>
           <Input label="new password" leftIcon={<RxLockClosed />} placeholder="At least 8 characters" type="password" name="newPassword" value={formik.values.newPassword} onChange={formik.handleChange} onBlur={formik.handleBlur}/>
           {formik.touched.newPassword && formik.errors.newPassword &&
           (<p className="text-caption text-red-500 mt-1">{formik.errors.newPassword}</p>)}
        </div>
        <div>
          <Input label="confirm new password" leftIcon={<RxLockClosed />} placeholder="Repeat your new password" type="password" name="confirmNewPassword" value={formik.values.confirmNewPassword} onChange={formik.handleChange} onBlur={formik.handleBlur}/>
          {formik.touched.confirmNewPassword && formik.errors.confirmNewPassword && 
          (<p className="text-caption text-red-500 mt-1">{formik.errors.confirmNewPassword}</p>)}
        </div>
       <Button leftIcon={<IoKeyOutline />} className="w-full py-3 text-bg-primary cursor-pointer" type="submit" bg="bg-btn-primary-bg" borderColor="border-border-auth-btn-link" shadow="shadow-btn-auth" disabled={formik.isSubmitting}>
     {formik.isSubmitting? " Reset Password...": " Reset Password"}</Button>
      <p className="flex items-center justify-center mt-4 text-caption leading-4 tracking-normal">
          <span className=" font-normal text-text-secondary">Remember your credentials?</span>
          <Link to="/login" className="flex items-center justify-center font-semibold text-text-primary ml-1">Sign In <FaArrowRightLong className="ml-1"/></Link>
        </p>       
       </form>

      
    </div>
  )
}
