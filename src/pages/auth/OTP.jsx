import AuthHeader from "../../components/ui/AuthHeader";
import { GoShieldCheck } from "react-icons/go";
import Input from "../../components/ui/Input";
import { MdOutlineMail } from "react-icons/md";
import Button from "../../components/ui/Button";
import { FaArrowRightLong } from "react-icons/fa6";
import { PiCheckCircleBold } from "react-icons/pi";
import { Link, useNavigate } from "react-router-dom";
import { FaArrowLeftLong } from "react-icons/fa6";
import { useFormik } from "formik";
import { OTPSchema } from "../../validations/authValidation";
import { authService } from "../../services/authService";
import { useContext, useEffect, useState } from "react";
import { AuthEmailContext } from "../../context/emailContext";
import toast from "react-hot-toast";


export default function OTP() {
  const navigate= useNavigate();
  const [apiError, setApiError]= useState("");
  const {email}= useContext(AuthEmailContext);
  const [codeTimeLeft, setCodeTimeLeft]= useState(10*60);
  const [remaining, setRemaining]= useState(5);
  const [isBlocked, setIsBlocked]= useState(false);
  useEffect(()=>{
    if(!email) return;
    const interval= setInterval(()=>{
      setCodeTimeLeft(prev=> (prev>0? prev-1: 0));
    },1000);
    return ()=> clearInterval(interval);
  },[email]);
  const formatTime= (seconds)=>{
    const m= Math.floor(seconds/60);
    const s= seconds%60;
    return `${m}:${s<10? `0${s}`: s}`;
  }
  const handleResend=async()=>{
  try {
    const res= await authService.resendOTP({email});
    const nextRemaining = res?.remainingAttempts ?? res?.data?.remainingAttempts;
    if(typeof nextRemaining=== "number")

     { setRemaining(nextRemaining);
      setIsBlocked(nextRemaining <=0);}
      else{
        setIsBlocked(false);
      }
      setCodeTimeLeft(10*60);
  } catch (error) {
    const status= error.response?.status;
    if(status=== 429)
    {
      setIsBlocked(true);
      setRemaining(0);
    }
    else{
      setApiError(
        error.response?.data?.message ||
          error.message ||
          "Failed to resend verification code."
      );
    }
  }
  }

  const formik= useFormik({
    initialValues: { email: email, digits: ["", "", "", ""]},
    onSubmit: async(values)=>{
      setApiError("");
      console.log("values",values);
      try { 
        await authService.verifyOTP({
          email: email,
          otp: values.digits.join("")
        });
        toast.success("Email verified successfully!");
        navigate("/login");
      } catch (error) {
        setApiError(error.message)
      }
      
    },
    validationSchema: OTPSchema
  });
 
  return (
    <div className=" flex flex-col gap-6 items-center justify-center">
      <AuthHeader icon={<GoShieldCheck />} badgeText="Identity Verification" title="Enter verification code" subTitle="We sent a 6-digit confirmation code to your email. Enter it
      below to verify your identity."/>
      <form onSubmit={formik.handleSubmit} className=" w-full bg-bg-auth-card border border-border-auth-card shadow-auth-card p-auth-card-32-8 rounded-auth-card flex flex-col gap-6">
        {apiError && (
          <p className="text-caption text-red-500">{apiError}</p>
        )}
    
        <Input leftIcon={<MdOutlineMail />} rightAction={<Link className="text-text-auth-badge" to="/forgetpassword">Change</Link>}  placeholder="alex@example.com" type="email" name="email" value={email} readOnly/>
        <div className="flex flex-col items-center gap-6">
       <div className="flex flex-col items-center gap-3">
        <p className="text-caption">Code Finish After {formatTime(codeTimeLeft)} minute</p>
          <h3 className="uppercase font-semibold text-caption tracking-label-0-6 leading-4 text-text-label-auth">4-digit security code</h3>
          <div className="flex gap-3 items-center justify-center">
            {formik.values.digits.map((digit,index)=>(
              <input type="text" name={`digits[${index}]`} value={digit} onChange={formik.handleChange} key={index} inputMode="numeric" maxLength={1} className="w-12 h-14 bg-bg-input-auth rounded-pages border border-border-input-auth shadow-auth-digit text-center"  />
            ))}

          </div>
           
        </div> 
        <div className="text-caption">{!isBlocked && remaining > 0?<p>Number of Attempts {remaining}</p>: <p className="text-red-500">You are blocked from resending for 1 hour</p> }</div> 
        <p className="font-normal text-caption leading-4 tracking-normal text-text-secondary">Didn't get a code?  
          <button className="font-bold text-text-auth-second" type="button" disabled={isBlocked} onClick={handleResend}>{isBlocked? "Try after 1 hour": "Resend"}</button></p>    
        <Button leftIcon={<PiCheckCircleBold />} rightIcon={<FaArrowRightLong />} className="w-full py-3 text-bg-primary cursor-pointer" type="submit" bg="bg-btn-primary-bg" borderColor="border-border-auth-btn-link" shadow="shadow-btn-auth">Verify & Continue</Button>
         <p className=" font-semibold leading-4 tracking-normal text-center text-text-secondary text-caption"><Link to="/forgetpassword" className="flex items-center justify-center gap-1.5"><FaArrowLeftLong /><span>Back to Request Code</span></Link></p>

    </div>
      </form>
    </div>
  )
}