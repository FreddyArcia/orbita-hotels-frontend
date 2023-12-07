import { Container } from "@mui/material"
import React from "react"

type ContainerAtomType = {
    children: React.ReactNode
}
const ContainerAtom = ({children}:ContainerAtomType) => {
    return (
        <Container style={{maxWidth: 1516}}>
            {children}
        </Container>
    )
}

export default ContainerAtom