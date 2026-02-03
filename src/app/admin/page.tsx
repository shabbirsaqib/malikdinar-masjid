import { redirect } from "next/navigation";
import { isAdmin } from "@/lib/adminAuth";
import AdminLoginForm from "./AdminLoginForm";

export const metadata = {
  title: "Admin",
  robots: "noindex, nofollow",
};

export default async function AdminLoginPage() {
  const ok = await isAdmin();
  if (ok) redirect("/admin/news");

  return (
    <div className="flex min-h-[60vh] items-center justify-center px-4">
      <div className="w-full max-w-sm rounded-xl border border-gray-200 bg-white p-6 shadow-lg">
        <h1 className="text-center text-lg font-semibold text-gray-900">Admin</h1>
        <p className="mt-2 text-center text-sm text-gray-500">Enter password to continue</p>
        <AdminLoginForm />
      </div>
    </div>
  );
}
