// import React from 'react';
import styled from 'styled-components';
import { ICellRendererParams } from 'ag-grid-community';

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
  max-height: ${({ isOpen }) => (isOpen ? '1000px' : '0')};
  overflow: hidden;
  transition: max-height 0.3s ease-in-out;
`;

export default ({ context, node }: ICellRendererParams) => {
  const toggleSummary = () => {
    context.toggleRowSummary(node.id);
  };

  const isSummaryVisible = context.expandedRows.has(node.id);

  return (
    <FullWidthPanel>
      <FlexContainer onClick={toggleSummary}>
        <Item>{node.data.room_name}</Item>
        <Item>{node.data.board_name}</Item>
        <Item>{node.data.rate_price}</Item>
        <Item>{node.data.payment_type}</Item>
      </FlexContainer>
      <SummaryContainer isOpen={isSummaryVisible}>
        <div className="full-width-summary">
          <span className="full-width-title">{node.data.name}</span>
          <br />
          <label>
            <b>Rate Key:</b>
            {node.data.rate_key}
          </label>
          <br />
          <label>
            <b>Cancelation Before:</b>
            {node.data.cancellation_date}
          </label>
          <br />
        </div>
      </SummaryContainer>
    </FullWidthPanel>
  );
};
