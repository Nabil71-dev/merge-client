import React from "react";

type Variant = "primary" | "secondary" | "outline" | "ghost" | "danger";
type Size = "sm" | "md" | "lg";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  loading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  className?: string;
}

/** simple classname combiner (replace with your project's `cn` util if you have one) */
const cn = (...parts: Array<string | false | null | undefined>) => parts.filter(Boolean).join(" ");

const VARIANT_STYLES: Record<Variant, string> = {
  primary: "bg-sky-700 hover:bg-sky-800 text-white border-transparent",
  secondary: "bg-slate-700 hover:bg-slate-800 text-white border-transparent",
  outline: "bg-white border border-slate-200 hover:bg-slate-50 text-slate-900",
  ghost: "bg-transparent hover:bg-slate-100 text-slate-900",
  danger: "bg-red-600 hover:bg-red-700 text-white border-transparent",
};

const SIZE_STYLES: Record<Size, string> = {
  sm: "text-sm px-3 py-1.5",
  md: "text-sm px-4 py-2",
  lg: "text-base px-5 py-3",
};

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  {
    children,
    variant = "primary",
    size = "md",
    loading = false,
    leftIcon,
    rightIcon,
    disabled,
    className,
    type = "button",
    ...rest
  },
  ref
) {
  const isDisabled = disabled || loading;

  return (
    <button
      ref={ref}
      type={type}
      disabled={isDisabled}
      aria-disabled={isDisabled}
      className={cn(
        "inline-flex items-center justify-center rounded-md font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-sky-300",
        isDisabled ? "opacity-60 cursor-not-allowed" : "cursor-pointer",
        "border",
        VARIANT_STYLES[variant],
        SIZE_STYLES[size],
        className ?? ""
      )}
      {...rest}
    >
      {leftIcon ? <span className="mr-2 inline-flex items-center">{leftIcon}</span> : null}

      {loading ? (
        <span className="inline-flex items-center gap-2">
          <svg className="animate-spin h-4 w-4 text-current" viewBox="0 0 24 24" fill="none" aria-hidden>
            <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" className="opacity-25" />
            <path fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" className="opacity-75" />
          </svg>
          <span className="sr-only">Loading</span>
        </span>
      ) : (
        <span className="inline-flex items-center">{children}</span>
      )}

      {rightIcon ? <span className="ml-2 inline-flex items-center">{rightIcon}</span> : null}
    </button>
  );
});

Button.displayName = "Button";

export default Button;
