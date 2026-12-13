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
          className="hidden shrink-0 hover:text-point-700 hover:underline sm:block"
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
          <button type="submit" className="whitespace-nowrap hover:text-point-700 hover:underline">
            로그아웃
          </button>
        </form>
      </>
    );
  }

  return (
    <Link href="/login" className="flex shrink-0 items-center gap-1 hover:text-point-700">
      <UserIcon className="h-4 w-4" />
      로그인
    </Link>
  );
}
