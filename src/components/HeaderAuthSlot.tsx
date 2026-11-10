import Link from "next/link";
import { auth, signOut } from "@/lib/auth";
import { UserIcon } from "@/components/icons/NavIcons";

export async function HeaderAuthSlot() {
  const session = await auth();
  const isUser = session?.user?.type === "user";

  if (isUser) {
    return (
      <>
        <Link
          href="/my"
          className="hidden shrink-0 rounded-md border border-white/25 px-3 py-1.5 hover:bg-white/10 sm:block"
        >
          마이페이지
        </Link>
        <form
          action={async () => {
            "use server";
            await signOut({ redirectTo: "/" });
          }}
          className="shrink-0"
        >
          <button type="submit" className="whitespace-nowrap text-white/70 hover:underline">
            로그아웃
          </button>
        </form>
      </>
    );
  }

  return (
    <Link
      href="/login"
      aria-label="로그인"
      className="flex shrink-0 items-center justify-center rounded-full border border-white/25 p-1.5 hover:bg-white/10"
    >
      <UserIcon className="h-4 w-4 text-white sm:h-5 sm:w-5" />
    </Link>
  );
}
