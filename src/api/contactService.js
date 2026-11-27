import { api } from './client.js';
import { ENDPOINTS } from './config.js';

// إرسال رسالة التواصل (عامة: مفيش حاجة لتوكن).
export const contactService = {
  send: ({ name, subject, email, message }) =>
    api.post(ENDPOINTS.contact, { name, subject, email, message }, { auth: false }),
};
