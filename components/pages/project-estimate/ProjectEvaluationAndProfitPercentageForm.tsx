'use client';
import React, { useState } from 'react';
import { H1 } from '@/components/ui/typography/Heading';
import { Button, MenuItem } from '@mui/material';
import FormRow from '@/components/ui/forms/containers/FormRow';
import FormLabel from '@/components/ui/forms/Label';
import { SelectInput, TextInput } from '@/components/ui/forms';
import { CurrencyPound } from '@mui/icons-material';
import EuroIcon from '@mui/icons-material/Euro';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney'; // USD
import { Divider } from '@/components/ui/typography/Divider';
// EUR

export default function ProjectEvaluationAndProfitPercentageForm() {
  const [totalPrice, setTotalPrice] = useState(1000);
  const [uaePrice, setUaePrice] = useState(980);
  const [localPrice, setLocalPrice] = useState(0);
  const [netProfit, setNetProfit] = useState(0);
  const [currency, setCurrency] = useState('USD');

  const calculateProfit = () => {
    const profit = ((uaePrice - localPrice) * 0.85) / 2;
    setNetProfit(profit);
  };

  return (
    <div>
      <div className="flex justify-between items-center my-4">
        <H1 className="flex-1">Project evaluation & profit percentage</H1>
        <div className="w-1/4">
          <SelectInput
            id="currency"
            value={currency}
            onChange={(e) => setCurrency(e.target.value)}
            options={[
              { value: 'USD', label: 'USD', icon: <AttachMoneyIcon /> },
              { value: 'EGP', label: 'EGP', icon: <CurrencyPound /> },
              { value: 'EUR', label: 'EUR', icon: <EuroIcon /> },
              { value: 'AED', label: 'AED', icon: <CurrencyPound /> },
              { value: 'SAR', label: 'SAR', icon: <CurrencyPound /> },
              { value: 'NIS', label: 'NIS', icon: <CurrencyPound /> },
            ]}
          />
        </div>
      </div>
      <div className="flex flex-col w-3/4">
        <FormRow>
          <FormLabel htmlFor="total-price">Total price of the project</FormLabel>
          <TextInput
            id="total-price"
            type="number"
            value={totalPrice.toString()}
            onChange={(e) => setTotalPrice(Number(e.target.value))}
            className="w-full mt-1 p-2 border rounded"
          />
        </FormRow>
        <FormRow>
          <FormLabel htmlFor="uae-price">The Price That Reached The UAE Or Any External Bank:</FormLabel>
          <TextInput
            id="uae-price"
            type="number"
            value={uaePrice.toString()}
            onChange={(e) => setUaePrice(Number(e.target.value))}
            className="w-full mt-1 p-2 border rounded"
          />
        </FormRow>
        <FormRow>
          <FormLabel htmlFor="local-price">The Price That Reached The Local Bank:</FormLabel>
          <TextInput
            id="local-price"
            type="number"
            value={localPrice.toString()}
            onChange={(e) => setLocalPrice(Number(e.target.value))}
            className="w-full mt-1 p-2 border rounded"
          />
        </FormRow>
        <FormRow>
          <button
            onClick={calculateProfit}
            disabled={!totalPrice || !uaePrice || !localPrice}
            className="w-full bg-primary-default disabled:bg-gray-500 text-white py-2 rounded cursor-pointer"
          >
            CALCULATE
          </button>
        </FormRow>
      </div>
      <Divider className="my-4 min-w-full" />
      <FormRow className="mt-4 flex-row justify-between items-center flex w-3/4">
        <FormLabel htmlFor="net-profit">
          <p className="text-xl">Net Profit :</p>
          <p className="text-gray-500 text-lg">Net Profit After Deducting 15% And Dividing By 2</p>
        </FormLabel>
        <p className="text-white-default text-center bg-primary-default p-2 rounded text-xl">
          {netProfit.toFixed(2)} {currency}
        </p>
      </FormRow>
    </div>
  );
}
