import { createProtectedRoute } from "@/lib/permissions";
import { db, user, UserRole } from "@/db";
import { eq, and, ilike } from "drizzle-orm";
import { NextRequest } from "next/server";
import { generateId } from "better-auth";

// Get all users (admin only)
export const GET = createProtectedRoute(
  async (request: NextRequest, currentUser) => {
    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get("page") || "1");
    const limit = parseInt(searchParams.get("limit") || "10");
    const search = searchParams.get("search") || "";
    const roleFilter = searchParams.get("role") as UserRole | undefined;
    const isActiveFilter = searchParams.get("isActive");

    const offset = (page - 1) * limit;

    // Build query conditions
    const conditions = [];
    
    if (search) {
      conditions.push(
        ilike(user.name, `%${search}%`)
      );
    }
    
    if (roleFilter) {
      conditions.push(eq(user.role, roleFilter));
    }
    
    if (isActiveFilter !== null && isActiveFilter !== undefined) {
      conditions.push(eq(user.isActive, isActiveFilter === "true"));
    }

    const whereClause = conditions.length > 0 ? and(...conditions) : undefined;

    // Get total count
    const totalCount = await db
      .select({ count: db.raw.sql`count(*)` })
      .from(user)
      .where(whereClause);

    // Get users with pagination
    const users = await db
      .select({
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        isActive: user.isActive,
        emailVerified: user.emailVerified,
        createdAt: user.createdAt,
        updatedAt: user.updatedAt,
      })
      .from(user)
      .where(whereClause)
      .limit(limit)
      .offset(offset)
      .orderBy(user.createdAt);

    return new Response(
      JSON.stringify({
        users,
        pagination: {
          page,
          limit,
          total: parseInt(totalCount[0]?.count || "0"),
          pages: Math.ceil(parseInt(totalCount[0]?.count || "0") / limit),
        },
      }),
      {
        headers: { "Content-Type": "application/json" },
      }
    );
  },
  {
    requiredRoles: ["admin"],
    requiredPermissions: ["manage:users"],
    return401: true,
  }
);

// Create new user (admin only)
export const POST = createProtectedRoute(
  async (request: NextRequest, currentUser) => {
    try {
      const body = await request.json();
      const { name, email, role, isActive = true } = body;

      // Validate required fields
      if (!name || !email || !role) {
        return new Response(
          JSON.stringify({ error: "Name, email, and role are required" }),
          { status: 400, headers: { "Content-Type": "application/json" } }
        );
      }

      // Validate role
      if (!Object.values(UserRole).includes(role)) {
        return new Response(
          JSON.stringify({ error: "Invalid role" }),
          { status: 400, headers: { "Content-Type": "application/json" } }
        );
      }

      // Check if email already exists
      const existingUser = await db
        .select()
        .from(user)
        .where(eq(user.email, email))
        .limit(1);

      if (existingUser.length > 0) {
        return new Response(
          JSON.stringify({ error: "Email already exists" }),
          { status: 409, headers: { "Content-Type": "application/json" } }
        );
      }

      // Create new user
      const newUserId = generateId();
      const newUser = await db
        .insert(user)
        .values({
          id: newUserId,
          name,
          email,
          role,
          isActive,
          emailVerified: false, // New users need to verify email
          createdAt: new Date(),
          updatedAt: new Date(),
        })
        .returning({
          id: user.id,
          name: user.name,
          email: user.email,
          role: user.role,
          isActive: user.isActive,
          emailVerified: user.emailVerified,
          createdAt: user.createdAt,
        });

      return new Response(
        JSON.stringify({ user: newUser[0] }),
        { 
          status: 201,
          headers: { "Content-Type": "application/json" }
        }
      );
    } catch (error) {
      console.error("Error creating user:", error);
      return new Response(
        JSON.stringify({ error: "Failed to create user" }),
        { status: 500, headers: { "Content-Type": "application/json" } }
      );
    }
  },
  {
    requiredRoles: ["admin"],
    requiredPermissions: ["manage:users"],
    return401: true,
  }
);