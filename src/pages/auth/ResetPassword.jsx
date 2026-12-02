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

export default function ResetPassword() {
  const navigate= useNavigate();
  const formik= useFormik({
    initialValues: { email: "", digits: ["", "", "", "","",""]},
    onSubmit: (values)=>{
      console.log("values",values);
      navigate("/otp");
    }
  });
 
  return (
    <div className=" flex flex-col gap-6 items-center justify-center">
      <AuthHeader icon={<GoShieldCheck />} badgeText="Identity Verification" title="Enter verification code" subTitle="We sent a 6-digit confirmation code to your email. Enter it
      below to verify your identity."/>
      <form onSubmit={formik.handleSubmit} className=" w-full bg-bg-auth-card border border-border-auth-card shadow-auth-card p-auth-card-32-8 rounded-auth-card flex flex-col gap-6">
        <Input leftIcon={<MdOutlineMail />} rightAction={<Link className="text-text-auth-badge" to="/forgetpassword">Change</Link>}  placeholder="alex@example.com" type="email" name="email" value={formik.values.email} onChange={formik.handleChange}/>
        <div className="flex flex-col items-center gap-6">
       <div className="flex flex-col items-center gap-3">
          <h3 className="uppercase font-semibold text-caption tracking-label-0-6 leading-4 text-text-label-auth">6-digit security code</h3>
          <div className="flex gap-3 items-center">
            {formik.values.digits.map((digit,index)=>(
              <input type="text" name={`digits[${digit}]`} value={digit} onChange={formik.handleChange} key={index} inputMode="numeric" maxLength={1} className="w-12 h-14 bg-bg-input-auth rounded-pages border border-border-input-auth shadow-auth-digit"  />
            ))}

          </div>
           
        </div>  
        <p className="font-normal text-caption leading-4 tracking-normal text-text-secondary">Didn't get a code? 
          <button>Resend in <span className="font-bold text-text-auth-second">00:36</span> </button></p>    
        <Button leftIcon={<PiCheckCircleBold />} rightIcon={<FaArrowRightLong />} className="w-full py-3 text-bg-primary cursor-pointer" type="submit" bg="bg-btn-primary-bg" borderColor="border-border-auth-btn-link" shadow="shadow-btn-auth">Verify & Continue</Button>
         <p className=" font-semibold leading-4 tracking-normal text-center text-text-secondary text-caption"><Link to="/forgetpassword" className="flex items-center justify-center gap-1.5"><FaArrowLeftLong /><span>Back to Request Code</span></Link></p>

    </div>
      </form>
    </div>
  )
}
