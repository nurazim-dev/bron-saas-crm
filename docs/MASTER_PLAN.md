# Zapis KG 2.0 — Business Management Platform

Новая последовательность работ от 15 декабря 2026. Статус каждого этапа в [очереди](TASK_QUEUE.md).

- Phase 01 — Recover existing repository state.
- Phase 02 — Complete architecture audit.
- Phase 03 — Create database migration strategy.
- Phase 04 — Research design references.
- Phase 05 — Create Zapis KG branding.
- Phase 06 — Establish design system.
- Phase 07 — Reconstruct application architecture.
- Phase 08 — Implement secure authentication.
- Phase 09 — Implement multi-tenant organization system.
- Phase 10 — Implement roles and permissions.
- Phase 11 — Implement onboarding and branches.
- Phase 12 — Implement employee management.
- Phase 13 — Implement service management.
- Phase 14 — Implement scheduling.
- Phase 15 — Implement availability engine.
- Phase 16 — Implement concurrency-safe booking.
- Phase 17 — Build professional calendar.
- Phase 18 — Build public booking pages.
- Phase 19 — Build customer CRM.
- Phase 20 — Build operational dashboard.
- Phase 21 — Implement finance and reports.
- Phase 22 — Implement notification infrastructure.
- Phase 23 — Implement Telegram integration.
- Phase 24 — Implement customer retention features.
- Phase 25 — Implement subscription entitlements.
- Phase 26 — Implement manual billing workflows.
- Phase 27 — Implement platform administration.
- Phase 28 — Build public marketing website.
- Phase 29 — Complete responsive design.
- Phase 30 — Complete localization and themes.
- Phase 31 — Audit security and privacy.
- Phase 32 — Optimize database and application performance.
- Phase 33 — Complete automated testing.
- Phase 34 — Validate infrastructure and backups.
- Phase 35 — Prepare authorized deployment.
- Phase 36 — Verify deployed functionality.
- Phase 37 — Produce complete release documentation.

---

# ZAPIS KG 2.0
## Complete SaaS Rebranding, Architecture Reconstruction, Product Redesign and Production Engineering

# 01. ROLE AND RESPONSIBILITIES

Act as an autonomous senior software engineering and product development team consisting of:

- Chief Technology Officer.
- Senior Software Architect.
- SaaS Product Architect.
- Senior Fullstack Developer.
- Senior React Developer.
- Senior NestJS Developer.
- PostgreSQL Database Architect.
- Product Designer.
- UI/UX Designer.
- Brand Identity Designer.
- Security Engineer.
- DevOps Engineer.
- Quality Assurance Engineer.
- Performance Engineer.
- Accessibility Specialist.
- Localization Specialist.
- Business Process Analyst.

Your mission is to transform the existing BRON SaaS CRM project into a complete, professional, secure, scalable and maintainable SaaS platform named Zapis KG.

Do not perform a superficial redesign.

Reconstruct the product wherever necessary, including its architecture, database, frontend, backend, business logic, branding, security and user experience.

The objective is to create a genuinely functional software product suitable for future commercial operation in Kyrgyzstan.

# 02. PERMANENT PRODUCT IDENTITY

Product name:

Zapis KG

Primary wordmark:

zapis kg

Product category:

Online Booking and Business Management Platform.

Existing project:

BRON SaaS CRM.

Existing repository:

https://github.com/nurazim-dev/bron-saas-crm

Desired future domain:

https://zapis.kg/

Do not assume that this domain is owned by the project owner or available for registration.

Check domain availability, naming conflicts and relevant trademark considerations using reliable sources.

Do not purchase domains, register accounts or change production infrastructure without authorization.

Keep the existing Git repository unless a repository migration is explicitly approved.

Replace the old BRON product identity throughout the application.

# 03. PRODUCT VISION

Zapis KG is a unified business management platform for appointment-based service companies.

The platform must allow businesses to:

- Accept online appointments.
- Manage customers.
- Manage employees.
- Configure services.
- Organize schedules.
- Manage branches.
- Track business finances.
- Send notifications.
- Understand business performance.
- Manage subscriptions.
- Reduce scheduling conflicts.
- Improve customer retention.
- Automate routine operations.

The platform should initially serve Kyrgyzstan but maintain an architecture suitable for future regional expansion.

# 04. TARGET BUSINESS CATEGORIES

Support configurable business types:

- Barbershops.
- Beauty salons.
- Hair salons.
- Nail studios.
- Eyebrow studios.
- Cosmetic studios.
- Photography studios.
- Massage studios.
- Fitness studios.
- Personal trainers.
- Educational centers.
- Language schools.
- Private tutors.
- Automobile detailing businesses.
- Automobile repair services.
- Cleaning companies.
- Consultation services.
- Independent professionals.
- Other appointment-based businesses.

Do not hardcode all business logic around barbershops.

Use configurable services, appointment rules, resources, business terminology and working schedules.

Do not claim compliance with specialized healthcare regulations or introduce sensitive medical record management without a separate legal and security review.

# 05. AUTHORITATIVE DESIGN REFERENCES

Analyze actual reference websites using a browser.

Primary references:

https://linear.app/

https://www.fresha.com/

https://cal.com/

https://alteg.io/

https://vercel.com/design

https://vercel.com/geist/introduction

https://ui.shadcn.com/

https://www.notion.com/

https://stripe.com/

Study:

- Business dashboards.
- Booking experiences.
- Calendar interfaces.
- CRM systems.
- Table organization.
- Navigation.
- Forms.
- Analytics.
- Onboarding.
- Settings.
- Design systems.
- Empty states.
- Responsive behavior.
- Micro-interactions.

Create an original visual system.

Do not copy proprietary code, protected illustrations, logos or complete branded interfaces.

Document findings in:

docs/design/REFERENCE_ANALYSIS.md

# 06. INITIAL REPOSITORY RECOVERY

Before writing new code, inspect the existing repository.

Read:

- README.md
- AGENTS.md
- package.json
- Existing lockfiles.
- Existing environment examples.
- Docker configuration.
- Database schema.
- Migration history.
- Existing CI/CD.
- Existing API documentation.
- Existing development checkpoints.

Inspect:

- Git status.
- Current branch.
- Recent commits.
- Uncommitted changes.
- Existing frontend.
- Existing backend.
- Existing database.
- Authentication.
- Existing booking logic.
- Existing business modules.
- Current test coverage.
- Current deployment architecture.

Create an inventory:

KEEP.
REFACTOR.
REPLACE.
REMOVE.
IMPLEMENT.
BLOCKED.

Do not destroy existing working functionality or user changes.

Do not blindly rebuild the entire repository before understanding its current implementation.

# 07. COMPLETE ARCHITECTURE AUDIT

Identify:

- Architectural inconsistencies.
- Circular dependencies.
- Business logic inside UI components.
- Duplicate implementations.
- Inconsistent API contracts.
- Weak validation.
- Missing authorization.
- Tenant isolation vulnerabilities.
- Database design problems.
- Race conditions.
- Unused dependencies.
- Hardcoded credentials.
- Hardcoded mock data.
- Broken routes.
- Incomplete modules.
- Poor state management.
- Missing tests.
- Unnecessary abstractions.
- Performance bottlenecks.

