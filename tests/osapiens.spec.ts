import { test, expect } from '@playwright/test';

test('Job Postings', async ({ page }) => {
  // Enable response listener BEFORE navigation
  const jobsApiPromise = page.waitForResponse('**/postings.json?_*');

  // Visit the careers page
  await page.goto('https://careers.osapiens.com/');

  const accept = page.getByRole('button', { name: 'Accept all' }).first();

  if (await accept.isVisible({ timeout: 1000 }).catch(() => false)) {
    await accept.click();
  }

  await expect(page).toHaveTitle(/Jobs at osapiens/);

  // Capture and validate API response
  const response = await jobsApiPromise;
  expect(response.ok(), 'Postings API response was not OK').toBeTruthy();

  const body = await response.json();
  const jobs: Array<{ title?: string }> = body.data ?? [];

  await page.getByRole('link', { name: 'View Jobs' }).first().click();

  // 1. Print number of open jobs
  console.log(`Open jobs: ${jobs.length}`);

  const titles = jobs.map(job => job.title ?? '').filter(Boolean);

  // 2. Fail if none contain "Quality"
  const hasQuality = titles.some(title =>
    title.toLowerCase().includes('quality')
  );

  expect(
    hasQuality,
    'Expected at least one job title to contain "Quality".'
  ).toBeTruthy();
});



/*
  3. Recommendations and improvement ideas:

  - Compare API job count with the number of rendered job cards in the UI.
  - Adopt page object model for better test structure and maintainability.
  - Extract API handling and all other future functions into a reusable helper within a seperate file.
  - Enable tracing/screenshots on failure for better CI debugging.
*/