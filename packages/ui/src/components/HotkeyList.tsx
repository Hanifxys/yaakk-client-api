import classNames from "classnames";
import type { ReactNode } from "react";
import { Fragment } from "react";
import type { HotkeyAction } from "../hooks/useHotKey";
import { Hotkey } from "./Hotkey";
import { HotkeyLabel } from "./HotkeyLabel";

interface Props {
  hotkeys: HotkeyAction[];
  bottomSlot?: ReactNode;
  className?: string;
}

export const HotkeyList = ({ hotkeys, bottomSlot, className }: Props) => {
  return (
    <div className={classNames(className, "h-full flex items-center justify-center")}>
      {/* Shortcut legend: label on the left, keycap on the right, with a wide enough
          gutter that every row lines up and the keycaps read as one set. */}
      <div className="grid grid-cols-[auto_auto] items-center gap-x-10 gap-y-3">
        {hotkeys.map((hotkey) => (
          <Fragment key={hotkey}>
            <HotkeyLabel className="truncate text-sm" action={hotkey} />
            {/* Keep this grid cell when Hotkey renders nothing so later rows stay aligned. */}
            <div className="justify-self-end">
              <Hotkey action={hotkey} variant="with-bg" />
            </div>
          </Fragment>
        ))}
        {bottomSlot}
      </div>
    </div>
  );
};
