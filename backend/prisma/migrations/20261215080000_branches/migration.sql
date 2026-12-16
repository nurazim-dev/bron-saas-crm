BEGIN;
SET LOCAL lock_timeout = '5s';
CREATE TABLE "Branch" (
  "id" UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  "companyId" UUID NOT NULL REFERENCES "Company"("id") ON DELETE RESTRICT ON UPDATE RESTRICT,
  "name" TEXT NOT NULL,
  "address" TEXT,
  "phone" TEXT,
  "timezone" TEXT NOT NULL,
  "isPrimary" BOOLEAN NOT NULL DEFAULT false,
  "archivedAt" TIMESTAMPTZ(3)
);
CREATE UNIQUE INDEX "Branch_companyId_id_key" ON "Branch"("companyId","id");
CREATE UNIQUE INDEX "Branch_primary" ON "Branch"("companyId") WHERE "isPrimary";
CREATE UNIQUE INDEX "Branch_active_secondary" ON "Branch"("companyId",lower("name")) WHERE NOT "isPrimary" AND "archivedAt" IS NULL;
CREATE FUNCTION sync_primary_branch() RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN
  INSERT INTO "Branch" ("companyId","name","address","phone","timezone","isPrimary")
  VALUES (NEW.id,NEW.name,NEW.address,NEW.phone,NEW.timezone,true)
  ON CONFLICT ("companyId") WHERE "isPrimary" DO UPDATE SET
    "name"=EXCLUDED.name, "address"=EXCLUDED.address, "phone"=EXCLUDED.phone, "timezone"=EXCLUDED.timezone;
  RETURN NEW;
END;
$$;
CREATE TRIGGER "Company_primary_branch" AFTER INSERT OR UPDATE OF "name","address","phone","timezone"
ON "Company" FOR EACH ROW EXECUTE FUNCTION sync_primary_branch();
INSERT INTO "Branch" ("companyId","name","address","phone","timezone","isPrimary")
SELECT "id","name","address","phone","timezone",true FROM "Company";
COMMIT;
