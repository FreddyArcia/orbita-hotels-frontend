import { MenuItem, Select, SelectChangeEvent } from "@mui/material"
import { ReactElement, useEffect, useState } from "react";
import './style.css'
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import GridAtom from "../grid";

type SelectAtomType = {
    cleanValue?: boolean,
    id?: string;
    name?: string;
    disabled?: boolean;
    placeholder?: string;
    options: Array<{option: string, value:string}>;
    onChangeCallback?: any;
    IconComponent?: any;
}

const SelectAtom = ({
    cleanValue,
    id,
    name,
    disabled,
    placeholder,
    options,
    onChangeCallback,
    IconComponent
}:SelectAtomType): ReactElement => {

    const [otionList, setOtionList] = useState('NA');

    const handleChange = (event: SelectChangeEvent) => {
        console.log(event)
        setOtionList(event.target.value)
        onChangeCallback(event.target.value)
    };

    useEffect(()=>{
        if(cleanValue){
            setOtionList('NA')
          };
    }, [cleanValue])


    return (
        <GridAtom justifyContent="center" nameClass={`${IconComponent ? 'baxSelectWithIcon' : ''}`}>
            {IconComponent && <IconComponent />}
            <Select
                className={`customSelect ${IconComponent ? 'withIcon' : ''}`}
                id={id}
                name={name ?? id}
                value={otionList}
                disabled={disabled ?? false}
                onChange={handleChange}
                IconComponent={KeyboardArrowDownIcon}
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
        </GridAtom>
    )
} 

export default SelectAtom
