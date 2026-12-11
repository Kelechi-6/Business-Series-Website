'use server';

import { Resend } from 'resend';
import { createNotification, NOTIFICATION_TYPES } from './notifications';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function sendContactEmail({ name, email, subject, message }) {
  try {
    const { data, error } = await resend.emails.send({
      from: process.env.CONTACT_FROM_EMAIL || 'Business Series <onboarding@resend.dev>',
      to: process.env.CONTACT_TO_EMAIL || process.env.CONTACT_EMAIL || 'hello@businessseries.com',
      replyTo: email,
      subject: `New Contact Form Submission: ${subject}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
          <h2 style="color: #333;">New Contact Form Submission</h2>
          <p><strong>From:</strong> ${name} (${email})</p>
          <p><strong>Subject:</strong> ${subject}</p>
          <hr style="border: none; border-top: 1px solid #eee; margin: 20px 0;">
          <p style="color: #555; line-height: 1.6;">${message.replace(/\n/g, '<br>')}</p>
          <hr style="border: none; border-top: 1px solid #eee; margin: 20px 0;">
          <p style="color: #999; font-size: 12px;">This message was sent from your website contact form.</p>
        </div>
      `,
    });

    if (error) {
      console.error('Resend error:', error);
      return { success: false, error: error.message };
    }

    // Create notification for new contact message
    await createNotification({
      title: 'New Contact Message',
      message: `${name} sent a message: ${subject}`,
      type: NOTIFICATION_TYPES.MESSAGE,
      link: '/admin/messages',
    });

    return { success: true, data };
  } catch (error) {
    console.error('Error sending email:', error);
    return { success: false, error: error.message };
  }
}
