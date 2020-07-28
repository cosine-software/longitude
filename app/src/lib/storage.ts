const storage = window.localStorage;

export const getItem = (key: string) => storage.getItem(key);

export const putItem = (key: string, value: string) =>
  storage.setItem(key, value);

export const delItem = (key: string) => storage.removeItem(key);
