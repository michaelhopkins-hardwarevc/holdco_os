ALTER TYPE "public"."source_system" ADD VALUE 'miro';--> statement-breakpoint
ALTER TABLE "crosswalk_project" ADD COLUMN "miro_board_id" text;