import { Button, styled } from "@mui/material";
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

  const CustomButton = styled(Button)({
    background: variant !== "outlined" ? '#397189' : 'transparent',
    color: variant !== "outlined" ? '#ffffff' : '#397189',
    border: '1px solid #397189',
    fontSize: 16,
    borderRadius: 4,
    padding: '4px 16px',
    boxShadow: 'none',
    '&:hover': {
      color: '#ffffff',
      backgroundColor: '#2B5769',
      borderColor: '#2B5769',
      boxShadow: 'none',
    },
    '&.Mui-disabled': {
      border: '1px solid transparent',
    }
  })

  return (
    <CustomButton
      type={type ?? "button"}
      onClick={onClick}
      disabled={disabled ?? false}
      className={''}
      variant={variant ?? "contained"}
      style={{...style}}
      
    >
      {children}
    </CustomButton>
  );
};
export default ButtonAtom;