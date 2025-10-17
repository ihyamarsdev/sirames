import { createAuthClient } from "better-auth/react";

export const authClient = createAuthClient({
    baseURL: process.env.NEXT_PUBLIC_BETTER_AUTH_URL || "http://localhost:3000",
});

export const {
    signIn,
    signUp,
    signOut,
    useSession,
    getSession,
} = authClient;

// Type definitions for our extended user model
declare module "better-auth/types" {
    interface User {
        role?: string;
        isActive?: boolean;
    }
    
    interface Session {
        user: User;
    }
}