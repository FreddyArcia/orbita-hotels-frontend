import { Button } from "@mui/material";
import { ButtonHTMLAttributes, MouseEventHandler, ReactElement } from "react";

export type ButtonAtomProps = {
  children: React.ReactNode;
  onClick: MouseEventHandler<HTMLButtonElement>;
  type?: ButtonHTMLAttributes<HTMLButtonElement>["type"];
  disabled?: boolean;
  variant?: "text" | "contained" | "outlined";
  style?: any
};

const ButtonAtom = ({
  type,
  children,
  style,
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
      variant={variant ?? "contained"}
      style={{...style, boxShadow: 'none'}}
    >
      {children}
    </Button>
  );
};
export default ButtonAtom;