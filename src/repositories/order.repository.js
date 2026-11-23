import Order from "../models/order.model.js";

export const orderRepository = {

  getAllPaginated: async ({ filter = {}, skip, limit }) => {
    return await Order.find(filter)
      .select("_id customer items deliveryAddress total status")
      .populate("customer", "firstName lastName email -_id")
      .skip(skip)
      .limit(limit)
      .lean();
  },

  getById: async (id) => {
    return await Order.findById(id)
      .populate('customer', 'firstName lastName email')
      .populate('delivery');
  },

  create: async (newOrder) => {
    return await Order.create(newOrder);
  },

  update: async (id, updates) => {
    return await Order.findByIdAndUpdate(id, updates, { new: true });
  },

  delete: async (id) => {
    return await Order.findByIdAndDelete(id);
  },

  insertMany: async (orders) =>{
    return await Order.insertMany(orders);
  }
}
