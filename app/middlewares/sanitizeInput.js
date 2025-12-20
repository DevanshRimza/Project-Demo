import xss from 'xss';
const sanitizeValue = (value) => {
    if (typeof value === 'string')
        return xss(value);
    if (Array.isArray(value))
        return value.map(sanitizeValue);
    if (typeof value === 'object' && value !== null)
        return sanitizeObject(value);
    return value;
};
const sanitizeObject = (obj) => {
    const sanitized = {};
    for (const key in obj) {
        sanitized[key] = sanitizeValue(obj[key]);
    }
    return sanitized;
};
export const sanitizeInput = (req, res, next) => {
    req.body = sanitizeObject(req.body || {});
    req.query = sanitizeObject(req.query || {});
    req.params = sanitizeObject(req.params || {});
    next();
};
//# sourceMappingURL=sanitizeInput.js.map