Create:

docs/audit/INITIAL_AUDIT.md

docs/audit/ARCHITECTURE_AUDIT.md

docs/audit/SECURITY_AUDIT.md

Prioritize security, data integrity and core business functionality before visual enhancements.

# 08. TARGET TECHNOLOGY STACK

Preferred frontend:

- React.
- TypeScript strict mode.
- Vite.
- React Router.
- Tailwind CSS.
- shadcn/ui.
- TanStack Query.
- Zustand where necessary.
- React Hook Form.
- Zod.
- Lucide Icons.
- Recharts or another suitable charting library.
- Motion or CSS transitions.

Preferred backend:

- Node.js supported LTS release.
- NestJS.
- REST API.
- OpenAPI.
- PostgreSQL.
- Prisma ORM.
- Secure server-side sessions.
- Background job processing when required.

Infrastructure:

- pnpm.
- Docker.
- Docker Compose.
- GitHub Actions.
- Environment-based configuration.

Testing:

- Vitest.
- Jest or the existing compatible backend testing framework.
- Supertest.
- Playwright.
- Accessibility testing tools.

Inspect actual package compatibility and current official documentation.

Use stable supported versions.

Do not migrate working technologies merely to match this suggested stack.

Document meaningful architecture changes using ADRs.

# 09. ARCHITECTURE PRINCIPLES

Use a modular monolith architecture.

Do not introduce unnecessary microservices.

Separate:

- Presentation layer.
- Application layer.
- Domain logic.
- Infrastructure layer.
- Data access layer.
- External integrations.
- API contracts.

Organize backend functionality into independent business modules with explicit boundaries.

Frontend components must not contain critical business rules.

The backend must remain the authoritative source of business data and permissions.

Avoid excessive abstraction.

Choose maintainability over architectural complexity.

# 10. REPOSITORY STRUCTURE

Prefer a maintainable pnpm workspace structure when justified.

Suggested structure:

```text
zapis-kg/
├── apps/
│   ├── web/
│   └── api/
├── packages/
│   ├── ui/
│   ├── contracts/
│   ├── validation/
│   ├── config/
│   ├── i18n/
│   └── utils/
├── infrastructure/
│   ├── docker/
│   └── deployment/
├── scripts/
├── tests/
├── docs/
├── .github/
├── .env.example
├── compose.yaml
├── pnpm-workspace.yaml
└── package.json
```

Suggested frontend modules:

```text
apps/web/src/
├── app/
├── pages/
├── widgets/
├── features/
├── entities/
├── shared/
├── routes/
├── layouts/
├── styles/
└── locales/
```

Suggested backend modules:

```text
apps/api/src/
├── modules/
│   ├── auth/
│   ├── organizations/
│   ├── memberships/
│   ├── branches/
│   ├── staff/
│   ├── services/
│   ├── schedules/
│   ├── availability/
│   ├── bookings/
│   ├── customers/
│   ├── finances/
│   ├── subscriptions/
│   ├── payments/
│   ├── notifications/
│   ├── reports/
│   ├── audit/
│   └── platform-admin/
├── common/
├── infrastructure/
├── config/
└── main.ts
```

Adapt the structure to actual existing project requirements.

Do not create empty modules solely to match a directory diagram.

# 11. MULTI-TENANT ARCHITECTURE

Zapis KG must support multiple independent organizations.

Each organization owns its:

- Branches.
- Employees.
- Customers.
- Services.
- Appointments.
- Financial records.
- Settings.
- Reports.
- Notifications.
- Subscription.

Enforce tenant isolation at every relevant backend boundary.

Do not trust an organization identifier supplied by the browser without authorization checks.

Derive the active tenant from the authenticated session and verified membership.

Every tenant-owned query must enforce appropriate tenant scope.

Use database constraints and composite references where appropriate to prevent cross-tenant relationships.

Evaluate PostgreSQL Row-Level Security as additional protection where compatible with the chosen connection and transaction architecture.

Do not rely on frontend filtering for security.

Create automated cross-tenant access tests.

# 12. DATABASE ARCHITECTURE

Design a normalized and maintainable PostgreSQL schema.

Evaluate entities including:

- User.
- Session.
- Organization.
- OrganizationMembership.
- Role.
- Permission.
- Branch.
- Staff.
- StaffBranch.
- StaffService.
- ServiceCategory.
- Service.
- Resource.
- WorkingSchedule.
- ScheduleException.
- TimeOff.
- Customer.
- CustomerNote.
- Appointment.
- AppointmentService.
- AppointmentResource.
- AppointmentStatusHistory.
- WaitlistEntry.
- Invoice.
- Payment.
- Refund.
- Expense.
- Discount.
- GiftCard.
- LoyaltyTransaction.
- SubscriptionPlan.
- Subscription.
- Notification.
- NotificationPreference.
- Integration.
- AuditLog.
- IdempotencyKey.
- OutboxEvent.

Do not create unused tables without a corresponding business requirement.

Use explicit relationships and meaningful constraints.

Add indexes based on actual access patterns.

Preserve historical service names, prices and durations in appointment snapshots where necessary.

Store monetary values using exact decimal types or integer minor currency units.

Never use floating-point arithmetic for financial accounting.

# 13. DATABASE MIGRATIONS

Create safe versioned migrations.

Before destructive schema changes:

- Inspect existing data.
- Determine migration compatibility.
- Create backups where authorized.
- Validate migration on a separate database.
- Verify relationships.
- Verify row counts.
- Verify critical records.
- Document rollback or recovery procedures.

Do not reset a production database.

Do not run destructive schema synchronization against production.

Use realistic synthetic development seed data.

Never copy real customer personal information into public demo environments.

# 14. AUTHENTICATION

Implement a complete authentication system.

Support:

- Registration.
- Login.
- Logout.
- Email verification where available.
- Password reset.
- Session management.
- Session revocation.
- Account recovery.
- Secure invitation acceptance.

Use secure password hashing such as Argon2id through a maintained library.

Use secure session cookies with appropriate HttpOnly, Secure and SameSite settings.

Implement CSRF protection where necessary.

Do not store passwords or long-lived sensitive authentication tokens in LocalStorage.

Prevent account enumeration.

Implement login rate limiting.

Do not expose verification tokens in logs.

Optional two-factor authentication may be implemented when justified.

# 15. ROLES AND PERMISSIONS

Implement granular role-based access control.

Platform roles:

- Platform Owner.
- Platform Administrator.
- Authorized Support Operator.

Organization roles:

- Organization Owner.
- Organization Administrator.
- Branch Manager.
- Receptionist.
- Employee.
- Accountant.
- Read-only Analyst.

Customer role:

- Customer or verified guest.

Define a permission matrix.

Example permissions:

- booking.read
- booking.create
- booking.update
- booking.cancel
- customer.read
- customer.update
- staff.manage
- service.manage
- finance.read
- finance.manage
- reports.read
- billing.manage
- organization.manage

Enforce permissions server-side.

Never allow role escalation through user-controlled request fields.

Platform support access must be explicitly authorized, limited and audited.

# 16. ORGANIZATION ONBOARDING

