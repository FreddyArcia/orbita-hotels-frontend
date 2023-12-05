
import InputTextAtom from "../../atoms/inputText"
import SelectAtom from "../../atoms/select"
import TitleAtom from "../../atoms/title"
import ImportExportIcon from '@mui/icons-material/ImportExport';
import TestImag from '../../../assets/testResources/testImg.webp'
import TagAtom from "../../atoms/tag";
import GridAtom from "../../atoms/grid";
import StarRoundedIcon from '@mui/icons-material/StarRounded';
import ButtonAtom from "../../atoms/button";
import ArrowForwardIosRoundedIcon from '@mui/icons-material/ArrowForwardIosRounded';

const OperatorRecommendsMolecule = () => {
    return (
        <GridAtom gap={2}>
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
            <GridAtom 
                direction="row" 
                style={{padding: '32px 48px', background: '#fff', borderRadius: 12}}
                >
                <GridAtom lg={3} md={3} sm={3} style={{borderRadius: 12, overflow: 'hidden'}}>
                    <img 
                        style={{
                            objectFit: 'cover', 
                            objectPosition: 'center', 
                            minHeight: '100%', 
                            minWidth: '100%'}} 
                        src={TestImag} 
                        alt="Test Img" 
                        />
                </GridAtom>
                <GridAtom lg={6} md={6} sm={6}  gap={1} style={{padding: '0 40px'}}>
                    <TagAtom> 
                        Operadora
                    </TagAtom>
                    <GridAtom direction="row" alignItems="center" gap={1}>
                        <GridAtom style={{flex: 'none', width: 'auto'}}>
                            <TitleAtom type="h3">Nome do Hotel</TitleAtom>
                        </GridAtom>
                        <GridAtom direction="row" lg={6} md={6} sm={6} justifyContent="flex-start">
                            <StarRoundedIcon style={{color: '#E8C467'}}/>
                            <StarRoundedIcon style={{color: '#E8C467'}}/>
                            <StarRoundedIcon style={{color: '#E8C467'}}/>
                            <StarRoundedIcon style={{color: '#E8C467'}}/>
                            <StarRoundedIcon style={{color: '#cbd5db'}}/>
                        </GridAtom>
                    </GridAtom>
                    <GridAtom direction="row">

                    </GridAtom>
                </GridAtom>
                <GridAtom lg={3} md={3} sm={3} alignItems="flex-end" gap={10}>
                    <GridAtom direction="column" alignItems="flex-end" gap={1}>
                        <GridAtom alignItems="flex-end" gap={.4}>
                            <TitleAtom type="h1">
                                4139.61 €
                            </TitleAtom>
                            <TitleAtom type="span" style={{
                                fontFamily: 'Roboto', 
                                fontSize: '12px', 
                                fontWeight: 400, 
                                lineHeight: '16px',
                                color: '#78858C'
                            }}
                                >
                                <em>IVA incluído</em>
                            </TitleAtom>
                        </GridAtom>
                        <TitleAtom type="h3" style={{
                            color: '#397189',
                            fontWeight: 400
                        }}>
                            Cancelamento até 05/09/2023
                        </TitleAtom>
                    </GridAtom>
                    <GridAtom direction="column" alignItems="flex-end" justifyContent="space-between">
                        <ButtonAtom 
                            style={{
                                padding: "4px 32px 4px 16px"
                            }}
                            onClick={()=>{}} endIcon={<ArrowForwardIosRoundedIcon style={{color: '#ffffff', width: '15px'}}/>}>Ver quarto</ButtonAtom>
                    </GridAtom>
                </GridAtom>
            </GridAtom>
        </GridAtom>
    )
}

export default OperatorRecommendsMolecule