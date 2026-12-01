import { defineConfig } from '@playwright/test';
export default defineConfig({
  testDir: './tests', use: { baseURL: 'http://localhost:4321', reducedMotion: 'reduce' },
  projects: [ {name:'desktop', use:{viewport:{width:1440,height:900}}}, {name:'mobile', use:{viewport:{width:390,height:844}}} ],
  webServer:{command:'npm run dev -- --host localhost', url:'http://localhost:4321', reuseExistingServer: !process.env.CI}
});
