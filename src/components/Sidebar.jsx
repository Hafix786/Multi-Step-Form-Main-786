import React from "react";
import bgSidebarMobile from "../assets/images/bg-sidebar-mobile.svg";
import SidebarNavButtons from "./SidebarNavButtons";

const Sidebar = ({
  step,
  setStep,
  setCheckValidation,
  confirm,
  setPendingStep
}) => {
  return (
    <section className="md:rounded-lg bg-[url('./assets/images/bg-sidebar-mobile.svg')] md:bg-[url('./assets/images/bg-sidebar-desktop.svg')]  w-full max-w-[768px] md:max-w-[200px] bg-no-repeat bg-cover  px-16 pt-8 pb-24 md:px-8 md:py-8 md:flex md:justify-start ">
      <div className="flex items-center justify-center gap-4 md:flex-col md:justify-start md:items-start">
        <SidebarNavButtons
          num={"1"}
          currentStep={"STEP 1"}
          tab={"YOUR INFO"}
          step={step}
          setStep={setStep}
          setCheckValidation={setCheckValidation}
          confirm={confirm}
          setPendingStep={setPendingStep}
          />
        <SidebarNavButtons
          num={"2"}
          currentStep={"STEP 2"}
          tab={"SELECT PLAN"}
          step={step}
          setStep={setStep}
          setCheckValidation={setCheckValidation}
          confirm={confirm}
          setPendingStep={setPendingStep}
          />
        <SidebarNavButtons
          num={"3"}
          currentStep={"STEP 3"}
          tab={"ADD-ONS"}
          step={step}
          setStep={setStep}
          setCheckValidation={setCheckValidation}
          confirm={confirm}
          setPendingStep={setPendingStep}
          />
        <SidebarNavButtons
          num={"4"}
          currentStep={"STEP 4"}
          tab={"SUMMARY"}
          step={step}
          setStep={setStep}
          setCheckValidation={setCheckValidation}
          confirm={confirm}
          setPendingStep={setPendingStep}
        />
      </div>
    </section>
  );
};

export default Sidebar;
