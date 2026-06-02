import { Resend } from 'resend';
import { NextResponse } from 'next/server';

// Initialize Resend with a dummy key if not present during build time, 
// but ensure it's available at runtime for actual requests.
const resendApiKey = process.env.RESEND_API_KEY || 're_123456789';
const resend = new Resend(resendApiKey);

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { customerInfo, service, paymentDetails } = body;

    // Validate required fields
    if (!customerInfo || !service) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    const adminEmail = process.env.ADMIN_EMAIL || 'admin@example.com';
    const fromEmail = process.env.FROM_EMAIL || 'bookings@shadhanaoccultworld.com';

    // Send email to customer
    console.log('Sending customer email to:', customerInfo.email);
    console.log('From:', fromEmail);

    const customerEmail = await resend.emails.send({
      from: fromEmail,
      to: customerInfo.email,
      subject: `Booking Confirmation - ${service.title}`,
      html: generateCustomerEmailHTML(customerInfo, service, paymentDetails),
    });

    console.log('Customer email sent:', customerEmail);

    // Send email to admin
    console.log('Sending admin email to:', adminEmail);

    const adminNotification = await resend.emails.send({
      from: fromEmail,
      to: adminEmail,
      subject: `New Booking: ${service.title}`,
      html: generateAdminEmailHTML(customerInfo, service, paymentDetails),
    });

    console.log('Admin email sent:', adminNotification);

    return NextResponse.json({
      success: true,
      customerEmailId: customerEmail.data?.id,
      adminEmailId: adminNotification.data?.id,
    });
  } catch (error) {
    console.error('Error sending email:', error);
    return NextResponse.json(
      { error: 'Failed to send email', details: error },
      { status: 500 }
    );
  }
}

// Customer email template
function generateCustomerEmailHTML(
  customerInfo: any,
  service: any,
  paymentDetails: any
) {
  return `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="utf-8">
        <style>
          body {
            font-family: Arial, sans-serif;
            line-height: 1.6;
            color: #333;
            max-width: 600px;
            margin: 0 auto;
            padding: 20px;
          }
          .header {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            padding: 30px;
            text-align: center;
            border-radius: 10px 10px 0 0;
          }
          .content {
            background: #f9fafb;
            padding: 30px;
            border: 1px solid #e5e7eb;
          }
          .booking-details {
            background: white;
            padding: 20px;
            border-radius: 8px;
            margin: 20px 0;
            border-left: 4px solid #667eea;
          }
          .detail-row {
            display: flex;
            justify-content: space-between;
            padding: 10px 0;
            border-bottom: 1px solid #e5e7eb;
          }
          .detail-row:last-child {
            border-bottom: none;
          }
          .label {
            font-weight: bold;
            color: #4b5563;
          }
          .value {
            color: #1f2937;
          }
          .footer {
            background: #1f2937;
            color: white;
            padding: 20px;
            text-align: center;
            border-radius: 0 0 10px 10px;
            font-size: 14px;
          }
          .success-badge {
            background: #10b981;
            color: white;
            padding: 8px 16px;
            border-radius: 20px;
            display: inline-block;
            margin: 10px 0;
          }
        </style>
      </head>
      <body>
        <div class="header">
          <h1>🌟 Booking Confirmed!</h1>
          <p>Thank you for choosing Shadhana Occult World</p>
        </div>
        
        <div class="content">
          <p>Dear ${customerInfo.name},</p>
          
          <p>Your booking has been successfully confirmed! We're excited to guide you on your spiritual journey.</p>
          
          <div class="success-badge">✓ Payment Successful</div>
          
          <div class="booking-details">
            <h2 style="margin-top: 0; color: #667eea;">Booking Details</h2>
            
            <div class="detail-row">
              <span class="label">Service:</span>
              <span class="value">${service.title}</span>
            </div>
            
            ${service.duration ? `
            <div class="detail-row">
              <span class="label">Duration:</span>
              <span class="value">${service.duration}</span>
            </div>
            ` : ''}
            
            <div class="detail-row">
              <span class="label">Amount Paid:</span>
              <span class="value">${service.price}</span>
            </div>
            
            ${paymentDetails?.id ? `
            <div class="detail-row">
              <span class="label">Transaction ID:</span>
              <span class="value">${paymentDetails.id}</span>
            </div>
            ` : ''}
            
            <div class="detail-row">
              <span class="label">Booking Date:</span>
              <span class="value">${new Date().toLocaleDateString('en-IN', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })}</span>
            </div>
          </div>
          
          <div class="booking-details">
            <h2 style="margin-top: 0; color: #667eea;">Your Information</h2>
            
            <div class="detail-row">
              <span class="label">Name:</span>
              <span class="value">${customerInfo.name}</span>
            </div>
            
            <div class="detail-row">
              <span class="label">Email:</span>
              <span class="value">${customerInfo.email}</span>
            </div>
            
            <div class="detail-row">
              <span class="label">Phone:</span>
              <span class="value">${customerInfo.phone}</span>
            </div>
            
            ${customerInfo.message ? `
            <div class="detail-row">
              <span class="label">Message:</span>
              <span class="value">${customerInfo.message}</span>
            </div>
            ` : ''}
          </div>
          
          <h3>What's Next?</h3>
          <p>We will contact you within 24 hours at <strong>${customerInfo.phone}</strong> to schedule your consultation.</p>
          
          <p>If you have any questions, feel free to reach out:</p>
          <ul>
            <li>📞 Phone: +91 73845 23907</li>
            <li>💬 WhatsApp: +91 73845 23907</li>
            <li>📧 Email: info@shadhanaoccultworld.com</li>
          </ul>
        </div>
        
        <div class="footer">
          <p><strong>Shadhana Occult World</strong></p>
          <p>Professional Astrology, Vastu & Spiritual Healing Services</p>
          <p>Malda, West Bengal, India</p>
          <p style="margin-top: 15px; font-size: 12px; opacity: 0.8;">
            This is an automated confirmation email. Please do not reply to this email.
          </p>
        </div>
      </body>
    </html>
  `;
}

