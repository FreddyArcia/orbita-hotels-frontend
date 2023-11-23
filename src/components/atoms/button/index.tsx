import { Button } from "@mui/material";
import { ButtonHTMLAttributes, MouseEventHandler, ReactElement } from "react";

export type ButtonAtomProps = {
  children: React.ReactNode;
  onClick: MouseEventHandler<HTMLButtonElement>;
  type?: ButtonHTMLAttributes<HTMLButtonElement>["type"];
  disabled?: boolean;
  variant?: "text" | "contained" | "outlined";
};

const ButtonAtom = ({
  type,
  children,
  onClick,
  disabled,
  variant
}: ButtonAtomProps): ReactElement => {
  return (
    <Button
      type={type ?? "button"}
      onClick={onClick}
      disabled={disabled ?? false}
      className={''}
      variant={variant ? variant : "contained"}
    >
      {children}
    </Button>
  );
};
export default ButtonAtom;