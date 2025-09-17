import React, { useState } from "react";
import SelectPlanRadio from "./SelectPlanRadio";
import { usePackage } from "../context/Duration";

import { plans } from "../context/Plan";
const SelectPlan = () => {
  const { duration, setDuration } = usePackage();
  return (
    <div>
      <div className="md:flex gap-4">
        {plans.map((plan) => {
          return (
            <SelectPlanRadio
              plan={plan}
              duration={duration}
              key={crypto.randomUUID()}
            />
          );
        })}
      </div>
      <div className="font-ubuntu-medium flex gap-4 justify-center bg-blue-50 p-3 rounded-xl my-8">
        <div
          className={`${duration.monthly ? "text-blue-950" : "text-gray-300"}`}
        >
          Monthly
        </div>
        <div
          className={`bg-blue-950 px-1 w-[48px] rounded-3xl flex items-center cursor-pointer`}
          onClick={() => {
            setDuration({
              monthly: !duration.monthly,
              yearly: !duration.yearly,
            });
          }}
        >
          <div
            className={`bg-white p-2 rounded-full transition-transform duration-200 ${
              duration.monthly ? "translate-x-0" : "translate-x-6"
            }`}
          ></div>
        </div>
        <div
          className={`${duration.yearly ? "text-blue-950" : "text-gray-300"}`}
        >
          Yearly
        </div>
      </div>
    </div>
  );
};

export default SelectPlan;
