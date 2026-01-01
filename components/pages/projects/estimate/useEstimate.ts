import { useState } from 'react';

const currencyOptions: { value: string; label: string }[] = [
  { value: '$', label: ' $ USD' },
  { value: '£', label: ' £ EGP' },
  { value: '€', label: '€ EUR' },
  { value: 'د.أ', label: ' د.أ AED' },
  { value: '﷼', label: ' ﷼ SAR' },
  { value: '₪', label: ' ₪ NIS' },
];

const useEstimate = () => {
  const [totalPrice, setTotalPrice] = useState<number>(1000);
  const [uaePrice, setUaePrice] = useState(980);
  const [localPrice, setLocalPrice] = useState(0);
  const [netProfit, setNetProfit] = useState(0);
  const [currency, setCurrency] = useState<string>(currencyOptions[0].value);
  const calculateProfit = () => {
    const profit = ((uaePrice - localPrice) * 0.85) / 2;
    setNetProfit(profit);
  };
  return {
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
  };
};

export default useEstimate;
