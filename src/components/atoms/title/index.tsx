export type TitleAtomProps = {
    children: React.ReactNode;
    type: string;
    style?:any
}

const TypeTitle = ({
    type, 
    children,
    style
}:TitleAtomProps) => {
    const styleH1 = {
        fontFamily: '"Roboto", sans-serif',
        fontSize: '24px',
        fontStyle: 'normal',
        fontWeight: '700',
        lineHeight: '32px',
        color: '#171F23',
    }

    const styleH2 = {
        fontFamily: '"Roboto", sans-serif',
        fontSize: '20px',
        fontStyle: 'normal',
        fontWeight: '700',
        lineHeight: '32px',
        color: '#171F23',
        marginBottom: 7,
    }

    const styleH3 = {
        fontFamily: '"Roboto", sans-serif',
        fontSize: '16px',
        fontWeight: '600',
        color: '#31424C'
    }

    const styleH4 = {
        margin: '0 0 10px 0',
    }

    const styleH5 = {
        margin: '0 0 10px 0',
    }

    const styleH6 = {
        fontFamily: '"Roboto", sans-serif',
        fontWeight: '400',
        fontSize: '12px',
        color: '#364954'
    }
    switch (type) {
        case 'h1':
            return <h1 style={{...style, styleH1}}>{children}</h1>
        case 'h2':
            return <h2 style={{...style, styleH2}}>{children}</h2>
        case 'h3':
            return <h3 style={{...style, styleH3}}>{children}</h3>
        case 'h4':
            return <h4 style={{...style, styleH4}}>{children}</h4>
        case 'h5':
            return <h5 style={{...style, styleH5}}>{children}</h5>
        case 'h6':
            return <h6 style={{...style, styleH6}}>{children}</h6>
        default:
            return <span style={...style}>{children}</span>
    }
}

const TitleAtom = ({
    children,
    type,
    style
}:TitleAtomProps) => {
    return (
        <TypeTitle type={type} style={style}>{children}</TypeTitle>
    )
}

export default TitleAtom