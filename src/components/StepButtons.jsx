import React from "react";
import { plans } from "../context/Plan";

const StepButtons = ({ step, setStep, setCheckValidation, onSubmit, setPendingStep }) => {
  return (
    <>
      {step.info ? (
        <div></div>
      ) : (
        <button
          className="text-gray-500 cursor-pointer"
          onClick={() => {
            step.plan && setCheckValidation(false)
            step.plan &&
              setStep({
                info: true,
                plan: false,
                addsOn: false,
                summary: false,
              });
            step.addsOn &&
              setStep({
                info: false,
                plan: true,
                addsOn: false,
                summary: false,
              });
            step.summary &&
              setStep({
                info: false,
                plan: false,
                addsOn: true,
                summary: false,
              });
          }}
        >
          Go back
        </button>
      )}

      <button
        type={step.summary ? "submit" : "button"}
        className={`px-4 py-2 ${
          step.summary ? "bg-[rgb(72,62,255)]" : "bg-blue-950"
        }  text-white rounded-lg cursor-pointer`}
        onClick={() => {
          step.info && setPendingStep({
            one: false,
            two: true,
            three: false,
            four: false
          })
          step.info && setCheckValidation(true);
          step.plan &&
            setStep({
              info: false,
              plan: false,
              addsOn: true,
              summary: false,
            });
          step.addsOn &&
            setStep({
              info: false,
              plan: false,
              addsOn: false,
              summary: true,
            });
          step.summary &&
            setStep({
              info: false,
              plan: false,
              addsOn: false,
              summary: false,
            });
          step.summary && onSubmit();
        }}
      >
        {step.summary ? "Confirm" : "Next Step"}
      </button>
    </>
  );
};

export default StepButtons;