// Admin email template
function generateAdminEmailHTML(
  customerInfo: any,
  service: any,
  paymentDetails: any
) {
  return `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="utf-8">
        <style>
          body {
            font-family: Arial, sans-serif;
            line-height: 1.6;
            color: #333;
            max-width: 600px;
            margin: 0 auto;
            padding: 20px;
          }
          .header {
            background: #1f2937;
            color: white;
            padding: 20px;
            text-align: center;
            border-radius: 10px 10px 0 0;
          }
          .content {
            background: #f9fafb;
            padding: 30px;
            border: 1px solid #e5e7eb;
          }
          .alert-box {
            background: #fef3c7;
            border-left: 4px solid #f59e0b;
            padding: 15px;
            margin: 20px 0;
            border-radius: 4px;
          }
          .info-box {
            background: white;
            padding: 20px;
            border-radius: 8px;
            margin: 15px 0;
            box-shadow: 0 1px 3px rgba(0,0,0,0.1);
          }
          .detail-row {
            padding: 8px 0;
            border-bottom: 1px solid #e5e7eb;
          }
          .detail-row:last-child {
            border-bottom: none;
          }
          .label {
            font-weight: bold;
            color: #4b5563;
            display: inline-block;
            width: 150px;
          }
          .value {
            color: #1f2937;
          }
          .footer {
            background: #1f2937;
            color: white;
            padding: 15px;
            text-align: center;
            border-radius: 0 0 10px 10px;
            font-size: 12px;
          }
        </style>
      </head>
      <body>
        <div class="header">
          <h1>🔔 New Booking Received!</h1>
        </div>
        
        <div class="content">
          <div class="alert-box">
            <strong>⚡ Action Required:</strong> Contact customer within 24 hours to schedule the consultation.
          </div>
          
          <div class="info-box">
            <h2 style="margin-top: 0; color: #1f2937;">Service Booked</h2>
            <div class="detail-row">
              <span class="label">Service:</span>
              <span class="value"><strong>${service.title}</strong></span>
            </div>
            ${service.duration ? `
            <div class="detail-row">
              <span class="label">Duration:</span>
              <span class="value">${service.duration}</span>
            </div>
            ` : ''}
            <div class="detail-row">
              <span class="label">Amount:</span>
              <span class="value"><strong>${service.price}</strong></span>
            </div>
            <div class="detail-row">
              <span class="label">Booking Time:</span>
              <span class="value">${new Date().toLocaleString('en-IN')}</span>
            </div>
          </div>
          
          <div class="info-box">
            <h2 style="margin-top: 0; color: #1f2937;">Customer Details</h2>
            <div class="detail-row">
              <span class="label">Name:</span>
              <span class="value">${customerInfo.name}</span>
            </div>
            <div class="detail-row">
              <span class="label">Email:</span>
              <span class="value"><a href="mailto:${customerInfo.email}">${customerInfo.email}</a></span>
            </div>
            <div class="detail-row">
              <span class="label">Phone:</span>
              <span class="value"><a href="tel:${customerInfo.phone}">${customerInfo.phone}</a></span>
            </div>
            ${customerInfo.message ? `
            <div class="detail-row">
              <span class="label">Message:</span>
              <span class="value">${customerInfo.message}</span>
            </div>
            ` : ''}
          </div>
          
          ${paymentDetails?.id ? `
          <div class="info-box">
            <h2 style="margin-top: 0; color: #1f2937;">Payment Details</h2>
            <div class="detail-row">
              <span class="label">Transaction ID:</span>
              <span class="value">${paymentDetails.id}</span>
            </div>
            <div class="detail-row">
              <span class="label">Status:</span>
              <span class="value" style="color: #10b981;"><strong>✓ PAID</strong></span>
            </div>
            <div class="detail-row">
              <span class="label">Payment Method:</span>
              <span class="value">PayPal</span>
            </div>
          </div>
          ` : ''}
          
          <div style="margin-top: 20px; padding: 15px; background: #dbeafe; border-radius: 8px;">
            <p style="margin: 0;"><strong>Quick Actions:</strong></p>
            <ul style="margin: 10px 0;">
              <li>📞 Call: <a href="tel:${customerInfo.phone}">${customerInfo.phone}</a></li>
              <li>💬 WhatsApp: <a href="https://wa.me/${customerInfo.phone.replace(/[^0-9]/g, '')}" target="_blank">Send Message</a></li>
              <li>📧 Email: <a href="mailto:${customerInfo.email}">Send Email</a></li>
            </ul>
          </div>
        </div>
        
        <div class="footer">
          <p>Shadhana Occult World - Admin Notification</p>
          <p>This email was sent automatically from your booking system.</p>
        </div>
      </body>
    </html>
  `;
}
