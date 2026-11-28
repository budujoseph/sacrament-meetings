import { sql } from './db';

export type User = {
    id: string,
    name: string | null,
    email: string,
    passwordHash: string
}

export async function getUserByEmail(
    email: string
): Promise<User | null> {
    const rows  = await sql`
        SELECT id::TEXT as id, 
            name, 
            email, 
            password AS "passwordHash"
        FROM users
        WHERE email = ${email}
        LIMIT 1
    `;

    const user = rows[0]

    if (!user) return null;

    return {
        id: String(user.id),
        name: user.name,
        email: user.email,
        passwordHash: user.passwordHash
    };
}