export const currencyFormatter = (value: number) => {
  return value.toLocaleString("es-GT", {
    style: "currency",
    currency: "GTQ",
  });
};
