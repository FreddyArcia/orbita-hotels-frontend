import React from "react"
import GridAtom from "../grid"
import './style.css'

type SideBarType = {
    children: React.ReactNode
}
const SideBarAtom = ({children}:SideBarType) => {
    return (
        <GridAtom nameClass="sideBarAtom" p={1} >
            {
                children
            }
        </GridAtom>
    )
}

export default SideBarAtom