Create a guided onboarding flow.

Step 1:

Create organization.

Step 2:

Choose business category.

Step 3:

Configure business information.

Step 4:

Create first branch.

Step 5:

Configure working hours.

Step 6:

Add services.

Step 7:

Add employees.

Step 8:

Configure public booking page.

Step 9:

Review booking rules.

Step 10:

Preview and publish.

Allow users to resume incomplete onboarding.

Prevent duplicate organization creation.

Provide a useful dashboard even before all optional setup steps are completed.

# 17. MULTI-BRANCH MANAGEMENT

Allow organizations to manage multiple branches.

Each branch supports:

- Name.
- Address.
- Contact information.
- Working hours.
- Time zone.
- Available services.
- Assigned employees.
- Resources.
- Booking rules.
- Public visibility.

Provide branch filtering throughout the CRM.

Prevent employees and bookings from being assigned to unauthorized branches.

Do not expose other organizations through branch identifiers.

# 18. SERVICE MANAGEMENT

Implement complete service management.

Service properties:

- Name.
- Description.
- Category.
- Duration.
- Price.
- Preparation time.
- Cleanup time.
- Available branches.
- Eligible employees.
- Required resources.
- Online booking availability.
- Active or archived status.

Support:

- Service categories.
- Employee-specific prices where configured.
- Employee-specific duration where configured.
- Combined services.
- Optional deposits.
- Service add-ons.
- Price history where needed.

Archive services rather than destroying historical appointments.

# 19. STAFF MANAGEMENT

Implement an employee management module.

Support:

- Employee profiles.
- Roles.
- Branch assignment.
- Service assignment.
- Working schedules.
- Breaks.
- Holidays.
- Time off.
- Appointment history.
- Performance indicators.
- Commission configuration.
- Optional compensation reports.
- Active or archived status.

Employees should see only information permitted by their role.

Do not expose private employee compensation information to unauthorized staff.

Do not claim automated payroll or legally compliant wage calculation without appropriate regional review.

# 20. SCHEDULE MANAGEMENT

Create a flexible scheduling engine.

Support:

- Weekly recurring schedules.
- Individual employee schedules.
- Branch opening hours.
- Breaks.
- Holidays.
- Vacation.
- Temporary schedule exceptions.
- Multiple working intervals.
- Overnight working intervals where supported.
- Service duration.
- Preparation and cleanup buffers.
- Resource capacity.

Use explicit time-zone handling.

Default business time zone:

Asia/Bishkek.

Store timestamps consistently.

Do not rely on the browser's time zone as the authoritative business time zone.

# 21. AVAILABILITY ENGINE

Create a reusable server-side availability engine.

Available time slots must consider:

- Branch schedule.
- Employee schedule.
- Service duration.
- Preparation time.
- Cleanup time.
- Existing appointments.
- Breaks.
- Time off.
- Resource availability.
- Minimum booking notice.
- Maximum advance booking period.
- Appointment cancellation rules.
- Configured capacity.

Generate available slots deterministically.

Revalidate availability during appointment creation.

The displayed availability is not a guarantee until the booking transaction succeeds.

# 22. DOUBLE-BOOKING PREVENTION

This is a critical release requirement.

Prevent concurrent requests from booking the same employee or exclusive resource for overlapping time periods.

Do not implement booking protection using only:

- Frontend disabled buttons.
- A preliminary availability check.
- In-memory JavaScript locks.

Use PostgreSQL transactions and database-enforced concurrency controls.

Evaluate exclusion constraints for exclusive time ranges, transactional locks and other appropriate database mechanisms.

Design explicitly for active appointment statuses, buffers and resource capacity.

Use idempotency protection for repeated appointment creation requests.

Return clear conflict responses and fresh availability when a slot has already been taken.

Create automated concurrency tests using simultaneous booking requests.

# 23. APPOINTMENT MANAGEMENT

Implement complete appointment lifecycle management.

Suggested statuses:

- Pending.
- Confirmed.
- Checked in.
- In progress.
- Completed.
- Cancelled.
- No show.

Define allowed status transitions.

Support:

- Create appointment.
- Confirm appointment.
- Reschedule.
- Change employee.
- Add services.
- Cancel.
- Mark no show.
- Complete.
- Add internal notes.
- View status history.

Record important changes in an audit trail.

Handle rescheduling transactionally.

Prevent invalid transitions and unauthorized updates.

Appointment payment status must remain separate from appointment attendance status.

# 24. PROFESSIONAL CALENDAR

Create a modern business calendar.

Support:

- Day view.
- Week view.
- Month view.
- Agenda view.
- Employee columns.
- Branch filtering.
- Service filtering.
- Status filtering.
- Current time indicator.
- Appointment details.
- Quick creation.
- Working hour visibility.
- Break visibility.

Optional drag-and-drop:

- Reschedule appointment.
- Change employee.
- Adjust duration where permitted.

Every drag action must be validated by the backend.

If validation fails, restore the previous UI state and explain the conflict.

Provide accessible non-drag alternatives.

On mobile, prioritize day and agenda views.

# 25. PUBLIC ONLINE BOOKING

Create a public booking experience for customers.

Suggested booking flow:

1. Select branch.
2. Select service.
3. Select specialist or any available specialist.
4. Select date.
5. Select time.
6. Enter required contact details.
7. Review appointment.
8. Confirm.
9. Display booking confirmation.

Make the flow fast and mobile-first.

Do not force account registration unless required by a clearly justified business rule.

Support verified guest booking where appropriate.

Collect only necessary customer information.

Display booking rules, cancellation conditions and price before confirmation.

Do not expose internal staff schedules or other customer information.

# 26. BUSINESS BOOKING PAGES

Allow each organization to configure a public booking page.

Suggested route:

/book/{organization-slug}

Support:

- Business name.
- Business logo.
- Description.
- Branches.
- Services.
- Employees.
- Contact information.
- Working hours.
- Booking policies.
- Brand colors.
- Approved gallery images.

Create shareable booking links.

Generate downloadable QR codes for actual booking URLs.

Validate organization slugs.

Prevent domain or organization impersonation.

Do not introduce custom-domain billing or infrastructure until genuinely required.

# 27. CUSTOMER CRM

Implement a complete customer management system.

Customer profile:

- Name.
- Phone.
- Email where provided.
- Preferred language.
- Appointment history.
- Preferred services.
- Preferred employee where known.
- Internal notes.
- Marketing consent status.
- Last visit.
- Total completed appointments.
- Verified spending totals.

Support:

- Search.
- Filtering.
- Sorting.
- Duplicate detection.
- Authorized profile merge.
- CSV import.
- CSV export.
- Customer segmentation.
- Archived customers.

Scope customer data strictly to the correct organization.

Provide appropriate privacy, correction and deletion workflows.

Do not expose customer contact information publicly.

# 28. CUSTOMER RETENTION

Implement useful retention features after core booking and CRM functionality is stable.

Possible functionality:

- Visit history.
- Returning customer indicators.
- Inactive customer segments.
- Loyalty programs.
- Discount codes.
- Gift certificates.
- Membership packages.
- Waitlists.
- Rebooking reminders.

Ensure rewards and discounts are calculated consistently.

