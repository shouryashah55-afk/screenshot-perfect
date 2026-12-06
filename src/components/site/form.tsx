import { useState, type ReactNode } from "react";

import { Label } from "@/components/ui/label";

export function Field({
  id,
  label,
  error,
  children,
  className,
}: {
  id: string;
  label: string;
  error: string | undefined;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <Label htmlFor={id} className="mb-1.5 block text-sm font-semibold">
        {label}
      </Label>
      {children}
      {error ? (
        <p id={`${id}-error`} role="alert" className="mt-1.5 text-xs font-medium text-destructive">
          {error}
        </p>
      ) : null}
    </div>
  );
}

/** Small controlled-form helper: values, errors and the props each input needs. */
export function useFields<T extends Record<string, string>>(prefix: string, initial: T) {
  const [values, setValues] = useState<T>(initial);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const setValue = (key: keyof T & string, value: string) => setValues((v) => ({ ...v, [key]: value }));
  const bind = (key: keyof T & string) => ({
    id: `${prefix}-${key}`,
    value: values[key],
    onChange: (e: { target: { value: string } }) => setValue(key, e.target.value),
    ...(errors[key] ? { "aria-invalid": true as const, "aria-describedby": `${prefix}-${key}-error` } : {}),
  });
  const reset = () => {
    setValues(initial);
    setErrors({});
  };
  return { values, errors, setErrors, setValue, bind, reset };
}
