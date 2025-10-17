import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { db, user, session, account, verification, userRoleEnum } from "@/db";

export const auth = betterAuth({
    database: drizzleAdapter(db, {
        provider: "pg",
        schema: {
            user: user,
            account: account,
            session: session,
            verification: verification,
        }
    }),
    emailAndPassword: {
        enabled: true,
    },
    session: {
        expiresIn: 60 * 60 * 24 * 7, // 7 days
        updateAge: 60 * 60 * 24, // 1 day
        cookieCache: {
            enabled: true,
            maxAge: 5 * 60, // 5 minutes
        },
    },
    account: {
        accountLinking: {
            enabled: true,
            trustedProviders: ['google', 'github'],
        },
    },
    user: {
        additionalFields: {
            role: {
                type: "string",
                required: false,
                defaultValue: "sales",
                input: false,
            },
            isActive: {
                type: "boolean",
                required: false,
                defaultValue: true,
                input: false,
            },
        },
    },
    authRoutes: {
        signIn: "/sign-in",
        signUp: "/sign-up",
        signOut: "/sign-out",
    },
    callbacks: {
        signIn: async ({ user, account }) => {
            if (!user.email) {
                return false;
            }
            
            // Auto-assign default role for new users if not set
            if (!user.role) {
                user.role = "sales";
            }
            
            return true;
        },
        session: async ({ session, user }) => {
            if (session?.user && user) {
                session.user.role = user.role;
                session.user.isActive = user.isActive;
            }
            return session;
        },
    },
});