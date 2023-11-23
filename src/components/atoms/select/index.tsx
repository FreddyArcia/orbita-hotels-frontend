import { MenuItem, Select, SelectChangeEvent } from "@mui/material"
import React from "react";
import { ChangeEvent } from "react";
export type SelectAtomProps = {
    id?: string;
    name?: string;
    disabled?: boolean;
    placeholder?: string;
    options: Array<{option: string, value:string}>;
    onChange?: (event: ChangeEvent<HTMLSelectElement>) => void;
}

const SelectAtom = ({
    id,
    name,
    disabled,
    onChange,
    placeholder,
    options
}:SelectAtomProps) => {

    const [otionList, setOtionList] = React.useState('');

    const handleChange = (event: SelectChangeEvent) => {
        setOtionList(event.target.value as string);
        onChange
    };

    return (
        <Select
            id={id}
            name={name}
            value={otionList}
            disabled={disabled ?? false}
            onChange={handleChange}
            sx={{ 
                width: '100%', 
                height: 30, 
                background: '#fff', 
                borderRadius: '10px' 
            }}
        >
            <MenuItem disabled value="">
                <em>{placeholder}</em>
            </MenuItem>
            {
                options.map((item, i) => (
                    <MenuItem
                    key={`${item.value}_${i}`}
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
