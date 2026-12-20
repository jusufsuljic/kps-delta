# KPS Delta website

The public website runs as its own Next.js deployment. Club applications, event registrations and inquiries use the Delta Range App backend.

## Development and deployment

Use Node.js 20.9 or later. Run `npm ci`, `npm run lint` and `npm run build`. Run `npm run dev` to preview locally.

Set `DELTA_APP_URL` to the HTTPS dashboard/API origin for the matching environment, or a loopback URL for local testing. Set `WEBSITE_REGISTRATION_SECRET` to the same server-only secret configured on the backend. Configure both in the hosting environment before deploying, and deploy the backend first. Use isolated backend data for previews.

The website lists events published to **Website** in the dashboard. **Website course** places an event on the corresponding Pistol Level 1 or Low Light page. Create one event for each bookable timeslot and set its capacity and website registration status. Attendees use their Delta account, and staff confirm event payments in the dashboard. Membership applications appear under **Membership requests**. Contact submissions appear under **Support inbox → Website inquiries**.

The website does not read or write Google Sheets. Reconcile outstanding records from the previous site before disabling its Google access.
