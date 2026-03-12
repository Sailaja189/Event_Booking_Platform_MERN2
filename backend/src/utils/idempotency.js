import { v4 as uuidv4 } from 'uuid';

const idempotencyStore = new Map();

export const generateIdempotencyKey = () => {
  return uuidv4();
};

export const checkIdempotency = (key) => {
  return idempotencyStore.get(key);
};

export const storeIdempotency = (key, result) => {
  idempotencyStore.set(key, result);
  setTimeout(() => idempotencyStore.delete(key), 24 * 60 * 60 * 1000);
};
