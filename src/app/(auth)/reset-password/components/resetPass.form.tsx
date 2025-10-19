"use client";
import React from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import TextField from "@/components/my-components/text.field";
import { Button } from "@/components/my-components/button";

const ResetPasswordSchema = Yup.object().shape({
  password: Yup.string()
    .min(6, "Min 6 characters")
    .required("Password is required"),
  confirmPassword: Yup.string()
    .oneOf([Yup.ref("password")], "Passwords must match")
    .required("Confirm password is required"),
});

const resetPasswordFields = [
  {
    name: "password",
    label: "New Password",
    type: "password",
    placeholder: "",
  },
  {
    name: "confirmPassword",
    label: "Confirm Password",
    type: "password",
    placeholder: "",
  },
];

interface ResetPasswordFormProps {
  onSubmit?: (values: { password: string; confirmPassword: string }) => void;
  token?: string;
}

export default function ResetPasswordForm({
  onSubmit,
  token,
}: ResetPasswordFormProps) {
  const formik = useFormik({
    initialValues: {
      password: "",
      confirmPassword: "",
    },
    validationSchema: ResetPasswordSchema,
    onSubmit: (values) => {
      if (onSubmit) {
        onSubmit(values);
      } else {
        console.log(values,token);
      }
    },
  });

  return (
    <form onSubmit={formik.handleSubmit}>
      <div className="space-y-5">
        {resetPasswordFields.map((field) => (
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

      <div className="space-y-6 mt-6">
        <Button type="submit" loading={formik.isSubmitting} className="w-full">
          Reset Password
        </Button>
      </div>
    </form>
  );
}
