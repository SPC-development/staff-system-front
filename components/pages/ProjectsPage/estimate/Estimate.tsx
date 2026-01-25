'use client';
import React from 'react';
import { H1 } from '@/components/atoms/Heading';
import FormRow from '@/components/atoms/FormRow';
import FormLabel from '@/components/atoms/Lable';
import { Divider } from '@/components/atoms/Divider';
import Text from '@/components/atoms/Text';
import Button from '@/components/atoms/Button';
import useEstimate from '@/hooks/useEstimate';
import SelectInput from '@/components/atoms/SelectInput';
import TextInput from '@/components/atoms/TextInput';

const EstimateForm = () => {
  const {
    totalPrice,
    setTotalPrice,
    uaePrice,
    setUaePrice,
    localPrice,
    setLocalPrice,
    netProfit,
    currency,
    setCurrency,
    calculateProfit,
    currencyOptions,
  } = useEstimate();

  return (
    <div>
      <div className="flex justify-between items-center my-4">
        <H1 className="flex-1">Project evaluation & profit percentage</H1>
        <div className="w-1/4">
          <SelectInput
            id="currency"
            value={currency}
            onChange={(e) => setCurrency(e.target.value)}
            options={currencyOptions}
          />
        </div>
      </div>
      <div className="flex flex-col w-3/4">
        <FormRow>
          <FormLabel htmlFor="total-price">Total price of the project:</FormLabel>
          <div>
            <TextInput
              id="total-price"
              type="text"
              value={totalPrice.toString() + ' ' + currency}
              onChange={(e) => setTotalPrice(Number(e.target.value))}
              className="w-full mt-1 p-2 border rounded"
            />
          </div>
        </FormRow>
        <FormRow>
          <FormLabel htmlFor="uae-price">The Price That Reached The UAE Or Any External Bank:</FormLabel>
          <div>
            <TextInput
              id="uae-price"
              type="text"
              value={uaePrice.toString() + ' ' + currency}
              onChange={(e) => setUaePrice(Number(e.target.value))}
              className="w-full mt-1 p-2 border rounded "
            />
          </div>
        </FormRow>
        <FormRow>
          <FormLabel htmlFor="local-price">The Price That Reached The Local Bank:</FormLabel>
          <div>
            <TextInput
              id="local-price"
              type="text"
              value={localPrice.toString() + ' ' + currency}
              onChange={(e) => setLocalPrice(Number(e.target.value))}
              className="w-full mt-1 p-2  border rounded text-red-600"
            />
          </div>
        </FormRow>
        <FormRow>
          <Button
            width="full"
            onClick={calculateProfit}
            disabled={!totalPrice || !uaePrice || !localPrice}
            className=" disabled:bg-[#ADB5BD]"
          >
            CALCULATE
          </Button>
        </FormRow>
      </div>
      <Divider className="my-4 min-w-full" />
      <FormRow className="mt-4 flex-row justify-between items-center flex w-3/4">
        <FormLabel htmlFor="net-profit">
          <Text className="text-dark-default" size="xl" weight="bold">
            Net Profit:
          </Text>
          <Text className="text-gray-500" size="lg">
            Net Profit After Deducting <span className="text-blue-dark font-bold">15%</span> And Dividing By{' '}
            <span className="text-blue-dark font-bold">2</span>
          </Text>
        </FormLabel>
        <Text className="text-white-default text-center bg-primary-default p-2 rounded flex items-center" size="xl">
          <span>{netProfit.toFixed(2)}</span>
          {currency + '  '}
        </Text>
      </FormRow>
    </div>
  );
};
export default EstimateForm;
