BEGIN;
SET LOCAL lock_timeout='5s';
ALTER TABLE "Branch" ADD COLUMN "closedDates" TEXT[] NOT NULL DEFAULT '{}',
 ADD COLUMN "scheduleVersion" INTEGER NOT NULL DEFAULT 0;
CREATE TABLE "BranchHours" (
 "companyId" UUID NOT NULL,
 "branchId" UUID NOT NULL,
 "dayOfWeek" INTEGER NOT NULL CHECK ("dayOfWeek" BETWEEN 1 AND 7),
 "startMin" INTEGER NOT NULL CHECK ("startMin" >= 0),
 "endMin" INTEGER NOT NULL CHECK ("endMin" <= 1440 AND "endMin" > "startMin"),
 PRIMARY KEY ("companyId","branchId","dayOfWeek","startMin"),
 FOREIGN KEY ("companyId","branchId") REFERENCES "Branch"("companyId","id") ON DELETE CASCADE ON UPDATE RESTRICT,
 CONSTRAINT "BranchHours_no_overlap" EXCLUDE USING gist (
  "companyId" WITH =, "branchId" WITH =, "dayOfWeek" WITH =, int4range("startMin","endMin",'[)') WITH &&
 )
);
COMMIT;
