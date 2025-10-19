import AuthGraphic from "./component/AuthLeftGraphic";

export const metadata = {
  title: "Auth — Merge",
};

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <section className="min-h-screen bg-white text-slate-900 flex items-center justify-center">
      <div className="min-h-screen w-full grid md:grid-cols-2">
        <div className="hidden md:flex items-center justify-center bg-gray-100 relative">
          <div id="auth-left-root" className="w-full h-full">
            <AuthGraphic />
          </div>
        </div>

        <div className="flex items-center justify-center px-4 sm:px-8">
          <div className="w-full max-w-md px-8 py-12">{children}</div>
        </div>
      </div>
    </section>
  );
}
