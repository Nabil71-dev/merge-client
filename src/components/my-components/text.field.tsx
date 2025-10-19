"use client";
import React, { forwardRef } from "react";

interface TextFieldProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size"> {
  label: string;
  error?: string;
  helperText?: string;
}

const TextField = forwardRef<HTMLInputElement, TextFieldProps>(
  ({ label, error, helperText, className = "", type = "text", ...props }, ref) => {
    const id = props.id ?? props.name;

    return (
      <div className={`w-full ${className}`}>
        <div
          className={`relative border rounded-md px-3 pt-3 pb-2 transition-all
          ${error ? "border-red-500" : "border-slate-300 dark:border-slate-700"}
          focus-within:border-sky-600 dark:focus-within:border-sky-500
          bg-white dark:bg-slate-900`}
        >
          <input
            id={id}
            ref={ref}
            type={type}
            placeholder=" "
            className={`peer w-full bg-transparent text-sm text-slate-900 dark:text-slate-100 
            placeholder-transparent outline-none disabled:opacity-50`}
            {...props}
          />

          <label
            htmlFor={id}
            className={`absolute left-2 top-1/2 -translate-y-1/2 text-sm text-slate-500 dark:text-slate-400
              transition-all duration-150 ease-in-out
              peer-placeholder-shown:top-1/2 peer-placeholder-shown:text-sm peer-placeholder-shown:text-slate-500
              peer-focus:-top-0.25 peer-focus:text-xs peer-focus:text-sky-600 dark:peer-focus:text-sky-400
              peer-not-placeholder-shown:-top-2.5 peer-not-placeholder-shown:text-xs peer-not-placeholder-shown:text-sky-600
              bg-white dark:bg-slate-900 px-1`}
          >
            {label}
          </label>
        </div>

        {error ? (
          <p className="mt-1 text-xs text-red-500">{error}</p>
        ) : helperText ? (
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{helperText}</p>
        ) : null}
      </div>
    );
  }
);

TextField.displayName = "TextField";
export default TextField;
