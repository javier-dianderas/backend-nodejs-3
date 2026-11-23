import User from "../models/user.model.js";

export const userRepository = {

    getAllPaginated: async ({ filter = {}, skip, limit }) => {
        return await User.find(filter)
        .select("_id firstName lastName email role")
        .skip(skip)
        .limit(limit)
        .lean();
    },

    getById: async (id) => {
        return await User.findById(id);
    },

    getByEmail: async (email) => {
        return await User.findOne({ email });
    },

    create: async (newUser) => {
        return await User.create(newUser);
    },

    update: async (id, updates) => {
        return await User.findByIdAndUpdate(id, updates, { new: true });
    },

    delete: async (id) => {
        return await User.findByIdAndDelete(id);
    },

    insertMany: async (users) =>{
        return await User.insertMany(users);
    }
}
