import nodemailer from 'nodemailer';
import env from '../config/env.js';

const transporter = nodemailer.createTransport({
  host: env.email.host,
  port: env.email.port,
  auth: {
    user: env.email.user,
    pass: env.email.pass
  }
});

export const sendVerificationEmail = async (email, token) => {
  const verificationUrl = `${env.clientUrl}/verify-email/${token}`;
  await transporter.sendMail({
    from: env.email.user,
    to: email,
    subject: 'Email Verification',
    html: `<p>Click <a href="${verificationUrl}">here</a> to verify your email.</p>`
  });
};

export const sendPasswordResetEmail = async (email, token) => {
  const resetUrl = `${env.clientUrl}/reset-password/${token}`;
  await transporter.sendMail({
    from: env.email.user,
    to: email,
    subject: 'Password Reset',
    html: `<p>Click <a href="${resetUrl}">here</a> to reset your password.</p>`
  });
};

export const sendBookingConfirmation = async (email, bookingDetails) => {
  await transporter.sendMail({
    from: env.email.user,
    to: email,
    subject: 'Booking Confirmation',
    html: `<h2>Booking Confirmed!</h2>
           <p>Reference: ${bookingDetails.bookingReference}</p>
           <p>Event: ${bookingDetails.eventTitle}</p>
           <p>Seats: ${bookingDetails.seats.join(', ')}</p>
           <p>Total: $${bookingDetails.totalAmount}</p>`
  });
};
