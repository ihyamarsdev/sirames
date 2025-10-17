import { 
    pgTable, 
    text, 
    integer, 
    timestamp, 
    boolean, 
    decimal, 
    jsonb,
    pgEnum,
    primaryKey
} from "drizzle-orm/pg-core";

export const userRoleEnum = pgEnum("user_role", [
    "admin",
    "sales", 
    "academic",
    "implementation",
    "finance"
]);

export const programStatusEnum = pgEnum("program_status", [
    "active",
    "inactive",
    "completed"
]);

export const workflowStatusEnum = pgEnum("workflow_status", [
    "sales_pending",
    "sales_completed",
    "academic_pending", 
    "academic_completed",
    "implementation_pending",
    "implementation_completed",
    "finance_pending",
    "finance_completed",
    "cancelled"
]);

export const scheduleStatusEnum = pgEnum("schedule_status", [
    "scheduled",
    "completed",
    "cancelled",
    "rescheduled"
]);

export const documentTypeEnum = pgEnum("document_type", [
    "certificate",
    "receipt", 
    "invoice"
]);

export const user = pgTable("user", {
    id: text("id").primaryKey(),
    name: text("name").notNull(),
    email: text("email").notNull().unique(),
    emailVerified: boolean("email_verified")
        .$defaultFn(() => false)
        .notNull(),
    image: text("image"),
    role: userRoleEnum("role").notNull().default("sales"),
    isActive: boolean("is_active").notNull().default(true),
    createdAt: timestamp("created_at")
        .$defaultFn(() => new Date())
        .notNull(),
    updatedAt: timestamp("updated_at")
        .$defaultFn(() => new Date())
        .notNull(),
});

export const session = pgTable("session", {
    id: text("id").primaryKey(),
    expiresAt: timestamp("expires_at").notNull(),
    token: text("token").notNull().unique(),
    createdAt: timestamp("created_at").notNull(),
    updatedAt: timestamp("updated_at").notNull(),
    ipAddress: text("ip_address"),
    userAgent: text("user_agent"),
    userId: text("user_id")
        .notNull()
        .references(() => user.id, { onDelete: "cascade" }),
});

export const account = pgTable("account", {
    id: text("id").primaryKey(),
    accountId: text("account_id").notNull(),
    providerId: text("provider_id").notNull(),
    userId: text("user_id")
        .notNull()
        .references(() => user.id, { onDelete: "cascade" }),
    accessToken: text("access_token"),
    refreshToken: text("refresh_token"),
    idToken: text("id_token"),
    accessTokenExpiresAt: timestamp("access_token_expires_at"),
    refreshTokenExpiresAt: timestamp("refresh_token_expires_at"),
    scope: text("scope"),
    password: text("password"),
    createdAt: timestamp("created_at").notNull(),
    updatedAt: timestamp("updated_at").notNull(),
});

export const verification = pgTable("verification", {
    id: text("id").primaryKey(),
    identifier: text("identifier").notNull(),
    value: text("value").notNull(),
    expiresAt: timestamp("expires_at").notNull(),
    createdAt: timestamp("created_at").$defaultFn(() => new Date()),
    updatedAt: timestamp("updated_at").$defaultFn(() => new Date()),
});

export const trainingProgram = pgTable("training_program", {
    id: text("id").primaryKey(),
    name: text("name").notNull(),
    description: text("description"),
    duration: integer("duration").notNull(),
    cost: decimal("cost", { precision: 10, scale: 2 }).notNull(),
    status: programStatusEnum("status").notNull().default("active"),
    maxStudents: integer("max_students"),
    metadata: jsonb("metadata"),
    createdAt: timestamp("created_at")
        .$defaultFn(() => new Date())
        .notNull(),
    updatedAt: timestamp("updated_at")
        .$defaultFn(() => new Date())
        .notNull(),
});

export const school = pgTable("school", {
    id: text("id").primaryKey(),
    name: text("name").notNull(),
    address: text("address"),
    city: text("city"),
    province: text("province"),
    postalCode: text("postal_code"),
    phone: text("phone"),
    email: text("email"),
    contactPerson: text("contact_person"),
    contactTitle: text("contact_title"),
    isActive: boolean("is_active").notNull().default(true),
    createdAt: timestamp("created_at")
        .$defaultFn(() => new Date())
        .notNull(),
    updatedAt: timestamp("updated_at")
        .$defaultFn(() => new Date())
        .notNull(),
});

export const programRegistration = pgTable("program_registration", {
    id: text("id").primaryKey(),
    schoolId: text("school_id").notNull()
        .references(() => school.id, { onDelete: "cascade" }),
    programId: text("program_id").notNull()
        .references(() => trainingProgram.id, { onDelete: "cascade" }),
    salesUserId: text("sales_user_id").notNull()
        .references(() => user.id, { onDelete: "restrict" }),
    workflowStatus: workflowStatusEnum("workflow_status").notNull().default("sales_pending"),
    registrationDate: timestamp("registration_date").notNull(),
    expectedStartDate: timestamp("expected_start_date"),
    expectedEndDate: timestamp("expected_end_date"),
    totalStudents: integer("total_students").notNull(),
    totalCost: decimal("total_cost", { precision: 12, scale: 2 }).notNull(),
    notes: text("notes"),
    salesData: jsonb("sales_data"),
    academicData: jsonb("academic_data"),
    implementationData: jsonb("implementation_data"),
    financeData: jsonb("finance_data"),
    createdAt: timestamp("created_at")
        .$defaultFn(() => new Date())
        .notNull(),
    updatedAt: timestamp("updated_at")
        .$defaultFn(() => new Date())
        .notNull(),
});

