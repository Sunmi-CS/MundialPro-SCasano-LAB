INSERT INTO "User" (id, name, email, password, role, "totalPoints", "createdAt", "updatedAt")
VALUES (
  gen_random_uuid(),
  'Administrador',
  'admin@mundialpro.com',
  '$2b$10$4U4NGbaeD2RIg7JR4Dh0Qeiiy0PYlrXCmC0aVd.u0jMkius8q2Zve',
  'ADMIN',
  0,
  now(),
  now()
)
ON CONFLICT (email) DO UPDATE SET
  password = '$2b$10$4U4NGbaeD2RIg7JR4Dh0Qeiiy0PYlrXCmC0aVd.u0jMkius8q2Zve',
  role = 'ADMIN';

SELECT email, role FROM "User" WHERE email = 'admin@mundialpro.com';
