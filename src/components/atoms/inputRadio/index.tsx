import { FormControlLabel, Radio, RadioGroup, SelectChangeEvent } from "@mui/material"
import { useEffect, useState } from "react";

export type InputRadioAtomType = {
    cleanValue?: boolean,
    defaultValue: number,
    options?: Array<{option: string, value:string}>;
    name: string,
    id?: string,
    onChangeCallback: (value: string) => void | undefined;
}


const InputRadioAtom = ({
    id,
    name,
    options,
    cleanValue,
    defaultValue,
    onChangeCallback,
}:InputRadioAtomType) => {

    const [defaultSelection, setDefaultSelection] = useState(options ? options[defaultValue].value : '')
    
    const handleChange = (event: SelectChangeEvent) => {
        setDefaultSelection(event.target.value)
        onChangeCallback(event.target.value)
    };

    useEffect(()=>{
        if(cleanValue){
            setDefaultSelection(options ? options[defaultValue].value : '')
        };
        console.log('useEffect', defaultSelection)
    }, [cleanValue])
    return (
        <RadioGroup
            value={defaultSelection}
            name={name}
            id={id ?? ''}
            onChange={handleChange}
        >
            {
                options?.map((item) => (
                    <FormControlLabel 
                        key={item.value}
                        value={item.value} 
                        control={<Radio />} 
                        label={item.option} />
                ))
            }
        </RadioGroup>
    )
}

export default InputRadioAtom