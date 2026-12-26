# Put the Nexora Academy site online

These steps use Render. It gives the site a secure address and a permanent disk, and `render.yaml` in this repository holds the settings. The site runs in Singapore, the closest Render region to Japan and the Philippines.

**Cost:** one Starter web service and a 1 GB disk. Render shows the exact monthly price before you confirm. The free plan does not work, because it has no permanent disk and student progress would be lost.

## Create the site

1. Merge the student site pull request on GitHub.
2. Make an account at https://render.com with the school's email, and add a payment method. Turn on two-step sign-in: whoever controls this account controls all student data.
3. Choose **New**, then **Blueprint**. Connect GitHub and choose this repository.
4. Fill in the three values Render asks for:
   - `FIRST_STAFF_NAME`: the staff member's full name
   - `FIRST_STAFF_EMAIL`: their email
   - `FIRST_STAFF_PASSWORD`: a temporary password of at least 12 characters
5. Check the price and confirm. The first build takes a few minutes.
6. Open the address Render shows, sign in as staff and choose your own password.
7. In Render, open **Environment** and delete `FIRST_STAFF_PASSWORD`. It is not needed again.

If the site does not start, open **Logs**. A short temporary password or an incomplete email is reported there.

## Test before students join

- Register a test student on a phone, approve them as staff, finish one lesson, sign out and sign in again. The progress must still be there.
- In Render, choose **Manual Deploy**, then **Restart service**. Sign in once more and check the progress again. This proves the disk is working.
- Try to print a lesson. Only one line of text should come out.
- Close the test account.

## Use the school's own address

In Render, open **Settings**, then **Custom Domains**, and add an address such as `study.yourschool.com`. Render shows the record to add where you bought the domain, and sets up HTTPS by itself.

## Backups

The site saves a complete copy of its data each day in `/var/data/backups` and keeps the last 14. Render also takes a daily snapshot of the disk.

Both are kept with Render. Once a month, download the newest file from `/var/data/backups` using the SSH details in Render, and keep it somewhere private. It holds student names and emails.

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

- Add a privacy notice: what the school keeps (name, email, study record), why, for how long, who can see it, and how to ask for deletion. Have it checked for each country your students live in.
- Have the exam modules checked by someone who works in each job.
- Decide who approves accounts and answers password requests. The site does not send email yet.
