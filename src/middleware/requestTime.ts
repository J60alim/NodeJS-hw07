
import { requestTimeMW } from "../types";

//********************************************************************************************
const requestTime: requestTimeMW 
    = (req, res, next) =>
      {
          req.requestTime = new Date().toUTCString();
          next();
      }

//********************************************************************************************
export default requestTime