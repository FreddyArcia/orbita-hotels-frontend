import { Checkbox, FormControlLabel } from "@mui/material"
import { CSSProperties } from "react"

type CheckBoxAtomType = {
    label: string,
    defaultChecked?: boolean,
    className?: any,
    style?: CSSProperties,
}

const CheckBoxAtom = ({
    label,
    defaultChecked,
    className,
    style,
}:CheckBoxAtomType) => {
    return (
        <FormControlLabel style={style} className={className} control={<Checkbox defaultChecked={defaultChecked} />} label={label} />
    )
}

export default CheckBoxAtom