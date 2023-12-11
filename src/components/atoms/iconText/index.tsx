import GridAtom from "../grid"

type InconTextAtomType = {
    icon: string,
    label?: string,
    bold?:boolean
}

const IconTextAtom = ({icon, label, bold}:InconTextAtomType) => {
    return (
        <GridAtom 
            direction="row" 
            alignItems="flex-start" 
            style={{flexFlow: 'row', width: '100%'}} 
            justifyContent="flex-start" 
            gap={1}>
            <GridAtom style={{width: 18, flex: '18px', height: 18}} alignItems="center" justifyContent="center">
                <img src={icon} alt="Coffee Cup Icon" />
            </GridAtom>
            <GridAtom style={{fontWeight: bold && 700, position: 'relative', top: 3}}>
                {label}
            </GridAtom>
        </GridAtom>
    )
}

export default IconTextAtom