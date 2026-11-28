import { auth } from '@/auth'

export async function UserGreeting() {
    const session = await auth()

    if (!session?.user) return null

    return (
        <p className="inline-flex items-center rounded-full border border-blue-200 bg-blue-50 px-4 py-2 text-sm font-medium text-blue-900">
            Welcome, <span className="ml-1 font-semibold text-blue-700">{session.user?.name ?? 'there'}</span>
        </p>
    )
}
