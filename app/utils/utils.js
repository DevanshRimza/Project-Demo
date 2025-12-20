export function invalidText(value) {
    return (value == null ||
        value == undefined ||
        value.toString().trim().length == 0 ||
        value === "null");
}
export const disablePermissions = (permissions) => {
    const _permissions = permissions.map((permission) => {
        if (permission.moduleName === 'Roles') {
            return {
                ...permission,
                isAddDisabled: true,
                isDeleteDisabled: true,
            };
        }
        else {
            return permission;
        }
    });
    return _permissions;
};
//# sourceMappingURL=utils.js.map