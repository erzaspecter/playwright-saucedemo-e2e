import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  /* Jalankan tes secara paralel agar hemat waktu */
  fullyParallel: true,
  /* Gagal jika ada kode 'console.log' tertinggal (opsional, biar kode bersih) */
  forbidOnly: !!process.env.CI,
  /* Berapa kali coba lagi jika tes gagal (bagus untuk flaky tests) */
  retries: process.env.CI ? 2 : 1,
  /* Berapa banyak worker yang dipakai */
  workers: process.env.CI ? 1 : undefined,
  /* Reporter yang digunakan */
  reporter: [
    ['html'],
    ['list'] // Biar kelihatan progresnya di terminal
  ],
  
  use: {
    /* Base URL agar di skrip tes tinggal pakai '/' */
    baseURL: 'https://www.saucedemo.com',

    /* Ambil screenshot & video HANYA kalau tesnya gagal (biar gak menuh-menuhin storage) */
    trace: 'on-first-retry',
    launchOptions: {
      slowMo: 1000, // Memberikan jeda 1 detik (1000ms) di setiap gerakan
    },
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },

  /* Konfigurasi Browser */
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },
    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    },
  ],
});