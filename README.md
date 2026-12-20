# GitHub Actions Execution Lab

Run locally: `npm install`, `npm run dev`, `npm test`, `npm run build`.

Push all files (including .github) to a GitHub repository. Open Actions > Execution Control Lab > Run workflow. The workflow must be on the default branch.

Try all four combinations of fail_build and fail_test. Both false skips notify; any true runs notify. A build failure skips Verify build output and runs Handle build job failure. The failure handler does not change the failed job's status. Notification is a log message only.

Dependencies are installed using npm install; no lockfile is supplied. Generate and commit a lockfile and switch to npm ci for reproducible CI.
