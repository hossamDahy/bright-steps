import { api } from './client.js';
import { ENDPOINTS } from './config.js';
import { mockDashboard } from './mock/mockDashboard.js';

const USE_MOCK = import.meta.env.VITE_USE_MOCK === 'true';

// المتوقع من الـ .NET: { totalLearners, newUsers, completedTracks } (أرقام).
// signal بيسمح بإلغاء الطلب لو الأدمن غيّر الفئة بسرعة.
export const dashboardService = {
  getOverview: (ageGroup, signal) =>
    USE_MOCK ? mockDashboard.getOverview(ageGroup) : api.get(ENDPOINTS.dashboard(ageGroup), { signal }),
};
