export const USER_ROUTE = {
    admin: "admin",
    agent: "agent",
    user: "user"
} as const;

export type ROLES = "admin" | "agent" | "user";
