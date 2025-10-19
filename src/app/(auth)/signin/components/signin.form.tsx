"use client";
import React from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import TextField from "@/components/my-components/text.field";
import { Button } from "@/components/my-components/button";
import LoginAuthProviders from "./loginAuth.providers";
import Link from "next/link";

const SignInSchema = Yup.object().shape({
  email: Yup.string().email("Invalid email").required("Email required"),
  password: Yup.string().min(6, "Min 6 chars").required("Password required"),
});

const loginFormFields = [
  { name: "email", label: "Email", type: "text", placeholder: "" },
  { name: "password", label: "Password", type: "password", placeholder: "" },
];

export default function SignInForm({}: { onSuccess?: (data: any) => void }) {
  const formik = useFormik({
    initialValues: { email: "", password: "" },
    validationSchema: SignInSchema,
    onSubmit: (values) => console.log(values),
  });

  return (
    <form onSubmit={formik.handleSubmit}>
      <div className="space-y-6">
        {loginFormFields.map((field) => (
          <TextField
            key={field.name}
            name={field.name}
            label={field.label}
            placeholder={field.placeholder}
            type={field.type}
            value={formik.values[field.name as keyof typeof formik.values]}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            error={
              formik.touched[field.name as keyof typeof formik.touched]
                ? (formik.errors[field.name as keyof typeof formik.errors] as
                    | string
                    | undefined)
                : undefined
            }
          />
        ))}
      </div>

      <div className="mt-2 flex items-center justify-end text-sm">
        <Link
          href="/forgot-password"
          className="text-sm text-sky-600 hover:underline"
        >
          Forgot Password?
        </Link>
      </div>
      <div className="space-y-6">
        <Button
          type="submit"
          loading={formik.isSubmitting}
          className="mt-4 w-full"
        >
          Sign In
        </Button>

        <div className="flex items-center gap-3 text-sm text-slate-400">
          <hr className="flex-1" />
          <div>OR</div>
          <hr className="flex-1" />
        </div>

        <LoginAuthProviders />

        <div className="text-center text-sm text-slate-600">
          <p>
            Don't have an account?{"  "}{" "}
            <Link href="/signup" className="text-sky-600 hover:underline">
              Sign Up
            </Link>
          </p>
        </div>
      </div>
    </form>
  );
}
