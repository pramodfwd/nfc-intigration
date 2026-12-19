const petpoojaBase = "https://dinein.petpooja.com/qr/wpk67rz382";

export const tableLinks = Object.fromEntries(
  Array.from({ length: 14 }, (_, index) => {
    const tableId = `A${index + 1}`;
    return [tableId, `${petpoojaBase}/${tableId}`];
  }),
);
