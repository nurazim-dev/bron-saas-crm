CREATE TABLE "Expense" (
  "id" UUID PRIMARY KEY,
  "companyId" UUID NOT NULL REFERENCES "Company"("id") ON DELETE RESTRICT ON UPDATE CASCADE,
  "amount" DECIMAL(10,2) NOT NULL CHECK ("amount" > 0),
  "category" VARCHAR(80) NOT NULL CHECK (length(trim("category")) > 0),
  "spentOn" DATE NOT NULL,
  "createdAt" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "voidedAt" TIMESTAMPTZ(3),
  "voidReason" VARCHAR(300),
  CHECK (("voidedAt" IS NULL) = ("voidReason" IS NULL))
);
CREATE INDEX "Expense_companyId_spentOn_idx" ON "Expense"("companyId", "spentOn");
