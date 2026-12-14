import { Check } from "lucide-react";

interface TextFieldProps {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  hint?: string;
  error?: string;
  optional?: boolean;
  multiline?: boolean;
  maxLength?: number;
}

const base =
  "w-full rounded-[14px] border-[1.5px] bg-white px-4 text-base text-foreground placeholder:text-muted-foreground focus:ring-ring/30 focus:ring-2 focus:outline-none transition-colors";

export const TextField = ({
  id,
  label,
  value,
  onChange,
  placeholder,
  hint,
  error,
  optional,
  multiline,
  maxLength,
}: TextFieldProps) => {
  const filled = value.trim().length > 0 && !error;
  const tone = error ? "border-lost" : filled ? "border-found" : "border-input";
  const describedBy = error ? `${id}-error` : hint ? `${id}-hint` : undefined;

  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-foreground text-[15px] font-bold">
        {label}
        {optional && (
          <span className="text-muted-foreground font-medium"> (opcional)</span>
        )}
      </label>
      <div className="relative">
        {multiline ? (
          <textarea
            id={id}
            rows={3}
            value={value}
            maxLength={maxLength}
            placeholder={placeholder}
            aria-invalid={!!error}
            aria-describedby={describedBy}
            onChange={(e) => onChange(e.target.value)}
            className={`${base} ${tone} resize-none py-3.5`}
          />
        ) : (
          <input
            id={id}
            type="text"
            value={value}
            maxLength={maxLength}
            placeholder={placeholder}
            aria-invalid={!!error}
            aria-describedby={describedBy}
            onChange={(e) => onChange(e.target.value)}
            className={`${base} ${tone} h-[52px] pr-11`}
          />
        )}
        {filled && !multiline && (
          <Check
            aria-hidden="true"
            className="text-found absolute top-1/2 right-3.5 size-[18px] -translate-y-1/2"
            strokeWidth={2.6}
          />
        )}
      </div>
      {error ? (
        <p id={`${id}-error`} className="text-lost text-[13px] font-semibold">
          {error}
        </p>
      ) : (
        hint && (
          <p id={`${id}-hint`} className="text-muted-foreground text-[13px]">
            {hint}
          </p>
        )
      )}
    </div>
  );
};

export default TextField;
