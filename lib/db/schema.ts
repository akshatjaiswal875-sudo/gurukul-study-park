import {
  pgTable,
  uuid,
  text,
  date,
  time,
  integer,
  boolean,
  timestamp,
  jsonb,
  index,
  uniqueIndex,
} from "drizzle-orm/pg-core";

export const BOOKING_STATUSES = [
  "pending",
  "confirmed",
  "completed",
  "cancelled",
] as const;

export type BookingStatus = (typeof BOOKING_STATUSES)[number];

export const STUDENT_CLASSES = [
  "KG",
  "Class 1",
  "Class 2",
  "Class 3",
  "Class 4",
  "Class 5",
  "Class 6",
  "Class 7",
  "Class 8",
  "Class 9",
  "Class 10",
  "Class 11",
  "Class 12",
] as const;

export type StudentClass = (typeof STUDENT_CLASSES)[number];

export const adminUsers = pgTable(
  "admin_users",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    name: text("name").notNull(),
    email: text("email").notNull(),
    passwordHash: text("password_hash").notNull(),
    role: text("role").notNull().default("admin"),
    createdAt: timestamp("created_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (table) => [uniqueIndex("admin_users_email_idx").on(table.email)]
);

export const visitTimeSlots = pgTable(
  "visit_time_slots",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    slotLabel: text("slot_label").notNull(),
    startTime: time("start_time").notNull(),
    endTime: time("end_time").notNull(),
    isActive: boolean("is_active").notNull().default(true),
    maxBookings: integer("max_bookings").notNull().default(5),
    createdAt: timestamp("created_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (table) => [
    uniqueIndex("visit_time_slots_label_idx").on(table.slotLabel),
    index("visit_time_slots_active_idx").on(table.isActive, table.startTime),
  ]
);

export const visitBookings = pgTable(
  "visit_bookings",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    bookingReference: text("booking_reference").notNull(),
    parentName: text("parent_name").notNull(),
    parentPhone: text("parent_phone").notNull(),
    studentName: text("student_name"),
    studentClass: text("student_class").notNull(),
    visitDate: date("visit_date", { mode: "string" }).notNull(),
    visitTimeSlot: text("visit_time_slot").notNull(),
    timeSlotId: uuid("time_slot_id").references(() => visitTimeSlots.id, {
      onDelete: "set null",
    }),
    additionalMessage: text("additional_message"),
    status: text("status").$type<BookingStatus>().notNull().default("pending"),
    adminNotes: text("admin_notes"),
    createdAt: timestamp("created_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (table) => [
    uniqueIndex("visit_bookings_reference_idx").on(table.bookingReference),
    index("visit_bookings_status_idx").on(table.status),
    index("visit_bookings_visit_date_idx").on(table.visitDate),
    index("visit_bookings_created_at_idx").on(table.createdAt),
    index("visit_bookings_phone_date_slot_idx").on(
      table.parentPhone,
      table.visitDate,
      table.visitTimeSlot
    ),
  ]
);

export const websiteContent = pgTable(
  "website_content",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    sectionKey: text("section_key").notNull(),
    heading: text("heading").notNull(),
    description: text("description").notNull(),
    content: jsonb("content")
      .$type<Record<string, unknown>>()
      .notNull()
      .default({}),
    updatedBy: uuid("updated_by").references(() => adminUsers.id, {
      onDelete: "set null",
    }),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (table) => [uniqueIndex("website_content_section_key_idx").on(table.sectionKey)]
);

export const galleryImages = pgTable(
  "gallery_images",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    title: text("title").notNull(),
    imageUrl: text("image_url").notNull(),
    category: text("category").notNull(),
    altText: text("alt_text").notNull(),
    displayOrder: integer("display_order").notNull().default(0),
    isPublished: boolean("is_published").notNull().default(true),
    createdAt: timestamp("created_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (table) => [
    index("gallery_images_published_order_idx").on(
      table.isPublished,
      table.displayOrder
    ),
    index("gallery_images_category_idx").on(table.category),
  ]
);

export type AdminUser = typeof adminUsers.$inferSelect;
export type NewAdminUser = typeof adminUsers.$inferInsert;
export type VisitBooking = typeof visitBookings.$inferSelect;
export type NewVisitBooking = typeof visitBookings.$inferInsert;
export type VisitTimeSlot = typeof visitTimeSlots.$inferSelect;
export type NewVisitTimeSlot = typeof visitTimeSlots.$inferInsert;
export type WebsiteContentRecord = typeof websiteContent.$inferSelect;
export type GalleryImageRecord = typeof galleryImages.$inferSelect;
