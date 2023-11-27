import { Grid, GridDirection } from "@mui/material"

export type GridAtomProps = {
    children: React.ReactNode
    xs?: number
    sm?: number
    md?: number
    lg?: number
    style?: any
    direction?: GridDirection 
    justifyContent?: string
    alignItems?: string
    m?: number
    p?: number
    class?: string
}
const GridAtom = ({
    children, 
    xs,
    sm,
    md,
    lg,
    style,
    direction, 
    justifyContent,
    alignItems,
    m,
    p,
}:GridAtomProps) => {
    return (
        <Grid
            p={p ?? 0}
            m={m ?? 0}
            xs={xs ?? 12}
            sm={sm ?? 12}
            md={md ?? 12}
            lg={lg ?? 12}
            container
            item
            direction={direction ?? 'column'}
            justifyContent={justifyContent ?? 'flex-start'}
            alignItems={alignItems ?? 'flex-start'}
            style={style}
            >
                {children}
        </Grid>
    )
}

export default GridAtom