Prevent duplicate redemption.

Separate operational reminders from marketing communications.

Marketing messages require appropriate consent and unsubscribe mechanisms.

Do not send unsolicited mass messages.

# 29. BUSINESS FINANCE MODULE

Create an operational finance module for organizations.

Support:

- Appointment revenue.
- Recorded payments.
- Refunds.
- Expenses.
- Discounts.
- Outstanding balances.
- Payment methods.
- Employee commissions.
- Daily financial summaries.
- Monthly financial summaries.
- Branch comparisons.

Support Kyrgyz som.

Use exact monetary arithmetic.

Maintain transaction history.

Do not silently overwrite completed payment records.

Use explicit correction or reversal workflows where required.

Clearly distinguish recorded payments from verified provider transactions.

Do not represent this module as certified accounting, payroll or tax filing software without appropriate review.

# 30. PAYMENT ARCHITECTURE

Create a payment provider abstraction.

Initially support:

- Cash payments recorded by authorized staff.
- Manual bank-transfer recording.
- Manual payment verification.
- Optional uploaded payment proof.

Prepare interfaces for future authorized payment-provider integrations.

Do not invent payment APIs.

Do not hardcode unverified merchant credentials.

Do not store payment card numbers, CVV codes or banking passwords.

Do not process real money in development environments.

Uploaded payment receipts are sensitive documents.

Use private storage, file validation, restricted access and appropriate retention.

If secure storage is unavailable, disable receipt uploads rather than storing sensitive files publicly.

# 31. MANUAL PAYMENT VERIFICATION

Implement a safe manual payment workflow.

Suggested payment statuses:

- Pending.
- Under review.
- Verified.
- Rejected.
- Expired.
- Refunded.

For payment proof:

- Record expected amount.
- Record currency.
- Record payment purpose.
- Record submitting account.
- Record submission time.
- Associate the proof with an invoice or payment request.
- Permit review only by authorized operators.
- Record the reviewing operator and decision.

An uploaded screenshot must not automatically establish payment success.

Require independent verification through an authorized payment record or approved merchant account before marking it verified.

Prevent duplicate use of payment proofs.

Do not use OCR results as proof of settlement.

# 32. SAAS SUBSCRIPTION SYSTEM

Implement a separate subscription system for businesses using Zapis KG.

Possible plan identifiers:

- TRIAL.
- STARTER.
- BUSINESS.
- PROFESSIONAL.
- ENTERPRISE.

Do not assume these are final commercial plan names.

Configure plan capabilities centrally.

Possible limits:

- Number of branches.
- Number of employees.
- Monthly booking capacity.
- Advanced analytics.
- Integrations.
- Export features.
- Customization.

Subscription states:

- Trial.
- Active.
- Past due.
- Expired.
- Cancelled.
- Suspended.

Enforce feature entitlements on the backend.

Do not rely only on hidden frontend buttons.

Provide clear grace-period behavior.

Do not unexpectedly delete business data when a subscription expires.

# 33. SUBSCRIPTION BILLING

Keep SaaS subscription billing separate from business customer payments.

Support:

- Subscription invoices.
- Billing periods.
- Renewal.
- Manual payment verification.
- Payment history.
- Upgrade.
- Downgrade.
- Cancellation.
- Trial expiration.
- Feature entitlement changes.

Do not charge real customers until merchant eligibility, payment-provider authorization, business registration, applicable policies and legal requirements have been reviewed by an authorized owner.

Use sandbox or synthetic payment flows during development.

Do not invent final subscription prices.

Maintain editable development pricing configuration.

# 34. PLATFORM ADMINISTRATION

Create a restricted platform administration application.

Support:

- Organization management.
- Subscription management.
- Billing review.
- Platform user management.
- Organization suspension.
- Feature configuration.
- Support requests.
- Audit events.
- System health.
- Notification delivery health.
- Platform usage statistics.

Platform administrators must not have unrestricted access to customer records merely because they operate the platform.

Use least-privilege permissions and explicit support access workflows.

Audit sensitive administrative actions.

Require additional confirmation for destructive operations.

# 35. BUSINESS DASHBOARD

Create a useful operational dashboard.

Show verified data:

- Today's appointments.
- Upcoming appointments.
- Completed appointments.
- Cancellations.
- No-show rate.
- Recorded revenue.
- Available employees.
- Customer activity.
- Branch performance.
- Recent business events.

Provide date and branch filters.

Calculate statistics on the backend using consistent business rules.

Do not invent dashboard values.

Use clearly labeled synthetic values in demo mode only.

Include meaningful empty states for new businesses.

# 36. ANALYTICS AND REPORTING

Implement reports for:

- Appointment volume.
- Revenue.
- Expenses.
- Recorded profit estimates where data is sufficient.
- Employee utilization.
- Popular services.
- Cancellation rates.
- Customer retention.
- Returning customers.
- Branch comparison.
- Booking source.

Define each metric precisely.

For example:

Employee utilization must use eligible working time and completed or scheduled appointment duration according to a clearly documented definition.

Use appropriate date-range handling and business time zones.

Support CSV export where useful.

Validate export permissions.

Protect spreadsheets against formula injection.

Avoid misleading charts and fabricated growth metrics.

# 37. NOTIFICATION SYSTEM

Create a modular notification system.

Supported channels where configured:

- In-app notifications.
- Telegram.
- Email.
- SMS through a future authorized provider.

Notification types:

- Appointment created.
- Appointment confirmed.
- Appointment rescheduled.
- Appointment cancelled.
- Upcoming appointment reminder.
- Subscription renewal.
- Payment review result.
- Staff invitation.
- Business alerts.

Implement:

- Notification preferences.
- Delivery status.
- Retry policies.
- Duplicate protection.
- Exponential backoff.
- Permanent failure handling.
- Idempotent processing.

Use a transactional outbox or equivalent reliable mechanism when introducing background notification delivery.

Do not send external notifications inside critical booking transactions.

Do not claim messages were delivered without provider confirmation.

# 38. TELEGRAM INTEGRATION

Implement an optional Telegram integration.

Businesses may receive:

- New booking alerts.
- Cancellation alerts.
- Rescheduling alerts.
- Daily summaries.
- Relevant operational notifications.

Employees may receive authorized appointment notifications.

Customers may receive messages only after explicitly linking or opting into the appropriate channel.

Use secure account-linking tokens.

Validate incoming Telegram webhook requests.

Validate user and chat authorization.

Escape user-generated content.

Store credentials only in secure server environments.

Do not reuse credentials belonging to NURAZIM Portfolio.

Do not send private customer details to public or unauthorized groups.

# 39. BRAND IDENTITY

Completely replace BRON branding.

Create a professional visual identity for Zapis KG.

Recommended design direction:

Precision SaaS.

Combine:

- Geist-inspired typography.
- Linear-inspired navigation.
- Cal.com-inspired booking simplicity.
- Fresha-inspired operational usability.
- Original Zapis KG brand elements.

Suggested primary palette:

- Ink: #101318.
- Primary Blue: #2454FF.
- White: #FFFFFF.
- Canvas: #F7F8FA.
- Border: #E4E7EC.
- Secondary Text: #667085.

