import React from "react";
import useIsDesktop from "../hook/useIsDesktop";
import { plans } from "../context/Plan";

const SidebarNavButtons = ({
  num,
  currentStep,
  tab,
  step,
  setStep,
  setCheckValidation,
  confirm,
  setPendingStep,
}) => {
  const handleClick = () => {
    if (!confirm && num == 1) {
      setStep({
        info: true,
        plan: false,
        addsOn: false,
        summary: false,
      });
      setCheckValidation(false);
    } else if (!confirm && num == 2) {
      if (step.info) {
        setPendingStep({
          one: false,
          two: true,
          three: false,
          four: false,
        });
        setCheckValidation(true);
      } else {
        setStep({
          info: false,
          plan: true,
          addsOn: false,
          summary: false,
        });
      }
    } else if (!confirm && num == 3) {
      if (step.info) {
        setPendingStep({
          one: false,
          two: false,
          three: true,
          four: false,
        });
        setCheckValidation(true);
      } else {
        setStep({
          info: false,
          plan: false,
          addsOn: true,
          summary: false,
        });
      }
    } else if (!confirm && num == 4) {
      if (step.info) {
        setPendingStep({
          one: false,
          two: false,
          three: false,
          four: true,
        });
        setCheckValidation(true);
      } else {
        setStep({
          info: false,
          plan: false,
          addsOn: false,
          summary: true,
        });
      }
    }
  };

  const isDesktop = useIsDesktop();
  return (
    <div className="flex items-center gap-2">
      <button
        className={`px-2.5 py-[2.5px] border-2  rounded-full ${
          (step.info && num == 1) ||
          (step.plan && num == 2) ||
          (step.addsOn && num == 3) ||
          (step.summary && num == 4)
            ? "bg-blue-300 border-blue-300 text-blue-950"
            : "text-white border-white/50"
        }  cursor-pointer `}
        onClick={handleClick}
      >
        {num}
      </button>
      {isDesktop && (
        <div className="text-xs cursor-pointer" onClick={handleClick}>
          <div className="text-gray-300">{currentStep}</div>
          <div className="text-white font-ubuntu-bold ">{tab}</div>
        </div>
      )}
    </div>
  );
};

export default SidebarNavButtons;
