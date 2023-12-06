
import InputTextAtom from "../../atoms/inputText"
import SelectAtom from "../../atoms/select"
import TitleAtom from "../../atoms/title"
import ImportExportIcon from '@mui/icons-material/ImportExport';
import GridAtom from "../../atoms/grid";
import OpetarorCardResultMolecule from "./operatorCardResult";

const OperatorRecommendsMolecule = () => {
    return (
        <GridAtom gap={2} direction="row" justifyContent="center">
            <TitleAtom type="h2">
                Recomendações por Operador
            </TitleAtom>
            <GridAtom direction="row" gap={2}>
                <GridAtom lg={3} md={3} sm={3}>
                    <InputTextAtom onChangeCallback={()=>{}}  placeholder="Pesquisar nos resultados" />
                </GridAtom>
                <GridAtom lg={2} md={2} sm={2} style={{maxWidth: '140px'}}>
                    <SelectAtom options={[{value: 'az', option: "AZ"}, {value: 'za', option: "ZA"}]} IconComponent={ImportExportIcon} placeholder="Ordem" />
                </GridAtom>
            </GridAtom>
            <OpetarorCardResultMolecule />
            <OpetarorCardResultMolecule />
        </GridAtom>
    )
}

export default OperatorRecommendsMolecule