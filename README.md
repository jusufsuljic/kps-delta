# KPS Delta website

The public website runs as its own Next.js deployment. Club applications, event registrations and inquiries use the Delta Range App backend.

## Development and deployment

Use Node.js 20.9 or later. Run `npm ci`, `npm run lint` and `npm run build`. Run `npm run dev` to preview locally.

Set `DELTA_APP_URL` to the HTTPS dashboard/API origin for the matching environment, or a loopback URL for local testing. Set `WEBSITE_REGISTRATION_SECRET` to the same server-only secret configured on the backend. Configure both in the hosting environment before deploying, and deploy the backend first. Use isolated backend data for previews.

The **Website** publication channel makes an event visible on the public site. **Website course** puts it on the corresponding Pistol Level 1 or Low Light form. Select **All users**, add optional time slots or capacity, and open registration. Visitors fill in the public event and membership forms on this site. Staff process them in the Delta dashboard under **Events** and **Membership requests → Website membership applications**. Contact submissions appear under **Support inbox → Website inquiries**.

The website does not read or write Google Sheets. Reconcile outstanding records from the previous site before disabling its Google access.
