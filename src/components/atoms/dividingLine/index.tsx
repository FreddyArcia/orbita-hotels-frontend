import './style.css'


type DividingLineAtomType = {
    orientation?: string
    style?: any
}

const DividingLineAtom = ({orientation, style}:DividingLineAtomType) => {
    return <span 
        className={`dividingLineAtom ${orientation === 'h' && "horizontalOrientation" }`}
        style={{...style}}
        ></span>
}

export default DividingLineAtom