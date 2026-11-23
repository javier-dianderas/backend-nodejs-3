import Store from '../models/store.model.js';

export const storeRepository = {
  findAllPaginated: async ({ filter = {}, skip, limit }) => {
    return await Store.find(filter)
      .select("_id name address isActive")
      .populate("owner", "firstName lastName email -_id")
      .skip(skip)
      .limit(limit)
      .lean();
  },

  findById: async (id) => {
    return await Store.findById(id);
  },

  create: async (storeData) => {
    return await Store.create(storeData);
  },

  insertMany: async (stores) => {
    return await Store.insertMany(stores);
  },

  update: async (id, storeData) => {
    return await Store.findByIdAndUpdate(id, storeData, {
      new: true,
      runValidators: true,
    });
  },

  delete: async (id) => {
    return await Store.findByIdAndDelete(id);
  },

  insertMany: async (stores) =>{
    return await Store.insertMany(stores);
  }
};
