import Delivery from "../models/delivery.model.js";

export const deliveryRepository = {

  getAllPaginated: async ({ filter = {}, skip, limit }) => {
    return await Delivery.find(filter)
      .select("_id order driver status priority")
      .populate({
        path: "order",
        select: "customer items deliveryAddress total status",
        populate: {
          path: "customer",
          select: "firstName lastName email -_id"
        }
      })
      .populate('driver', 'firstName lastName email -_id')
      .skip(skip)
      .limit(limit)
      .lean();
  },

  getById: async (id) => {
    return await Delivery.findById(id)
      .populate('order')
      .populate('driver', 'firstName lastName email');
  },

  create: async (newDelivery) => {
    return await Delivery.create(newDelivery);
  },

  update: async (id, updates) => {
    return await Delivery.findByIdAndUpdate(id, updates, { new: true });
  },

  delete: async (id) => {
    return await Delivery.findByIdAndDelete(id);
  },

  insertMany: async (deliveries) =>{
    return await Delivery.insertMany(deliveries);
  }
}
