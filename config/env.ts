export const ENV = {
  baseUrl: process.env.BASE_URL || 'https://sgtestinginstituteapp.onrender.com',
   apiBaseUrl: process.env.API_BASE_URL || 'https://sgtestinginstitute.onrender.com/api',
  headless: process.env.HEADLESS === 'false',
  browser: process.env.BROWSER || 'chromium',
  defaultTimeout: 30000
};

