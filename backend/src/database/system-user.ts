import { PrismaService } from "./prisma.service";

export const SYSTEM_USER_ID = "00000000-0000-0000-0000-000000000001";

export async function ensureSystemUser(prisma: PrismaService): Promise<void> {
  await prisma.user.upsert({
    where: { id: SYSTEM_USER_ID },
    update: {},
    create: {
      id: SYSTEM_USER_ID,
      email: "system@docshub.local",
      name: "DocsHub System",
      passwordHash: "system-managed-account",
      globalRole: "ADMIN"
    }
  });
}
