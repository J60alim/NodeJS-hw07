
import { Request, Response, NextFunction } from "express";

type RequestWithTime = Request & {requestTime?: string}

type requestTimeMW = (req: RequestWithTime, res: Response, next: NextFunction) => void

//********************************************************************************************
export  {
            RequestWithTime,
            requestTimeMW
        }