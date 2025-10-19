import SignUpForm from "./components/signup.form";


export default function SignInPage() {
  return (
    <div className="flex flex-col">

      <div>
        <h1 className="text-2xl font-semibold mb-2">Welcome to Devs world</h1>
        <p className="text-sm text-slate-500 mb-6">
          Create your first Merge account
        </p>

        <SignUpForm
        //   onSuccess={() => {
        //     // redirect handled by caller; in page-only context you can do a client push if needed
        //     // e.g. useRouter().push('/');
        //   }}
        />
        
      </div>
    </div>
  );
}
