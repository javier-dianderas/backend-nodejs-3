import { MAX_MOCK_ITEMS } from "./constants.js";

export const ERROR_CODES = {
    INTERNAL_SERVER_ERROR: "INTERNAL_SERVER_ERROR",
    ROUTE_NOT_FOUND: "ROUTE_NOT_FOUND",
    USER_NOT_FOUND: "USER_NOT_FOUND",
    VALIDATION_ERROR: "VALIDATION_ERROR",
    INVALID_USER_ROLE: "INVALID_USER_ROLE",
    FORBIDDEN_CREATE_ADMIN_ROLE: "FORBIDDEN_CREATE_ADMIN_ROLE",
    USER_EXISTS_WITH_EMAIL: "USER_EXISTS_WITH_EMAIL",
    INVALID_ORDER_API_KEY: "INVALID_ORDER_API_KEY",
    ORDER_NOT_FOUND: "ORDER_NOT_FOUND",
    CUSTOMER_NOT_FOUND: "CUSTOMER_NOT_FOUND",
    ORDER_MUST_HAVE_ONE_ITEM: "ORDER_MUST_HAVE_ONE_ITEM",
    DELIVERY_NOT_FOUND: "DELIVERY_NOT_FOUND",
    DRIVER_NOT_FOUND: "DRIVER_NOT_FOUND",
    USER_IS_NOT_DRIVER: "USER_IS_NOT_DRIVER",
    INVALID_MOCK_QUANTITY: "INVALID_MOCK_QUANTITY",
    INVALID_MOCK_QUANTITY_MAX: "INVALID_MOCK_QUANTITY_MAX",
    STORAGE_NOT_FOUND: "STORAGE_NOT_FOUND",
    OWNER_NOT_FOUND: "OWNER_NOT_FOUND",
    OWNER_MUST_BE_STORE_ROLE: "OWNER_MUST_BE_STORE_ROLE",
    FILE_REQUIRED: "FILE_REQUIRED",
    INVALID_DOCUMENT_TYPE: "INVALID_DOCUMENT_TYPE",
    INVALID_FILE_TYPE: "INVALID_FILE_TYPE",
    FILE_TOO_LARGE: "FILE_TOO_LARGE",    
    UPLOAD_ERROR: "UPLOAD_ERROR",
    INVALID_UPLOAD: "INVALID_UPLOAD",
    INVALID_ORDER_STATUS: "INVALID_ORDER_STATUS",
    INVALID_DELIVERY_STATUS: "INVALID_DELIVERY_STATUS",
    INVALID_IS_ACTIVE: "INVALID_IS_ACTIVE",
    INVALID_PAGINATION: "INVALID_PAGINATION"
}

export const ERROR_DICTIONARY = {
    "INTERNAL_SERVER_ERROR": {
        statusCode: 500,
        message: "Error interno en el servidor"
    },
    "ROUTE_NOT_FOUND": {
        statusCode: 404,
        message: "Ruta no encontrada"
    },
    "USER_NOT_FOUND": {
        statusCode: 404,
        message: "Usuario no encontrado"
    },
    "VALIDATION_ERROR": {
        statusCode: 400,
        message: "Faltan campos obligatorios"
    },
    "INVALID_USER_ROLE": {
        statusCode: 400,
        message: "Rol inválido"
    },
    "FORBIDDEN_CREATE_ADMIN_ROLE": {
        statusCode: 403,
        message: "No se puede crear un usuario admin"
    },
    "USER_EXISTS_WITH_EMAIL": {
        statusCode: 400,
        message: "Ya existe un usuario con ese email"
    },
    "INVALID_ORDER_API_KEY": {
        statusCode: 500,
        message: "Configuración inválida: falta API Key"
    },
    "ORDER_NOT_FOUND": {
        statusCode: 404,
        message: "Pedido no encontrado"
    },
    "CUSTOMER_NOT_FOUND": {
        statusCode: 404,
        message: "El cliente especificado no existe"
    },
    "ORDER_MUST_HAVE_ONE_ITEM": {
        statusCode: 400,
        message: "El pedido debe tener al menos un item"
    },
    "DELIVERY_NOT_FOUND": {
        statusCode: 404,
        message: "Entrega no encontrada"
    },
    "DRIVER_NOT_FOUND": {
        statusCode: 404,
        message: "Repartidor no encontrado"
    },
    "USER_IS_NOT_DRIVER": {
        statusCode: 400,
        message: "El usuario no es driver"
    },
    "INVALID_MOCK_QUANTITY": {
        statusCode: 400,
        message: "qty debe ser un número entero mayor a 0"
    },
    "INVALID_MOCK_QUANTITY_MAX": {
        statusCode: 400,
        message: `qty no puede superar ${MAX_MOCK_ITEMS}`
    },
    "STORAGE_NOT_FOUND": {
        statusCode: 404,
        message: "Comercio no encontrado"
    },
    "OWNER_NOT_FOUND": {
        statusCode: 404,
        message: "Propietario no encontrado"
    },
    "OWNER_MUST_BE_STORE_ROLE": {
        statusCode: 400,
        message: "El propietario debe tener rol store"
    },
    "FILE_REQUIRED": {
        statusCode: 400,
        message: "Debes adjuntar un archivo"
    },
    "INVALID_DOCUMENT_TYPE": {
        statusCode: 400,
        message: "Tipo de documento inválido"
    },
    "INVALID_FILE_TYPE": {
        statusCode: 400,
        message: "Solo se permiten archivos pdf, jpg, jpeg, png y webp"
    },
    "FILE_TOO_LARGE": {
        statusCode: 413,
        message: "El archivo supera el límite máximo"
    },
    "UPLOAD_ERROR": {
        statusCode: 400,
        message: "No se pudo guardar el archivo"
    },
    "INVALID_UPLOAD": {
        statusCode: 400,
        message: "Campo de archivo o cantidad no permitida"
    },
    "INVALID_ORDER_STATUS": {
        statusCode: 400,
        message: "Estado del pedido inválido"
    },
    "INVALID_DELIVERY_STATUS": {
        statusCode: 400,
        message: "Estado de entrega inválido"
    },
    "INVALID_IS_ACTIVE": {
        statusCode: 400,
        message: "Valor de activo inválido"
    },
    "INVALID_PAGINATION": {
        statusCode: 400,
        message: "Valor de paginación page o limit inválido"
    }
}