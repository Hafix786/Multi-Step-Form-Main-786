import React, { useEffect, useState } from "react";
import Input from "./Input";
import useLocalStorage from "../hook/useLocalStorage";

const PersonalInfo = ({
  checkValidation,
  setCheckValidation,
  step,
  setStep,
  pendingStep
}) => {
  const [errors, setErrors] = useState({});
  const [info, setInfo] = useLocalStorage("info", {
    name: "",
    email: "",
    phone: "",
  });

  const validationConfig = {
    name: [
      { required: true, message: "Name is required" },
      {
        pattern: /^[A-Za-z\s\'\-]+$/,
        message: "Please enter a valid name",
      },
    ],
    email: [
      { required: true, message: "Email is required" },
      {
        pattern:
          /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/,
        message: "Please enter a valid email",
      },
    ],
    phone: [
      { required: true, message: "Phone number is required" },
      {
        pattern: /^(\+\d{1,3}\s?)?(\(\d{3}\)|\d{3})[\s\-]?\d{3}[\s\-]?\d{4}$/,
        message: "Please enter a valid phone number",
      },
    ],
  };
  const validation = (formData) => {
    const errorsData = {};
    Object.entries(formData).forEach(([key, value]) => {
      validationConfig[key].some((rule) => {
        if (rule.required && !value) {
          errorsData[key] = rule.message;
          return true;
        }
        if (rule.pattern && !rule.pattern.test(value)) {
          errorsData[key] = rule.message;
          return true;
        }
      });
    });

    setErrors(errorsData);
    return errorsData;
  };

  function infoHandle() {
    const validationResult = validation(info);
    if (Object.keys(validationResult).length) {
      return;
    } 
    if (pendingStep.one) {
      setStep({
        info: true,
        plan: false,
        addsOn: false,
        summary: false,
      });
    } else if (pendingStep.two) {
      setStep({
        info: false,
        plan: true,
        addsOn: false,
        summary: false,
      });
    } else if (pendingStep.three) {
      setStep({
        info: false,
        plan: false,
        addsOn: true,
        summary: false,
      });
    } else if (pendingStep.four) {
      setStep({
        info: false,
        plan: false,
        addsOn: false,
        summary: true,
      });
    } 
  }

  function changeHandler(event) {
    const { name, value } = event.target;
    setInfo((prev) => ({ ...prev, [name]: value }));
    setCheckValidation(false);
  }
  useEffect(() => {
    checkValidation && infoHandle();
  }, [checkValidation]);
  return (
    <div className="font-ubuntu-medium md:font-ubuntu">
      <Input
        id={"name"}
        name={"name"}
        type={"name"}
        label={"Name"}
        value={info.name}
        placeholder={"e.g. Stephen King"}
        onChange={changeHandler}
        error={errors.name}
      />
      <Input
        id={"email"}
        type={"email"}
        name={"email"}
        label={"Email Address"}
        value={info.email}
        placeholder={"e.g. stephenking@lorem.com"}
        onChange={changeHandler}
        error={errors.email}
      />

      <Input
        id={"phone"}
        type={"tel"}
        name={"phone"}
        label={"Phone Number"}
        value={info.phone}
        placeholder={"e.g. +1 234 567 890"}
        onChange={changeHandler}
        error={errors.phone}
      />
    </div>
  );
};

export default PersonalInfo;
