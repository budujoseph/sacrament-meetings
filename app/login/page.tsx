import { LoginForm } from '@/Components/Login-form';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: "Log in",
}

export default function LoginPage() {
    return (
        <main className="flex min-h-screen items-center justify-center bg-blue-50 px-4 py-10">
            <div className="w-full max-w-sm rounded-2xl border border-blue-100 bg-white p-8 shadow-xl">
                <h1 className="mb-6 text-center text-3xl font-bold text-blue-900">Sign In</h1>
                <LoginForm />
            </div>
        </main>
    )
}
