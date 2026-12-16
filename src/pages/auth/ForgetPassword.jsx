import AuthHeader from "../../components/ui/AuthHeader";
import { IoKeyOutline } from "react-icons/io5";
import Input from "../../components/ui/Input";
import { MdOutlineMail } from "react-icons/md";
import Button from "../../components/ui/Button";
import { FiSend } from "react-icons/fi";
import { FaArrowRightLong } from "react-icons/fa6";
import { Link, useNavigate } from "react-router-dom";
import { FaArrowLeftLong } from "react-icons/fa6";
import { useFormik } from "formik";
import { forgetPasswordSchema } from "../../validations/authValidation";
import { authService } from "../../services/authService";
import { useContext, useState } from "react";
import { AuthEmailContext } from './../../context/emailContext';
import toast from "react-hot-toast";
export default function ForgetPassword() {
  const {setEmail}= useContext(AuthEmailContext);
  const [apiError, setApiError] = useState("");
  const navigate= useNavigate();
  const formik= useFormik({
    initialValues:{email:""},
    onSubmit: async(values,{setSubmitting})=>{
      setApiError("");
      console.log("values",values);
      try {
        const cleanEmail= values.email.trim().toLowerCase();
        await authService.forgetPassword({email: cleanEmail});
        setEmail(cleanEmail);
        toast.success("Verification code sent to your email!");
         navigate("/resetpassword");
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
    validationSchema: forgetPasswordSchema
  });
  return (
    <div className=" flex flex-col gap-6 items-center justify-center">
       <AuthHeader icon={<IoKeyOutline />} badgeText="Password Recovery" title="Reset your password" subTitle="Forgot your password? Enter your email address and we will
        send you a 4-digit verification code to reset it."/>
         <form onSubmit={formik.handleSubmit} className=" w-full bg-bg-auth-card border border-border-auth-card shadow-auth-card p-auth-card-32-8 rounded-auth-card flex flex-col gap-4">
          {apiError && (
          <p className="text-caption text-red-500">{apiError}</p>
          )}
        <Input label="registered email " leftIcon={<MdOutlineMail />} placeholder="you@domain.com" type="email" name="email" value={formik.values.email} onChange={formik.handleChange} onBlur={formik.handleBlur}/>
        {formik.touched.email && formik.errors.email && 
        <p className="text-caption text-red-500">{formik.errors.email}</p>}
        <Button leftIcon={<FiSend />} rightIcon={<FaArrowRightLong className="ml-1" />} className="w-full py-3 text-bg-primary cursor-pointer" type="submit" bg="bg-btn-primary-bg" borderColor="border-border-auth-btn-link" shadow="shadow-btn-auth" disabled={formik.isSubmitting}>{formik.isSubmitting ? "Sending...": "Send Verification Code"}</Button>
         <p className=" font-semibold leading-4 tracking-normal text-center text-text-secondary text-caption"><Link to="/login" className="flex items-center justify-center gap-1.5"><FaArrowLeftLong /><span>Back to Sign In</span></Link></p>
         </form>
       
    </div>
  )
}
