-- Match the worker's due-message filter and deterministic claim order.
CREATE INDEX "OutboxMessage_status_scheduledFor_createdAt_id_idx"
  ON "OutboxMessage" ("status", "scheduledFor", "createdAt", "id");
DROP INDEX "OutboxMessage_status_scheduledFor_idx";
