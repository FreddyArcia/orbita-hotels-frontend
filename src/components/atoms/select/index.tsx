import { MenuItem, Select, SelectChangeEvent } from "@mui/material"
import { useEffect, useState } from "react";


type SelectAtomType = {
    cleanValue?: boolean,
    id?: string;
    name?: string;
    disabled?: boolean;
    placeholder?: string;
    options: Array<{option: string, value:string}>;
    onChangeCallback?: any;
}

const SelectAtom = ({
    cleanValue,
    id,
    name,
    disabled,
    placeholder,
    options,
    onChangeCallback
}:SelectAtomType) => {

    const [otionList, setOtionList] = useState('NA');

    const handleChange = (event: SelectChangeEvent) => {
        setOtionList(event.target.value)
        onChangeCallback(event.target.value)
    };

    useEffect(()=>{
        if(cleanValue){
            setOtionList('NA')
          };
    }, [cleanValue])

    return (
        <Select
            id={id}
            name={name ?? id}
            value={otionList}
            disabled={disabled ?? false}
            onChange={handleChange}
            sx={{ 
                width: '100%', 
                height: 28,
                textAlign: 'left'
            }}
        >
            <MenuItem selected={true} value="NA">
                {placeholder}
            </MenuItem>
            {
                options.map((item) => (
                    <MenuItem
                    key={item.value}
                        value={item.value}
                    >
                        {item.option}
                    </MenuItem>
                ))
            }
        </Select>
    )
} 

export default SelectAtom
