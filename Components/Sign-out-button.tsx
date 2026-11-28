import { signOut } from "@/auth";

export function SignOutButton() {
    return (
        <form
            className="shrink-0"
            action={async () => {
                'use server'
                await signOut({ redirectTo: '/' });
            }}
        >
            <button
                type="submit"
                className="inline-flex shrink-0 whitespace-nowrap rounded-lg bg-amber-400 px-4 py-2 font-semibold text-blue-950 shadow-sm transition-colors hover:bg-amber-300 focus:outline-none focus:ring-4 focus:ring-amber-200"
            >
                Log out
            </button>
        </form>
    );
}