-- Read-only preflight. Include archived appointments and never emit personal fields.
BEGIN READ ONLY;
SELECT count(*) AS appointments,
       count(*) FILTER (WHERE u.id IS NULL) AS invalid_masters,
       count(*) FILTER (WHERE s.id IS NULL) AS invalid_services,
       count(*) FILTER (WHERE c.id IS NULL) AS invalid_clients,
       count(*) FILTER (WHERE a."packageId" IS NOT NULL AND p.id IS NULL) AS invalid_packages
FROM "Appointment" a
LEFT JOIN "User" u ON (a."companyId", a."masterId") = (u."companyId", u.id)
LEFT JOIN "Service" s ON (a."companyId", a."serviceId") = (s."companyId", s.id)
LEFT JOIN "Client" c ON (a."companyId", a."clientId") = (c."companyId", c.id)
LEFT JOIN "ServicePackage" p ON (a."companyId", a."packageId") = (p."companyId", p.id);
COMMIT;
