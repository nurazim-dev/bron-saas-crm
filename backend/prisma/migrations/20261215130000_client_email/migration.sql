BEGIN;
SET LOCAL lock_timeout='5s';
ALTER TABLE "Client" ADD COLUMN email TEXT,
 ADD CONSTRAINT "Client_private_email" CHECK (email IS NULL OR ("mergedAt" IS NULL AND "anonymizedAt" IS NULL));
COMMIT;
