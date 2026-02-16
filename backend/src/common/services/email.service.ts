import { Injectable } from '@nestjs/common';
import * as nodemailer from 'nodemailer';

@Injectable()
export class EmailService {
  private transporter: nodemailer.Transporter;

  constructor() {
    this.transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: parseInt(process.env.SMTP_PORT || '587'),
      secure: false,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASSWORD,
      },
    });
  }

  async sendApplicationNotification(
    companyEmail: string,
    companyName: string,
    jobTitle: string,
    applicantName: string,
    applicantEmail: string,
  ) {
    const subject = `New Application for ${jobTitle}`;
    const htmlContent = `
      <h2>New Job Application</h2>
      <p>Hi ${companyName},</p>
      <p>A new candidate has applied for your job posting: <strong>${jobTitle}</strong></p>
      <h3>Applicant Details:</h3>
      <ul>
        <li><strong>Name:</strong> ${applicantName}</li>
        <li><strong>Email:</strong> ${applicantEmail}</li>
      </ul>
      <p>Please log in to your dashboard to review the application and download their CV.</p>
      <p>Best regards,<br/>Jobs Platform Team</p>
    `;

    try {
      await this.transporter.sendMail({
        from: process.env.SMTP_FROM,
        to: companyEmail,
        subject,
        html: htmlContent,
      });
      return true;
    } catch (error) {
      console.error('Error sending email:', error);
      return false;
    }
  }

  async sendRegistrationConfirmation(email: string, name: string, userType: string) {
    const subject = `Welcome to Jobs Platform!`;
    const htmlContent = `
      <h2>Welcome ${name}!</h2>
      <p>Your ${userType} account has been created successfully.</p>
      ${
        userType === 'company'
          ? `<p>Your company profile is pending approval. We will review it shortly.</p>`
          : `<p>You can now browse job listings and apply for positions.</p>`
      }
      <p>Best regards,<br/>Jobs Platform Team</p>
    `;

    try {
      await this.transporter.sendMail({
        from: process.env.SMTP_FROM,
        to: email,
        subject,
        html: htmlContent,
      });
      return true;
    } catch (error) {
      console.error('Error sending email:', error);
      return false;
    }
  }

  async sendCompanyApprovalNotification(email: string, companyName: string) {
    const subject = `Your Company Has Been Approved!`;
    const htmlContent = `
      <h2>Great news!</h2>
      <p>Your company profile <strong>${companyName}</strong> has been approved.</p>
      <p>You can now post job vacancies on our platform.</p>
      <p>Log in to your dashboard to get started: ${process.env.FRONTEND_URL}</p>
      <p>Best regards,<br/>Jobs Platform Team</p>
    `;

    try {
      await this.transporter.sendMail({
        from: process.env.SMTP_FROM,
        to: email,
        subject,
        html: htmlContent,
      });
      return true;
    } catch (error) {
      console.error('Error sending email:', error);
      return false;
    }
  }

  async sendJobApprovalNotification(email: string, jobTitle: string) {
    const subject = `Your Job Posting Has Been Approved!`;
    const htmlContent = `
      <h2>Job Posting Approved</h2>
      <p>Your job posting for <strong>${jobTitle}</strong> has been approved and is now live.</p>
      <p>Candidates can now apply for this position. Log in to your dashboard to manage applications.</p>
      <p>Best regards,<br/>Jobs Platform Team</p>
    `;

    try {
      await this.transporter.sendMail({
        from: process.env.SMTP_FROM,
        to: email,
        subject,
        html: htmlContent,
      });
      return true;
    } catch (error) {
      console.error('Error sending email:', error);
      return false;
    }
  }
}
