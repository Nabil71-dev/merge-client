import ForgetPassForm from "./components/forgetpass.form";


export default function ForgetPassPage() {
  return (
    <div className="flex flex-col">

      <div>
        <h1 className="text-2xl font-semibold mb-2">Forget Password?</h1>
        <p className="text-sm text-slate-500 mb-6">
          Send Us you mail to reset your password
        </p>

        <ForgetPassForm
        //   onSuccess={() => {
        //     // redirect handled by caller; in page-only context you can do a client push if needed
        //     // e.g. useRouter().push('/');
        //   }}
        />
        
      </div>
    </div>
  );
}
