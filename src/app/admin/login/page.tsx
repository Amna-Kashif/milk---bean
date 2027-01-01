import { redirect } from "next/navigation";
import LoginForm from "@/components/admin/LoginForm";
import Logo from "@/components/brand/Logo";
import { adminConfigured, isAdmin } from "@/lib/admin-auth";

export const dynamic = "force-dynamic";

export default async function AdminLogin() {
  if (await isAdmin()) redirect("/admin");
  return (
    <div className="grid min-h-screen place-items-center px-5">
      <div className="w-full max-w-sm rounded-[2rem] border border-latte/60 bg-milk p-8 shadow-[0_30px_60px_-40px_rgba(56,36,25,0.35)]">
        <div className="flex justify-center"><Logo /></div>
        <h1 className="mt-8 text-center font-serif text-2xl text-espresso">Admin sign in</h1>
        {adminConfigured() ? <LoginForm /> : (
          <p className="mt-6 rounded-xl bg-oat p-4 text-sm text-mocha">Admin is not configured. Set ADMIN_EMAIL, ADMIN_PASSWORD_HASH and ADMIN_SESSION_SECRET in your environment.</p>
        )}
      </div>
    </div>
  );
}
