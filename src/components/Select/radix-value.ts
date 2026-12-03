// Radix keeps '' for "nothing picked", so an option's empty id goes to Radix
// as this value; an option can't have it as its own id
const EMPTY_ID_VALUE = '__empty__';

export const toRadixValue = (id: string) => (id === '' ? EMPTY_ID_VALUE : id);
export const fromRadixValue = (value: string) =>
  value === EMPTY_ID_VALUE ? '' : value;
