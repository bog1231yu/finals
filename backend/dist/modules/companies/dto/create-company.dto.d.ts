export declare class CreateCompanyDto {
    email: string;
    password: string;
    companyName: string;
    description?: string;
    website?: string;
    phone?: string;
    address?: string;
    city?: string;
    country?: string;
}
export declare class UpdateCompanyDto {
    companyName?: string;
    description?: string;
    website?: string;
    phone?: string;
    address?: string;
    city?: string;
    country?: string;
    logo?: string;
}
export declare class CompanyResponseDto {
    id: string;
    email: string;
    companyName: string;
    status: string;
    description?: string;
    website?: string;
    logo?: string;
    role: string;
}
//# sourceMappingURL=create-company.dto.d.ts.map