import SignInForm from "./components/signin.form";


export default function SignInPage() {
  return (
    
    <div className="flex flex-col">

      <div>
        <h1 className="text-2xl font-semibold mb-2">Welcome Back</h1>
        <p className="text-sm text-slate-500 mb-6">
          Sign in to your Merge account
        </p>

        <SignInForm
        //   onSuccess={() => {
        //     // redirect handled by caller; in page-only context you can do a client push if needed
        //     // e.g. useRouter().push('/');
        //   }}
        />
        
      </div>
    </div>
  );
}
