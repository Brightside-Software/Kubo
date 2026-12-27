"use server";
import { Prisma } from "@prisma/client";
import { revalidatePath } from "next/cache";
import { requireUser } from "@/lib/auth";
import { db } from "@/lib/db";
import { freeSlug } from "@/lib/slug";

export async function createProject(data: FormData) {
  const user = await requireUser();
  const name = String(data.get("name") ?? "").trim().slice(0, 60);
  if (!name) return;
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      await db.project.create({ data: { name, slug: await freeSlug(name), members: { create: { userId: user.id, role: "OWNER" } } } });
      break;
    } catch (error) {
      // Deux créations en même temps : on recalcule le slug
      if (!(error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002") || attempt === 2) throw error;
    }
  }
  revalidatePath("/dashboard");
}
