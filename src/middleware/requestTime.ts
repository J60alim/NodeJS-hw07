import { Request, Response, NextFunction } from "express";

//********************************************************************************************
function requestTime(req: Request & {reqAt?: string}, res: Response, next: NextFunction): void
{
    req.reqAt = new Date().toUTCString();

    next();
}

//********************************************************************************************
export default requestTime