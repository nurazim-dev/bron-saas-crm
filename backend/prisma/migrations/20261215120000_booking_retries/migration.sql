BEGIN;
SET LOCAL lock_timeout='5s';
ALTER TABLE "Appointment" ADD COLUMN "requestKeyHash" CHAR(64),
 ADD COLUMN "requestBodyHash" CHAR(64), ADD COLUMN "replayUntil" TIMESTAMPTZ(3),
 ADD CONSTRAINT "Appointment_complete_request_key" CHECK (num_nonnulls("requestKeyHash","requestBodyHash","replayUntil") IN (0,3));
CREATE UNIQUE INDEX "Appointment_companyId_requestKeyHash_key" ON "Appointment"("companyId","requestKeyHash");
COMMIT;
