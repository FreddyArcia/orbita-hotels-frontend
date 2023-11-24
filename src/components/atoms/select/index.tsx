import { MenuItem, OutlinedInput, Select, SelectChangeEvent } from "@mui/material"
import React, { ChangeEvent } from "react";


export type SelectAtomProps = {
    id?: string;
    name?: string;
    disabled?: boolean;
    placeholder?: string;
    options: Array<{option: string, value:string}>;
    onChangeCallback?: any;
}

const SelectAtom = ({
    id,
    name,
    disabled,
    placeholder,
    options,
    onChangeCallback
}:SelectAtomProps) => {

    const [otionList, setOtionList] = React.useState('NA');

    const handleChange = (event: SelectChangeEvent) => {
        setOtionList(event.target.value)
        onChangeCallback(event.target.value)
    };

    return (
        <Select
            id={id}
            name={name ?? id}
            value={otionList}
            disabled={disabled ?? false}
            onChange={handleChange}
            sx={{ 
                width: '100%', 
                height: 28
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
                        //style={''}
                    >
                        {item.option}
                    </MenuItem>
                ))
            }
        </Select>
    )
} 

export default SelectAtom
