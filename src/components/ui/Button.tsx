import React from "react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  fullWidth?: boolean;
  variant?: "primary" | "secondary" | "danger";
  loading?: boolean;
  icon?: React.ReactNode;
  iconRight?: React.ReactNode;
  rounded?: boolean;
}

const variantClasses = {
  primary: "bg-[#afe8cf] hover:bg-[#91d6b6] text-[#121715]",
  secondary: "bg-[#d9e4ff] hover:bg-[#c2d4ff] text-[#1f2a52]",
  danger: "bg-red-100 hover:bg-red-200 text-red-700",
};

const Button: React.FC<ButtonProps> = ({
  children,
  className = "",
  fullWidth = true,
  variant = "primary",
  loading = false,
  icon,
  iconRight,
  rounded = true,
  disabled,
  ...props
}) => {
  const baseClasses =
    "inline-flex items-center justify-center gap-2 font-semibold py-3 px-4 shadow-md transition-all focus:outline-none";

  const sizeClass = fullWidth ? "w-full" : "w-fit";
  const roundClass = rounded ? "rounded-full" : "rounded-lg";
  const variantClass = variantClasses[variant];

  return (
    <button
      type="submit"
      className={`${baseClasses} ${sizeClass} ${roundClass} ${variantClass} ${className}`}
      disabled={disabled || loading}
      {...props}
    >
      {loading && (
        <span className="w-5 h-5 border-2 border-current border-t-transparent rounded-full animate-spin" />
      )}
      {!loading && icon && <span>{icon}</span>}
      <span>{children}</span>
      {!loading && iconRight && <span>{iconRight}</span>}
    </button>
  );
};

export default Button;
