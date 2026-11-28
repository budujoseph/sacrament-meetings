'use client';

import { useActionState } from "react";
import { authenticate } from '@/app/lib/actions'

export function LoginForm() {
    const [errorMessage, formAction, isPending] = useActionState(
        authenticate,
        undefined,
    );

    return (
        <form action={formAction} className="space-y-5">
            <div className="space-y-2">
                <label htmlFor="email" className="block text-sm font-semibold text-blue-900">Email</label>
                <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    className="w-full rounded-lg border border-blue-200 bg-blue-50/50 px-4 py-3 text-blue-950 placeholder-blue-400 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                    placeholder="you@gmail.com"
                />
            </div>
            <div className="space-y-2">
                <label htmlFor="password" className="block text-sm font-semibold text-blue-900">Password</label>
                <input
                    id="password"
                    name="password"
                    type="password"
                    minLength={6}
                    required
                    className="w-full rounded-lg border border-blue-200 bg-blue-50/50 px-4 py-3 text-blue-950 placeholder-blue-400 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                />
            </div>
            <button
                aria-disabled={isPending}
                type="submit"
                className="w-full rounded-lg bg-blue-700 px-6 py-3 font-semibold text-white shadow-md transition hover:bg-blue-800 hover:shadow-lg active:scale-[0.98] focus:outline-none focus:ring-4 focus:ring-blue-300 disabled:cursor-not-allowed disabled:opacity-60"
            >
                
                
                {isPending ? 'Signing in ...' : 'Sign in'}
            </button>
            {errorMessage && <p role="alert" className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">{errorMessage}</p>}
        </form>
    );
}
