# Email Service Setup Guide

This application includes email notification functionality that needs to be configured with your preferred email service provider.

## Current Status

The email notification endpoint (`/api/send-email/route.ts`) is set up as a placeholder that logs email details to the console. To enable actual email sending, you need to integrate with an email service provider.

## Recommended Email Services

### 1. Resend (Recommended)
- Modern, developer-friendly API
- Easy Next.js integration
- Generous free tier

**Setup:**
```bash
npm install resend
```

Add to `/app/api/send-email/route.ts`:
```typescript
import { Resend } from 'resend'

const resend = new Resend(process.env.RESEND_API_KEY)

await resend.emails.send({
  from: 'orders@yourdomain.com',
  to: customerEmail.to,
  subject: customerEmail.subject,
  html: customerEmail.html,
})
```

Add environment variable: `RESEND_API_KEY`

### 2. SendGrid
- Established email service
- Reliable delivery

**Setup:**
```bash
npm install @sendgrid/mail
```

### 3. AWS SES
- Cost-effective for high volume
- Requires AWS account

## Email Templates

The application sends two types of emails:

### Custom Dress Orders
- **Customer Confirmation**: Confirms order receipt with details
- **Admin Notification**: Alerts admin team of new order

### Wedding Dress Orders
- **Customer Confirmation**: Confirms consultation request
- **Admin Notification**: Alerts admin team of new consultation request

## Configuration Steps

1. Choose your email service provider
2. Install the required package
3. Add API keys to environment variables
4. Update `/app/api/send-email/route.ts` with your service's API calls
5. Replace `admin@atelierelegance.com` with your actual admin email
6. Test email sending with a test order

## Admin Email Configuration

Update the admin email address in `/app/api/send-email/route.ts`:
- Line 37: `to: 'your-admin@email.com'`
- Line 87: `to: 'your-admin@email.com'`

## Testing

To test email functionality:
1. Submit a test order through the form
2. Check console logs for email details
3. Verify emails are received once integrated with your service
4. Test both custom dress and wedding dress order types
