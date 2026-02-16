export declare class CreateUserDto {
    email: string;
    password: string;
    fullName: string;
    phone?: string;
}
export declare class UpdateUserDto {
    fullName?: string;
    phone?: string;
    cvPath?: string;
}
export declare class UserResponseDto {
    id: string;
    email: string;
    fullName: string;
    role: string;
    cvPath?: string;
}
//# sourceMappingURL=create-user.dto.d.ts.map