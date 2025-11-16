CREATE TABLE "users" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "name" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "password" TEXT NOT NULL,
    "job" TEXT,
    "type" TEXT NOT NULL DEFAULT 'private',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "users_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "users_email_key" ON "users"("email");

ALTER TABLE "listings" ADD COLUMN "user_id" UUID NOT NULL DEFAULT gen_random_uuid();
ALTER TABLE "listings" ADD COLUMN "description" TEXT NOT NULL DEFAULT '';
ALTER TABLE "listings" ADD COLUMN "tags" TEXT;

CREATE INDEX "listings_user_id_idx" ON "listings"("user_id");

ALTER TABLE "listings" ADD CONSTRAINT "listings_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;
