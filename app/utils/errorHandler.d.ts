import { NextFunction, Request, Response } from "express";
import { RequestExtended } from "../interfaces/global.js";
export declare const customError: (error: any, req: RequestExtended, res: Response, next: NextFunction) => Response<any, Record<string, any>> | undefined;
export declare const notFound: (req: Request, res: Response, next: NextFunction) => void;
declare class ApiException extends Error {
    status?: number | undefined;
    code?: number | undefined;
    errorDescription?: string | undefined;
    constructor({ status, code, message, errorDescription, error, }?: {
        status?: number;
        code?: number;
        message?: string;
        errorDescription?: string;
        error?: any;
    });
}
export default ApiException;
//# sourceMappingURL=errorHandler.d.ts.map