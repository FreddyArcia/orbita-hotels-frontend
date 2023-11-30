export type TitleAtomProps = {
    children: React.ReactNode;
    type: string;
}



const TypeTitle = ({
    type, 
    children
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
    }

    const styleH4 = {
        margin: '0 0 10px 0',
    }

    const styleH5 = {
        margin: '0 0 10px 0',
    }

    const styleH6 = {
        margin: '0 0 10px 0',
    }
    switch (type) {
        case 'h1':
            return <h1 style={styleH1}>{children}</h1>
        case 'h2':
            return <h2 style={styleH2}>{children}</h2>
        case 'h3':
            return <h3 style={styleH3}>{children}</h3>
        case 'h4':
            return <h4 style={styleH4}>{children}</h4>
        case 'h5':
            return <h5 style={styleH5}>{children}</h5>
        case 'h6':
            return <h6 style={styleH6}>{children}</h6>
        default:
            return <span>{children}</span>
    }
}

const TitleAtom = ({
    children,
    type
}:TitleAtomProps) => {
    return (
        <TypeTitle type={type}>{children}</TypeTitle>
    )
}

export default TitleAtom