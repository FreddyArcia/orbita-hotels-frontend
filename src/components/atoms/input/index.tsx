import { TextField } from "@mui/material";
import { HTMLInputTypeAttribute, ReactElement, useEffect, useState } from "react";

export type InputAtomProps = {
  id?: string;
  name?: string;
  type?: HTMLInputTypeAttribute;
  disabled?: boolean;
  placeholder?: string;
  important?: boolean;
  onChangeCallback?: any;
  erroForm?: boolean
};
const InputAtom = ({
  id,
  type,
  name,
  disabled,
  placeholder,
  important,
  onChangeCallback,
  erroForm,
}: InputAtomProps): ReactElement => {

  const [error, setError] = useState(false);
  const [value, setValue] = useState(String);

  const validationAction = async(value:string) => {
    setValue(value)
    console.log(value)
    important && value == "" ? setError(true) : setError(false)
    onChangeCallback(value);
  }

  useEffect(()=>{
    important && erroForm ? setError(true) : setError(false)
  }, [erroForm])

  return (
    <TextField
      error={error && value == ""}
      helperText={
        important && 
        error && 
        value == "" ? "Este campo é obrigatório." : ''}
      type={type ?? 'text'}
      id={id ?? id}
      name={name ?? ""}
      onBlur={(e) => {
        if(!e?.target?.value) {
          setError(true)
          validationAction(e?.target?.value)
        } else {
          setError(false)
          validationAction(e?.target?.value)
        }
      }}
      defaultValue={value ?? ""}
      disabled={disabled ?? false}
      placeholder={placeholder ?? ""}
      sx={{ 
        width: '100%', 
        height: 31,
      }}
    />
  );
};

export default InputAtom;