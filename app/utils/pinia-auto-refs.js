const storeFiles = import.meta.glob("@/stores/*.js", { eager: true });
const storeExports = Object.values(storeFiles)
  .flatMap(storeFile => Object.values(storeFile))
  .filter(value => typeof value === 'function' && value !== value.toString())
  .reduce((exports, storeObject) => {
    const { $id } = storeObject;
    exports[$id] = storeObject;
    return exports;
  }, {});

export const useStore = (storeName = "global") => {
  if (!(storeName in storeExports)) {
    throw new Error("Unknown pinia store name: " + storeName);
  }
  const store = storeExports[storeName]();
  return { ...store, ...storeToRefs(store) };
};
