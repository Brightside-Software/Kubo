import type { ProjectRole } from "@prisma/client";

export type Permission =
  | "read" | "docs:write" | "assets:write" | "drive:write" | "connect:write"
  | "tasks:write" | "teams:create" | "members:manage" | "project:manage";

const MEMBER: Permission[] = ["read", "docs:write", "assets:write", "connect:write"];
const DEVELOPER: Permission[] = [...MEMBER, "drive:write", "tasks:write", "teams:create"];
const ALL: Permission[] = [...DEVELOPER, "members:manage", "project:manage"];

const MATRIX: Record<ProjectRole, Permission[]> = {
  OWNER: ALL, ADMIN: ALL, DEVELOPER, MEMBER, GUEST: ["read"],
};

export const can = (role: ProjectRole, permission: Permission) => MATRIX[role].includes(permission);
