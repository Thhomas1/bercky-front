interface ChoiceChipsProps<T extends string> {
  label: string;
  options: readonly { value: T; label: string }[];
  value: T;
  onChange: (value: T) => void;
  stretch?: boolean;
  optional?: boolean;
}

export const ChoiceChips = <T extends string>({
  label,
  options,
  value,
  onChange,
  stretch,
  optional,
}: ChoiceChipsProps<T>) => (
  <fieldset className="flex flex-col gap-2">
    <legend className="text-foreground mb-2 text-[15px] font-bold">
      {label}
      {optional && (
        <span className="text-muted-foreground font-medium"> (opcional)</span>
      )}
    </legend>
    <div className="flex flex-wrap gap-2">
      {options.map((option) => {
        const active = option.value === value;
        return (
          <button
            key={option.value}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(option.value)}
            className={`h-11 rounded-xl border-[1.5px] px-4 text-[15px] font-semibold transition-colors ${
              stretch ? "flex-1" : ""
            } ${
              active
                ? "border-brand bg-brand text-white"
                : "border-input text-foreground hover:bg-brand-soft bg-white"
            }`}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  </fieldset>
);

export default ChoiceChips;
