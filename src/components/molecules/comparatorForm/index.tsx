import { ReactElement } from "react";
import InputAtom from "../../atoms/input";
import ButtonAtom from "../../atoms/button";
import SelectAtom  from "../../atoms/select";
import { Box, Grid } from "@mui/material";
import LabelAtom from "../../atoms/label";
import TitleAtom from "../../atoms/title";
import GridAtom from "../../atoms/grid";

export type ComparatorFormMoleculeProps = {
    idForm: string;
};

const ComparatorFormMolecule = ({
    idForm
}: ComparatorFormMoleculeProps): ReactElement => {
    const pension_type_select = [
        {option: 'Pequeno-almoço', value: 'DE'},
        {option: 'Meia pensão', value: 'MP'},
        {option: 'Só alojamento', value: 'SA'},
        {option: 'Pensão completa', value: 'PC'},
        {option: 'Tudo incluído', value: 'TI'}
    ]
    
    return (
        <Box
            component="form"
            id={idForm}
            sx={{
                '& .MuiTextField-root': { m: 0, width: '100%' },
            }}
            noValidate
            autoComplete="off"
        >
            <GridAtom>
                <GridAtom xs={12} p={1}>
                    <TitleAtom type="h2">
                        Detalhes da Acomomodaçāo
                    </TitleAtom>
                </GridAtom>
                <GridAtom direction="row">
                    <GridAtom lg={3} md={3} sm={3} p={1}>
                        <LabelAtom htmlFor='hotel_input'>Hotel</LabelAtom>
                        <InputAtom
                            id='hotel_input'
                            name='hotel'
                            type='text'
                            onChange={()=>{}}
                            placeholder='e.g. Riviera Hotel'
                        ></InputAtom>
                    </GridAtom>

                    <GridAtom lg={3} md={3} sm={3} p={1}>
                        <LabelAtom htmlFor="country_input" important={true}>País</LabelAtom>
                        <InputAtom
                            id='country_input'
                            name='country'
                            type='text'
                            onChange={()=>{}}
                            placeholder='e.g. Riviera Hotel'
                        />
                    </GridAtom>

                    <GridAtom lg={3} md={3} sm={3} p={1}>
                        <LabelAtom htmlFor="region_input" important={true}>Regiāo</LabelAtom>
                        <InputAtom
                            id='region_input'
                            name='region'
                            type='text'
                            onChange={()=>{}}
                            placeholder='e.g. Portugal'
                        />
                    </GridAtom>
                    <GridAtom lg={1} md={1} sm={2} p={1}>
                        <LabelAtom htmlFor="ckeck_in_input" important={true}>Ckeck-in</LabelAtom>
                    </GridAtom>
                    <GridAtom lg={1} md={1} sm={2} p={1}>
                        <LabelAtom htmlFor="ckeck_out_input" important={true}>Ckeck-out</LabelAtom>
                    </GridAtom>
                    <GridAtom lg={6} md={6} sm={6} p={1}>
                        <LabelAtom htmlFor="room_type_input" important={true}>Tipo de Alojamento</LabelAtom>
                        <InputAtom
                            id='room_type_input'
                            name='room_type'
                            type='text'
                            onChange={()=>{}}
                            placeholder='e.g. Portugal'
                        />
                    </GridAtom>
                    <GridAtom lg={3} md={3} sm={3} p={1}>
                        <LabelAtom htmlFor="pension_type_select">Regime Pemsāo</LabelAtom>
                        <SelectAtom 
                            id='pension_type_select'
                            name='room_type'
                            onChange={()=>{}}
                            options={pension_type_select} 
                        />
                    </GridAtom>
                    <GridAtom direction="row" justifyContent="flex-end">
                        <Grid item p={1}>
                            <ButtonAtom onClick={()=>{}} variant="outlined">Limpar Formulário</ButtonAtom>
                        </Grid>
                        <Grid item p={1}>
                            <ButtonAtom onClick={()=>{}}>Persquisar</ButtonAtom>
                        </Grid>
                    </GridAtom>
                </GridAtom>
            </GridAtom>
        </Box>
    );
};
export default ComparatorFormMolecule;
