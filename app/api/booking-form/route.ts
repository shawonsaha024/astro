import { NextRequest, NextResponse } from 'next/server';
import { Resend } from 'resend';

export async function POST(request: NextRequest) {
  try {
    const data = await request.json();
    const { name, email, phone, dob, time, place, gender, location, palmPhotoPath } = data;

    // Validate required fields
    if (!name || !email || !phone || !dob || !time || !place || !gender || !location || !palmPhotoPath) {
      return NextResponse.json(
        { error: 'All fields are required' },
        { status: 400 }
      );
    }

    // Prepare email data
    const timestamp = Date.now();
    const submissionData = {
      name,
      email,
      phone,
      dob,
      time,
      place,
      gender,
      location,
      palmPhotoPath,
      submittedAt: new Date().toISOString(),
    };

    // Note: File write to disk removed for Vercel serverless compatibility
    // All booking data is sent via email and n8n webhook instead

    // Send confirmation email (optional - requires email service setup)
    try {
      await sendConfirmationEmail(submissionData);
    } catch (emailError) {
      console.error('Error sending confirmation email:', emailError);
      // Don't fail the request if email fails
    }

    // Send admin notification (optional)
    try {
      await sendAdminNotification(submissionData);
    } catch (emailError) {
      console.error('Error sending admin notification:', emailError);
      // Don't fail the request if email fails
    }

    // Send data to n8n webhook
    try {
      await sendToN8nWebhook(submissionData);
    } catch (webhookError) {
      console.error('Error sending to n8n webhook:', webhookError);
      // Don't fail the request if webhook fails
    }

    // Save booking data to VPS
    try {
      await saveBookingToVPS(submissionData);
    } catch (saveError) {
      console.error('Error saving booking to VPS:', saveError);
      // Don't fail the request if VPS save fails
    }

    return NextResponse.json(
      {
        success: true,
        message: 'Booking request submitted successfully',
        submissionId: timestamp,
        location: location,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Error processing booking form:', error);
    return NextResponse.json(
      { error: 'Failed to process booking submission' },
      { status: 500 }
    );
  }
}

async function sendConfirmationEmail(data: any) {
  // Send confirmation email to customer
  console.log('Sending confirmation email to:', data.email);

  const resend = new Resend(process.env.RESEND_API_KEY);
  const htmlBody = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
      <h1 style="color: #4F46E5;">Thank You for Your Booking Request!</h1>
      
      <p>Dear ${data.name},</p>
      
      <p>We have received your astrology service request. Our team will review your submission and contact you shortly to confirm your appointment.</p>
      
      <div style="background-color: #F3F4F6; padding: 20px; border-radius: 8px; margin: 20px 0;">
        <h2 style="color: #374151; margin-top: 0;">Your Booking Details:</h2>
        <ul style="list-style: none; padding: 0;">
          <li style="padding: 8px 0;"><strong>Name:</strong> ${data.name}</li>
          <li style="padding: 8px 0;"><strong>Email:</strong> ${data.email}</li>
          <li style="padding: 8px 0;"><strong>Phone:</strong> ${data.phone}</li>
          <li style="padding: 8px 0;"><strong>Date of Birth:</strong> ${data.dob}</li>
          <li style="padding: 8px 0;"><strong>Time of Birth:</strong> ${data.time}</li>
          <li style="padding: 8px 0;"><strong>Place of Birth:</strong> ${data.place}</li>
          <li style="padding: 8px 0;"><strong>Location:</strong> ${data.location}</li>
          <li style="padding: 8px 0;"><strong>Submitted:</strong> ${new Date(data.submittedAt).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })}</li>
        </ul>
      </div>
      
      <p>If you have any questions or need to make changes to your booking, please feel free to reply to this email.</p>
      
      <p style="margin-top: 30px;">Best regards,<br>
      <strong>Shadhana Occult World Team</strong></p>
      
      <hr style="border: none; border-top: 1px solid #E5E7EB; margin: 30px 0;">
      
      <p style="font-size: 12px; color: #6B7280;">
        This is an automated confirmation email. You can reply to this email if you need assistance.
      </p>
    </div>
  `;
  
  await resend.emails.send({
    from: 'info@shadhanaoccultworld.in',
    to: data.email,
    replyTo: 'shawonsaha024@gmail.com',
    subject: 'Booking Confirmation - Shadhana Occult World',
    html: htmlBody,
  });
}

async function sendAdminNotification(data: any) {
  // Send admin notification email to shawonsaha024@gmail.com
  console.log('Sending admin notification for booking:', data.name, 'at', data.location);

  const resend = new Resend(process.env.RESEND_API_KEY);
  const htmlBody = `
    <h1>New Booking Submission</h1>
    <ul>
      <li><b>Name:</b> ${data.name}</li>
      <li><b>Email:</b> ${data.email}</li>
      <li><b>Phone:</b> ${data.phone}</li>
      <li><b>Date of Birth:</b> ${data.dob}</li>
      <li><b>Time of Birth:</b> ${data.time}</li>
      <li><b>Place of Birth:</b> ${data.place}</li>
      <li><b>Gender:</b> ${data.gender}</li>
      <li><b>Location:</b> ${data.location}</li>
      <li><b>Photo:</b> <a href="${data.palmPhotoPath}">View Photo</a></li>
      <li><b>Submitted At:</b> ${data.submittedAt}</li>
    </ul>
  `;
  await resend.emails.send({
    from: 'info@shadhanaoccultworld.in',
    to: 'shawonsaha024@gmail.com',
    subject: `New Booking Request - ${data.location} - ${data.name}`,
    html: htmlBody,
  });
}

async function sendToN8nWebhook(data: any) {
  // Send data to n8n webhook
  const n8nWebhookUrl = process.env.N8N_WEBHOOK_URL;
  
  if (!n8nWebhookUrl) {
    console.log('N8N_WEBHOOK_URL not configured, skipping webhook');
    return;
  }

  console.log('Sending data to n8n webhook:', data.name, 'at', data.location);
  
  const response = await fetch(n8nWebhookUrl, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    throw new Error(`n8n webhook failed with status ${response.status}`);
  }

  console.log('Successfully sent data to n8n webhook');
}

async function saveBookingToVPS(data: any) {
  // Save booking data to VPS for persistent storage
  console.log('Saving booking to VPS:', data.name, 'at', data.location);
  
  const response = await fetch('https://api.aiscalex.in/api/save-booking', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    throw new Error(`VPS save failed with status ${response.status}`);
  }

  const result = await response.json();
  console.log('Successfully saved booking to VPS:', result.filename);
}
