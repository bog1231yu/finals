export declare class EmailService {
    private transporter;
    constructor();
    sendApplicationNotification(companyEmail: string, companyName: string, jobTitle: string, applicantName: string, applicantEmail: string): Promise<boolean>;
    sendRegistrationConfirmation(email: string, name: string, userType: string): Promise<boolean>;
    sendCompanyApprovalNotification(email: string, companyName: string): Promise<boolean>;
    sendJobApprovalNotification(email: string, jobTitle: string): Promise<boolean>;
}
//# sourceMappingURL=email.service.d.ts.map