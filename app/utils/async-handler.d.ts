import { NextFunction, Request, Response } from "express";
declare const asyncHandler: (callback: (req: Request, res: Response, next: NextFunction) => Promise<any>) => (req: Request, res: Response, next: NextFunction) => Promise<any>;
export default asyncHandler;
//# sourceMappingURL=async-handler.d.ts.map