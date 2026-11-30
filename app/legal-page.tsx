import Link from "next/link";

// Shared frame for the public 개인정보처리방침 and 서비스 약관 pages, which
// Google's OAuth consent screen links to.
export function LegalPage({
  title,
  updated,
  children,
}: {
  title: string;
  updated: string;
  children: React.ReactNode;
}) {
  return (
    <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col gap-8 px-6 py-16">
      <div className="flex flex-col gap-2">
        <Link href="/" className="text-sm text-zinc-500 hover:underline dark:text-zinc-400">
          ← 코디 추천
        </Link>
        <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
        <p className="text-sm text-zinc-500 dark:text-zinc-400">시행일: {updated}</p>
      </div>
      <div className="flex flex-col gap-6 leading-7 text-zinc-700 dark:text-zinc-300 [&_h2]:mb-2 [&_h2]:text-lg [&_h2]:font-semibold [&_h2]:text-zinc-900 dark:[&_h2]:text-zinc-100 [&_li]:ml-5 [&_ul]:list-disc">
        {children}
      </div>
    </main>
  );
}

export const CONTACT_EMAIL = "hwangjiin0709@gmail.com";
