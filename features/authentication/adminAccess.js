export const ADMIN_EMAILS = [
  'johnsonivsamuel@gmail.com',
  'gurwinx766@gmail.com',
];

export const isAdminEmail = (email) =>
  typeof email === 'string' && ADMIN_EMAILS.includes(email.toLowerCase());
