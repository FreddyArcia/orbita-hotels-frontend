import { Grid, GridDirection } from "@mui/material"

export type GridAtomProps = {
    children: React.ReactNode
    xs?: number
    sm?: number
    md?: number
    lg?: number
    direction?: GridDirection 
    justifyContent?: string
    alignItems?: string
    m?: number
    p?: number
}
const GridAtom = ({
    children, 
    xs,
    sm,
    md,
    lg,
    direction, 
    justifyContent,
    alignItems,
    m,
    p
}:GridAtomProps) => {
    return (
        <Grid
            p={p?p:0}
            m={m?m:0}
            xs={xs? xs : 12}
            sm={sm? sm : 12}
            md={md? md : 12}
            lg={lg? lg : 12}
            container
            direction={direction ? direction : 'column'}
            justifyContent={justifyContent ? justifyContent : 'flex-start'}
            alignItems={alignItems ? alignItems : 'flex-start'}
            >
                {children}
        </Grid>
    )
}

export default GridAtom