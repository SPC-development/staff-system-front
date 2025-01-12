import * as React from "react";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import Box from "@mui/material/Box";

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

function CustomTabPanel(props: TabPanelProps) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`tabpanel-${index}`}
      aria-labelledby={`tab-${index}`}
      {...other}
    >
      {value === index && <Box sx={{ marginTop: "40px" }}>{children}</Box>}
    </div>
  );
}

interface DynamicTabsProps {
  tabs: { label: string; content: React.ReactNode }[];
}

const DynamicTabs = ({ tabs }: DynamicTabsProps) => {
  const [value, setValue] = React.useState(0);

  const handleChange = (event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue);
  };

  return (
    <Box sx={{ width: "100%" }}>
      <Box>
        <Tabs
          value={value}
          onChange={handleChange}
          aria-label="dynamic tabs"
          sx={{
            marginTop: "30px",
            "& .MuiTab-root": {
              fontSize: "1.5rem",
              fontWeight: 400,
              textTransform: "capitalize",
              padding: "12px 0",
              marginRight: "24px",
              transition: "all 0.3s ease-in-out",
            },
            "& .MuiTab-root[aria-selected='true']": {
              color: "black",
            },
            "& .MuiTab-root[aria-selected='false']": {
              color: "#939393",
            },
            "& .MuiTabs-indicator": {
              backgroundColor: "#0ea5e9",
            },
          }}
        >
          {tabs.map((tab, index) => (
            <Tab key={index} label={tab.label} id={`tab-${index}`} />
          ))}
        </Tabs>
      </Box>
      {tabs.map((tab, index) => (
        <CustomTabPanel key={index} value={value} index={index}>
          {tab.content}
        </CustomTabPanel>
      ))}
    </Box>
  );
};

export default DynamicTabs;
