import Link from "next/link";
import NavLinks from "./NavLinks";
import { auth } from "@/auth";
import { SignOutButton } from "./Sign-out-button";

export default async function Header() {
    const session = await auth();
    const currentDate = new Intl.DateTimeFormat("en-US", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric"
    }).format(new Date());

  return (
      <header className="bg-blue-600 text-white p-4">
          <div className="mx-auto flex w-full max-w-7xl flex-col items-center gap-4 lg:flex-row lg:justify-between">
            <div className="w-full text-center lg:text-left">
                <h1 className="text-2xl font-bold font-playfair-display">Asamankese Ward</h1>
                <p className="text-lg">{ currentDate }</p>
            </div>
            <div className="flex w-full flex-col items-center gap-3 lg:w-auto lg:flex-row">
              <NavLinks isAuthenticated={!!session?.user} />
              {session?.user ? (
                <SignOutButton />
              ) : (
                <Link
                  href="/login"
                  className="inline-flex shrink-0 whitespace-nowrap rounded-lg bg-amber-400 px-4 py-2 font-semibold text-blue-950 shadow-sm transition-colors hover:bg-amber-300 focus:outline-none focus:ring-4 focus:ring-amber-200"
                >
                  Log in
                </Link>
              )}
            </div>
          </div>
         
    </header>
  );
}