import { ERROR_CODES } from "../utils/errorDictionary.js";
import { createError } from "./apiResponse.js";

const DEFAULT_PAGE = 1;
const DEFAULT_LIMIT = 10;
const DEFAULT_MAX_LIMIT = 50;

const parsePositiveInteger = (value, defaultValue) => {
    if (value === undefined) {
        return defaultValue;
    }

    if (typeof value !== "string" || !/^\d+$/.test(value)) {
        throw createError(ERROR_CODES.INVALID_PAGINATION);
    }

    const parsed = Number(value);

    if (!Number.isSafeInteger(parsed) || parsed <= 0) {
        throw createError(ERROR_CODES.INVALID_PAGINATION);
    }

    return parsed;
};

export const parsePaginationParams = (query) => {
    const page = parsePositiveInteger(query.page, DEFAULT_PAGE);
    const requested = parsePositiveInteger(query.limit, DEFAULT_LIMIT);
    const limit = Math.min(requested, DEFAULT_MAX_LIMIT);
    const skip = (page - 1) * limit;
    return { page, limit, skip };
}