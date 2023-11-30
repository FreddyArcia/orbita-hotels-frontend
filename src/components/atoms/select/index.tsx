import { MenuItem, Select, SelectChangeEvent } from "@mui/material"
import { ReactElement, useEffect, useState } from "react";
import './style.css'
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';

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
        setOtionList(event.target.value)
        onChangeCallback(event.target.value)
    };

    const [isIcon, setIsIcon] = useState(false)

    const addIcon = (Icon: any) => {
        if(Icon && isIcon == false) {
            console.log('entro')
            setIsIcon(true)
            return <Icon />
        }
    }

    useEffect(()=>{
        if(cleanValue){
            setOtionList('NA')
          };
    }, [cleanValue, isIcon])

    return (
        <>
            {
                addIcon(IconComponent)
            }
            <Select
                className={`customSelect ${isIcon ?? 'withIcon'}`}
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
        </>
    )
} 

export default SelectAtom
