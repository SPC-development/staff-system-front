'use client';

import { Avatar } from '@mui/material';
import React from 'react';
import Text from '../typography/Text';

interface CardUserProps {
  firstname: string;
  lastname: string;
  avatar: string;
  position?: string;
}

const CardUser: React.FC<CardUserProps> = ({ firstname, lastname, avatar, position }) => (
  <div className="flex gap-3 items-center w-1/4">
    <Avatar alt={`${firstname} ${lastname}`} src={avatar} />
    <div>
      {position && (
        <Text size="xl" weight="bold" className="whitespace-nowrap overflow-hidden text-ellipsis">
          {position}
        </Text>
      )}
      <Text size="xl" className="text-secondary-default whitespace-nowrap overflow-hidden text-ellipsis">
        {`${firstname} ${lastname}`}
      </Text>
    </div>
  </div>
);

export default CardUser;
