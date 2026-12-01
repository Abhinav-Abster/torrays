"use client";

const colors = [
  { value: "petal", label: "Petal" },
  { value: "tide", label: "Tide" },
  { value: "emerald", label: "Emerald" },
  { value: "nord", label: "Nord" },
];

export default function PetalColorPicker({
  color,
  onChange,
}: {
  color: string;
  onChange: (color: string) => void;
}) {
  return (
    <div className="petal-color-picker" role="group" aria-label="Petal color">
      {colors.map(({ value, label }) => (
        <button
          key={value}
          type="button"
          className="petal-color-swatch"
          data-color={value}
          aria-label={label}
          title={label}
          aria-pressed={color === value}
          onClick={() => onChange(value)}
        />
      ))}
    </div>
  );
}
