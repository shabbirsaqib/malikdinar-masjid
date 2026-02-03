import { redirect } from "next/navigation";
import Link from "next/link";
import { isAdmin } from "@/lib/adminAuth";
import { getAllNews, formatNewsDate } from "@/data/news";
import AdminNewsForm from "./AdminNewsForm";
import AdminLogoutButton from "../AdminLogoutButton";

export const metadata = {
  title: "Admin — News",
  robots: "noindex, nofollow",
};

export default async function AdminNewsPage() {
  const ok = await isAdmin();
  if (!ok) redirect("/admin");

  const news = getAllNews();

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-2xl font-bold text-gray-900">Latest News (Admin)</h1>
        <div className="flex items-center gap-3">
          <Link
            href="/news"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium text-primary-dark hover:underline"
          >
            View public page →
          </Link>
          <AdminLogoutButton />
        </div>
      </div>

      <AdminNewsForm />

      <section className="mt-10">
        <h2 className="text-lg font-semibold text-gray-900">Current news ({news.length})</h2>
        <ul className="mt-4 space-y-3">
          {news.map((item) => (
            <li
              key={item.id}
              className="rounded-lg border border-gray-200 bg-gray-50 p-4 text-sm"
            >
              <p className="font-medium text-gray-900">{item.title}</p>
              <p className="mt-0.5 text-xs text-gray-500">{formatNewsDate(item.date)} · ID {item.id}</p>
              <p className="mt-1 line-clamp-2 text-gray-600">{item.excerpt}</p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
