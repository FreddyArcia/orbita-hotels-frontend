import { TextField } from "@mui/material";
import { ChangeEvent, HTMLInputTypeAttribute, ReactElement } from "react";
export type InputAtomProps = {
  id?: string;
  name?: string;
  type: HTMLInputTypeAttribute;
  value?: string | number;
  readonly?: boolean;
  disabled?: boolean;
  placeholder?: string;
  onChange?: (event: ChangeEvent<HTMLInputElement>) => void;
};
const InputAtom = ({
  id,
  type,
  name,
  value,
  disabled,
  onChange,
  placeholder,
}: InputAtomProps): ReactElement => {
  return (
    <TextField
      type={type}
      id={id ?? ""}
      name={name ?? ""}
      onChange={onChange}
      defaultValue={value ?? ""}
      //className={""}
      disabled={disabled ?? false}
      placeholder={placeholder ?? ""}
      sx={{ 
        width: '100%', 
        height: 30, 
        background: '#fff', 
        borderRadius: '10px' 
      }}
    />
  );
};

export default InputAtom;