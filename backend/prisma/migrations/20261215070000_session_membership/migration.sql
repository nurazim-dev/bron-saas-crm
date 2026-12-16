BEGIN;
SET LOCAL lock_timeout = '5s';
ALTER TABLE "AuthSession" ADD CONSTRAINT "AuthSession_companyId_userId_fkey"
  FOREIGN KEY ("companyId", "userId") REFERENCES "User" ("companyId", "id")
  ON DELETE CASCADE ON UPDATE RESTRICT NOT VALID;
ALTER TABLE "AuthSession" VALIDATE CONSTRAINT "AuthSession_companyId_userId_fkey";
ALTER TABLE "AuthSession" DROP CONSTRAINT "AuthSession_userId_fkey";
COMMIT;
