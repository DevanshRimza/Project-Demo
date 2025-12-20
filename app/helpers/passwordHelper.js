import bcrypt from 'bcrypt';
// Encrypt Password
export const hashPassword = async (plaintextPassword) => {
    const hash = await bcrypt.hash(plaintextPassword, 10);
    return hash;
};
// Compare password
export const comparePassword = async (plaintextPassword, hash) => {
    const result = await bcrypt.compare(plaintextPassword, hash);
    return result;
};
//# sourceMappingURL=passwordHelper.js.map