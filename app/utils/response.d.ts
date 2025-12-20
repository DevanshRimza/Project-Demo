export declare const ErrorCodes: {
    INTERNAL_SERVER_ERROR: {
        status: number;
        code: number;
        message: string;
    };
    INTERNAL_SERVER_S3_ERROR: {
        status: number;
        code: number;
        message: string;
    };
    COMPANY_ALREADY_EXISTS: {
        status: number;
        code: number;
        message: string;
    };
    UNAUTHORIZED: {
        status: number;
        code: number;
        message: string;
    };
    INVALID_COMPANY_ID: {
        status: number;
        code: number;
        message: string;
    };
    NOT_ACTIVE: {
        status: number;
        code: number;
        message: string;
    };
    ADMIN_UNAUTHORIZED: {
        status: number;
        code: number;
        message: string;
    };
    MISSING_PERMISSION: {
        status: number;
        code: number;
        message: string;
    };
    CANNOT_DELETE_ADMIN: {
        status: number;
        code: number;
        message: string;
    };
    INVITATION_ALREADY_ACCEPTED: {
        status: number;
        code: number;
        message: string;
    };
    ROLE_NOT_FOUND: {
        status: number;
        code: number;
        message: string;
    };
    BAD_REQUEST: {
        status: number;
        code: number;
        message: string;
    };
    REFRESH_VALIDITY_EXPIRED: {
        status: number;
        code: number;
        message: string;
    };
    INVALID_CREDENTIALS: {
        status: number;
        code: number;
        message: string;
    };
    INVALID_USER_COMPANY_ROLE_ID: {
        status: number;
        code: number;
        message: string;
    };
    MISSING_DEVICE_ID: {
        status: number;
        code: number;
        message: string;
    };
    INACTIVE_USER: {
        status: number;
        code: number;
        message: string;
    };
    USER_ALREADY_EXISTS: {
        status: number;
        code: number;
        message: string;
    };
    BUY_SUBSCRIPTION: {
        status: number;
        code: number;
        message: string;
    };
    ID_REQUIRED: {
        status: number;
        code: number;
        message: string;
    };
    USER_NOT_FOUND: {
        status: number;
        code: number;
        message: string;
    };
    DEVICE_NOT_FOUND: {
        status: number;
        code: number;
        message: string;
    };
    USER_NOT_VERIFIED: {
        status: number;
        code: number;
        message: string;
    };
    INVALID_USER_ID: {
        status: number;
        code: number;
        message: string;
    };
    EXPIRED_TOKEN: {
        status: number;
        code: number;
        message: string;
    };
    INVALID_TOKEN: {
        status: number;
        code: number;
        message: string;
    };
    INVALID_VALUE: {
        status: number;
        code: number;
        message: string;
    };
    INVALID_PASSWORD: {
        status: number;
        code: number;
        message: string;
    };
    INVALID_OTP: {
        status: number;
        code: number;
        message: string;
    };
    OTP_EXPIRED: {
        status: number;
        code: number;
        message: string;
    };
    SAME_PASSWORD: {
        status: number;
        code: number;
        message: string;
    };
    WRONG_EMAIL: {
        status: number;
        code: number;
        message: string;
    };
    ROLE_ALREADY_EXISTS: {
        status: number;
        code: number;
        message: string;
    };
    SAME_EMAIL: {
        status: number;
        code: number;
        message: string;
    };
    INVALID_ROLE_ID: {
        status: number;
        code: number;
        message: string;
    };
    INVALID_DEVICE_ID: {
        status: number;
        code: number;
        message: string;
    };
    DATE_GREATER_THAN_TODAY: {
        status: number;
        code: number;
        message: string;
    };
    CUSTOM_ERROR: (status: number, code: number, message: string) => {
        status: number;
        code: number;
        message: string;
    };
    GENERATE_BAD_REQUEST: (errorDescription: string) => {
        errorDescription: string;
        status: number;
        code: number;
        message: string;
    };
    CANNOT_DELETE_ROLE: {
        status: number;
        code: number;
        message: string;
    };
};
export declare const ValidationMessages: {
    GENERATE_INVALID_INPUT: (arr: any) => string;
    NOT_EMPTY: string;
    MUST_BE_ARRAY: string;
    NOT_EMPTY_ARRAY: string;
    INVALID_INPUT: string;
    MUST_BE_BOOLEAN: string;
    MUST_BE_NUMBER: string;
    MUST_BE_NUMBER_GTE_1: string;
    MIN_VALUE: string;
    NOT_EMPTY_BODY_ARRAY: string;
};
export declare const BaseResponse: (result: any) => any;
//# sourceMappingURL=response.d.ts.map