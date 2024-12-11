type WordProps = {
  title: string;
  color: string;
};

const WordComponent: React.FC<WordProps> = ({ title, color }) => {
  return <span className={`font-light leading-4 ${color}`}>
    {title}
  </span>;
};

export default WordComponent;
