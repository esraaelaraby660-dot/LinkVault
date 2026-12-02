import AuthHeader from "../../components/ui/AuthHeader";
import { IoKeyOutline } from "react-icons/io5";
import Input from "../../components/ui/Input";
import { MdOutlineMail } from "react-icons/md";
import { Link, useNavigate } from "react-router-dom";
import { GoShieldCheck } from "react-icons/go";
import { RxLockClosed } from "react-icons/rx";
import { IoEyeOutline } from "react-icons/io5";
import Button from "../../components/ui/Button";
import { FaArrowRightLong } from "react-icons/fa6";
import { useFormik } from "formik";


export default function OTP() {
  const navigate= useNavigate();
  const formik= useFormik({
    initialValues: {email: "", password: "", conPassword:""},
    onSubmit: (values)=>{console.log("values",values);
      navigate("/login");
    }

  });
  
  return (
    <div className=" flex flex-col gap-6 items-center justify-center">
      <AuthHeader icon={<IoKeyOutline />} badgeText="Security Verification" title="Reset Your Password" subTitle="Enter your 6-digit OTP code and choose a new secure
       password for your vault."/>
       <form onSubmit={formik.handleSubmit} className=" w-full bg-bg-auth-card border border-border-auth-card shadow-auth-card p-auth-card-32-8 rounded-auth-card flex flex-col gap-4">
        <Input leftIcon={<MdOutlineMail />} rightAction={<Link className="text-text-auth-email-verify flex items-center gap-0.5" to="/forgetpassword"> <GoShieldCheck />Verified Email</Link>}  placeholder="alex@example.com" type="email" name="email" value={formik.values.email} onChange={formik.handleChange}/>
         <Input label="new password" leftIcon={<RxLockClosed />} rightIcon={<IoEyeOutline />} placeholder="At least 8 characters" type="password" name="password" value={formik.values.password} onChange={formik.handleChange}/>
        <Input label="confirm new password" leftIcon={<RxLockClosed />} rightIcon={<IoEyeOutline />} placeholder="Repeat your new password" type="password" name="conPassword" value={formik.values.conPassword} onChange={formik.handleChange}/>
       <Button leftIcon={<IoKeyOutline />} className="w-full py-3 text-bg-primary cursor-pointer" type="submit" bg="bg-btn-primary-bg" borderColor="border-border-auth-btn-link" shadow="shadow-btn-auth">
      Reset Password</Button>
      <p className="flex items-center justify-center mt-4 text-caption leading-4 tracking-normal">
          <span className=" font-normal text-text-secondary">Remember your credentials?</span>
          <Link to="/login" className="flex items-center justify-center font-semibold text-text-primary ml-1">Sign In <FaArrowRightLong className="ml-1"/></Link>
        </p>       
       </form>

      
    </div>
  )
}
