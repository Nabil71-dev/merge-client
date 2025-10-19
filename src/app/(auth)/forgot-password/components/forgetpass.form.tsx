"use client";
import React from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import TextField from "@/components/my-components/text.field";
import { Button } from "@/components/my-components/button";
import Link from "next/link";

const ForgetPassSchema = Yup.object().shape({
  email: Yup.string().email("Invalid email").required("Email is required"),
});

const forgetPassFormFields = [
  { name: "email", label: "Email", type: "email", placeholder: "" },
];

export default function ForgetPassForm({}: { onSuccess?: (data: any) => void }) {
  const formik = useFormik({
    initialValues: {
      email: "",
    },
    validationSchema: ForgetPassSchema,
    onSubmit: (values) => console.log(values),
  });

  return (
    <form onSubmit={formik.handleSubmit}>
      <div className="space-y-5">
        {forgetPassFormFields.map((field) => (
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
          Verify
        </Button>

        <div className="text-center text-sm text-slate-600">
          <p>
            Back to {" "}
            <Link href="/signin" className="text-sky-600 hover:underline">
              Sign In
            </Link>
          </p>
        </div>
      </div>
    </form>
  );
}
