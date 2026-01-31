import nodemailer from 'nodemailer';

// Email service for sending inquiry notifications
// In production, configure with your SMTP settings

let transporter: nodemailer.Transporter | null = null;

function getTransporter() {
  if (!transporter) {
    transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: parseInt(process.env.SMTP_PORT || '587'),
      secure: false, // true for 465, false for other ports
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASSWORD,
      },
    });
  }
  return transporter;
}

export interface InquiryEmailData {
  listingTitle: string;
  listingUrl: string;
  inquirerName: string;
  inquirerEmail: string;
  inquirerPhone?: string;
  message: string;
}

/**
 * Send email notification to admin about new inquiry
 */
export async function sendInquiryNotification(data: InquiryEmailData): Promise<void> {
  const adminEmail = process.env.ADMIN_EMAIL;
  
  if (!adminEmail) {
    console.warn('ADMIN_EMAIL not configured, skipping email notification');
    return;
  }

  try {
    // Only send email if SMTP is configured
    if (process.env.SMTP_HOST && process.env.SMTP_USER) {
      const emailTransporter = getTransporter();
      await emailTransporter.sendMail({
        from: process.env.SMTP_USER,
        to: adminEmail,
        subject: `New Inquiry: ${data.listingTitle}`,
        html: `
          <h2>New Property Inquiry</h2>
          <p><strong>Property:</strong> ${data.listingTitle}</p>
          <p><strong>View Listing:</strong> <a href="${data.listingUrl}">${data.listingUrl}</a></p>
          <hr>
          <p><strong>From:</strong> ${data.inquirerName}</p>
          <p><strong>Email:</strong> ${data.inquirerEmail}</p>
          ${data.inquirerPhone ? `<p><strong>Phone:</strong> ${data.inquirerPhone}</p>` : ''}
          <p><strong>Message:</strong></p>
          <p>${data.message.replace(/\n/g, '<br>')}</p>
        `,
      });
    } else {
      // Log if SMTP not configured
      console.log('📧 New Inquiry Notification (SMTP not configured):', {
        to: adminEmail,
        listing: data.listingTitle,
        from: data.inquirerName,
        email: data.inquirerEmail,
      });
    }
  } catch (error) {
    console.error('Failed to send inquiry notification email:', error);
    // Don't throw - email failure shouldn't break the inquiry submission
  }
}
