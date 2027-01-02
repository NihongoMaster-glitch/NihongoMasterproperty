# Put the Nexora Academy site online

These steps use Render. It gives the site a secure address and a permanent disk, and `render.yaml` in this repository holds the settings. The site runs in Singapore, the closest Render region to Japan and the Philippines.

**Cost:** one Starter web service and a 1 GB disk. Render shows the exact monthly price before you confirm. The free plan does not work, because it has no permanent disk and student progress would be lost.

## Create the site

1. Merge the student site pull request on GitHub.
2. Make an account at https://render.com with the school's email, and add a payment method. Turn on two-step sign-in: whoever controls this account controls all student data.
3. Choose **New**, then **Blueprint**. Connect GitHub and choose this repository.
4. Fill in the five values Render asks for:
   - `SCHOOL_LEGAL_NAME`: the registered name of the school or company, shown in the privacy notice
   - `PRIVACY_CONTACT`: an email or phone number for privacy questions, shown in the privacy notice
   - `FIRST_STAFF_NAME`: the staff member's full name
   - `FIRST_STAFF_EMAIL`: their email
   - `FIRST_STAFF_PASSWORD`: a temporary password of at least 12 characters
5. Check the price and confirm. The first build takes a few minutes.
6. Open the address Render shows, sign in as staff and choose your own password.
7. In Render, open **Environment** and delete `FIRST_STAFF_PASSWORD`. It is not needed again.

If the site does not start, open **Logs**. A short temporary password or an incomplete email is reported there.

## Test before students join

- Register a test student on a phone, record their payment as staff (this opens the account and the book), finish one lesson, sign out and sign in again. The progress must still be there.
- In Render, choose **Manual Deploy**, then **Restart service**. Sign in once more and check the progress again. This proves the disk is working.
- Try to print a lesson. Only one line of text should come out.
- Close the test account.

## Use the school's own address

In Render, open **Settings**, then **Custom Domains**, and add an address such as `study.yourschool.com`. Render shows the record to add where you bought the domain, and sets up HTTPS by itself.

## Backups

The site saves a complete copy of its data each day in `/var/data/backups` and keeps the last 14. Render also takes a daily snapshot of the disk.

Student files (certificates, resumes, payment receipts and other documents) are in `/var/data/files.db`. They are not in the daily copies, so a removed file is really gone from them. Render's disk snapshot covers them. All student files together can use up to 400 MB of the 1 GB disk.

Both are kept with Render. Once a month, download the newest file from `/var/data/backups` using the SSH details in Render, and keep it somewhere private. It holds student names, emails, addresses and payment records.

The privacy notice says deleted students stay in backups for up to 14 days. So keep only the newest downloaded copy, and after deleting a student, replace it within 14 days. If you ever restore a backup, delete again any student who was deleted after it was made.

To restore a copy, open **Shell** in Render and run these, using the date you want:

```bash
cp /var/data/backups/nexora-2027-01-15.db /var/data/restore.db
```

```bash
rm -f /var/data/nexora.db-wal /var/data/nexora.db-shm && mv /var/data/restore.db /var/data/nexora.db
```

Then choose **Restart service** straight away. Anything students did after that backup is lost, so do this only when the data is damaged.

## Updates

A change merged on GitHub goes online by itself after its checks pass. The site is away for a short time during each update, so merge outside study hours. Progress is not affected.

## Before inviting students

- Read the privacy notice at `/privacy` and have it checked for each country your students live in. The text is in `src/pages/Privacy.tsx`. After any change in meaning, change the date in `server/privacy.ts`; students must then agree again before studying.
- Decide how long to keep closed accounts. The site keeps them until staff delete them.
- Decide who answers deletion requests. They appear at the top of the Students page.
- Have the exam modules checked by someone who works in each job.
- Decide who approves accounts and answers password requests. The site emails staff about new receipts only, once email alerts are set up.

## Payment details

Before students join, sign in as staff, open **Books and prices** and fill in **Payment details** (GCash, bank or both). Saving needs your staff password. Only students with an account, and staff, can see them. Send a small test payment to check the numbers.

## Email alerts for receipts

Staff can get an email when a student sends a payment receipt. The site works without this. It uses Brevo, whose free plan sends up to 300 emails a day.

1. Make an account at https://www.brevo.com with the school's email. Turn on two-step sign-in.
2. In Brevo, add the school's email as a sender and confirm it. An address on the school's own domain arrives more reliably than a free address such as Gmail.
3. Make an API key in Brevo. Treat it like a password: never send it by chat or email.
4. In Render, open **Environment** and add:
   - `BREVO_API_KEY`: the key
   - `ALERT_FROM`: the sender email from step 2
   - `SITE_URL`: only if you use the school's own address, for example `https://study.yourschool.com`
5. In Brevo, open **Settings**, **Security**, **Authorized IPs** and turn off blocking for API keys. Otherwise Brevo can start blocking the site after about 30 days, because the site's network address can change.
6. Sign in to the site as staff, open **My Account** (your name at the top) and choose **Send a test email**.

Every active staff account gets the emails until it turns them off in **My Account**. An email names the book only, never the student. One student causes at most one email in 10 minutes, unless staff refuse the receipt. The site sends at most 30 alerts an hour, so on a busy day also check the Students page.
