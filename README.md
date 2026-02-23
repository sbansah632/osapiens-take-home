# laywright Take-Home Assignment

This project contains an automated Playwright test for the osapiens Careers page:

https://careers.osapiens.com/

The test:

1. Prints the number of open jobs.
2. Fails if none of the job titles contain the word **"Quality"**.
3. Uses the job postings API response as the source of truth.
4. Handles dynamic query parameters safely.

---

##  Tech Stack

- Playwright
- TypeScript
- Node.js

---

## Run tests
npx playwright test