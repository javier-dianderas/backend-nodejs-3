import { storeService } from '../services/store.service.js';
import { successResponse } from '../utils/apiResponse.js';
import { parsePaginationParams } from "../utils/pagination.js";

export const getStores = async (req, res, next) => {
  try {
    const { page, limit, skip } = parsePaginationParams(req.query);
    const stores = await storeService.getStores({ skip, limit, isActive: req.query.isActive});
    successResponse(res, { message: "Lista de comercios", page, limit, payload: stores });
  } catch (error) {
    next(error);
  }
};

export const getStoreById = async (req, res, next) => {
  try {
    const store = await storeService.getStoreById(req.params.id);
    successResponse(res, { message: "Comercio obtenido", payload: store });
  } catch (error) {
    next(error);
  }
};

export const createStore = async (req, res, next) => {
  try {
    const store = await storeService.createStore(req.body);
    successResponse(res, { statusCode: 201, message: "Comercio creado", payload: store });
  } catch (error) {
    next(error);
  }
};

export const updateStore = async (req, res, next) => {
  try {
    const store = await storeService.updateStore(req.params.id, req.body);
    successResponse(res, { message: "Comercio actualizado", payload: store });
  } catch (error) {
    next(error);
  }
};

export const deleteStore = async (req, res, next) => {
  try {
    const store = await storeService.deleteStore(req.params.id);
    successResponse(res, { message: "Comercio eliminado", payload: store });
  } catch (error) {
    next(error);
  }
};