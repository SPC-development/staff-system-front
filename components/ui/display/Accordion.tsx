'use client';

import React, { ReactNode } from 'react';
import { AccordionDetails, AccordionSummary, Accordion as BaseAccordion } from '@mui/material';
import { ExpandMore as ExpandMoreIcon } from '@mui/icons-material';
import Text from '../typography/Text';

type item = {
  title: string;
  content: ReactNode;
};

interface AccordionProps {
  data: item[];
}

const Accordion: React.FC<AccordionProps> = ({ data }) => {
  return (
    <>
      {data.map((item, index) => (
        <BaseAccordion key={index}>
          <AccordionSummary expandIcon={<ExpandMoreIcon color="primary" fontSize="large" />}>
            <Text size="2xl" weight="bold">
              {item.title}
            </Text>
          </AccordionSummary>
          <AccordionDetails>{item.content}</AccordionDetails>
        </BaseAccordion>
      ))}
    </>
  );
};

export default Accordion;
