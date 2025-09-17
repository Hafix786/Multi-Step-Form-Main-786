import React from "react";
import { usePackage} from "../context/Duration";

const AddsOnSummary = ({heading, price}) => {
    const {duration} = usePackage()
  return (
    <div className="flex justify-between my-2">
      <div className="text-gray-400">{heading}</div>
      <div>{duration.monthly ? price.monthly: price.yearly}</div>
    </div>
  );
};

export default AddsOnSummary;
