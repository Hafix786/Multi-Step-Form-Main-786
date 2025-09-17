import React from "react";
import { usePackage } from "../context/Duration";
import { usePlan } from "../context/Plan";


const SelectPlanRadio = ({ plan }) => {
  const { duration, setDuration } = usePackage();
  const { selectedPlan, setSelectedPlan } = usePlan()

  return (
    <label
      htmlFor={plan.id}
      className={`border-2 gap-4 ${
        selectedPlan[plan.id] ? "border-purple-600" : "border-gray-300"
      } flex md:flex-col items-center md:items-start md:w-[135px]  cursor-pointer p-4 my-4 rounded-xl`}
      onClick={() => {
        if (
          plan.id === "arcade" &&
          (selectedPlan[plan.id] || !selectedPlan[plan.id])
        ) {
          setSelectedPlan({
            arcade: true,
            advanced: false,
            pro: false,
          });
        } else if (
          plan.id === "advanced" &&
          (selectedPlan[plan.id] || !selectedPlan[plan.id])
        ) {
          setSelectedPlan({
            arcade: false,
            advanced: true,
            pro: false,
          });
        } else if (
          plan.id === "pro" &&
          (selectedPlan[plan.id] || !selectedPlan[plan.id])
        ) {
          setSelectedPlan({
            arcade: false,
            advanced: false,
            pro: true,
          });
        }
      }}
    >
      <input type="radio" name="plan" id={plan.id} hidden className="" />
      <div className="">
        <img src={plan.image} alt="" />
      </div>
      <div className="">
        <div className="font-ubuntu-bold ">{plan.name}</div>
        <div className="text-gray-300 text-sm">
          {duration.monthly
            ? plan.package.monthly.price
            : plan.package.yearly.price}
        </div>
        <div className="text-sm font-ubuntu-medium">
          {duration.yearly && "2 months free"}
        </div>
      </div>
    </label>
  );
};

export default SelectPlanRadio;
