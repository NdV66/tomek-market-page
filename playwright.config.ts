import { defineConfig, devices } from '@playwright/test';

// Runs against the production build: `npm run build` first.
export default defineConfig({
    testDir: 'e2e',
    forbidOnly: !!process.env['CI'],
    use: { baseURL: 'http://localhost:4321' },
    webServer: {
        command: 'node e2e/serve.mjs',
        url: 'http://localhost:4321',
        reuseExistingServer: !process.env['CI'],
    },
    projects: [
        { name: 'desktop', use: { ...devices['Desktop Chrome'] } },
        { name: 'mobile', use: { ...devices['Pixel 7'] } },
    ],
});
