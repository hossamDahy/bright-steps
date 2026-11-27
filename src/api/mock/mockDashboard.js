const delay = (ms = 400) => new Promise((r) => setTimeout(r, ms));

// الأرقام من التصميم. special-needs أرقامها تجريبية من عندي.
const DATA = {
  '3-5': { totalLearners: 5000, newUsers: 250, completedTracks: 75 },
  '5-8': { totalLearners: 3000, newUsers: 220, completedTracks: 80 },
  '8-12': { totalLearners: 7000, newUsers: 230, completedTracks: 90 },
  'special-needs': { totalLearners: 1200, newUsers: 90, completedTracks: 40 },
};

export const mockDashboard = {
  async getOverview(ageGroup) {
    await delay();
    return DATA[ageGroup] ?? DATA['3-5'];
  },
};
