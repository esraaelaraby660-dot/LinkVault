import { useState } from "react";
import { IoEyeOutline, IoEyeOffOutline } from "react-icons/io5";

export default function Input({
  value,
  label,
  type,
  placeholder,
  leftIcon,
  rightAction,
  name,
  onChange,
  onBlur,
  labelAction,
  id,
  readOnly,
  className = "",
}) {
  const inputId = id || name;
  const [showPassword, setShowPassword] = useState(false);
  const isPassword = type === "password";
  const resolvedType = isPassword && showPassword ? "text" : type;
  if (type === "checkbox") {
    return (
      <div className={`flex items-center gap-2.5 ${className}`}>
        <input
          type="checkbox"
          id={inputId}
          placeholder={placeholder}
          checked={value}
          onChange={onChange}
          name={name}
        />
        <label
          className="text-text-secondary text-caption leading-4.5 tracking-normal"
          htmlFor={inputId}
        >
          {label}
        </label>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <div className="flex items-center justify-between">
          <label
            className="text-text-label-auth uppercase font-semibold text-caption leading-4 tracking-label-0-6"
            htmlFor={inputId}
          >
            {label}
          </label>
          {labelAction && (
            <div className="leading-4 tracking-normal font-semibold text-text-auth-badge">
              {labelAction}
            </div>
          )}
        </div>
      )}

      <div className="bg-bg-input-auth border border-border-input-auth flex items-start gap-2 py-auth-input-11-6 px-auth-input-12-8 rounded-pages ">
        {leftIcon && (
          <span className="w-4 h-4 text-text-secondary">{leftIcon}</span>
        )}

        <input
          className={`placeholder:text-placeholder-input-auth  w-full font-normal text-body text-text-primary leading-100 tracking-normal ${className}`}
          type={resolvedType}
          value={value}
          id={inputId}
          placeholder={placeholder}
          name={name}
          onChange={onChange}
          onBlur={onBlur}
          readOnly={readOnly}
        />
        {isPassword && (
          <button type="button" onClick={() => setShowPassword(!showPassword)}>
            {showPassword ? <IoEyeOutline /> : <IoEyeOffOutline />}
          </button>
        )}
        {rightAction && (
          <div className="shrink-0 flex items-center leading-4 tracking-normal font-semibold ">
            {rightAction}
          </div>
        )}
      </div>
    </div>
  );
}
