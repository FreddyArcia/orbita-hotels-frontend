import GridAtom from "../../../atoms/grid";
import TitleAtom from "../../../atoms/title";
import ModeEditOutlineRoundedIcon from "@mui/icons-material/ModeEditOutlineRounded";
import "./style.css";
const ConfirmationMolecule = () => {
  return (
    <GridAtom gap={4} nameClass="confirmationModule">
      <GridAtom>
        <TitleAtom type="h1">Confirmação de Reserva</TitleAtom>
      </GridAtom>
      <GridAtom xs={12} gap={2}>
        <TitleAtom type="h2">
          Informações Pessoais
          <ModeEditOutlineRoundedIcon className="iconTitle" />
        </TitleAtom>
        <GridAtom gap={1}>
          <TitleAtom type="h4">
            <strong>Nome:</strong> João Santos
          </TitleAtom>
        </GridAtom>
      </GridAtom>

      <GridAtom xs={12} gap={2}>
        <TitleAtom type="h2">
          Informações Fiscal
          <ModeEditOutlineRoundedIcon className="iconTitle" />
        </TitleAtom>
        <GridAtom gap={1}>
          <TitleAtom type="h4">
            <strong>Nome:</strong> João Santos
          </TitleAtom>

          <TitleAtom type="h4">
            <strong>País:</strong> Portugal
          </TitleAtom>

          <TitleAtom type="h4">
            <strong>Morada:</strong> R. Primeiro de Maio, 614
          </TitleAtom>

          <TitleAtom type="h4">
            <strong>Cidade:</strong> Alfena
          </TitleAtom>

          <TitleAtom type="h4">
            <strong>Código-Postal:</strong> 4445-245
          </TitleAtom>
        </GridAtom>
      </GridAtom>

      <GridAtom xs={12} gap={2}>
        <TitleAtom type="h2">
          Informações de Pagamento
          <ModeEditOutlineRoundedIcon className="iconTitle" />
        </TitleAtom>
        <GridAtom gap={1}>
          <TitleAtom type="h4">
            <strong>Pagamento por cartão</strong>
          </TitleAtom>

          <TitleAtom type="h4">
            <strong>Nome de Titular:</strong> Nome Apellido
          </TitleAtom>

          <TitleAtom type="h4">
            <strong>Número do Cartão:</strong> 0000 1111 2222 3333
          </TitleAtom>

          <TitleAtom type="h4">
            <strong>Data de Validade:</strong> 02/25
          </TitleAtom>

          <TitleAtom type="h4">
            <strong>CVC:</strong> 000
          </TitleAtom>
        </GridAtom>
      </GridAtom>
    </GridAtom>
  );
};

export default ConfirmationMolecule;
