import React from "react";

import { usePlan } from "../context/Plan";
import { plans } from "../context/Plan";
import { addsOnArr } from "../context/SelectedAddsOn";
import { usePackage } from "../context/Duration";
import AddsOnSummary from "./AddsOnSummary";
import { useSelectedAddsOn } from "../context/SelectedAddsOn";

const Summary = ({setStep}) => {
  const { duration } = usePackage();
  const { selectedPlan } = usePlan();
  const { selectedAddsOn } = useSelectedAddsOn();
  let total, planPrice, addsOnPrice;
  const plan = plans.filter((plan) => selectedPlan[plan.id])[0];
  const addsOn = addsOnArr.filter((addsOn) => selectedAddsOn[addsOn.id]);
  planPrice = duration.monthly
    ? parseFloat(plan.package.monthly.price.replace(/[^0-9.]/g, ""))
    : parseFloat(plan.package.yearly.price.replace(/[^0-9.]/g, ""));

  addsOnPrice = addsOn.reduce((acc, currAddsOn) => {
    return (
      acc +
      (duration.monthly
        ? parseFloat(currAddsOn.price.monthly.replace(/[^0-9.]/g, ""))
        : parseFloat(currAddsOn.price.yearly.replace(/[^0-9.]/g, "")))
    );
  }, 0);
  total = planPrice + addsOnPrice;
  return (
    <div>
      <div className="bg-blue-50 p-4 rounded-md my-4">
        <div className="flex justify-between items-center">
          <div className="">
            <div className="font-ubuntu-bold">
              {plan.name}
              <span>{` (${duration.monthly ? "Monthly" : "Yearly"})`}</span>
            </div>
            <button className="text-sm underline text-gray-400 cursor-pointer hover:text-blue-600" onClick={() => {
              setStep({
                info: false,
                plan: true,
                addsOn: false,
                summary: false,
              })
            }}>
              Change
            </button>
          </div>
          <div className="font-ubuntu-bold">
            {duration.monthly
              ? plan.package.monthly.price
              : plan.package.yearly.price}
          </div>
        </div>
        <hr className="text-gray-300 my-4" />
        {addsOn.map((addsOn) => {
          return (
            <AddsOnSummary
              key={crypto.randomUUID()}
              heading={addsOn.heading}
              price={addsOn.price}
            />
          );
        })}
      </div>
      <div className="p-4 my-4 flex justify-between">
        <div className="text-gray-400">
          Total (per {duration.monthly ? "month" : "year"})
        </div>
        <div className="text-xl text-[rgb(72,62,255)] font-extrabold">
          +${total}
          {`${duration.monthly ? "/mo" : "/yr"}`}
        </div>
      </div>
    </div>
  );
};

export default Summary;
