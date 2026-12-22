import {assigned,schedule} from "@/lib/trip-budget/engine";
import type {BudgetInput, Estimate, ViaNight} from "@/lib/trip-budget/types";
import type {Route} from "../my-travel/local-trips";
import type {BudgetCache} from "../map/RouteBudget";

export function selectedSchedule(input:BudgetInput){
  if(input.autoNights || (!input.daysByNights && !input.stopNights && !input.viaNights?.length))return;
  const {days,valid}=schedule(input);
  if(valid)return {days,nights:input.stopNights,via:input.viaNights?.length?input.viaNights:undefined};
}

// A snapshot includes the actual overnight plan, including suggested villages
// between stops. Never spread a sender's calculator inputs into this object.
export function sharedSchedule(input:BudgetInput, estimate:Estimate){
  const stays = input.autoNights ? estimate.stays : undefined;
  const via = stays ? stays.via.map(({after,key,count}):ViaNight=>[after,key,count]) : input.viaNights;
  return {days:estimate.days,nights:stays?.stopNights ?? input.stopNights,via:via?.length?via:undefined};
}

export function planDraft(route:Route):BudgetCache{
  const {ids,guide,tour,days,nights,via}=route;
  // A programme link with only a duration still needs its published stays.
  if(!nights&&!via&&(!days||tour||guide))return {};
  const key=tour?"tour-"+tour:guide?"guide-"+guide:"custom";
  const stays={...(nights&&{stopNights:nights}),...(via&&{viaNights:via})};
  // Only a custom snapshot can end with a night on its last travel day.
  // Older links without a duration still imply a separate return day.
  const duration=!tour&&!guide&&days&&days===assigned(stays)
    ? {daysByNights:true} : days ? {days} : {};
  return {[key]:{ids,input:{...duration,...stays,...(!nights&&!via&&{autoNights:true})}}};
}
