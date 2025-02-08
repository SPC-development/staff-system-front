import Tab from '@mui/material/Tab';
import { TabContext, TabList, TabPanel } from '@mui/lab';
import { ReactNode, useState, ReactElement } from 'react';

interface DynamicTabsProps {
  tabs: { label: string; content: ReactNode; icon: ReactElement }[];
}

const DynamicTabs = ({ tabs }: DynamicTabsProps) => {
  const [value, setValue] = useState<string>('0');

  const handleChange = (event: React.SyntheticEvent, newValue: string) => {
    setValue(newValue);
  };

  return (
    <TabContext value={value}>
      <TabList onChange={handleChange} aria-label="Tabs">
        {tabs.map((tab, index) => (
          <Tab key={index} label={tab.label} value={index.toString()} icon={tab.icon} iconPosition="start" />
        ))}
      </TabList>
      {tabs.map((tab, index) => (
        <TabPanel value={index.toString()} key={index}>
          {tab.content}
        </TabPanel>
      ))}
    </TabContext>
  );
};

export default DynamicTabs;
