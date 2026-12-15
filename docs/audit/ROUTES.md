# Маршруты API

Сгенерировано scripts/route-inventory.mjs. Операций — 176. Отмечены только явные authenticate, authenticateAdmin, authenticateAdminEnroll, requireRole, requirePermission, validate и requireWritableSubscription на уровне Express. Прочерк требует проверки логики сервиса. Путь файла указан от backend/src/modules/.

| Операция | Сессия | Права | Валидация | Подписка | Файл |
| --- | --- | --- | --- | --- | --- |
| `DELETE /api/v1/admin/companies/:id` | admin | — | ✓ | — | admin/admin.routes.ts |
| `DELETE /api/v1/appointments/:id` | staff | booking.delete | ✓ | ✓ | appointments/appointments.routes.ts |
| `DELETE /api/v1/auth/sessions/:id` | staff | — | ✓ | — | auth/auth.routes.ts |
| `DELETE /api/v1/billing/payments/:id` | staff | billing.manage | ✓ | — | billing/billing.routes.ts |
| `DELETE /api/v1/clients/tags/:tagId` | staff | customer.read + customer.update | ✓ | ✓ | clients/clients.routes.ts |
| `DELETE /api/v1/company/branches/:id` | staff | organization.manage | ✓ | ✓ | company/company.routes.ts |
| `DELETE /api/v1/me/telegram` | staff | — | — | — | notifications/phase20.routes.ts |
| `DELETE /api/v1/services/:id` | staff | service.manage | ✓ | ✓ | services/services.routes.ts |
| `DELETE /api/v1/services/packages/:id` | staff | service.manage | ✓ | ✓ | services/services.routes.ts |
| `DELETE /api/v1/staff/:id` | staff | staff.manage | ✓ | ✓ | staff/staff.routes.ts |
| `DELETE /api/v1/staff/:id/media/:mediaId` | staff | organization.manage | ✓ | ✓ | media/media.routes.ts |
| `DELETE /api/v1/staff/:id/telegram` | staff | staff.manage | ✓ | ✓ | staff/staff.routes.ts |
| `DELETE /api/v1/time-off/:id` | staff | — | ✓ | ✓ | time-off/time-off.routes.ts |
| `GET /api/v1/admin/audit` | admin | — | ✓ | — | admin/admin.routes.ts |
| `GET /api/v1/admin/auth/me` | admin | — | — | — | admin/admin-auth.routes.ts |
| `GET /api/v1/admin/companies` | admin | — | ✓ | — | admin/admin.routes.ts |
| `GET /api/v1/admin/companies/:id` | admin | — | ✓ | — | admin/admin.routes.ts |
| `GET /api/v1/admin/metrics/overview` | admin | — | — | — | admin/admin.routes.ts |
| `GET /api/v1/admin/metrics/signups` | admin | — | ✓ | — | admin/admin.routes.ts |
| `GET /api/v1/admin/outbox` | admin | — | ✓ | — | admin/admin.routes.ts |
| `GET /api/v1/admin/payments` | admin | — | ✓ | — | admin/admin.routes.ts |
| `GET /api/v1/admin/payments/:id/proofs/:proofId` | admin | — | ✓ | — | admin/admin.routes.ts |
| `GET /api/v1/admin/plans` | admin | — | — | — | admin/admin.routes.ts |
| `GET /api/v1/admin/settings` | admin | — | — | — | admin/admin.routes.ts |
| `GET /api/v1/admin/users` | admin | — | ✓ | — | admin/admin.routes.ts |
| `GET /api/v1/analytics/crm` | staff | reports.read | ✓ | — | analytics/analytics.routes.ts |
| `GET /api/v1/analytics/heatmap` | staff | reports.read | ✓ | — | analytics/analytics.routes.ts |
| `GET /api/v1/analytics/masters` | staff | reports.read | ✓ | — | analytics/analytics.routes.ts |
| `GET /api/v1/analytics/me/summary` | staff | reports.personal | ✓ | — | analytics/analytics.routes.ts |
| `GET /api/v1/analytics/services` | staff | reports.read | ✓ | — | analytics/analytics.routes.ts |
| `GET /api/v1/analytics/summary` | staff | reports.read | ✓ | — | analytics/analytics.routes.ts |
| `GET /api/v1/analytics/timeseries` | staff | reports.read | ✓ | — | analytics/analytics.routes.ts |
| `GET /api/v1/appointments` | staff | booking.read | ✓ | — | appointments/appointments.routes.ts |
| `GET /api/v1/appointments/:id` | staff | booking.read | ✓ | — | appointments/appointments.routes.ts |
| `GET /api/v1/appointments/overview` | staff | booking.read | ✓ | — | appointments/appointments.routes.ts |
| `GET /api/v1/auth/companies` | staff | — | — | — | auth/auth.routes.ts |
| `GET /api/v1/auth/me` | staff | — | — | — | auth/auth.routes.ts |
| `GET /api/v1/auth/reset-password/validate` | — | — | ✓ | — | auth/auth.routes.ts |
| `GET /api/v1/auth/sessions` | staff | — | — | — | auth/auth.routes.ts |
| `GET /api/v1/availability` | staff | — | ✓ | — | availability/availability.routes.ts |
| `GET /api/v1/billing` | staff | billing.manage | — | — | billing/billing.routes.ts |
| `GET /api/v1/billing/payments` | staff | billing.manage | ✓ | — | billing/billing.routes.ts |
| `GET /api/v1/billing/payments/:id/proofs/:proofId` | staff | billing.manage | ✓ | — | billing/billing.routes.ts |
| `GET /api/v1/billing/plans` | staff | billing.manage | — | — | billing/billing.routes.ts |
| `GET /api/v1/clients` | staff | customer.read | ✓ | — | clients/clients.routes.ts |
| `GET /api/v1/clients/:id` | staff | customer.read | ✓ | — | clients/clients.routes.ts |
| `GET /api/v1/clients/tags` | staff | customer.read | — | — | clients/clients.routes.ts |
| `GET /api/v1/company` | staff | — | — | — | company/company.routes.ts |
| `GET /api/v1/company/branches` | staff | organization.manage | — | — | company/company.routes.ts |
| `GET /api/v1/company/capabilities` | staff | — | — | — | company/company.routes.ts |
| `GET /api/v1/export/appointments.csv` | staff | reports.export | ✓ | — | analytics/analytics.routes.ts |
| `GET /api/v1/export/clients.csv` | staff | reports.export | ✓ | — | analytics/analytics.routes.ts |
| `GET /api/v1/export/payments.csv` | staff | reports.export | ✓ | — | analytics/analytics.routes.ts |
| `GET /api/v1/health` | — | — | — | — | health/health.routes.ts |
| `GET /api/v1/me/notification-settings` | staff | — | — | — | notifications/phase20.routes.ts |
| `GET /api/v1/notifications` | staff | — | ✓ | — | notifications/notifications.routes.ts |
| `GET /api/v1/notifications/unread-count` | staff | — | — | — | notifications/notifications.routes.ts |
| `GET /api/v1/onboarding` | staff | organization.manage | — | — | onboarding/onboarding.routes.ts |
| `GET /api/v1/onboarding/presets` | staff | organization.manage | — | — | onboarding/onboarding.routes.ts |
| `GET /api/v1/payments` | staff | finance.read | ✓ | — | payments/payments.routes.ts |
| `GET /api/v1/payments/:id/proofs/:proofId` | staff | finance.read | ✓ | — | payments/payments.routes.ts |
| `GET /api/v1/payments/expenses` | staff | finance.read | ✓ | — | payments/payments.routes.ts |
| `GET /api/v1/payments/summary` | staff | finance.read | ✓ | — | payments/payments.routes.ts |
| `GET /api/v1/public/companies/:slug` | — | — | ✓ | — | public/public.routes.ts |
| `GET /api/v1/public/companies/:slug/availability` | — | — | ✓ | — | public/public.routes.ts |
| `GET /api/v1/public/companies/:slug/masters/:id/media/:mediaId` | — | — | ✓ | — | media/media.routes.ts |
| `GET /api/v1/public/domains/:domain` | — | — | ✓ | — | public/public.routes.ts |
| `GET /api/v1/public/manage/:token` | — | — | ✓ | — | public/public.routes.ts |
| `GET /api/v1/public/manage/:token/availability` | — | — | ✓ | — | public/public.routes.ts |
| `GET /api/v1/public/platform` | — | — | — | — | public/public.routes.ts |
| `GET /api/v1/reminders/queue` | staff | — | — | — | notifications/phase20.routes.ts |
| `GET /api/v1/search` | staff | — | ✓ | — | search/search.routes.ts |
| `GET /api/v1/services` | staff | — | — | — | services/services.routes.ts |
| `GET /api/v1/services/:id` | staff | — | ✓ | — | services/services.routes.ts |
| `GET /api/v1/services/packages` | staff | — | — | — | services/services.routes.ts |
| `GET /api/v1/staff` | staff | staff.list | — | — | staff/staff.routes.ts |
| `GET /api/v1/staff/:id` | staff | — | ✓ | — | staff/staff.routes.ts |
| `GET /api/v1/staff/:id/media/:mediaId` | staff | organization.manage | ✓ | — | media/media.routes.ts |
| `GET /api/v1/staff/:id/profile` | staff | organization.manage | ✓ | — | media/media.routes.ts |
| `GET /api/v1/time-off` | staff | — | ✓ | — | time-off/time-off.routes.ts |
| `PATCH /api/v1/admin/auth/password` | admin | — | ✓ | — | admin/admin-auth.routes.ts |
| `PATCH /api/v1/admin/companies/:id` | admin | — | ✓ | — | admin/admin.routes.ts |
| `PATCH /api/v1/admin/plans/:id` | admin | — | ✓ | — | admin/admin.routes.ts |
| `PATCH /api/v1/admin/users/:id` | admin | — | ✓ | — | admin/admin.routes.ts |
| `PATCH /api/v1/appointments/:id` | staff | booking.update | ✓ | ✓ | appointments/appointments.routes.ts |
| `PATCH /api/v1/auth/password` | staff | — | ✓ | — | auth/auth.routes.ts |
| `PATCH /api/v1/clients/:id` | staff | customer.read + customer.update | ✓ | ✓ | clients/clients.routes.ts |
| `PATCH /api/v1/clients/tags/:tagId` | staff | customer.read + customer.update | ✓ | ✓ | clients/clients.routes.ts |
| `PATCH /api/v1/company` | staff | organization.manage | ✓ | ✓ | company/company.routes.ts |
| `PATCH /api/v1/me/notification-settings` | staff | — | ✓ | — | notifications/phase20.routes.ts |
| `PATCH /api/v1/services/:id` | staff | service.manage | ✓ | ✓ | services/services.routes.ts |
| `PATCH /api/v1/services/packages/:id` | staff | service.manage | ✓ | ✓ | services/services.routes.ts |
| `PATCH /api/v1/staff/:id` | staff | staff.manage | ✓ | ✓ | staff/staff.routes.ts |
| `PATCH /api/v1/staff/:id/media/:mediaId` | staff | organization.manage | ✓ | ✓ | media/media.routes.ts |
| `PATCH /api/v1/staff/:id/profile` | staff | organization.manage | ✓ | ✓ | media/media.routes.ts |
| `PATCH /api/v1/time-off/:id` | staff | — | ✓ | ✓ | time-off/time-off.routes.ts |
| `POST /api/v1/admin/auth/2fa/enroll` | enroll | — | — | — | admin/admin-auth.routes.ts |
| `POST /api/v1/admin/auth/2fa/verify-enroll` | enroll | — | ✓ | — | admin/admin-auth.routes.ts |
| `POST /api/v1/admin/auth/login` | — | — | ✓ | — | admin/admin-auth.routes.ts |
| `POST /api/v1/admin/auth/logout` | — | — | — | — | admin/admin-auth.routes.ts |
| `POST /api/v1/admin/auth/mfa` | — | — | ✓ | — | admin/admin-auth.routes.ts |
| `POST /api/v1/admin/auth/refresh` | — | — | — | — | admin/admin-auth.routes.ts |
| `POST /api/v1/admin/companies/:id/impersonate` | admin | — | ✓ | — | admin/admin.routes.ts |
| `POST /api/v1/admin/companies/:id/payments` | admin | — | ✓ | — | admin/admin.routes.ts |
| `POST /api/v1/admin/companies/:id/restore` | admin | — | ✓ | — | admin/admin.routes.ts |
| `POST /api/v1/admin/companies/:id/suspend` | admin | — | ✓ | — | admin/admin.routes.ts |
| `POST /api/v1/admin/companies/:id/unsuspend` | admin | — | ✓ | — | admin/admin.routes.ts |
| `POST /api/v1/admin/outbox/:id/cancel` | admin | — | ✓ | — | admin/admin.routes.ts |
| `POST /api/v1/admin/outbox/:id/retry` | admin | — | ✓ | — | admin/admin.routes.ts |
| `POST /api/v1/admin/payments/:id/confirm` | admin | — | ✓ | — | admin/admin.routes.ts |
| `POST /api/v1/admin/payments/:id/reject` | admin | — | ✓ | — | admin/admin.routes.ts |
| `POST /api/v1/admin/plans` | admin | — | ✓ | — | admin/admin.routes.ts |
| `POST /api/v1/admin/users/:id/activate` | admin | — | ✓ | — | admin/admin.routes.ts |
| `POST /api/v1/admin/users/:id/deactivate` | admin | — | ✓ | — | admin/admin.routes.ts |
| `POST /api/v1/admin/users/:id/password-reset-link` | admin | — | ✓ | — | admin/admin.routes.ts |
| `POST /api/v1/admin/users/:id/revoke-sessions` | admin | — | ✓ | — | admin/admin.routes.ts |
| `POST /api/v1/appointments` | staff | booking.create | ✓ | ✓ | appointments/appointments.routes.ts |
| `POST /api/v1/appointments/:id/prepayment` | staff | booking.prepayment | ✓ | ✓ | appointments/appointments.routes.ts |
| `POST /api/v1/appointments/:id/reminder-sent` | staff | booking.update | ✓ | ✓ | appointments/appointments.routes.ts |
| `POST /api/v1/appointments/:id/status` | staff | booking.status | ✓ | ✓ | appointments/appointments.routes.ts |
| `POST /api/v1/auth/companies` | staff | organization.manage | ✓ | — | auth/auth.routes.ts |
| `POST /api/v1/auth/email-verification/confirm` | — | — | ✓ | — | auth/auth.routes.ts |
| `POST /api/v1/auth/email-verification/request` | staff | — | — | — | auth/auth.routes.ts |
| `POST /api/v1/auth/forgot-password` | — | — | ✓ | — | auth/auth.routes.ts |
| `POST /api/v1/auth/impersonate/exchange` | — | — | ✓ | — | auth/auth.routes.ts |
| `POST /api/v1/auth/impersonate/exit` | staff | — | — | — | auth/auth.routes.ts |
| `POST /api/v1/auth/login` | — | — | ✓ | — | auth/auth.routes.ts |
| `POST /api/v1/auth/logout` | — | — | — | — | auth/auth.routes.ts |
| `POST /api/v1/auth/refresh` | — | — | — | — | auth/auth.routes.ts |
| `POST /api/v1/auth/register` | — | — | ✓ | — | auth/auth.routes.ts |
| `POST /api/v1/auth/reset-password` | — | — | ✓ | — | auth/auth.routes.ts |
| `POST /api/v1/auth/switch-company` | staff | — | ✓ | — | auth/auth.routes.ts |
| `POST /api/v1/billing/payments` | staff | billing.manage | ✓ | — | billing/billing.routes.ts |
| `POST /api/v1/billing/payments/:id/proofs` | staff | billing.manage | ✓ | — | billing/billing.routes.ts |
| `POST /api/v1/billing/switch-free` | staff | billing.manage | — | — | billing/billing.routes.ts |
| `POST /api/v1/clients` | staff | customer.read + customer.update | ✓ | ✓ | clients/clients.routes.ts |
| `POST /api/v1/clients/:id/anonymize` | staff | customer.read + customer.update | ✓ | ✓ | clients/clients.routes.ts |
| `POST /api/v1/clients/import` | staff | customer.read + customer.update | ✓ | ✓ | clients/clients.routes.ts |
| `POST /api/v1/clients/import/preview` | staff | customer.read + customer.update | ✓ | — | clients/clients.routes.ts |
| `POST /api/v1/clients/merge` | staff | customer.read + customer.update | ✓ | ✓ | clients/clients.routes.ts |
| `POST /api/v1/clients/merge/preview` | staff | customer.read + customer.update | ✓ | — | clients/clients.routes.ts |
| `POST /api/v1/clients/tags` | staff | customer.read + customer.update | ✓ | ✓ | clients/clients.routes.ts |
| `POST /api/v1/company/branches` | staff | organization.manage | ✓ | ✓ | company/company.routes.ts |
| `POST /api/v1/me/telegram/link-code` | staff | — | — | — | notifications/phase20.routes.ts |
| `POST /api/v1/notifications/:id/read` | staff | — | ✓ | — | notifications/notifications.routes.ts |
| `POST /api/v1/notifications/read-all` | staff | — | — | — | notifications/notifications.routes.ts |
| `POST /api/v1/onboarding/apply` | staff | organization.manage | ✓ | ✓ | onboarding/onboarding.routes.ts |
| `POST /api/v1/onboarding/dismiss` | staff | organization.manage | — | ✓ | onboarding/onboarding.routes.ts |
| `POST /api/v1/onboarding/link-shared` | staff | organization.manage | — | ✓ | onboarding/onboarding.routes.ts |
| `POST /api/v1/payments` | staff | finance.read + finance.manage | ✓ | ✓ | payments/payments.routes.ts |
| `POST /api/v1/payments/:id/confirm` | staff | finance.read + finance.manage | ✓ | ✓ | payments/payments.routes.ts |
| `POST /api/v1/payments/:id/proofs` | staff | finance.read + finance.manage | ✓ | ✓ | payments/payments.routes.ts |
| `POST /api/v1/payments/:id/reject` | staff | finance.read + finance.manage | ✓ | ✓ | payments/payments.routes.ts |
| `POST /api/v1/payments/expenses` | staff | finance.read + finance.manage | ✓ | ✓ | payments/payments.routes.ts |
| `POST /api/v1/payments/expenses/:id/void` | staff | finance.read + finance.manage | ✓ | ✓ | payments/payments.routes.ts |
| `POST /api/v1/public/companies/:slug/appointments` | — | — | ✓ | — | public/public.routes.ts |
| `POST /api/v1/public/manage/:token/cancel` | — | — | ✓ | — | public/public.routes.ts |
| `POST /api/v1/public/manage/:token/reschedule` | — | — | ✓ | — | public/public.routes.ts |
| `POST /api/v1/services` | staff | service.manage | ✓ | ✓ | services/services.routes.ts |
| `POST /api/v1/services/packages` | staff | service.manage | ✓ | ✓ | services/services.routes.ts |
| `POST /api/v1/staff` | staff | staff.manage | ✓ | ✓ | staff/staff.routes.ts |
| `POST /api/v1/staff/:id/media/upload/:kind` | staff | organization.manage | ✓ | ✓ | media/media.routes.ts |
| `POST /api/v1/staff/:id/password-reset-link` | staff | staff.manage | ✓ | ✓ | staff/staff.routes.ts |
| `POST /api/v1/staff/:id/telegram-link-code` | staff | staff.manage | ✓ | ✓ | staff/staff.routes.ts |
| `POST /api/v1/staff/invite` | staff | staff.manage | ✓ | ✓ | staff/staff.routes.ts |
| `POST /api/v1/telegram/webhook` | — | — | — | — | notifications/phase20.routes.ts |
| `POST /api/v1/time-off` | staff | — | ✓ | ✓ | time-off/time-off.routes.ts |
| `PUT /api/v1/admin/companies/:id/subscription` | admin | — | ✓ | — | admin/admin.routes.ts |
| `PUT /api/v1/admin/settings` | admin | — | ✓ | — | admin/admin.routes.ts |
| `PUT /api/v1/clients/:id/tags` | staff | customer.read + customer.update | ✓ | ✓ | clients/clients.routes.ts |
| `PUT /api/v1/company/branches/:id` | staff | organization.manage | ✓ | ✓ | company/company.routes.ts |
| `PUT /api/v1/company/branches/:id/schedule` | staff | organization.manage | ✓ | ✓ | company/company.routes.ts |
| `PUT /api/v1/company/branches/:id/services` | staff | organization.manage + service.manage | ✓ | ✓ | company/company.routes.ts |
| `PUT /api/v1/company/branches/:id/staff` | staff | organization.manage + staff.manage | ✓ | ✓ | company/company.routes.ts |
| `PUT /api/v1/staff/:id/services` | staff | staff.manage | ✓ | ✓ | staff/staff.routes.ts |
| `PUT /api/v1/staff/:id/working-hours` | staff | staff.manage | ✓ | ✓ | staff/staff.routes.ts |
