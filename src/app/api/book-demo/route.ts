import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';
import nodemailer from 'nodemailer';

const DATA_DIR = path.join(process.cwd(), 'data');
const BOOKINGS_FILE = path.join(DATA_DIR, 'bookings.json');

interface BookingData {
  id: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  date: string;
  time: string;
  message: string;
  createdAt: string;
}

// Ensure database file exists
function saveBookingToDatabase(booking: BookingData) {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }

  let bookings: BookingData[] = [];
  if (fs.existsSync(BOOKINGS_FILE)) {
    try {
      const fileData = fs.readFileSync(BOOKINGS_FILE, 'utf-8');
      bookings = JSON.parse(fileData);
    } catch (e) {
      console.error("Error reading bookings JSON database, resetting file:", e);
    }
  }

  bookings.push(booking);
  fs.writeFileSync(BOOKINGS_FILE, JSON.stringify(bookings, null, 2), 'utf-8');
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, phone, company, date, time, message } = body;

    // Validate inputs
    if (!name || !email || !phone || !company || !date || !time) {
      return NextResponse.json(
        { success: false, message: 'Missing required booking fields. Please fill out all required fields.' },
        { status: 400 }
      );
    }

    const newBooking: BookingData = {
      id: Date.now().toString(),
      name,
      email,
      phone,
      company,
      date,
      time,
      message: message || '',
      createdAt: new Date().toISOString()
    };

    // 1. Save booking to local file database
    try {
      saveBookingToDatabase(newBooking);
    } catch (dbError) {
      console.error("Database Save Error:", dbError);
      const dbMessage = dbError instanceof Error ? dbError.message : 'Unknown write error';
      return NextResponse.json(
        { success: false, message: `Database save failed: ${dbMessage}` },
        { status: 500 }
      );
    }

    // 2. Configure Email Transporter
    const smtpHost = process.env.SMTP_HOST;
    const smtpPort = parseInt(process.env.SMTP_PORT || '587');
    const smtpUser = process.env.SMTP_USER;
    const smtpPass = process.env.SMTP_PASS;
    const smtpFrom = process.env.SMTP_FROM || 'no-reply@stateai.in';
    const smtpTo = process.env.SMTP_TO || 'info@stateai.in';

    let transporter;
    let isTestAccount = false;
    let etherealPreviewUrl = '';

    if (smtpHost && smtpUser && smtpPass) {
      console.log(`Configuring custom SMTP transport: ${smtpHost}:${smtpPort}`);
      transporter = nodemailer.createTransport({
        host: smtpHost,
        port: smtpPort,
        secure: smtpPort === 465,
        auth: {
          user: smtpUser,
          pass: smtpPass
        }
      });
    } else {
      console.log("No custom SMTP env variables found. Generating Ethereal SMTP sandbox test credentials...");
      const testAccount = await nodemailer.createTestAccount();
      transporter = nodemailer.createTransport({
        host: 'smtp.ethereal.email',
        port: 587,
        secure: false,
        auth: {
          user: testAccount.user,
          pass: testAccount.pass
        }
      });
      isTestAccount = true;
    }

    // 3. Compose Email Content
    const mailOptions = {
      from: `"State AI Bookings" <${isTestAccount ? 'test-booking@stateai.email' : smtpFrom}>`,
      to: smtpTo,
      replyTo: email,
      subject: `🆕 Live Demo Booking: ${name} (${company})`,
      text: `
New State AI Demo Booking Request:

Name: ${name}
Email: ${email}
Phone: ${phone}
Company: ${company}
Date Selected: ${date}
Time Selected: ${time}
Message: ${message || 'N/A'}

This booking has been successfully saved in the JSON database.
      `,
      html: `
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e4e4e7; border-radius: 12px; background-color: #fff;">
          <h2 style="color: #0A0A0A; border-bottom: 2px solid #C6FF3D; padding-bottom: 10px; margin-top: 0;">New Demo Booking Request</h2>
          <p style="color: #52525b; font-size: 14px;">A new appointment has been scheduled through the State AI website portal.</p>
          
          <table style="width: 100%; border-collapse: collapse; margin: 20px 0;">
            <tr style="background-color: #f4f4f5;">
              <td style="padding: 10px; font-weight: bold; font-size: 13px; color: #71717a; border: 1px solid #e4e4e7; width: 140px;">Name</td>
              <td style="padding: 10px; font-size: 13px; color: #09090b; border: 1px solid #e4e4e7;">${name}</td>
            </tr>
            <tr>
              <td style="padding: 10px; font-weight: bold; font-size: 13px; color: #71717a; border: 1px solid #e4e4e7;">Email</td>
              <td style="padding: 10px; font-size: 13px; color: #09090b; border: 1px solid #e4e4e7;"><a href="mailto:${email}" style="color: #000; font-weight: bold;">${email}</a></td>
            </tr>
            <tr style="background-color: #f4f4f5;">
              <td style="padding: 10px; font-weight: bold; font-size: 13px; color: #71717a; border: 1px solid #e4e4e7;">Phone Number</td>
              <td style="padding: 10px; font-size: 13px; color: #09090b; border: 1px solid #e4e4e7;"><a href="tel:${phone}" style="color: #000;">${phone}</a></td>
            </tr>
            <tr>
              <td style="padding: 10px; font-weight: bold; font-size: 13px; color: #71717a; border: 1px solid #e4e4e7;">Company Name</td>
              <td style="padding: 10px; font-size: 13px; color: #09090b; border: 1px solid #e4e4e7;">${company}</td>
            </tr>
            <tr style="background-color: #f4f4f5;">
              <td style="padding: 10px; font-weight: bold; font-size: 13px; color: #71717a; border: 1px solid #e4e4e7;">Preferred Date</td>
              <td style="padding: 10px; font-size: 13px; color: #09090b; border: 1px solid #e4e4e7;">${date}</td>
            </tr>
            <tr>
              <td style="padding: 10px; font-weight: bold; font-size: 13px; color: #71717a; border: 1px solid #e4e4e7;">Preferred Time</td>
              <td style="padding: 10px; font-size: 13px; color: #09090b; border: 1px solid #e4e4e7;">${time}</td>
            </tr>
            <tr style="background-color: #f4f4f5;">
              <td style="padding: 10px; font-weight: bold; font-size: 13px; color: #71717a; border: 1px solid #e4e4e7;">Message</td>
              <td style="padding: 10px; font-size: 13px; color: #09090b; border: 1px solid #e4e4e7; white-space: pre-wrap;">${message || 'N/A'}</td>
            </tr>
          </table>

          <div style="margin-top: 20px; font-size: 11px; color: #a1a1aa; border-top: 1px solid #e4e4e7; padding-top: 15px; text-align: center;">
            Synced successfully with local file database.
          </div>
        </div>
      `
    };

    // 4. Send Email
    try {
      const info = await transporter.sendMail(mailOptions);
      if (isTestAccount) {
        etherealPreviewUrl = nodemailer.getTestMessageUrl(info) || '';
        console.log("=========================================");
        console.log("📨 Ethereal Email Preview URL:");
        console.log(etherealPreviewUrl);
        console.log("=========================================");
      } else {
        console.log(`Email dispatched successfully. Message ID: ${info.messageId}`);
      }
    } catch (mailError) {
      console.error("Email dispatch failed:", mailError);
      const mailMessage = mailError instanceof Error ? mailError.message : 'SMTP timeout/rejection';
      return NextResponse.json(
        { success: false, message: `Email notification delivery failed: ${mailMessage}` },
        { status: 500 }
      );
    }

    // 5. Respond with Success details
    return NextResponse.json({
      success: true,
      message: 'Demo scheduled successfully.',
      previewUrl: etherealPreviewUrl || null,
      bookingId: newBooking.id
    });

  } catch (error) {
    console.error("General API error:", error);
    const errorMessage = error instanceof Error ? error.message : 'Internal server error occurred.';
    return NextResponse.json(
      { success: false, message: errorMessage },
      { status: 500 }
    );
  }
}
