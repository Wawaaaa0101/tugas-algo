// Data dummy realistis (7 hari + aktivitas per jam untuk heatmap)
export const dailyData = [
  { tanggal: 'Sen', screenTime: 245, fokus: 130, distraksi: 115 },
  { tanggal: 'Sel', screenTime: 310, fokus: 140, distraksi: 170 },
  { tanggal: 'Rab', screenTime: 278, fokus: 160, distraksi: 118 },
  { tanggal: 'Kam', screenTime: 352, fokus: 150, distraksi: 202 },
  { tanggal: 'Jum', screenTime: 298, fokus: 180, distraksi: 118 },
  { tanggal: 'Sab', screenTime: 410, fokus: 200, distraksi: 210 },
  { tanggal: 'Min', screenTime: 390, fokus: 210, distraksi: 180 },
];

export const appUsage = [
  { app: 'Instagram', durasi: 320 },
  { app: 'YouTube', durasi: 280 },
  { app: 'Twitter', durasi: 150 },
  { app: 'WhatsApp', durasi: 200 },
  { app: 'Browser', durasi: 180 },
  { app: 'Spotify', durasi: 90 },
];

// Data untuk scatter plot: screenTime vs produktivitas (%) per hari
export const scatterData = dailyData.map(day => ({
  screenTime: day.screenTime,
  produktivitas: (day.fokus / day.screenTime) * 100
}));

// Heatmap: intensitas per jam (0-23) berdasarkan data akumulasi dummy
export const hourlyIntensity = Array(24).fill(0).map((_, hour) => {
  if (hour >= 8 && hour <= 11) return Math.floor(Math.random() * 40 + 30);
  if (hour >= 19 && hour <= 22) return Math.floor(Math.random() * 50 + 50);
  if (hour >= 12 && hour <= 17) return Math.floor(Math.random() * 40 + 40);
  return Math.floor(Math.random() * 30);
});