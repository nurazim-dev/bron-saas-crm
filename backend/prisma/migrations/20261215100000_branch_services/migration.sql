BEGIN;
SET LOCAL lock_timeout = '5s';
CREATE TABLE "BranchService" (
 "companyId" UUID NOT NULL,
 "branchId" UUID NOT NULL,
 "serviceId" UUID NOT NULL,
 PRIMARY KEY ("companyId","branchId","serviceId"),
 FOREIGN KEY ("companyId","branchId") REFERENCES "Branch"("companyId","id") ON DELETE CASCADE ON UPDATE RESTRICT,
 FOREIGN KEY ("serviceId","companyId") REFERENCES "Service"("id","companyId") ON DELETE CASCADE ON UPDATE RESTRICT
);
CREATE INDEX "BranchService_companyId_serviceId_idx" ON "BranchService"("companyId","serviceId");
COMMIT;