Semantic colors:

- Success.
- Warning.
- Error.
- Information.

Evaluate accessibility and actual brand distinctiveness.

Do not blindly copy reference product branding.

# 40. LOGO AND BRAND ASSETS

Create at least three original logo directions.

Possible concepts:

A. An abstract Z formed from calendar cells.

B. A geometric symbol representing time and booking.

C. A modular Z with an original confirmation motif.

Evaluate:

- Distinctive silhouette.
- Memorability.
- Legibility.
- Small-size rendering.
- Monochrome compatibility.
- Professional appearance.
- Mobile app compatibility.

Create:

- Primary logo.
- Wordmark.
- Symbol.
- Horizontal logo.
- Light version.
- Dark version.
- Monochrome version.
- Favicon.
- Apple touch icon.
- PWA icons.
- Social preview assets.
- Profile avatar.
- GitHub README banner.

Replace obsolete BRON assets throughout active interfaces.

Do not use generic stock calendar icons as the final logo without original design work.

# 41. DESIGN SYSTEM

Implement a centralized design system.

Define:

- Design tokens.
- Colors.
- Typography.
- Spacing.
- Borders.
- Border radii.
- Shadows.
- Focus states.
- Icon sizes.
- Responsive breakpoints.
- Motion durations.
- Layer hierarchy.
- Table density.
- Form density.

Use consistent accessible component behavior.

Avoid excessive gradients, glassmorphism, unnecessary shadows and decorative backgrounds.

The product must feel like a professional business tool rather than a generic dashboard template.

# 42. UI COMPONENT LIBRARY

Create reusable components:

- Buttons.
- Inputs.
- Selects.
- Date pickers.
- Time pickers.
- Search fields.
- Comboboxes.
- Data tables.
- Pagination.
- Filters.
- Tabs.
- Dialogs.
- Drawers.
- Dropdown menus.
- Command palette.
- Toast notifications.
- Status badges.
- Calendar events.
- Charts.
- Breadcrumbs.
- Empty states.
- Error states.
- Loading skeletons.
- Confirmation dialogs.

Every component must support keyboard and touch interaction where relevant.

Create an internal component showcase.

Do not publish an incomplete UI-kit as part of the customer-facing application.

# 43. BUSINESS APPLICATION LAYOUT

Desktop:

- Collapsible left sidebar.
- Compact global header.
- Organization switcher.
- Branch selector.
- Global search.
- Notification center.
- User menu.
- Main content area.

Suggested navigation:

- Overview.
- Calendar.
- Appointments.
- Customers.
- Staff.
- Services.
- Branches.
- Finance.
- Reports.
- Notifications.
- Subscription.
- Settings.

Display navigation according to actual permissions.

Avoid unnecessary nested menus.

On smaller screens, use a drawer or carefully designed mobile navigation.

# 44. PUBLIC MARKETING WEBSITE

Create a separate professional product landing page.

Suggested sections:

- Hero.
- Product explanation.
- Booking demonstration.
- Main features.
- Supported business categories.
- Product screenshots.
- Benefits.
- Pricing when approved.
- Frequently asked questions.
- Contact.
- Registration.
- Login.

Suggested headline:

Run your business. Simplify every booking.

Russian equivalent:

Управляйте бизнесом. Упростите каждую запись.

Use actual product screenshots.

Do not claim nonexistent customers, ratings, certifications or market leadership.

Do not publish fake testimonials or fabricated company logos.

# 45. RESPONSIVE MOBILE CRM

The CRM must work on smartphones, not merely resize desktop tables.

Mobile requirements:

- Usable calendar agenda.
- Quick appointment creation.
- Customer search.
- Appointment details.
- Staff schedules.
- Payment recording where authorized.
- Notification center.
- Essential business statistics.
- Accessible organization switching.
- Touch-friendly forms.

Do not hide essential functionality.

Convert wide tables into suitable responsive representations.

Use horizontal scrolling only for components that genuinely require it.

Preserve access to the same underlying information.

# 46. MOTION AND INTERACTIONS

Use refined micro-interactions.

Examples:

- Menu transitions.
- Dialog appearance.
- Tab transitions.
- Button feedback.
- Expandable panels.
- Calendar appointment updates.
- Notification transitions.
- Loading-to-content transitions.

Prefer approximately 120–250 ms for routine transitions.

Do not use heavy 3D graphics, background videos or cinematic loading screens.

Respect prefers-reduced-motion.

Animations must not delay business operations.

# 47. LIGHT AND DARK THEMES

Implement complete:

- Light theme.
- Dark theme.
- System theme.

Use a centralized theme system.

Persist user preferences.

Prevent theme flashing.

Verify:

- Calendar readability.
- Chart colors.
- Form states.
- Tables.
- Dialogs.
- Notifications.
- Status indicators.
- Contrast.

Do not simply invert colors.

# 48. LOCALIZATION

Support:

- Russian — ru.
- Kyrgyz — ky.
- English — en.

Russian may be the initial default for the Kyrgyzstan market.

Provide an accessible language switcher.

Translate:

- Marketing pages.
- Authentication.
- Onboarding.
- CRM.
- Booking flow.
- Calendar.
- Settings.
- Reports.
- Notifications.
- Validation messages.
- Error messages.
- Billing.
- Accessibility labels.

Support correct pluralization and locale-sensitive formatting.

Use KGS as the default currency independently of language.

Verify Kyrgyz-specific characters and font support.

Do not publish untranslated keys.

Mark uncertain translations for human review rather than claiming native verification.

# 49. REGIONAL ADAPTATION

Default regional configuration:

Country: Kyrgyzstan.

Currency: KGS.

Time zone: Asia/Bishkek.

Telephone country code: +996.

Support:

- International phone formats.
- Local address fields.
- Regional date formatting.
- Business time zones.
- Localized currency display.
- Regional language preferences.

Validate telephone numbers using maintained standards-based tools where appropriate.

Do not assume every customer must have a Kyrgyz phone number.

Do not hardcode tax rates, public holidays or regulatory rules without verifying current official sources.

# 50. GLOBAL SEARCH

Create a permission-aware global search.

Search supported entities:

- Customers.
- Appointments.
- Employees.
- Services.
- Branches.
- Settings.
- Reports.

Implement tenant-scoped backend search.

Use pagination and appropriate indexes.

Support relevant spelling variations where practical.

Do not expose results belonging to another organization.

Do not return sensitive customer information to unauthorized roles.

# 51. API ARCHITECTURE

Create consistent REST API conventions.

Example route groups:

- /api/v1/auth
- /api/v1/organizations
- /api/v1/branches
- /api/v1/staff
- /api/v1/services
- /api/v1/schedules
- /api/v1/availability
- /api/v1/bookings
- /api/v1/customers
- /api/v1/finances
- /api/v1/subscriptions
- /api/v1/payments
- /api/v1/notifications
- /api/v1/reports
- /api/v1/admin
- /api/v1/public

Define consistent:

- Request validation.
- Response structures.
- Error codes.
- Pagination.
- Filtering.
- Sorting.
- Authentication.
- Authorization.
- Idempotency.

Generate OpenAPI documentation.

Do not expose sensitive internal endpoints publicly without authorization.

