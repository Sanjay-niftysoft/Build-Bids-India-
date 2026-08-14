import { forwardRef } from "react";

const VARIANTS = {
  primary:
    "bg-brick text-white hover:bg-brick-600 shadow-[0_10px_25px_rgba(241,112,26,0.35)]",
  navy: "bg-navy text-white hover:bg-navy-600",
  outline:
    "bg-white text-navy border border-brick/60 hover:bg-brick-50",
};

/**
 * Shared Button used across the site.
 * variant: "primary" | "navy" | "outline"
 * icon: optional lucide-react icon component
 * iconPosition: "left" | "right"
 */
const Button = forwardRef(
  (
    {
      children,
      variant = "primary",
      icon: Icon,
      iconPosition = "right",
      className = "",
      ...props
    },
    ref
  ) => {
    return (
      <button
        ref={ref}
        className={`inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-semibold transition-all duration-200 active:scale-[0.98] ${VARIANTS[variant]} ${className}`}
        {...props}
      >
        {Icon && iconPosition === "left" && <Icon size={18} />}
        {children}
        {Icon && iconPosition === "right" && <Icon size={18} />}
      </button>
    );
  }
);

Button.displayName = "Button";
export default Button;