export const student = pgTable("student", {
    id: text("id").primaryKey(),
    registrationId: text("registration_id").notNull()
        .references(() => programRegistration.id, { onDelete: "cascade" }),
    name: text("name").notNull(),
    email: text("email"),
    phone: text("phone"),
    grade: text("grade"),
    emergencyContact: text("emergency_contact"),
    emergencyPhone: text("emergency_phone"),
    specialNeeds: text("special_needs"),
    isActive: boolean("is_active").notNull().default(true),
    createdAt: timestamp("created_at")
        .$defaultFn(() => new Date())
        .notNull(),
    updatedAt: timestamp("updated_at")
        .$defaultFn(() => new Date())
        .notNull(),
});

export const schedule = pgTable("schedule", {
    id: text("id").primaryKey(),
    registrationId: text("registration_id").notNull()
        .references(() => programRegistration.id, { onDelete: "cascade" }),
    academicUserId: text("academic_user_id").notNull()
        .references(() => user.id, { onDelete: "restrict" }),
    title: text("title").notNull(),
    description: text("description"),
    startTime: timestamp("start_time").notNull(),
    endTime: timestamp("end_time").notNull(),
    location: text("location"),
    instructor: text("instructor"),
    maxParticipants: integer("max_participants"),
    currentParticipants: integer("current_participants").default(0),
    status: scheduleStatusEnum("status").notNull().default("scheduled"),
    materials: jsonb("materials"),
    notes: text("notes"),
    isRecurring: boolean("is_recurring").default(false),
    recurringPattern: jsonb("recurring_pattern"),
    createdAt: timestamp("created_at")
        .$defaultFn(() => new Date())
        .notNull(),
    updatedAt: timestamp("updated_at")
        .$defaultFn(() => new Date())
        .notNull(),
});

export const scheduleParticipant = pgTable("schedule_participant", {
    scheduleId: text("schedule_id").notNull()
        .references(() => schedule.id, { onDelete: "cascade" }),
    studentId: text("student_id").notNull()
        .references(() => student.id, { onDelete: "cascade" }),
    attended: boolean("attended").default(false),
    notes: text("notes"),
    registeredAt: timestamp("registered_at").$defaultFn(() => new Date()).notNull(),
}, (table) => ({
    pk: primaryKey({ columns: [table.scheduleId, table.studentId] }),
}));

export const implementationTask = pgTable("implementation_task", {
    id: text("id").primaryKey(),
    registrationId: text("registration_id").notNull()
        .references(() => programRegistration.id, { onDelete: "cascade" }),
    scheduleId: text("schedule_id")
        .references(() => schedule.id, { onDelete: "cascade" }),
    implementationUserId: text("implementation_user_id").notNull()
        .references(() => user.id, { onDelete: "restrict" }),
    title: text("title").notNull(),
    description: text("description"),
    dueDate: timestamp("due_date"),
    completedAt: timestamp("completed_at"),
    isCompleted: boolean("is_completed").default(false),
    completionNotes: text("completion_notes"),
    attachments: jsonb("attachments"),
    priority: text("priority").default("medium"),
    createdAt: timestamp("created_at")
        .$defaultFn(() => new Date())
        .notNull(),
    updatedAt: timestamp("updated_at")
        .$defaultFn(() => new Date())
        .notNull(),
});

export const document = pgTable("document", {
    id: text("id").primaryKey(),
    registrationId: text("registration_id").notNull()
        .references(() => programRegistration.id, { onDelete: "cascade" }),
    financeUserId: text("finance_user_id").notNull()
        .references(() => user.id, { onDelete: "restrict" }),
    type: documentTypeEnum("type").notNull(),
    title: text("title").notNull(),
    content: text("content"),
    templateData: jsonb("template_data"),
    filePath: text("file_path"),
    fileName: text("file_name"),
    fileSize: integer("file_size"),
    mimeType: text("mime_type"),
    isGenerated: boolean("is_generated").default(false),
    generatedAt: timestamp("generated_at"),
    isPrinted: boolean("is_printed").default(false),
    printedAt: timestamp("printed_at"),
    printedBy: text("printed_by")
        .references(() => user.id, { onDelete: "set null" }),
    createdAt: timestamp("created_at")
        .$defaultFn(() => new Date())
        .notNull(),
    updatedAt: timestamp("updated_at")
        .$defaultFn(() => new Date())
        .notNull(),
});

export const auditLog = pgTable("audit_log", {
    id: text("id").primaryKey(),
    userId: text("user_id").notNull()
        .references(() => user.id, { onDelete: "cascade" }),
    action: text("action").notNull(),
    entityType: text("entity_type").notNull(),
    entityId: text("entity_id").notNull(),
    oldValues: jsonb("old_values"),
    newValues: jsonb("new_values"),
    ipAddress: text("ip_address"),
    userAgent: text("user_agent"),
    createdAt: timestamp("created_at")
        .$defaultFn(() => new Date())
        .notNull(),
});

export const userSessionActivity = pgTable("user_session_activity", {
    id: text("id").primaryKey(),
    userId: text("user_id").notNull()
        .references(() => user.id, { onDelete: "cascade" }),
    sessionId: text("session_id").notNull()
        .references(() => session.id, { onDelete: "cascade" }),
    activity: text("activity").notNull(),
    details: jsonb("details"),
    ipAddress: text("ip_address"),
    userAgent: text("user_agent"),
    createdAt: timestamp("created_at")
        .$defaultFn(() => new Date())
        .notNull(),
});