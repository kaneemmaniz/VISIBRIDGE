"use client";
import { useState } from "react";
import StepLayout from "@/components/get-started/StepLayout";
import StepDetails from "@/components/get-started/StepDetails";
import StepSocials from "@/components/get-started/StepSocials";
import StepPlan from "@/components/get-started/StepPlan";
import StepSuccess from "@/components/get-started/StepSuccess";
import StepIndicator from "@/components/get-started/StepIndicator";

export default function GetStartedPage() {
  const [step, setStep] = useState(1);
  const [data, setData] = useState({
    category: "Influencer looking for brands",
    name: "",
    email: "",
    password: "",
    location: "Nigeria",
    socials: {},
    plan: null,
  });

  const updateData = (patch) => setData((prev) => ({ ...prev, ...patch }));
  const next = () => setStep((s) => Math.min(s + 1, 4));
  const back = () => setStep((s) => Math.max(s - 1, 1));

  return (
    <StepLayout currentStep={step}>
      <div className="flex-1 flex items-center justify-center px-4 py-6 overflow-y-auto">
        {step === 1 && <StepDetails data={data} update={updateData} onNext={next} />}
        {step === 2 && <StepSocials data={data} update={updateData} onNext={next} onBack={back} />}
        {step === 3 && <StepPlan data={data} update={updateData} onNext={next} onBack={back} />}
        {step === 4 && <StepSuccess data={data} />}
      </div>
      {step < 4 && <StepIndicator currentStep={step} onStepClick={setStep} />}
    </StepLayout>
  );
}