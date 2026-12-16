import {cookies} from "next/headers";
import {identify,sessionName} from "./cloud";
import {previewEnabled,canExplore} from "./demo.mjs";
import {testReader} from "./book";

export async function travelSession(){
  const enabled=previewEnabled();
  const user=enabled?await identify((await cookies()).get(sessionName)?.value):null;
  const account=user?.account??null;
  return {enabled,account,active:canExplore(account),bookAllowed:testReader(user)};
}
