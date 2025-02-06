import React from 'react';

type headdingCardProps = {
  title: string;
};

const HeaddingCard: React.FC<headdingCardProps> = ({ title }) => {
  return (
    <h3 className="font-inter text-xl text-secondary-700 font-bold leading-22.4px text-left">
      {title}
    </h3>
  );
};

export default HeaddingCard;
