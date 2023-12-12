import { useContext } from "react";
import GridAtom from "../../../atoms/grid"
import TitleAtom from "../../../atoms/title"
import PersonalInfoFormModule from "./personalInfoForm"
import { MainContext } from "..";

const PersonalInfoMolecule = () => {
    const propsContext = useContext(MainContext);

    return (
        <GridAtom gap={3}>
            <GridAtom>
                <TitleAtom type="h2">
                    Informações pessoais
                </TitleAtom>
            </GridAtom>
            <GridAtom direction="row" xs={12}>
                <PersonalInfoFormModule {...propsContext!} />
            </GridAtom>
        </GridAtom>
    )
}

export default PersonalInfoMolecule