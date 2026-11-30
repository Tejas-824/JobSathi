"use server";

import { z } from "zod";
import { db } from "@/lib/prisma";
import { auth } from "@clerk/nextjs/server";
import { revalidatePath } from "next/cache";

const STATUSES = ["Applied", "Interview", "Offer", "Rejected"];

const addSchema = z.object({
  company: z.string().trim().min(1, "Company is required").max(100),
  role: z.string().trim().min(1, "Role is required").max(100),
  link: z.string().trim().url("Enter a valid link").max(500).optional().or(z.literal("")),
});

async function getUser() {
  const { userId } = await auth();
  if (!userId) throw new Error("Unauthorized");
  const user = await db.user.findUnique({ where: { clerkUserId: userId } });
  if (!user) throw new Error("User not found");
  return user;
}

export async function getApplications() {
  const user = await getUser();
  return db.application.findMany({
    where: { userId: user.id },
    orderBy: { updatedAt: "desc" },
  });
}

export async function addApplication(input) {
  const user = await getUser();
  const parsed = addSchema.safeParse(input);
  if (!parsed.success) throw new Error(parsed.error.issues[0].message);

  const count = await db.application.count({ where: { userId: user.id } });
  if (count >= 100) throw new Error("You can track up to 100 applications");

  const { company, role, link } = parsed.data;
  const app = await db.application.create({
    data: { userId: user.id, company, role, link: link || null },
  });
  revalidatePath("/tracker");
  return app;
}

export async function updateApplicationStatus(id, status) {
  const user = await getUser();
  if (!STATUSES.includes(status)) throw new Error("Invalid status");
  await db.application.updateMany({
    where: { id, userId: user.id },
    data: { status },
  });
  revalidatePath("/tracker");
  return { success: true };
}

export async function deleteApplication(id) {
  const user = await getUser();
  await db.application.deleteMany({ where: { id, userId: user.id } });
  revalidatePath("/tracker");
  return { success: true };
}