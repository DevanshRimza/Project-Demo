import express from "express";
import asyncHandler from "../utils/async-handler.js";
// import asyncHandler from "../utils/async-handler";
// import { customError, notFound } from "../utils/errorHandler";
// import authRoutes from "./authRoutes";
// import permissionRoutes from "./permissionRoutes";
// import roleRoutes from "./roleRoutes";
// import userRoutes from "./userRoutes";
// import storeRoutes from "./storeRoutes";
const router = express.Router();
// router.use('/api/auth', authRoutes);
// router.use('/api/auth', authRoutes);
// router.use('/api/user', userRoutes);
// router.use('/api/role', roleRoutes);
// router.use('/api/store', storeRoutes);
// router.use('/api/permission', permissionRoutes);
router.use("/health", asyncHandler(async () => {
    return {
        message: "Hello from Serviots BackEnd",
    };
}));
// router.use(notFound);
// router.use(customError);
export default router;
//# sourceMappingURL=index.js.map