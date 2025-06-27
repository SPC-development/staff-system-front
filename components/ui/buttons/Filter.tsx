import { MenuItem, Select } from "@mui/material";

interface FilterProps {
  value: string;
  onChange: (value: string) => void;
  options: { value: string; label: string }[];
}

const Filter: React.FC<FilterProps> = ({ value, onChange, options }) => {
  return (
    <Select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      variant="outlined"
      displayEmpty
      sx={{
        height: 40,
        minWidth: 150,
        backgroundColor: 'white',
      }}
    >
      {options.map((opt) => (
        <MenuItem key={opt.value} value={opt.value}>
          {opt.label}
        </MenuItem>
      ))}
    </Select>
  );
};

export default Filter;
