"use client";
import React from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import TextField from "@/components/my-components/text.field";
import { Button } from "@/components/my-components/button";
import Link from "next/link";

const SignUpSchema = Yup.object().shape({
  name: Yup.string().required("Name is required"),
  email: Yup.string().email("Invalid email").required("Email is required"),
  password: Yup.string().min(6, "Min 6 characters").required("Password is required"),
  confirmPassword: Yup.string()
    .oneOf([Yup.ref("password")], "Passwords must match")
    .required("Confirm password is required"),
});

const signUpFormFields = [
  { name: "name", label: "Name", type: "text", placeholder: "" },
  { name: "email", label: "Email", type: "email", placeholder: "" },
  { name: "password", label: "Password", type: "password", placeholder: "" },
  { name: "confirmPassword", label: "Confirm Password", type: "password", placeholder: "" },
];

export default function SignUpForm({}: { onSuccess?: (data: any) => void }) {
  const formik = useFormik({
    initialValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
    validationSchema: SignUpSchema,
    onSubmit: (values) => console.log(values),
  });

  return (
    <form onSubmit={formik.handleSubmit}>
      <div className="space-y-5">
        {signUpFormFields.map((field) => (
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
                ? (formik.errors[field.name as keyof typeof formik.errors] as string | undefined)
                : undefined
            }
          />
        ))}
      </div>

      <div className="space-y-6 mt-6">
        <Button type="submit" loading={formik.isSubmitting} className="w-full">
          Sign Up
        </Button>

        <div className="text-center text-sm text-slate-600">
          <p>
            Already have an account?{" "}
            <Link href="/signin" className="text-sky-600 hover:underline">
              Sign In
            </Link>
          </p>
        </div>
      </div>
    </form>
  );
}
