
import AuthHeader from './../../components/ui/AuthHeader';
import { GoShieldCheck } from "react-icons/go";
import Input from './../../components/ui/Input';
import { MdOutlineMail } from "react-icons/md";
import { RxLockClosed } from "react-icons/rx";
import Button from './../../components/ui/Button';
import { LuLogIn } from "react-icons/lu";
import { Link, useNavigate } from 'react-router-dom';
import { VscGithubInverted } from "react-icons/vsc";
import { FcGoogle } from "react-icons/fc";
import { FaArrowRightLong } from "react-icons/fa6";
import { useFormik } from 'formik';
import { loginSchema } from '../../validations/authValidation';
import { authService, tokenStorage } from '../../services/authService';
import { useState } from 'react';
import toast from 'react-hot-toast';


export default function Login() {
    const [apiError, setApiError] = useState("");
  
  const navigate= useNavigate();
 
  
  const formik= useFormik({
    initialValues: { email:"", password: "", rememberMe: false},
    onSubmit: async(values,{setSubmitting})=>{   
      console.log("values",values);
      setApiError("");
      try {
    const res=await authService.login({email: values.email.trim().toLowerCase(),password: values.password});
    const token= res?.accessToken ?? tokenStorage.getToken?.()
      if(!token)
      {
        setApiError("Login succeeded, but no access token was found.");
        return;
      }
     toast.success("Signed in successfully!");
    navigate("/");
  } catch (error) {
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
    validationSchema: loginSchema
  })

 

  return (
   <div className=" flex flex-col gap-6 items-center justify-center">
      <AuthHeader icon={<GoShieldCheck />} badgeText="Secure Sign In" title="Welcome back" subTitle="Sign in to your LinkVault account to access your saved links
       and collections."/>
      <form  onSubmit={formik.handleSubmit} className=" w-full bg-bg-auth-card border border-border-auth-card shadow-auth-card p-auth-card-32-8 rounded-auth-card flex flex-col gap-4">
        {apiError && (
          <p className="text-caption text-red-500">{apiError}</p>
        )}
        <div>
          <Input label="email address" leftIcon={<MdOutlineMail />} placeholder="you@example.com" type="email" name="email" value={formik.values.email} onChange={formik.handleChange} onBlur={formik.handleBlur}/>
          {formik.touched.email && formik.errors.email &&
          (<p className="text-caption text-red-500 mt-1">{formik.errors.email}</p>)}
        </div>
       
       <div>
         <Input label="password" labelAction={<Link to="/forgetpassword" >Forgot password?</Link>} leftIcon={<RxLockClosed />} placeholder="••••••••" type="password" name="password" value={formik.values.password} onChange={formik.handleChange} onBlur={formik.handleBlur}/>
         {
          formik.touched.password && formik.errors.password && (<p className="text-caption text-red-500 mt-1">{formik.errors.password}</p>)
         }
       </div>
        
       <div>
         <Input label="Remember me on this device" type="checkbox" name="rememberMe" checked={formik.values.rememberMe} onChange={formik.handleChange} onBlur={formik.handleBlur}/>
         {formik.touched.rememberMe && formik.errors.rememberMe && (
           <p className="text-caption text-red-500">{formik.errors.rememberMe}</p>
         )}
       </div>
        <Button leftIcon={<LuLogIn />} className="w-full py-3 text-bg-primary cursor-pointer" type="submit" bg="bg-btn-primary-bg" borderColor="border-border-auth-btn-link" shadow="shadow-btn-auth" disabled={formik.isSubmitting}>{formik.isSubmitting? "Sign In...": "Sign In"}</Button>
        <div className="flex items-center gap-3 mt-2">
          <div className="h-px flex-1 bg-border-auth-card"/>
          <span className="text-text-title text-caption font-normal leading-4 tracking-normal uppercase">or continue with</span>
          <div className="h-px flex-1 bg-border-auth-card"/>

        </div>
        <div className="mt-2 flex items-center  gap-3 w-full">
          <Button leftIcon={<FcGoogle />} className="text-text-auth-btn-link w-1/2 py-auth-btn-link-9-8" bg="bg-bg-auth-btn-link" borderColor="border-border-auth-btn-link" text="text-text-auth-btn-link">Google</Button>
        
          <Button leftIcon={<VscGithubInverted />} className="text-text-auth-btn-link w-1/2 py-auth-btn-link-9-8" bg="bg-bg-auth-btn-link" borderColor="border-border-auth-btn-link">GitHub</Button>

        </div>
        <div>
          <p className="flex items-center justify-center mt-4 text-caption leading-4 tracking-normal">
            <span className=" font-normal text-text-secondary">Don't have an account?</span>
            <Link to="/register" className="flex items-center justify-center font-semibold text-text-primary ml-.5">Create one now <FaArrowRightLong className="ml-1" /></Link>
          </p>

        </div>
       
      </form>
      
    </div>
  )
}
