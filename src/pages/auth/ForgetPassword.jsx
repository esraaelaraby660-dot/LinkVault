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
export default function ForgetPassword() {
  const navigate= useNavigate();
  const formik= useFormik({
    initialValues:{email:""},
    onSubmit: (values)=>{
      console.log("values",values);
      navigate("/resetpassword");
    }
  });
  return (
    <div className=" flex flex-col gap-6 items-center justify-center">
       <AuthHeader icon={<IoKeyOutline />} badgeText="Password Recovery" title="Reset your password" subTitle="Forgot your password? Enter your email address and we will
        send you a 6-digit verification code to reset it."/>
         <form onSubmit={formik.handleSubmit} className=" w-full bg-bg-auth-card border border-border-auth-card shadow-auth-card p-auth-card-32-8 rounded-auth-card flex flex-col gap-4">
        <Input label="registered email " leftIcon={<MdOutlineMail />} placeholder="you@domain.com" type="email" name="email" value={formik.values.email} onChange={formik.handleChange}/>
        <Button leftIcon={<FiSend />} rightIcon={<FaArrowRightLong className="ml-1" />} className="w-full py-3 text-bg-primary cursor-pointer" type="submit" bg="bg-btn-primary-bg" borderColor="border-border-auth-btn-link" shadow="shadow-btn-auth">Send Verification Code</Button>
         <p className=" font-semibold leading-4 tracking-normal text-center text-text-secondary text-caption"><Link to="/login" className="flex items-center justify-center gap-1.5"><FaArrowLeftLong /><span>Back to Sign In</span></Link></p>
         </form>
       
    </div>
  )
}
