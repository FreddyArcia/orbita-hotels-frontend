import { Container } from "@mui/material"
import React from "react"
import './style.css'

type ContainerAtomType = {
    children: React.ReactNode
}
const ContainerAtom = ({children}:ContainerAtomType) => {
    return (
        <Container className="containerAtom">
            {children}
        </Container>
    )
}

export default ContainerAtom