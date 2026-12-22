CREATE TABLE "admin_users" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"name" text NOT NULL,
	"email" text NOT NULL,
	"password_hash" text NOT NULL,
	"role" text DEFAULT 'admin' NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "gallery_images" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"title" text NOT NULL,
	"image_url" text NOT NULL,
	"category" text NOT NULL,
	"alt_text" text NOT NULL,
	"display_order" integer DEFAULT 0 NOT NULL,
	"is_published" boolean DEFAULT true NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "visit_bookings" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"booking_reference" text NOT NULL,
	"parent_name" text NOT NULL,
	"parent_phone" text NOT NULL,
	"student_name" text,
	"student_class" text NOT NULL,
	"visit_date" date NOT NULL,
	"visit_time_slot" text NOT NULL,
	"time_slot_id" uuid,
	"additional_message" text,
	"status" text DEFAULT 'pending' NOT NULL,
	"admin_notes" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "visit_time_slots" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"slot_label" text NOT NULL,
	"start_time" time NOT NULL,
	"end_time" time NOT NULL,
	"is_active" boolean DEFAULT true NOT NULL,
	"max_bookings" integer DEFAULT 5 NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "website_content" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"section_key" text NOT NULL,
	"heading" text NOT NULL,
	"description" text NOT NULL,
	"content" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"updated_by" uuid,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "visit_bookings" ADD CONSTRAINT "visit_bookings_time_slot_id_visit_time_slots_id_fk" FOREIGN KEY ("time_slot_id") REFERENCES "public"."visit_time_slots"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "website_content" ADD CONSTRAINT "website_content_updated_by_admin_users_id_fk" FOREIGN KEY ("updated_by") REFERENCES "public"."admin_users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
CREATE UNIQUE INDEX "admin_users_email_idx" ON "admin_users" USING btree ("email");--> statement-breakpoint
CREATE INDEX "gallery_images_published_order_idx" ON "gallery_images" USING btree ("is_published","display_order");--> statement-breakpoint
CREATE INDEX "gallery_images_category_idx" ON "gallery_images" USING btree ("category");--> statement-breakpoint
CREATE UNIQUE INDEX "visit_bookings_reference_idx" ON "visit_bookings" USING btree ("booking_reference");--> statement-breakpoint
CREATE INDEX "visit_bookings_status_idx" ON "visit_bookings" USING btree ("status");--> statement-breakpoint
CREATE INDEX "visit_bookings_visit_date_idx" ON "visit_bookings" USING btree ("visit_date");--> statement-breakpoint
CREATE INDEX "visit_bookings_created_at_idx" ON "visit_bookings" USING btree ("created_at");--> statement-breakpoint
CREATE INDEX "visit_bookings_phone_date_slot_idx" ON "visit_bookings" USING btree ("parent_phone","visit_date","visit_time_slot");--> statement-breakpoint
CREATE UNIQUE INDEX "visit_time_slots_label_idx" ON "visit_time_slots" USING btree ("slot_label");--> statement-breakpoint
CREATE INDEX "visit_time_slots_active_idx" ON "visit_time_slots" USING btree ("is_active","start_time");--> statement-breakpoint
CREATE UNIQUE INDEX "website_content_section_key_idx" ON "website_content" USING btree ("section_key");