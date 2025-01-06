import Image from "next/image";
import React, { useState } from "react";
import Button from "../ui/buttons/Button";

type Tab = {
  label: string;
  content: React.ReactNode;
};

type TabsProps = {
  tabs: Tab[];
};

const Tabs: React.FC<TabsProps> = ({ tabs }) => {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <div className="mt-12">
      {/* Navigation for tabs */}
      <div className="flex gap-6">
        {tabs.map((tab, index) => (
          <Button
            key={index}
            handleClick={() => setActiveTab(index)}
            isTabButton={true}
            btnColor={activeTab === index ? "active" : ""}
          >
            {tab.label}
          </Button>
        ))}
      </div>
      {/* Content of active tab */}
      <div className="mt-10">
        {tabs[activeTab]?.content}
      </div>
    </div>
  );
};

export default Tabs;
