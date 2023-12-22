// import React from 'react';
import styled from "styled-components";
import { ICellRendererParams } from "ag-grid-community";
import CreateRoundedIcon from "@mui/icons-material/CreateRounded";
import "./style.css";
import TitleAtom from "../../atoms/title";

// Styled-components definitions
const FullWidthPanel = styled.div`
  height: var(--ag-line-height);
  width: 100%;
`;

const FlexContainer = styled.div`
  display: flex;
  justify-content: space-between;
  flex-direction: row;
  align-items: center;
  height: 100%;
  width: 100%;
  overflow: hidden;
  padding: 5px 0px;
`;

const Item = styled.div`
  flex: 1;
  min-width: 0;
  text-align: left;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  align-items: center;
  padding-left: var(--ag-cell-horizontal-padding);
  padding-right: var(--ag-cell-horizontal-padding);
`;

// Define prop types for the styled component
interface SummaryContainerProps {
  isOpen: boolean;
}

const SummaryContainer = styled.div<SummaryContainerProps>`
  max-height: ${({ isOpen }) => (isOpen ? "1000px" : "0")};
  overflow: hidden;
  transition: max-height 0.3s ease-in-out;
`;

export default ({ context, node }: ICellRendererParams) => {
  const actionIcon = () => <CreateRoundedIcon style={{ color: "#4992B1" }} />;

  const toggleSummary = () => {
    console.log("0 => FullWidthCellRenderer", context, node, node.id);
    context.toggleRowSummary(node.id);
  };

  const isSummaryVisible = context.expandedRows.has(node.id);

  return (
    <FullWidthPanel>
      <FlexContainer>
        <Item
          style={{ cursor: "pointer", maxWidth: 90 }}
          onClick={toggleSummary}
        >
          {actionIcon()}
        </Item>
        <Item style={{ maxWidth: 120 }}>{node.data.date}</Item>
        <Item>{node.data.refCode}</Item>
        <Item>{node.data.hotel}</Item>
        <Item>{node.data.local}</Item>
        <Item>{node.data.price}</Item>
        <Item>{node.data.checkinCheckout}</Item>
        <Item>{node.data.cancellationDate}</Item>
      </FlexContainer>
      <SummaryContainer isOpen={isSummaryVisible}>
        <div className="full-width-summary">
          <TitleAtom type={"h3"}>Quartos</TitleAtom>
          <TitleAtom type={"h3"}>Tipo de Alojamento</TitleAtom>
          <TitleAtom type={"h3"}>Pensão</TitleAtom>
        </div>
      </SummaryContainer>
    </FullWidthPanel>
  );
};
