import { Store } from '../models/store.js';
import { Pharmacy } from '../models/pharmacy.js';
import { getStoreStatus } from '../utils/getStoreStatus.js';

export const getNearestStores = async (_req, res) => {
  const stores = await Store.aggregate([
    { $sample: { size: 6 } },
  ]);

  const now = new Date();

  const storesWithStatus = stores.map((store) => ({
    ...store,
    status: getStoreStatus(store.workingHours, now),
  }));

  res.status(200).json(storesWithStatus);
};

export const getStores = async (_req, res) => {
  const stores = await Pharmacy.find().lean();

  const now = new Date();

  const storesWithStatus = stores.map((store) => ({
    ...store,
    status: getStoreStatus(store.workingHours, now),
  }));

  res.status(200).json(storesWithStatus);
};
