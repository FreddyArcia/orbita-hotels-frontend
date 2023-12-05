import DividingLineAtom from "../../atoms/dividingLine"
import GridAtom from "../../atoms/grid"
import TitleAtom from "../../atoms/title"

const SearchDetailsMolecule = () => {
    return (
        <GridAtom gap={2}>
            <TitleAtom type="h2">
                Detalhes da Pesquisa
            </TitleAtom>
            <GridAtom alignItems="stretch" justifyContent="space-between" direction="row" p={2} gap={1} style={{
                background: '#ffffff',
                boxShadow: 'none',
                borderRadius: 12,
                textAlign: 'left'
            }}>
                <GridAtom lg={1.2} md={1.5} gap={.5} direction="column">
                    <TitleAtom type="h6">Hotel</TitleAtom>
                    <TitleAtom type="h3">Nome do Hotel</TitleAtom>
                </GridAtom>
                <DividingLineAtom />    
                <GridAtom lg={1.2} md={1.5} gap={.5} direction="column">
                    <TitleAtom type="h6">Local</TitleAtom>
                    <TitleAtom type="h3">Região, País</TitleAtom>
                </GridAtom>
                <DividingLineAtom />    
                <GridAtom lg={1.2} md={1.5} gap={.5} direction="column">
                    <TitleAtom type="h6">Pensão</TitleAtom>
                    <TitleAtom type="h3">Pequeno-almoço</TitleAtom>
                </GridAtom>
                <DividingLineAtom />    
                <GridAtom lg={.8} md={1.5} gap={.5} direction="column">
                    <TitleAtom type="h6">Reserva</TitleAtom>
                    <TitleAtom type="h3">Económico</TitleAtom>
                </GridAtom>
                <DividingLineAtom />    
                <GridAtom lg={.8} md={1.5} gap={.5} direction="column">
                    <TitleAtom type="h6">Check-in</TitleAtom>
                    <TitleAtom type="h3">09/09/23</TitleAtom>
                </GridAtom>
                <DividingLineAtom />    
                <GridAtom lg={.8} md={1.5} gap={.5} direction="column">
                    <TitleAtom type="h6">Check-out</TitleAtom>
                    <TitleAtom type="h3">13/09/23</TitleAtom>
                </GridAtom>
                <DividingLineAtom />    
                <GridAtom lg={2} md={1.5} gap={.5} direction="column">
                    <TitleAtom type="h6">Distribuição</TitleAtom>
                    <TitleAtom type="h3">2 Quartos; 2 Adultos; 1 Criança</TitleAtom>
                </GridAtom>
            </GridAtom>
        </GridAtom>
    )
}

export default SearchDetailsMolecule