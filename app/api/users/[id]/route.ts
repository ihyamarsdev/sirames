import { createProtectedRoute } from "@/lib/permissions";
import { db, user, UserRole } from "@/db";
import { eq } from "drizzle-orm";
import { NextRequest } from "next/server";

// Get single user
export const GET = createProtectedRoute(
  async (request: NextRequest, currentUser, { params }: { params: { id: string } }) => {
    const userId = params.id;

    const foundUser = await db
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
      .where(eq(user.id, userId))
      .limit(1);

    if (foundUser.length === 0) {
      return new Response(
        JSON.stringify({ error: "User not found" }),
        { status: 404, headers: { "Content-Type": "application/json" } }
      );
    }

    return new Response(
      JSON.stringify({ user: foundUser[0] }),
      { headers: { "Content-Type": "application/json" } }
    );
  },
  {
    requiredRoles: ["admin"],
    requiredPermissions: ["manage:users"],
    return401: true,
  }
);

// Update user
export const PUT = createProtectedRoute(
  async (request: NextRequest, currentUser, { params }: { params: { id: string } }) => {
    try {
      const userId = params.id;
      const body = await request.json();
      const { name, email, role, isActive } = body;

      // Validate role if provided
      if (role && !Object.values(UserRole).includes(role)) {
        return new Response(
          JSON.stringify({ error: "Invalid role" }),
          { status: 400, headers: { "Content-Type": "application/json" } }
        );
      }

      // Check if user exists
      const existingUser = await db
        .select()
        .from(user)
        .where(eq(user.id, userId))
        .limit(1);

      if (existingUser.length === 0) {
        return new Response(
          JSON.stringify({ error: "User not found" }),
          { status: 404, headers: { "Content-Type": "application/json" } }
        );
      }

      // Check email uniqueness if email is being changed
      if (email && email !== existingUser[0].email) {
        const emailCheck = await db
          .select()
          .from(user)
          .where(eq(user.email, email))
          .limit(1);

        if (emailCheck.length > 0) {
          return new Response(
            JSON.stringify({ error: "Email already exists" }),
            { status: 409, headers: { "Content-Type": "application/json" } }
          );
        }
      }

      // Update user
      const updatedUser = await db
        .update(user)
        .set({
          ...(name && { name }),
          ...(email && { email }),
          ...(role && { role }),
          ...(isActive !== undefined && { isActive }),
          updatedAt: new Date(),
        })
        .where(eq(user.id, userId))
        .returning({
          id: user.id,
          name: user.name,
          email: user.email,
          role: user.role,
          isActive: user.isActive,
          emailVerified: user.emailVerified,
          createdAt: user.createdAt,
          updatedAt: user.updatedAt,
        });

      return new Response(
        JSON.stringify({ user: updatedUser[0] }),
        { headers: { "Content-Type": "application/json" } }
      );
    } catch (error) {
      console.error("Error updating user:", error);
      return new Response(
        JSON.stringify({ error: "Failed to update user" }),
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

// Delete user (soft delete by setting isActive to false)
export const DELETE = createProtectedRoute(
  async (request: NextRequest, currentUser, { params }: { params: { id: string } }) => {
    try {
      const userId = params.id;

      // Prevent self-deletion
      if (userId === currentUser.id) {
        return new Response(
          JSON.stringify({ error: "Cannot delete your own account" }),
          { status: 400, headers: { "Content-Type": "application/json" } }
        );
      }

      // Check if user exists
      const existingUser = await db
        .select()
        .from(user)
        .where(eq(user.id, userId))
        .limit(1);

      if (existingUser.length === 0) {
        return new Response(
          JSON.stringify({ error: "User not found" }),
          { status: 404, headers: { "Content-Type": "application/json" } }
        );
      }

      // Soft delete by setting isActive to false
      await db
        .update(user)
        .set({
          isActive: false,
          updatedAt: new Date(),
        })
        .where(eq(user.id, userId));

      return new Response(
        JSON.stringify({ message: "User deactivated successfully" }),
        { headers: { "Content-Type": "application/json" } }
      );
    } catch (error) {
      console.error("Error deactivating user:", error);
      return new Response(
        JSON.stringify({ error: "Failed to deactivate user" }),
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