import React, { useState } from "react";
import SelectedCheckbox from "./SelectedCheckbox";
import { useSelectedAddsOn } from "../context/SelectedAddsOn";
import { addsOnArr } from "../context/SelectedAddsOn";

const AddsOn = () => {
  const { selectedAddsOn, setSelectedAddsOn } = useSelectedAddsOn();
  return (
    <div className="w-full ">
      {addsOnArr.map((addsOn) => {
        return (
          <SelectedCheckbox
            addsOn={addsOn}
            selectedAddsOn={selectedAddsOn}
            setSelectedAddsOn={setSelectedAddsOn}
            key={crypto.randomUUID()}
          />
        );
      })}
    </div>
  );
};

export default AddsOn;
