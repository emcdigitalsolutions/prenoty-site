type Step = {
  title: string;
  description: string;
};

type StepByStepProps = {
  steps: Step[];
};

export default function StepByStep({ steps }: StepByStepProps) {
  return (
    <div className="my-8 space-y-4">
      {steps.map((step, index) => (
        <div key={index} className="flex gap-4">
          <div className="flex-shrink-0 w-8 h-8 rounded-full bg-accent text-white text-sm font-bold flex items-center justify-center mt-0.5">
            {index + 1}
          </div>
          <div className="flex-1">
            <h4 className="font-semibold text-primary mb-1">{step.title}</h4>
            <p className="text-text-secondary text-sm leading-relaxed">{step.description}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
