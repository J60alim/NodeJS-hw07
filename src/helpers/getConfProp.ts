
import config from "config";

//********************************************************************************************
function getConfProp(propID: string): unknown
{
    let propValue: unknown = "";

    try
    {
        propValue = config.get(propID);
    }
    catch (err)
    {
        console.log(">> WARNING: " + (err as Error).message);
    }

    return !!propValue ? propValue : undefined;
}

//********************************************************************************************
export default getConfProp