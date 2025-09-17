import React from "react";
import thanksIcon from "../assets/images/icon-thank-you.svg";
import { usePlan } from "../context/Plan";
import { usePackage } from "../context/Duration";
import { useSelectedAddsOn } from "../context/SelectedAddsOn";
import useLocalStorage from "../hook/useLocalStorage";
const Thanks = ({ setStep, setConfirm, setCheckValidation }) => {
  const { setSelectedPlan } = usePlan();
  const { setDuration } = usePackage();
  const { setSelectedAddsOn } = useSelectedAddsOn();
  const [ ,setInfo] = useLocalStorage('info', {})
  
  setTimeout(() => {
    setCheckValidation(false);
    setInfo({
      name: '',
      email: "",
      phone: "",
    })
    setStep({
      info: true,
      plan: false,
      addsOn: false,
      summary: false,
    });
    setConfirm(false);
    setSelectedPlan({
      arcade: true,
      advanced: false,
      pro: false,
    });
    setDuration({
      monthly: true,
      yearly: false,
    });
    setSelectedAddsOn({
      onlineService: false,
      storage: false,
      profile: false,
    });
  }, 4000);
  return (
    <div className="flex flex-col items-center justify-center md:my-24">
      <div>
        <img src={thanksIcon} alt="" />
      </div>
      <h1 className="text-3xl my-6 font-ubuntu-bold"> Thank you!</h1>
      <p className="text-gray-400 text-[15px] text-center">
        Thanks for confirming your subscription! We hope you have fun using our
        platform. If you ever need support, please feel free to email us at
        support@loremgaming.com.
      </p>
    </div>
  );
};

export default Thanks;
