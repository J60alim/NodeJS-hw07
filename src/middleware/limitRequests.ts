
import { 
          rateLimit,
          RateLimitRequestHandler,     
          Options,
       } from "../../node_modules/express-rate-limit/dist/index";

//********************************************************************************************
const limiterParams: Partial<Options> 
    = {
        max: 3,
        windowMs: 1000*60,
        statusCode: 429,
        message: "Too Many Requests"
      }

const limitRequests: RateLimitRequestHandler = rateLimit(limiterParams);

//********************************************************************************************
export default limitRequests
