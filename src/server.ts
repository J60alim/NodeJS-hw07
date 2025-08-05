
import express, { Express, Response } from "express";
import { Server } from "node:http";

import chalk from "../node_modules/chalk/source/index";

import getConfProp from "./helpers/getConfProp";
import requestTime from "./middleware/requestTime";
import { RequestWithTime } from "./types";
import limitRequests from "./middleware/limitRequests";

const PORT: number = Number(getConfProp("PORT")) || 3033;
const HOSTNAME: string = String(getConfProp("HOSTNAME")) || "127.0.0.1";

//********************************************************************************************
function listeningHandler(err: (Error | undefined)): void
{
    if (err)
    {
        console.log( chalk.bgBlack.red(">> ERROR: An error occured while starting server:") );
        console.log( chalk.bgBlack.red(err.message) );
    }
    else
    {
        console.log( chalk.green.bold(`>> INFO: Server is up @ http://${HOSTNAME}:${PORT}`) );
    }
}

//********************************************************************************************
function addRoutes(app: Express)
{
    app.post( "/api/greet", 
              limitRequests, 
              (req: RequestWithTime, res: Response) => 
              {
                  res.json({message: "Hello", "requestedAt": req.requestTime});
              }
            )
    
    app.get( "/api/status",
             (req: RequestWithTime, res: Response) => 
             {
                  res.json({status: "Up and Running", "requestedAt": req.requestTime});
             }
     )
}

//********************************************************************************************
function addMiddlewares(app: Express)
{
    app.use(requestTime);
}

//********************************************************************************************
function startServer(): Server
{
    const app: Express = express();

    addMiddlewares(app);
    addRoutes(app);

    const server: Server = app.listen(PORT, listeningHandler);

    return server;
}

//********************************************************************************************
export default startServer