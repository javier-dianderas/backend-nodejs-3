import { orderService } from '../services/order.service.js';
import { successResponse } from '../utils/apiResponse.js';
import { unlink } from "node:fs/promises";
import { parsePaginationParams } from "../utils/pagination.js";

export const getOrders = async (req, res, next) => {
  try {
    const { page, limit, skip } = parsePaginationParams(req.query);
    const orders = await orderService.getOrders({ skip, limit, status: req.query.status});
    successResponse(res, { message: "Lista de ordenes", page, limit, payload: orders });
  } catch (error) {
    next(error);
  }
};

export const getOrderById = async (req, res, next) => {
  try {
    const order = await orderService.getOrderById(req.params.id);
    successResponse(res, { message: "Orden obtenida", payload: order });
  } catch (error) {
    next(error);
  }
};

export const createOrder = async (req, res, next) => {
  try {
    const order = await orderService.createOrder(req.body);
    successResponse(res, { statusCode: 201, message: "Orden creada", payload: order });
  } catch (error) {
    next(error);
  }
};

export const updateOrder = async (req, res, next) => {
  try {
    const order = await orderService.updateOrder(req.params.id, req.body);
    successResponse(res, { message: "Orden actualizada", payload: order });
  } catch (error) {
    next(error);
  }
};

export const deleteOrder = async (req, res, next) => {
  try {
    const order = await orderService.deleteOrder(req.params.id);
    successResponse(res, { message: "Orden eliminada", payload: order });
  } catch (error) {
    next(error);
  }
};

export const uploadOrderProof = async (req, res, next) => {
  try {
    const { id } = req.params;
    const type = req.body.type;
    const file = req.file;

    const order = await orderService.addProof(id, file, type);

    successResponse(res, {
      statusCode: 200,
      message: "Prueba agregada correctamente",
      payload: order
    });

  } catch (error) {
    if(req.file) {
      await unlink(req.file.path);
    }
    next(error);
  }
}
