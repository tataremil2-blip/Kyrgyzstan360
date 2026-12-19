import {cookies,headers} from "next/headers";
import {identify,sessionName,isTestBuyer} from "./cloud";
import {previewEnabled,canExplore} from "./demo.mjs";
import {testReader} from "./book";
import {isTransferOperator} from "./transfers";
import {isRateAdministrator} from "../trip-budget/admin";

export async function travelSession(){
  const enabled=previewEnabled();
  const user=enabled?await identify((await cookies()).get(sessionName)?.value):null;
  const account=user?.account??null;
  const testBuyer=!!user&&isTestBuyer(user.uid)&&(await headers()).get("host")===process.env.VERCEL_BRANCH_URL;
  return {enabled,account,active:canExplore(account),bookAllowed:testReader(user),testBuyer,
    transferOperator:!!user&&isTransferOperator(user.uid),rateOperator:isRateAdministrator(user)};
}
