"use client";

const steps = [
  { num: 1, label: "Your details", sub: "Name and email" },
  { num: 2, label: "Add your socials", sub: "Connect platforms" },
  { num: 3, label: "Package plan", sub: "Choose your plan" },
];

export default function StepIndicator({ currentStep, onStepClick }) {
  return (
    <div className="flex-shrink-0 border-t border-gray-100 bg-gray-50/50">
      <div className="max-w-3xl mx-auto grid grid-cols-3 divide-x divide-gray-100">
        {steps.map((step) => {
          const isActive = step.num === currentStep;
          const isComplete = step.num < currentStep;
          const isClickable = step.num <= currentStep;

          return (
            <button
              key={step.num}
              onClick={() => isClickable && onStepClick(step.num)}
              disabled={!isClickable}
              className={`px-4 py-4 text-center transition-all ${isClickable ? "cursor-pointer hover:bg-white" : "cursor-default"}`}
            >
              <div className={`h-1 w-full rounded-full mb-2 transition-all ${
                isActive ? "bg-gradient-to-r from-orange-500 to-yellow-500" :
                isComplete ? "bg-green-500" : "bg-gray-200"
              }`} />
              <p className={`text-[11px] font-bold ${isActive || isComplete ? "text-zinc-900" : "text-gray-400"}`}>
                {step.label}
              </p>
              <p className="text-[9px] text-gray-400">{step.sub}</p>
            </button>
          );
        })}
      </div>
    </div>
  );
}