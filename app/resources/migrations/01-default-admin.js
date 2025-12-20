import { prisma } from '../../client/prisma.js';
import { hashPassword } from '../../helpers/passwordHelper.js';
import { DefaultAdminPermissions } from '../../utils/data.js';
// import { Role } from '@prisma/client';
// let role: Role | null = null;
export async function up() {
    // let role: Role | null = null;
    let role = await prisma.role.findFirst({
        where: {
            roleName: 'Admin',
            isAdmin: true,
        },
    });
    if (!role) {
        role = await prisma.role.create({
            data: {
                roleName: 'Admin',
                isAdmin: true,
                roleDescription: "All permissions granted",
                Permission: {
                    createMany: {
                        data: DefaultAdminPermissions,
                    },
                },
            },
        });
    }
    const isAdminUser = await prisma.user.findFirst({
        where: {
            email: process.env.ADMIN_EMAIL || 'alokp@serviots.com',
        },
    });
    if (!isAdminUser) {
        await prisma.user.create({
            data: {
                fullName: 'Admin',
                email: process.env.ADMIN_EMAIL || "alokp@serviots.com",
                password: await hashPassword("Admin@123"),
                isVerified: true,
                isActive: true,
                isDeleted: false,
                roleId: role?.id
            }
        });
    }
}
// eslint-disable-next-line @typescript-eslint/no-unused-vars
export async function down() {
    // do nothing
}
//# sourceMappingURL=01-default-admin.js.map