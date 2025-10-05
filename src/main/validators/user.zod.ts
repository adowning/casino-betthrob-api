
import { z } from 'zod';

const userId = z.object({
    userId: z.string()
});

const updateUser = z.object({
    username: z.string().optional()
});

const updateUserStatus = z.object({
    userId: z.string(),
    status: z.enum(['active', 'locked'])
});

const createUser = z.object({
    password: z.string(),
    roleId: z.string(),
    username: z.string()
});

const blockUser = z.object({
    userId: z.string(),
    status: z.string()
});

const getUsers = z.object({
    status: z.string(),
    username: z.string().optional(),
    phone: z.string().optional(),
    email: z.string().optional(),
    currentPage: z.number(),
    rowsPerPage: z.number(),
    isAll: z.boolean().optional(),
    date: z.object({
        start: z.string(),
        end: z.string()
    }).optional()
});

const updatePassword = z.object({
    password: z.string()
});

const updateAdminPassword = z.object({
    oldPassword: z.string(),
    newPassword: z.string(),
    adminCode: z.string()
});

export default {
    userId,
    createUser,
    getUsers,
    blockUser,
    updateUser,
    updateUserStatus,
    updatePassword,
    updateAdminPassword
};
