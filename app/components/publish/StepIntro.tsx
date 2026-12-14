export const StepIntro = ({ title, text }: { title: string; text: string }) => (
  <div className="flex flex-col gap-1.5">
    <h1 className="font-display text-foreground text-[30px] leading-[1.05] font-extrabold tracking-[-0.02em] sm:text-[38px]">
      {title}
    </h1>
    <p className="text-muted-foreground text-[15px] leading-relaxed sm:text-[17px]">
      {text}
    </p>
  </div>
);

export default StepIntro;
