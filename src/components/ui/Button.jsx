export default function Button({
  children,
  type = "button",
  leftIcon,
  rightIcon,
  bg,
  text,
  disabled = false,
  borderColor,
  shadow,
  className = "",
}) {
  const resolvedShadow =
    shadow ?? (type === "submit" ? "shadow-btn-auth" : "shadow-none");
  return (
    <button
      className={`flex justify-center items-center text-center gap-2 border rounded-pages
         ${borderColor} ${bg} ${text} ${resolvedShadow}  ${className}`}
      type={type}
      disabled={disabled}
    >
      {leftIcon && <span>{leftIcon}</span>}
      <span>{children}</span>
      {rightIcon && <span>{rightIcon}</span>}
    </button>
  );
}
