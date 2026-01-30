import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  try {
    const { type, data } = await request.json()

    // In a production environment, you would integrate with an email service
    // like Resend, SendGrid, or AWS SES here.
    // For now, this is a placeholder that logs the email details

    if (type === 'custom_dress') {
      console.log('[v0] Custom Dress Order Email:', {
        to: data.customer_email,
        subject: 'Custom Dress Order Received - Atelier Élégance',
        customer: data.customer_name,
        dressType: data.dress_type,
        occasion: data.occasion,
      })

      // Example email content structure:
      const customerEmail = {
        to: data.customer_email,
        subject: 'Your Custom Dress Order Has Been Received',
        html: `
          <h1>Thank You for Your Order!</h1>
          <p>Dear ${data.customer_name},</p>
          <p>We have received your custom dress order and are excited to bring your vision to life.</p>
          <h2>Order Details:</h2>
          <ul>
            <li>Dress Type: ${data.dress_type}</li>
            <li>Occasion: ${data.occasion}</li>
            <li>Style: ${data.style_preference}</li>
            <li>Budget Range: ${data.budget_range}</li>
            <li>Timeline: ${data.timeline}</li>
          </ul>
          <p>Our team will review your order and reach out within 24 hours to discuss next steps.</p>
          <p>Best regards,<br>Atelier Élégance Team</p>
        `,
      }

      const adminEmail = {
        to: 'admin@atelierelegance.com', // Replace with actual admin email
        subject: 'New Custom Dress Order',
        html: `
          <h1>New Custom Dress Order Received</h1>
          <p><strong>Customer:</strong> ${data.customer_name}</p>
          <p><strong>Email:</strong> ${data.customer_email}</p>
          <p><strong>Phone:</strong> ${data.customer_phone}</p>
          <h2>Order Details:</h2>
          <ul>
            <li>Dress Type: ${data.dress_type}</li>
            <li>Occasion: ${data.occasion}</li>
            <li>Style: ${data.style_preference}</li>
            <li>Budget: ${data.budget_range}</li>
            <li>Timeline: ${data.timeline}</li>
          </ul>
          <p>Login to the admin dashboard to view full details and update status.</p>
        `,
      }

      // TODO: Send actual emails using your email service
      // await emailService.send(customerEmail)
      // await emailService.send(adminEmail)
    } else if (type === 'wedding_dress') {
      console.log('[v0] Wedding Dress Order Email:', {
        to: data.contact_email,
        subject: 'Wedding Dress Consultation Request Received - Atelier Élégance',
        bride: data.bride_name,
        weddingDate: data.wedding_date,
        consultationDate: data.preferred_consultation_date,
      })

      const customerEmail = {
        to: data.contact_email,
        subject: 'Your Wedding Dress Consultation Request Has Been Received',
        html: `
          <h1>Thank You for Choosing Atelier Élégance!</h1>
          <p>Dear ${data.bride_name},</p>
          <p>We are thrilled to be part of your wedding journey and help create your dream dress.</p>
          <h2>Consultation Request Details:</h2>
          <ul>
            <li>Wedding Date: ${new Date(data.wedding_date).toLocaleDateString()}</li>
            <li>Preferred Consultation: ${new Date(data.preferred_consultation_date).toLocaleDateString()} - ${data.preferred_consultation_time}</li>
            <li>Silhouette: ${data.dress_silhouette}</li>
            <li>Budget Range: ${data.budget_range}</li>
          </ul>
          <p>Our team will reach out within 24 hours to confirm your consultation appointment and discuss your vision.</p>
          <p>We look forward to creating something beautiful together!</p>
          <p>Best regards,<br>Atelier Élégance Team</p>
        `,
      }

      const adminEmail = {
        to: 'admin@atelierelegance.com', // Replace with actual admin email
        subject: 'New Wedding Dress Consultation Request',
        html: `
          <h1>New Wedding Dress Consultation Request</h1>
          <p><strong>Bride:</strong> ${data.bride_name}</p>
          <p><strong>Email:</strong> ${data.contact_email}</p>
          <p><strong>Phone:</strong> ${data.contact_phone}</p>
          <h2>Details:</h2>
          <ul>
            <li>Wedding Date: ${new Date(data.wedding_date).toLocaleDateString()}</li>
            <li>Preferred Consultation: ${new Date(data.preferred_consultation_date).toLocaleDateString()} - ${data.preferred_consultation_time}</li>
            <li>Silhouette: ${data.dress_silhouette}</li>
            <li>Neckline: ${data.neckline_preference}</li>
            <li>Budget: ${data.budget_range}</li>
          </ul>
          <p>Login to the admin dashboard to view full details and schedule the consultation.</p>
        `,
      }

      // TODO: Send actual emails using your email service
      // await emailService.send(customerEmail)
      // await emailService.send(adminEmail)
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('[v0] Email sending error:', error)
    return NextResponse.json(
      { error: 'Failed to send email notification' },
      { status: 500 }
    )
  }
}
