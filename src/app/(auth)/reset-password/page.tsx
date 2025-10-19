"use client";
import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import ResetPasswordForm from "./components/resetPass.form";

export default function ResetPasswordPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const token = searchParams.get("token");
  const [valid, setValid] = useState(false);

  useEffect(() => {
    if (!token) {
      router.replace("/signin");
      return;
    }

    fetch(`/api/verify-reset-token?token=${token}`)
      .then((res) => res.ok && setValid(true))
      .catch(() => router.replace("/signin"));
  }, [token, router]);

  if (!valid) return null;

  return (
    <div className="flex flex-col">
      <div>
        <h1 className="text-2xl font-semibold mb-2">Reset Password</h1>
        <p className="text-sm text-slate-500 mb-6">
          Let's setup your new password
        </p>

        <ResetPasswordForm
        //   token={token}
        //   onSuccess={() => {
        //     // e.g. useRouter().push('/');
        //   }}
        />
      </div>
    </div>
  );
}
