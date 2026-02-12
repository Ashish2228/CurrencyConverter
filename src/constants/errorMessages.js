export const API_ERROR_MESSAGES = {
    NETWORK:
        'Unable to connect. Please check your internet connection and try again.',
    TIMEOUT:
        'The request took too long. Please check your connection and try again.',
    SERVER: 'Something went wrong on our end. Please try again in a moment.',
    UNAUTHORIZED: 'Session expired. Please restart the app.',
    NOT_FOUND: 'The requested data could not be found.',
    RATE_LIMIT: 'Too many requests. Please wait a moment before trying again.',
    UNKNOWN:
        'Something went wrong. Please check your connection and try again.',
};

export const getErrorMessage = error => {
    if (!error) return API_ERROR_MESSAGES.UNKNOWN;

    const code = error?.code;
    const status = error?.response?.status;

    if (code === 'ECONNABORTED' || code === 'ETIMEDOUT') {
        return API_ERROR_MESSAGES.TIMEOUT;
    }
    if (code === 'ERR_NETWORK' || code === 'ECONNREFUSED') {
        return API_ERROR_MESSAGES.NETWORK;
    }
    if (status === 401) return API_ERROR_MESSAGES.UNAUTHORIZED;
    if (status === 404) return API_ERROR_MESSAGES.NOT_FOUND;
    if (status === 429) return API_ERROR_MESSAGES.RATE_LIMIT;
    if (status >= 500) return API_ERROR_MESSAGES.SERVER;

    return API_ERROR_MESSAGES.UNKNOWN;
};
