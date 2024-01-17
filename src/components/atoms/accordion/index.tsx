import { Add } from "@mui/icons-material";
import { Accordion, AccordionDetails, AccordionSummary } from "@mui/material";
import React from "react";
import "./style.css";

type AccordionAtomType = {
  data: [{ id: string, header: React.ReactNode, content: React.ReactNode }];
  defaultExpanded: boolean
};

export const AccordionAtom = ({ data, defaultExpanded }: AccordionAtomType) => {
  const renderItemsAccordion = () => {
    return data.map((item) => (
      <Accordion key={item.id} className="accordionAtom" defaultExpanded={defaultExpanded}>
        <AccordionSummary
          expandIcon={<Add />}
          aria-controls="panel1a-content"
          id="panel1a-header"
        >
          {item.header}
        </AccordionSummary>
        <AccordionDetails>{item.content}</AccordionDetails>
      </Accordion>
    ));
  };

  return <>{renderItemsAccordion()}</>;
};

export default AccordionAtom;
