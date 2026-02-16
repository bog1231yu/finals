"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.EmailService = void 0;
const common_1 = require("@nestjs/common");
const nodemailer = __importStar(require("nodemailer"));
let EmailService = class EmailService {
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
    async sendApplicationNotification(companyEmail, companyName, jobTitle, applicantName, applicantEmail) {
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
        }
        catch (error) {
            console.error('Error sending email:', error);
            return false;
        }
    }
    async sendRegistrationConfirmation(email, name, userType) {
        const subject = `Welcome to Jobs Platform!`;
        const htmlContent = `
      <h2>Welcome ${name}!</h2>
      <p>Your ${userType} account has been created successfully.</p>
      ${userType === 'company'
            ? `<p>Your company profile is pending approval. We will review it shortly.</p>`
            : `<p>You can now browse job listings and apply for positions.</p>`}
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
        }
        catch (error) {
            console.error('Error sending email:', error);
            return false;
        }
    }
    async sendCompanyApprovalNotification(email, companyName) {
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
        }
        catch (error) {
            console.error('Error sending email:', error);
            return false;
        }
    }
    async sendJobApprovalNotification(email, jobTitle) {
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
        }
        catch (error) {
            console.error('Error sending email:', error);
            return false;
        }
    }
};
exports.EmailService = EmailService;
exports.EmailService = EmailService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [])
], EmailService);
//# sourceMappingURL=email.service.js.map