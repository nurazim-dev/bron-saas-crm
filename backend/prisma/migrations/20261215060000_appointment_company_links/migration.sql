-- Validate all existing links before retiring the original single-column keys.
-- A mismatch or lock timeout rolls back the entire change, including the new keys.
BEGIN;
SET LOCAL lock_timeout = '5s';
ALTER TABLE "Appointment"
  ADD CONSTRAINT "Appointment_companyId_masterId_fkey"
    FOREIGN KEY ("companyId", "masterId") REFERENCES "User" ("companyId", "id")
    ON DELETE RESTRICT ON UPDATE RESTRICT NOT VALID,
  ADD CONSTRAINT "Appointment_serviceId_companyId_fkey"
    FOREIGN KEY ("serviceId", "companyId") REFERENCES "Service" ("id", "companyId")
    ON DELETE RESTRICT ON UPDATE RESTRICT NOT VALID,
  ADD CONSTRAINT "Appointment_clientId_companyId_fkey"
    FOREIGN KEY ("clientId", "companyId") REFERENCES "Client" ("id", "companyId")
    ON DELETE RESTRICT ON UPDATE RESTRICT NOT VALID;
ALTER TABLE "Appointment" VALIDATE CONSTRAINT "Appointment_companyId_masterId_fkey";
ALTER TABLE "Appointment" VALIDATE CONSTRAINT "Appointment_serviceId_companyId_fkey";
ALTER TABLE "Appointment" VALIDATE CONSTRAINT "Appointment_clientId_companyId_fkey";
ALTER TABLE "Appointment"
  DROP CONSTRAINT "Appointment_masterId_fkey",
  DROP CONSTRAINT "Appointment_serviceId_fkey",
  DROP CONSTRAINT "Appointment_clientId_fkey";
COMMIT;
