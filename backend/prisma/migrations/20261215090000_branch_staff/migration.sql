BEGIN;
SET LOCAL lock_timeout = '5s';
CREATE TABLE "BranchStaff" (
 "companyId" UUID NOT NULL,
 "branchId" UUID NOT NULL,
 "userId" UUID NOT NULL,
 PRIMARY KEY ("companyId","branchId","userId"),
 FOREIGN KEY ("companyId","branchId") REFERENCES "Branch"("companyId","id") ON DELETE CASCADE ON UPDATE RESTRICT,
 FOREIGN KEY ("companyId","userId") REFERENCES "User"("companyId","id") ON DELETE CASCADE ON UPDATE RESTRICT
);
CREATE INDEX "BranchStaff_companyId_userId_idx" ON "BranchStaff"("companyId","userId");
COMMIT;
