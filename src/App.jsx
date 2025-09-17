import { useRef, useState } from "react";
import "./App.css";
import Sidebar from "./components/Sidebar";
import PersonalInfo from "./components/PersonalInfo";
import SelectPlan from "./components/SelectPlan";
import AddsOn from "./components/AddsOn";
import Summary from "./components/Summary";
import useIsDesktop from "./hook/useIsDesktop";
import { Duration } from "./context/Duration";
import StepButtons from "./components/StepButtons";
import { SelectedAddsOn } from "./context/SelectedAddsOn";
import { Plan } from "./context/Plan";
import StepHeader from "./components/StepHeader";
import Thanks from "./components/Thanks";

function App() {
  const isDesktop = useIsDesktop();
  const [pendingStep, setPendingStep] = useState({
    one: true,
    two: false,
    three: false,
    four: false,
  });
  const [checkValidation, setCheckValidation] = useState(false);
  const [confirm, setConfirm] = useState(false);
  const formRef = useRef();

  const [step, setStep] = useState({
    info: true,
    plan: false,

    addsOn: false,
    summary: false,
  });
  const handleSubmit = (e) => {
    e.preventDefault();
    setConfirm(true);
  };
  return (
    <section className="font-ubuntu text-blue-950 bg-blue-50  md:flex justify-center items-center md:h-[100vh]   ">
      <div className="md:flex gap-4 md:min-h-[80vh] md:bg-white md:p-4 md:rounded-2xl w-full md:max-w-[768px] min-h-[100vh]">
        <Sidebar
          step={step}
          setStep={setStep}
          setCheckValidation={setCheckValidation}
          confirm={confirm}
          setPendingStep={setPendingStep}
        />
        <div className="p-8 md:pb-0 md:p-4 bg-white md:bg-inherit rounded-2xl mx-4 -mt-16 md:m-0 md:mx-8 md:rounded-none grow">
          {step.info && (
            <StepHeader
              heading={"Personal info"}
              subHeading={
                "Please provide your name, email address, and phone number."
              }
            />
          )}
          {step.plan && (
            <StepHeader
              heading={"Select your plan"}
              subHeading={"You have the option of monthly or yearly billing."}
            />
          )}
          {step.addsOn && (
            <StepHeader
              heading={"Pick add-ons"}
              subHeading={"Add-ons help enhance your gaming experience."}
            />
          )}
          {step.summary && (
            <StepHeader
              heading={"Finishing up"}
              subHeading={"Double-check everything looks OK before confirming."}
            />
          )}
          <Duration>
            <Plan>
              <SelectedAddsOn>
                <form action="/" ref={formRef} onSubmit={handleSubmit}>
                  {step.info && (
                    <PersonalInfo
                      checkValidation={checkValidation}
                      setCheckValidation={setCheckValidation}
                      step={step}
                      setStep={setStep}
                      pendingStep={pendingStep}
                    />
                  )}

                  {step.plan && <SelectPlan />}
                  {step.addsOn && <AddsOn />}
                  {step.summary && <Summary setStep={setStep} />}
                </form>

                {confirm && (
                  <Thanks
                    setStep={setStep}
                    setConfirm={setConfirm}
                    setCheckValidation={setCheckValidation}
                  />
                )}
              </SelectedAddsOn>
            </Plan>
          </Duration>
          {isDesktop && !confirm && (
            <div className="flex bg-white justify-between p-0 mt-12 text-lg font-ubuntu-medium">
              <StepButtons
                onSubmit={() => formRef.current.requestSubmit()}
                step={step}
                setStep={setStep}
                setCheckValidation={setCheckValidation}
                setConfirm={setConfirm}
                setPendingStep={setPendingStep}
              />
            </div>
          )}
        </div>
      </div>
      {!isDesktop && !confirm && (
        <div className="flex bg-white justify-between p-4 mt-32 text-lg font-ubuntu-medium">
          <StepButtons
            onSubmit={() => formRef.current.requestSubmit()}
            step={step}
            setStep={setStep}
            setCheckValidation={setCheckValidation}
            setConfirm={setConfirm}
            setPendingStep={setPendingStep}
          />
        </div>
      )}
    </section>
  );
}

export default App;