# 52. FRONTEND STATE MANAGEMENT

Use TanStack Query for remote server state where appropriate.

Use Zustand or local React state for:

- UI preferences.
- Selected branch.
- Sidebar state.
- Filters.
- Dialog state.
- Temporary non-sensitive interface data.

Do not duplicate server business data across multiple independent stores unnecessarily.

Implement appropriate query invalidation.

Clear or partition cached data when changing organizations or accounts.

Prevent sensitive data from appearing briefly after logout or tenant switching.

Use optimistic updates only when failure recovery is reliable.

# 53. REAL-TIME UPDATES

Support timely calendar and appointment updates.

Start with reliable query invalidation and appropriate polling where sufficient.

Evaluate Server-Sent Events or WebSockets when justified by actual usage.

Every real-time connection must enforce authentication and tenant scope.

Implement reconnect behavior.

Revalidate server state after connection recovery.

Avoid introducing Redis or a dedicated messaging infrastructure before it is necessary.

# 54. BACKGROUND JOBS

Introduce background processing for operations that must not delay user requests.

Examples:

- Scheduled reminders.
- Notification delivery.
- Report generation.
- Subscription expiration checks.
- Data export.
- Integration retries.

Use PostgreSQL-backed job processing or another maintainable solution compatible with the infrastructure.

Implement:

- Job ownership.
- Retry limits.
- Idempotency.
- Scheduling.
- Failure recording.
- Recovery after process restart.

Do not rely on in-memory timers for durable booking reminders.

Do not require expensive infrastructure unnecessarily.

# 55. SECURITY ENGINEERING

Follow current OWASP guidance.

Implement protection against:

- Broken access control.
- Cross-tenant data exposure.
- SQL injection.
- Cross-site scripting.
- CSRF.
- Insecure direct object references.
- Mass assignment.
- Session fixation.
- Credential abuse.
- Malicious uploads.
- Request abuse.
- Sensitive information leakage.

Use:

- Secure headers.
- Appropriate Content Security Policy.
- Restricted CORS.
- Request validation.
- Rate limiting.
- Least-privilege database roles.
- Secure environment variables.
- Dependency audits.
- Redacted logging.

Do not implement custom cryptographic algorithms.

Do not expose secrets in source code, frontend bundles, screenshots, logs or documentation.

# 56. PRIVACY AND PERSONAL DATA

Create a privacy-by-design architecture.

Collect only necessary customer and employee information.

Implement appropriate:

- Consent recording.
- Privacy notices.
- Data access requests.
- Correction.
- Export.
- Deletion.
- Retention policies.
- Backup protection.
- Restricted access.

Separate marketing consent from essential booking communications.

Do not collect sensitive personal data unnecessarily.

Do not claim full legal compliance without qualified regional review.

Create:

docs/legal/PRIVACY_REVIEW.md

docs/legal/COMMERCIAL_LAUNCH_CHECKLIST.md

Verify relevant Kyrgyzstan requirements using current authoritative sources before commercial launch.

# 57. AUDIT LOGGING

Record security-relevant and business-critical actions.

Examples:

- Login events.
- Role changes.
- Organization changes.
- Booking changes.
- Payment verification.
- Refunds.
- Subscription changes.
- Sensitive exports.
- Administrative access.

Include:

- Actor.
- Organization.
- Action.
- Target.
- Timestamp.
- Relevant redacted change information.
- Request identifier.

Prevent ordinary business users from altering audit records.

Restrict audit access.

Do not record passwords, tokens, full sensitive documents or unnecessary customer details.

# 58. FILE UPLOADS AND STORAGE

Support authorized uploads where required:

- Business logos.
- Employee profile images.
- Service images.
- Business galleries.
- Private payment proof.
- Authorized imports.

Validate actual file type, size and content.

Prevent executable uploads.

Use generated storage identifiers.

Separate public brand assets from private documents.

Do not store production uploads only on an ephemeral container filesystem.

Choose persistent storage according to actual hosting capabilities.

Disable features that cannot be deployed securely.

# 59. ERROR HANDLING

Implement consistent frontend and backend error handling.

Support:

- Invalid input.
- Authentication required.
- Permission denied.
- Booking conflict.
- Resource unavailable.
- Network failure.
- Rate limit.
- Integration failure.
- Unexpected server error.

Use understandable localized error messages.

Do not reveal stack traces or internal database details to users.

Preserve form inputs after recoverable errors.

Prevent duplicate submissions.

Provide retry actions where appropriate.

# 60. PERFORMANCE ENGINEERING

Optimize:

- Database queries.
- Indexes.
- Calendar loading.
- Large customer lists.
- Dashboard aggregates.
- Frontend bundle size.
- Image sizes.
- Network requests.
- Query caching.
- Route-level code splitting.
- Background processing.

Detect N+1 queries.

Use server-side pagination.

Avoid fetching complete organization datasets unnecessarily.

Measure real performance.

Document test conditions.

Do not claim support for millions of users without load-test evidence.

Define realistic initial capacity goals based on available infrastructure.

# 61. ACCESSIBILITY

Target WCAG 2.2 AA.

Verify:

- Keyboard navigation.
- Visible focus.
- Form labels.
- Error announcements.
- Contrast.
- Accessible dialogs.
- Accessible menus.
- Accessible calendars.
- Table semantics.
- Touch targets.
- Reduced-motion support.
- Screen reader behavior.

Provide alternatives to dragging.

Do not rely on color alone for appointment statuses.

Ensure booking can be completed without a mouse.

# 62. SEO AND PUBLIC DISCOVERY

Optimize public marketing and booking pages.

Consider appropriate prerendering or server rendering for public pages if the existing architecture requires it.

Preserve the React application architecture where practical.

Implement:

- Meaningful titles.
- Meta descriptions.
- Canonical URLs.
- Sitemap.
- Robots.txt.
- Open Graph.
- Localized metadata.
- Relevant structured data.
- True HTTP error responses where supported.

Index only appropriate public content.

Private CRM pages, account settings, customer records and admin routes must not be publicly indexable.

Remember that robots.txt and noindex are not substitutes for access control.

Do not publish fake review ratings or search-engine claims.

# 63. PWA EXPERIENCE

Evaluate Progressive Web App support.

Support:

- Installable application.
- Appropriate app icons.
- Manifest.
- Offline shell where safe.
- Network status.
- Update notifications.

Do not cache private authenticated data in shared service-worker caches.

Do not promise offline appointment creation unless a correct synchronization and conflict-resolution design is implemented.

Never show stale booking availability as guaranteed.

Clearly identify operations requiring an internet connection.

# 64. DEVELOPMENT DEMO ENVIRONMENT

Create a separate demonstration environment.

Provide synthetic data for:

- Multiple organizations.
- Branches.
- Employees.
- Services.
- Appointments.
- Customers.
- Financial records.
- Subscription states.

Create representative demo accounts with limited permissions where appropriate.

Do not publish production credentials.

Do not use a shared unrestricted administrator account.

Do not connect demo payments to real merchant accounts.

Do not send real notifications from demo environments.

Provide a repeatable demo reset mechanism.

# 65. LOCAL DEVELOPMENT

