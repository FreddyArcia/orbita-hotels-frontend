export type TitleAtomProps = {
    children: React.ReactNode;
    type: string;
}


const TypeTitle = ({
    type, 
    children
}:TitleAtomProps) => {
    const style = {
        margin: '0 0 10px 0'
    }
    switch (type) {
        case 'h1':
            return <h1 style={style}>{children}</h1>
            break;
        case 'h2':
            return <h2 style={style}>{children}</h2>
            break;
        
        case 'h3':
            return <h3 style={style}>{children}</h3>
            break;
    
        case 'h4':
            return <h4 style={style}>{children}</h4>
            break;

        case 'h5':
            return <h5 style={style}>{children}</h5>
            break;
        
        case 'h6':
            return <h6 style={style}>{children}</h6>
            break;

        default:
            return <span>{children}</span>
            break;
    }
}

const TitleAtom = ({
    children,
    type
}:TitleAtomProps) => {
    return (
    <>
        {
            <TypeTitle children={children} type={type} />
        }
    </>
    )
}

export default TitleAtom