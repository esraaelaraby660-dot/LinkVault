
import * as Yup from "yup";

const passwordSchema= Yup.string().min(8,"Password must be at least 8 characters")
.matches(/[A-Z]/,"Password must include at least one uppercase letter")
.matches(/[a-z]/,"Password must include at least one lowercase letter")
.matches(/\d/, "Password must include at least one number")
.matches(/[@$!%*?&]/,"Password must contain at least one special character (@$!%*?&)")
.required("Password is required");

const emailSchema= Yup.string()
.trim()
.lowercase()
.email("Please enter a valid email address.")
.required("Email is required.");

const digitsSchema = Yup.array()
  .of(
    Yup.string()
      .matches(/^\d$/, "Each digit must be a single number (0-9).")
      .required("Digit is required.")
  )
  .length(4, "Verification code must be 4 digits.")
  .required("Verification code is required.");

export const registerSchema= Yup.object({
    name: Yup.string()
    .trim()
    .min(3,"Name must be at least 3 characters.")
    .required("Name is required."),
    email: emailSchema,
    password: passwordSchema,
    confirmPassword: Yup.string()
    .oneOf([Yup.ref("password"),null],"Passwords must match")
    .required("Confirm Password is required"),
    agree: Yup.boolean().oneOf([true],"You must agree to the terms and policy"),
});

export const resetPasswordSchema = Yup.object({
    email: emailSchema,
    newPassword: passwordSchema,
    confirmNewPassword: Yup.string()
    .oneOf([Yup.ref("newPassword"),null],"Passwords must match")
    .required( "New Confirm Password is required")
});

export const loginSchema= Yup.object({
    email: emailSchema,
    password: Yup.string().required("Password is required"),
    rememberMe: Yup.boolean().default(false),
});

export const forgetPasswordSchema= Yup.object({
    email: emailSchema
});

export const OTPSchema= Yup.object({
email: emailSchema,
digits: digitsSchema
});