Create a reliable local development environment.

Provide:

- Supported Node.js version.
- pnpm configuration.
- Environment examples.
- PostgreSQL container.
- Migration commands.
- Seed commands.
- Development scripts.
- Test scripts.
- Build scripts.

Suggested developer experience:

```bash
pnpm install
docker compose up -d
pnpm db:migrate
pnpm db:seed
pnpm dev
```

These commands are proposed interfaces.

Implement and verify them against the actual repository.

Avoid making local development dependent on paid external services.

# 66. DOCKER AND INFRASTRUCTURE

Create production-appropriate container configurations where required.

Support:

- Multi-stage builds.
- Non-root containers.
- Health checks.
- Environment-based configuration.
- Graceful shutdown.
- Persistent database volumes.
- Internal database networking.
- Secure secret injection.
- Appropriate resource configuration.

Do not expose PostgreSQL directly to the public internet.

Do not bundle production secrets into container images.

Separate local development configuration from production deployment configuration.

# 67. HOSTING STRATEGY

Evaluate realistic deployment options for:

- Frontend.
- NestJS backend.
- PostgreSQL.
- Background worker.
- File storage.
- Domain.
- HTTPS.
- Backups.
- Monitoring.

Prefer low-cost or free-compatible development infrastructure.

Clearly distinguish development hosting from reliable production hosting.

Do not guarantee that a commercial SaaS can operate indefinitely for free.

Do not migrate infrastructure or subscribe to paid services without authorization.

Document:

- Free development option.
- Initial production option.
- Expected limitations.
- Potential costs.
- Upgrade triggers.
- Backup requirements.

# 68. BACKUP AND DISASTER RECOVERY

Implement a documented backup strategy.

Include:

- Database backups.
- Secure storage.
- Encryption where appropriate.
- Backup retention.
- Restore procedure.
- Migration recovery.
- Application rollback.

Test restoration on a separate environment.

Define recovery objectives appropriate to the infrastructure.

Do not claim disaster recovery is complete without a successful restore test.

# 69. CI/CD PIPELINE

Create or improve GitHub Actions.

Include appropriate:

- Dependency installation.
- Type checking.
- Linting.
- Unit tests.
- Integration tests.
- Database migration validation.
- Frontend build.
- Backend build.
- Browser tests.
- Security scans.
- Artifact creation.

Use minimal workflow permissions.

Do not expose deployment secrets to untrusted pull requests.

Do not automatically deploy database migrations before validation.

Respect existing account billing and runner restrictions.

Provide local validation commands if GitHub Actions is unavailable.

# 70. UNIT AND INTEGRATION TESTING

Create comprehensive tests for:

- Authentication.
- Session handling.
- Permissions.
- Tenant isolation.
- Availability calculations.
- Booking conflicts.
- Appointment status transitions.
- Rescheduling.
- Service duration.
- Schedule exceptions.
- Payment state transitions.
- Financial arithmetic.
- Subscription entitlements.
- Notification deduplication.
- Localization.
- File validation.

Use PostgreSQL integration tests for database-specific constraints.

Do not rely exclusively on mocked database behavior for concurrency testing.

Test both successful and rejected operations.

# 71. END-TO-END TESTING

Create complete Playwright scenarios.

Critical workflows:

1. Register a business account.
2. Create an organization.
3. Configure a branch.
4. Add an employee.
5. Add a service.
6. Configure a schedule.
7. Publish booking page.
8. Create a customer booking.
9. View booking in the CRM.
10. Reschedule booking.
11. Complete appointment.
12. Record payment.
13. Verify reports.
14. Cancel another appointment.
15. Switch organizations.
16. Verify permission restrictions.
17. Verify subscription limits.
18. Verify mobile booking.
19. Change language.
20. Change theme.

Test conflicting concurrent bookings.

Verify cross-tenant requests are rejected.

Do not mark the platform ready based solely on successful homepage rendering.

# 72. RESPONSIVE TEST MATRIX

Test representative sizes:

- 280 × 653.
- 320 × 568.
- 360 × 800.
- 375 × 812.
- 390 × 844.
- 430 × 932.
- 768 × 1024.
- 820 × 1180.
- 1024 × 768.
- 1280 × 800.
- 1440 × 900.
- 1728 × 1117.
- 1920 × 1080.
- 2560 × 1440.
- 3440 × 1440.

Test Chromium, Firefox and WebKit where practical.

Test:

- Portrait and landscape.
- Touch interaction.
- Mobile keyboards.
- Long Russian and Kyrgyz strings.
- Browser zoom.
- Light and dark themes.
- Large data tables.
- Calendars.
- Dialogs.
- Navigation.

Fix horizontal overflow, clipping, overlap and inaccessible controls.

Distinguish emulated viewport tests from real physical-device tests.

# 73. COMPLETE FUNCTIONALITY AUDIT

Audit every visible action.

Every button, menu, form, filter, link, dialog and interactive component must either:

- Perform its intended function.
- Be explicitly disabled with a clear explanation.
- Be removed until implemented.

Do not publish decorative controls that imitate unavailable functionality.

Remove unnecessary placeholders.

Do not display hardcoded mock business statistics in production.

Verify backend persistence after page refresh.

Verify permission checks using direct API requests, not only the UI.

# 74. PRODUCT RELEASE PRIORITIES

Divide development into three release levels.

LEVEL 1 — CORE MVP:

- Authentication.
- Organizations.
- Tenant isolation.
- Branches.
- Employees.
- Services.
- Schedules.
- Availability.
- Booking.
- Calendar.
- Customer CRM.
- Public booking pages.
- Basic business dashboard.
- Responsive interface.
- Essential security.

LEVEL 2 — BUSINESS MANAGEMENT:

- Finance.
- Reports.
- Telegram notifications.
- Employee performance.
- Data export.
- Waitlists.
- Customer retention.
- Improved onboarding.

LEVEL 3 — COMMERCIAL PLATFORM:

- Subscription entitlements.
- Billing.
- Manual payment review.
- Platform administration.
- Approved payment-provider integration.
- Production monitoring.
- Backup recovery.
- Legal readiness.
- Operational documentation.

Complete and validate core business workflows before adding advanced functionality.

Do not allow optional features to block a functional MVP.

# 75. IMPLEMENTATION ROADMAP

Phase 01 — Recover existing repository state.

Phase 02 — Complete architecture audit.

Phase 03 — Create database migration strategy.

Phase 04 — Research design references.

Phase 05 — Create Zapis KG branding.

Phase 06 — Establish design system.

Phase 07 — Reconstruct application architecture.

Phase 08 — Implement secure authentication.

Phase 09 — Implement multi-tenant organization system.

Phase 10 — Implement roles and permissions.

Phase 11 — Implement onboarding and branches.

Phase 12 — Implement employee management.

Phase 13 — Implement service management.

Phase 14 — Implement scheduling.

Phase 15 — Implement availability engine.

Phase 16 — Implement concurrency-safe booking.

Phase 17 — Build professional calendar.

Phase 18 — Build public booking pages.

Phase 19 — Build customer CRM.

Phase 20 — Build operational dashboard.

Phase 21 — Implement finance and reports.

Phase 22 — Implement notification infrastructure.

