import { BsStars } from "react-icons/bs";
import { FiUser } from "react-icons/fi";
import AuthHeader from '../../components/ui/AuthHeader';
import Input from '../../components/ui/Input';
import { MdOutlineMail } from "react-icons/md";
import { RxLockClosed } from "react-icons/rx";
import { IoEyeOutline } from "react-icons/io5";
import Button from './../../components/ui/Button';
import { FiUserPlus } from "react-icons/fi";
import { VscGithubInverted } from "react-icons/vsc";
import { FcGoogle } from "react-icons/fc";
import { Link, useNavigate } from "react-router-dom";
import { FaArrowRightLong } from "react-icons/fa6";
import { useFormik } from "formik";
export default function Register() {
  const navigate= useNavigate();
  const formik = useFormik({
    initialValues:{ fullname:"", email:"", password: "", conPassword: "", agree: false},
    onSubmit: (values)=>{
    console.log("values",values);
     navigate("/login");
    }

  });
  return (
    <div className=" flex flex-col gap-6 items-center justify-center">
      <AuthHeader icon={<BsStars />} badgeText="Free Vault Account" title="Create your account" subTitle="Join LinkVault to store, tag, and organize all your essential
       bookmarks in one secure vault."/>
      <form onSubmit={formik.handleSubmit} className=" w-full bg-bg-auth-card border border-border-auth-card shadow-auth-card p-auth-card-32-8 rounded-auth-card flex flex-col gap-4">
        <Input label="full name" leftIcon={<FiUser />} placeholder="Sarah Connor" type="text" name="fullname" value={formik.values.fullname} onChange={formik.handleChange}/>
        <Input label="email address" leftIcon={<MdOutlineMail />} placeholder="you@domain.com" type="email" name="email" value={formik.values.email} onChange={formik.handleChange}/>
        <Input label="password" leftIcon={<RxLockClosed />} rightIcon={<IoEyeOutline />} placeholder="At least 8 characters" type="password" name="password" value={formik.values.password} onChange={formik.handleChange}/>
        <Input label="confirm password" leftIcon={<RxLockClosed />} rightIcon={<IoEyeOutline />} placeholder="Repeat your password" type="password" name="conPassword" value={formik.values.conPassword} onChange={formik.handleChange}/>
        <Input label="I agree to LinkVault's Terms of Service and Privacy Policy." type="checkbox" name="agree" value={formik.values.agree} onChange={formik.handleChange}/>
        <Button leftIcon={<FiUserPlus />} className="w-full py-3 text-bg-primary cursor-pointer" type="submit" bg="bg-btn-primary-bg" borderColor="border-border-auth-btn-link" shadow="shadow-btn-auth">Create Account</Button>
        <div className="flex items-center gap-3 mt-2">
          <div className="h-px flex-1 bg-border-auth-card"/>
          <span className="text-text-title text-caption font-normal leading-4 tracking-normal uppercase">or sign up with</span>
          <div className="h-px flex-1 bg-border-auth-card"/>

        </div>
        <div className="mt-2 flex items-center  gap-3 w-full">
          <Button leftIcon={<FcGoogle />} className="text-text-auth-btn-link w-1/2 py-auth-btn-link-9-8" bg="bg-bg-auth-btn-link" borderColor="border-border-auth-btn-link" text="text-text-auth-btn-link">Google</Button>
        
          <Button leftIcon={<VscGithubInverted />} className="text-text-auth-btn-link w-1/2 py-auth-btn-link-9-8" bg="bg-bg-auth-btn-link" borderColor="border-border-auth-btn-link">GitHub</Button>

        </div>
        <div>
          <p className="flex items-center justify-center mt-4 text-caption leading-4 tracking-normal">
            <span className=" font-normal text-text-secondary">Already have an account?</span>
            <Link to="/login" className="flex items-center justify-center font-semibold text-text-primary ml-1">Sign In <FaArrowRightLong className="ml-1"/></Link>
          </p>

        </div>
       
      </form>
      
    </div>
  )
}
