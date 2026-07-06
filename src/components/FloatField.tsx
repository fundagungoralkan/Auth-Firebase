import { useState, type InputHTMLAttributes } from "react";

interface FloatFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
}

export function FloatField({ label, id, value, onChange, ...rest }: FloatFieldProps) {
  const [focused, setFocused] = useState(false);
  const active = focused || String(value ?? "").length > 0;
  return (
    <div className="relative pt-2">
      <label
        htmlFor={id}
        className="field-label"
        style={
          active
            ? {
                transform: "translateY(-1.35rem) scale(0.78)",
                color: "var(--accent)",
              }
            : undefined
        }
      >
        {label}
      </label>
      <input
        id={id}
        className="field"
        value={value}
        onChange={onChange}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        placeholder={label}
        {...rest}
      />
    </div>
  );
}