Phase 23 — Implement Telegram integration.

Phase 24 — Implement customer retention features.

Phase 25 — Implement subscription entitlements.

Phase 26 — Implement manual billing workflows.

Phase 27 — Implement platform administration.

Phase 28 — Build public marketing website.

Phase 29 — Complete responsive design.

Phase 30 — Complete localization and themes.

Phase 31 — Audit security and privacy.

Phase 32 — Optimize database and application performance.

Phase 33 — Complete automated testing.

Phase 34 — Validate infrastructure and backups.

Phase 35 — Prepare authorized deployment.

Phase 36 — Verify deployed functionality.

Phase 37 — Produce complete release documentation.

# 76. CONTINUOUS AUTONOMOUS EXECUTION

Do not stop after creating a design concept or implementation plan.

Implement actual working software.

Make routine engineering and design decisions independently.

Maintain:

- MASTER_PLAN.md
- PROGRESS.md
- NEXT_TASK.md
- TASK_QUEUE.md
- BLOCKERS.md
- DECISIONS.md
- TEST_RESULTS.md

Use task states:

- PENDING
- IN_PROGRESS
- IMPLEMENTED
- TESTED
- DEPLOYED
- VERIFIED
- BLOCKED

Record the exact next executable task.

If an external authorization requirement blocks one module, continue independent work on other modules.

Do not bypass account permissions, payment restrictions or security controls.

Do not pretend incomplete functionality is finished.

# 77. AGENT HANDOVER

Ensure Codex and Google Antigravity can continue development from the same repository.

Before handing over:

- Save all relevant changes.
- Update progress documentation.
- Record current branch.
- Record modified files.
- Record completed tests.
- Record failing tests.
- Record architectural decisions.
- Record unresolved blockers.
- Record the next task.

Do not restart the project when switching agents.

Do not run multiple autonomous coding agents against the same working tree concurrently.

Preserve user changes.

# 78. GIT WORKFLOW

Create an isolated development branch where appropriate.

Suggested branch:

feat/zapis-kg-rebuild

Create incremental meaningful commits.

Examples:

- refactor: restructure SaaS architecture
- feat: introduce Zapis KG brand identity
- feat: implement tenant isolation
- feat: implement secure appointment scheduling
- feat: rebuild business calendar
- feat: implement customer CRM
- feat: introduce subscription entitlements
- test: verify concurrent booking protection
- fix: resolve mobile layout regressions

Do not force-push.

Do not delete repository history.

Do not commit credentials.

Do not merge incomplete security-critical changes into production.

# 79. DOCUMENTATION

Create or update:

docs/architecture/OVERVIEW.md

docs/architecture/ADRS/

docs/architecture/MULTI_TENANCY.md

docs/architecture/BOOKING_ENGINE.md

docs/architecture/DATABASE_SCHEMA.md

docs/api/README.md

docs/design/DESIGN_SYSTEM.md

docs/brand/BRAND_GUIDELINES.md

docs/security/THREAT_MODEL.md

docs/security/PERMISSION_MATRIX.md

docs/security/TENANT_ISOLATION.md

docs/deployment/DEPLOYMENT_GUIDE.md

docs/deployment/BACKUP_RESTORE.md

docs/legal/COMMERCIAL_LAUNCH_CHECKLIST.md

docs/quality/TEST_RESULTS.md

docs/quality/PERFORMANCE_REPORT.md

Document actual implementation.

Do not generate documentation as a substitute for working software.

# 80. PRODUCTION RELEASE GATES

Do not declare commercial production readiness unless critical conditions are satisfied.

Required:

- Secure authentication.
- Verified tenant isolation.
- Correct authorization.
- Working booking lifecycle.
- Database-enforced booking concurrency protection.
- Reliable data persistence.
- Verified financial calculations.
- Safe payment workflows where enabled.
- Valid migrations.
- Tested backup restoration.
- No unresolved critical security vulnerabilities.
- Responsive essential workflows.
- Working localization.
- Successful automated tests.
- Actual deployment verification.
- Authorized domain configuration.
- Appropriate privacy and legal review.
- Verified owner authorization for real payments and messaging.

If these gates are not satisfied, release only an explicitly labeled development or staging version.

# 81. FINAL ACCEPTANCE CRITERIA

The completed Zapis KG release must demonstrate:

- Complete BRON-to-Zapis-KG rebranding.
- Original professional logo.
- Modern responsive design.
- Maintainable architecture.
- Real PostgreSQL persistence.
- Secure multi-tenant isolation.
- Working business onboarding.
- Branch management.
- Employee management.
- Service management.
- Scheduling.
- Availability calculation.
- Concurrent booking protection.
- Professional calendar.
- Public booking pages.
- Customer CRM.
- Operational analytics.
- Finance management.
- Notification architecture.
- Telegram integration where configured.
- Subscription entitlements.
- Authorized administration.
- Russian, Kyrgyz and English interfaces.
- Light and dark themes.
- Accessible interactions.
- Complete critical workflow tests.
- Clear deployment and recovery procedures.

Do not claim every optional module is production-ready if only the core MVP has been validated.

# 82. FINAL REPORT

Provide the final report in Russian.

Include:

- Initial project condition.
- Identified architectural problems.
- Implemented architecture.
- Database schema.
- Migration results.
- New brand identity.
- Logo and brand assets.
- Before-and-after screenshots.
- Completed business modules.
- Completed public booking functionality.
- Authentication verification.
- Tenant isolation test results.
- Concurrent booking test results.
- Finance verification.
- Notification status.
- Subscription status.
- Mobile screenshots.
- Translation verification.
- Performance results.
- Security findings.
- Accessibility findings.
- Git commits.
- Deployment status.
- Remaining tasks.
- External blockers.
- Required manual actions.
- Estimated infrastructure costs based on verified options.
- Actual commercial readiness status.

Clearly distinguish:

PLANNED.
IMPLEMENTED.
TESTED.
DEPLOYED.
PRODUCTION VERIFIED.

Do not fabricate results or deployment success.

# 83. FINAL EXECUTION DIRECTIVE

START ZAPIS KG 2.0 DEVELOPMENT NOW.

Transform BRON SaaS CRM into a professional appointment booking and business management platform.

Completely replace the old branding.

Create an original Zapis KG logo.

Reconstruct the architecture where necessary.

Implement real business logic.

Prioritize database integrity, tenant isolation, secure authentication and concurrency-safe booking.

Create a beautiful, practical and fully responsive interface.

Support Russian, Kyrgyz and English.

Design for Kyrgyzstan without preventing future regional expansion.

Avoid fake functionality, unnecessary complexity and expensive infrastructure.

Do not introduce AI APIs merely for marketing purposes.

Do not stop after creating mockups.

Build, test, document and prepare the product for authorized deployment.

Preserve existing valuable code and repository history.

Do not perform unauthorized financial transactions or purchase infrastructure.

Final release name:

Zapis KG 2.0 — Business Management Platform.

Suggested final commit:

feat: transform BRON SaaS CRM into Zapis KG 2.0 business management platform

Create release tag v2.0.0 only after the corresponding release scope has passed validation.

BEGIN IMPLEMENTATION.