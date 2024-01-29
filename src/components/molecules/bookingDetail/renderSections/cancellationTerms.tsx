import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from "@mui/material";
import { GridAtom, TitleAtom } from "../../../atoms";

export const CancellationTermsMolecule = () => {
  function createData(id: number, from: string, to: string, tax: string) {
    return { id, from, to, tax };
  }
  const rows = [
    createData(1, "10/02/2024", "12/03/2024", "10.50 €"),
    createData(2, "12/04/2024", "12/05/2024", "27.00 €"),
  ];

  return (
    <GridAtom gap={2}>
          <TitleAtom type="h2" style={{ flex: "100%" }}>
          Termos de cancelamento
          </TitleAtom>
          <TableContainer
            style={{ width: 500, background: "transparent" }}
          >
            <Table sx={{ minWidth: 500 }} aria-label="simple table">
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
                    key={row.id}
                    sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
                  >
                    <TableCell component="th" scope="row">
                      {row.from}
                    </TableCell>
                    <TableCell>{row.to}</TableCell>
                    <TableCell>{row.tax}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </GridAtom>
  );
};
