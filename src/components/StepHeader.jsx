import React from "react";

const StepHeader = ({heading, subHeading}) => {
  return (
    <>
      <div className="font-ubuntu-bold text-3xl my-4">
        {heading}
      </div>
      <div className="text-[hsl(231,11%,63%)] text-lg md:text-[16px]">
        {subHeading}
      </div>
    </>
  );
};

export default StepHeader;
