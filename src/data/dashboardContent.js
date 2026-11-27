// الفئات العمرية: كل فئة ليها theme (ألوان) وصورة. key هي اللي بتظهر في الرابط /dashboard/3-5
// وهي نفسها اللي بتتبعت للـ API (GET /api/dashboard/3-5).
export const AGE_GROUPS = [
  { key: '3-5', label: 'Dashboard 3-5', title: '3-5', theme: 'cyan', hero: '/images/dash-boy-3-5.png' },
  { key: '5-8', label: 'Dashboard 5-8', title: '5-8', theme: 'yellow', hero: '/images/dash-girl-5-8.png' },
  { key: '8-12', label: 'Dashboard 8-12', title: '8-12', theme: 'blue', hero: '/images/dash-boy-8-12.png' },
  // ⚠️ مفيش تصميم لـ Special Needs، فاستخدمت ألوان 3-5 مؤقتاً لحد ما تبعتلي تصميمه.
  { key: 'special-needs', label: 'Special Needs', title: 'Special Needs', theme: 'cyan', hero: '/images/dash-boy-3-5.png' },
];

// الكروت التلاتة: key = اسم الحقل في رد الـ API.
export const STATS = [
  { key: 'totalLearners', label: 'Total Learners', icon: '/images/dash-chart.png' },
  { key: 'newUsers', label: 'New Users', icon: '/images/dash-users.png' },
  { key: 'completedTracks', label: 'Completed Tracks', icon: '/images/dash-trophy.png' },
];
