export const formatCurrency = (amount: number): string => {
  return `PKR ${parseFloat(amount.toString()).toFixed(2)}`;
};

export const formatDate = (date: string): string => {
  return new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  });
};

export const generateId = (): string => {
  return Date.now().toString() + Math.random().toString(36).substr(2, 9);
};

export const calculateTax = (amount: number, taxRate: number): number => {
  return amount * (taxRate / 100);
};

export const calculateTotal = (amount: number, taxRates: { rate: number }[] = []): number => {
  const totalTax = taxRates.reduce((sum, tax) => sum + calculateTax(amount, tax.rate), 0);
  return amount + totalTax;
};