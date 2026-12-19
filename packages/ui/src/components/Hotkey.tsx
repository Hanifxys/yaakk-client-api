import { HStack } from "./Stacks";
import classNames from "classnames";
import type { HotkeyAction } from "../hooks/useHotKey";
import { useFormattedHotkey } from "../hooks/useHotKey";

interface Props {
  action: HotkeyAction | null;
  className?: string;
  variant?: "text" | "with-bg";
}

export function Hotkey({ action, className, variant }: Props) {
  const labelParts = useFormattedHotkey(action);
  if (labelParts === null) {
    return null;
  }

  return <HotkeyRaw labelParts={labelParts} className={className} variant={variant} />;
}

interface HotkeyRawProps {
  labelParts: string[];
  className?: string;
  variant?: "text" | "with-bg";
}

export function HotkeyRaw({ labelParts, className, variant }: HotkeyRawProps) {
  return (
    <HStack
      className={classNames(
        className,
        // With a background it reads as a physical keycap: monospace, a hair of inset
        // shading along the bottom edge, and a tight even box — not a flat grey label.
        variant === "with-bg" &&
          "rounded-sm border border-border bg-surface-highlight px-1.5 py-0.5 font-mono text-2xs leading-none text-text-subtle shadow-[inset_0_-1px_0_0_var(--shadow)]",
        variant === "text" && "text-text-subtlest",
      )}
    >
      {labelParts.map((char, index) => (
        // oxlint-disable-next-line react/no-array-index-key
        <div key={index} className="min-w-[1em] text-center">
          {char}
        </div>
      ))}
    </HStack>
  );
}
