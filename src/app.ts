
import express, { Express, Request, Response } from "express";
import { Server } from "node:http";

import chalk from "../node_modules/chalk/source/index";

import getConfProp from "./helpers/getConfProp";
import requestTime from "./middleware/requestTime";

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
const app: Express = express();

const PORT: number = Number(getConfProp("PORT")) || 3033;
const HOSTNAME: string = String(getConfProp("HOSTNAME")) || "127.0.0.1";

app.use(requestTime);
app.all("", 
        (req: Request & {reqAt?: string}, res: Response) => 
        {
            console.log( req.reqAt );
            res.end(`Got this request @ ${req.reqAt}`);
        }
       );

const server: Server = app.listen(PORT, listeningHandler);
