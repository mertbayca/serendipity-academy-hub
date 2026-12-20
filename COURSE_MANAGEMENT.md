# Managing ISA courses

Open `/admin/courses` on the academy website and sign in with the private editor key. Select a programme, edit it, then choose **Publish changes**. Each save updates one programme. Already open pages check for updates every minute and when visitors return to the tab.

- Use Zurich local time. Each existing session lasts 60 minutes. **Repeat first slot weekly** fills the remaining dates and times from the first session.
- **Booking open** requires a future schedule, a euro price and an ISA ThriveCart product URL. Check the product, amount and availability in ThriveCart before publishing. The editor only controls the website.
- **Waitlist** and **Sold out** hide individual booking links and allow visitors to register interest. The editor retains the schedule and prices. Open cohorts switch to the waitlist at the start of the first session date in Zurich.
- If someone else publishes an edit while you are working, copy your changes, reload the editor and check the latest values before reapplying them.
- On localhost the preview uses browser storage. Use the same browser and port when checking the catalogue. Preview edits stay local.

## Hosting

1. Use the existing HTTPS academy host with PHP and its normal route fallback to `index.html` for `/admin/courses`. Serve `/api/` through PHP. The API accepts editor requests from the www and bare academy domains.
2. PHP prefers `isa-course-data/courses.json` one level above the document root. To specify a different private writable folder outside the site, set `ISA_COURSE_DATA_DIR`. An explicit setting always wins. Each course uses `src/data/course-defaults.json` until it is first published.
3. Merge the update into the existing site. Upload the API and assets first, then `about.json` and `index.html`. Preserve the existing mail configuration, resources and rewrite rules. Keep the private editor key outside the website and source control.
4. Verify that `/api/course-settings.php` returns JSON, sign in and check the catalogue. Exclude this endpoint from any hosting cache. Check the next published change in a separate browser at `/courses` and on the relevant course pages.

## Shared hosting and permissions

If PHP cannot create the default private folder on first use, the editor can save in `api/course-data/courses.php`. Include `api/course-data/.htaccess` when uploading. It blocks web access on Apache. The data file also returns an empty 404 when executed by PHP. Keep PHP enabled for that directory. For other web servers, deny direct HTTP access to the directory in the server configuration.

Sign-in checks the lock and writes, renames, reads and removes a temporary file before opening the editor. If the host blocks storage, grant the PHP account access only to the folder named in the error. Never grant write access to everyone. If you have unsaved edits open, retry **Publish changes** after fixing permissions without refreshing the page.

Back up the active `courses.json` or `courses.php` outside the website. Preserve the data folder on each upload. Do not mirror-delete server files, rebuild in the live folder or copy runtime data into the source tree. The editor continues using an existing catalogue even if the default directory becomes writable later. If you change storage settings, migrate the data first.

## Access and recovery

The host reads the SHA-256 digest from `ISA_COURSE_KEY_SHA256` or `api/course-admin-hash.php`. The environment variable takes precedence. The generated hash file is ignored by Git. Preserve the deployed hash when building from a clean checkout.

To rotate the key, run `node scripts/create-course-key.mjs "$HOME/isa-editor-new.txt" --rotate` with an unused private filename outside the repository. Rebuild with `npm run build` and replace the deployed hash or update the environment variable. Store the new key securely.

## Individual editor keys

The owner key and its rotation procedure above stay independent of the other editors. An enabled owner key is required for the service. Additional editors can publish changes to all courses. Only their SHA-256 digests and labels are stored in the gitignored `api/course-editor-hashes.php`. Preserve this server file on future deployments.

- Add an editor with `node scripts/course-editor.mjs add NAME "$HOME/isa-NAME.txt"`.
- Replace one editor’s key with `node scripts/course-editor.mjs rotate NAME "$HOME/isa-NAME-new.txt"`.
- Remove one editor with `node scripts/course-editor.mjs revoke NAME`.

Run these commands from the current working copy with the latest hash file. Rebuild and upload only the updated editor hash file for subsequent key changes. Keep individual keys outside the site. Update any private owner records after rotation or revocation.
