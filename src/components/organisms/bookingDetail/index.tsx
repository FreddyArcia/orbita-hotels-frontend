import {
  ButtonAtom,
  ContainerAtom,
  DividingLineAtom,
  GridAtom,
  TitleAtom,
} from "../../atoms";
import { navigateTo } from "../../../utils";
import ArrowBackIosNewRoundedIcon from "@mui/icons-material/ArrowBackIosNewRounded";
import {
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from "@mui/material";

export const BookingDetailOrganism = () => {
  function createData(
    name: string,
    calories: number,
    fat: number
  ) {
    return { name, calories, fat};
  }
  const rows = [
    createData("Frozen yoghurt", 159, 6.0),
    createData("Ice cream sandwich", 237, 9.0),
    createData("Eclair", 262, 16.0),
    createData("Cupcake", 305, 3),
    createData("Gingerbread", 356, 16.0),
  ];
  return (
    <ContainerAtom>
      <GridAtom p={2} gap={7}>
        <GridAtom gap={2}>
          <GridAtom direction="row" justifyContent="space-between">
            <TitleAtom type="h1">Detalhes de Reserva</TitleAtom>
            <ButtonAtom
              variant="outlined"
              onClick={() => {
                navigateTo("/bookings");
              }}
              startIcon={
                <ArrowBackIosNewRoundedIcon
                  style={{ width: 12, top: -1, position: "relative" }}
                />
              }
              className="linkStyle"
              style={{ padding: "0" }}
            >
              Voltar para comparador
            </ButtonAtom>
          </GridAtom>

          <GridAtom direction="row" gap={4}>
            <ButtonAtom
              variant="outlined"
              onClick={() => {
                navigateTo("/bookings");
              }}
              className="linkStyle"
              style={{ padding: "0" }}
            >
              Download de Detalhes de Reserva
            </ButtonAtom>
            <ButtonAtom
              variant="outlined"
              onClick={() => {
                navigateTo("/bookings");
              }}
              className="linkStyle"
              style={{ color: "#D82F39", padding: "0" }}
            >
              Cancelar Reserva
            </ButtonAtom>
          </GridAtom>
        </GridAtom>

        <GridAtom gap={2}>
          <TitleAtom type="h2">Informações Gerais</TitleAtom>
          <GridAtom>
            <ul
              style={{
                display: "flex",
                flexFlow: "column",
                gap: 8,
                lineHeight: 1.4,
              }}
            >
              <li>
                <strong>Número de Referência DataSync:</strong> 2909924
              </li>
              <li>
                <strong>Número de Referência da Operadora:</strong>{" "}
                8867435-at21gre-1233oq
              </li>
              <li>
                <strong>Operadora:</strong> Tour10
              </li>
              <li>
                <strong>Data de criação de reserva:</strong> 14/09/23
              </li>
              <li>
                <strong>Estado:</strong> Ativo
              </li>
            </ul>
          </GridAtom>
        </GridAtom>

        <GridAtom gap={2}>
          <TitleAtom type="h2">Informações de Pagamento</TitleAtom>
          <GridAtom>
            <ul
              style={{
                display: "flex",
                flexFlow: "column",
                gap: 8,
                lineHeight: 1.4,
              }}
            >
              <li>
                <strong>Preço:</strong> 4139.61 €
              </li>
              <li>
                <strong>Valor Pendente:</strong> 0000.00 €
              </li>
              <li>
                <strong>Tipo de Pagamento:</strong> Multibanco
              </li>
            </ul>
          </GridAtom>
        </GridAtom>

        <GridAtom gap={2}>
          <TitleAtom type="h2" style={{ flex: "100%" }}>
            Informações de Reserva
          </TitleAtom>
          <GridAtom direction="row" gap={10}>
            <GridAtom style={{ flex: "none", width: "initial" }} gap={2}>
              <GridAtom style={{ width: "50%" }} gap={0.5}>
                <TitleAtom type="h4" style={{ color: "#397189" }}>
                  Titular
                </TitleAtom>
                <DividingLineAtom orientation="h" />
              </GridAtom>
              <ul
                style={{
                  display: "flex",
                  flexFlow: "column",
                  gap: 8,
                  lineHeight: 1.4,
                }}
              >
                <li>
                  <strong>Nome:</strong> João Santos
                </li>
                <li>
                  <strong>Empresa:</strong> Raceland
                </li>
                <li>
                  <strong>Data de Nascimento:</strong> 20/05/1995
                </li>
                <li>
                  <strong>Email:</strong> joaosantos@gmail.com
                </li>
                <li>
                  <strong>Telefone:</strong> +351 912456728
                </li>
                <li>
                  <strong>Código-Postal:</strong> 4445-245
                </li>
              </ul>
            </GridAtom>
            <GridAtom style={{ flex: "none", width: "initial" }} gap={2}>
              <GridAtom style={{ width: "50%" }} gap={0.5}>
                <TitleAtom type="h4" style={{ color: "#397189" }}>
                  Estabelecimento
                </TitleAtom>
                <DividingLineAtom orientation="h" />
              </GridAtom>
              <ul
                style={{
                  display: "flex",
                  flexFlow: "column",
                  gap: 8,
                  lineHeight: 1.4,
                }}
              >
                <li>
                  <strong>Tipo de estabelecimento:</strong> Hotel
                </li>
                <li>
                  <strong>Estabelecimento:</strong> Nome do Hotel
                </li>
                <li>
                  <strong>Morada:</strong> Calle Juanelo, 24, Centro, 28012
                  Madrid, Spain
                </li>
                <li>
                  <strong>Contacto:</strong> +34660190335
                </li>
                <li>
                  <strong>Check-in:</strong> 09/09/2023
                </li>
                <li>
                  <strong>Check-out:</strong> 13/09/2023
                </li>
              </ul>
            </GridAtom>
          </GridAtom>
        </GridAtom>

        <GridAtom gap={2}>
          <TitleAtom type="h2" style={{ flex: "100%" }}>
            Informações do Quarto e Hóspedes
          </TitleAtom>
          <GridAtom direction="row" gap={10}>
            <GridAtom style={{ flex: "none" }} gap={4}>
              <GridAtom gap={2}>
                <GridAtom style={{ width: "40%" }} gap={0.5}>
                  <TitleAtom type="h4" style={{ color: "#397189" }}>
                    Double Room
                  </TitleAtom>
                  <DividingLineAtom orientation="h" />
                </GridAtom>
                <ul
                  style={{
                    display: "flex",
                    flexFlow: "column",
                    gap: 8,
                    lineHeight: 1.4,
                  }}
                >
                  <li>
                    <strong>ID DataSync do quarto:</strong> 33240-5426540-3424
                  </li>
                  <li>
                    <strong>Regime:</strong> Pequeno-almoço incluído
                  </li>
                  <li>
                    <strong>Preço:</strong> 1379.87 €
                  </li>
                  <li>
                    <strong>Comentários:</strong> Informação adicional sobre
                    quarto:
                  </li>
                </ul>
              </GridAtom>
              <GridAtom
                gap={7}
                style={{ flexFlow: "wrap" }}
                justifyContent="flex-start"
              >
                <GridAtom
                  gap={2}
                  style={{ flex: "none", width: "auto", minWidth: 300 }}
                >
                  <GridAtom style={{ width: "50%" }} gap={0.5}>
                    <TitleAtom type="h4">
                      <strong>Adulto 1</strong>
                    </TitleAtom>
                  </GridAtom>
                  <ul
                    style={{
                      display: "flex",
                      flexFlow: "column",
                      gap: 8,
                      lineHeight: 1.4,
                    }}
                  >
                    <li>
                      <strong>Nome:</strong> João Santos
                    </li>
                    <li>
                      <strong>Data de Nascimento:</strong> 20/05/1995
                    </li>
                    <li>
                      <strong>Email:</strong> joaosantos@gmail.com
                    </li>
                    <li>
                      <strong>Telefone:</strong> +351 912456728
                    </li>
                    <li>
                      <strong>Código-Postal:</strong> 4445-245
                    </li>
                  </ul>
                </GridAtom>
                <GridAtom
                  gap={2}
                  style={{ flex: "none", width: "auto", minWidth: 300 }}
                >
                  <GridAtom style={{ width: "50%" }} gap={0.5}>
                    <TitleAtom type="h4">
                      <strong>Criança 1</strong>
                    </TitleAtom>
                  </GridAtom>
                  <ul
                    style={{
                      display: "flex",
                      flexFlow: "column",
                      gap: 8,
                      lineHeight: 1.4,
                    }}
                  >
                    <li>
                      <strong>Nome:</strong> João Santos
                    </li>
                    <li>
                      <strong>Data de Nascimento:</strong> 20/05/1995
                    </li>
                  </ul>
                </GridAtom>
              </GridAtom>
            </GridAtom>
          </GridAtom>
        </GridAtom>

        <GridAtom gap={2}>
          <TitleAtom type="h2" style={{ flex: "100%" }}>
            <TitleAtom type="h2" style={{ flex: "100%" }}>
              Informações do Quarto e Hóspedes
            </TitleAtom>
          </TitleAtom>
          <TableContainer component={Paper} style={{width: 435, background: 'transparent'}}>
            <Table sx={{ minWidth: 450 }} aria-label="simple table">
              <TableHead>
                <TableRow>
                  <TableCell>Desde de</TableCell>
                  <TableCell>Até</TableCell>
                  <TableCell>Taxa associada</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {rows.map((row) => (
                  <TableRow
                    key={row.name}
                    sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
                  >
                    <TableCell component="th" scope="row">
                      {row.name}
                    </TableCell>
                    <TableCell>{row.calories}</TableCell>
                    <TableCell>{row.fat}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </GridAtom>

        <GridAtom gap={2}>
          <TitleAtom type="h2" style={{ flex: "100%" }}>
            <TitleAtom type="h2" style={{ flex: "100%" }}>
              Informação Adicional
            </TitleAtom>
          </TitleAtom>
          <p>Informação adicional da operadora ou do estabelicimento.</p>
        </GridAtom>
      </GridAtom>
    </ContainerAtom>
  );
};
