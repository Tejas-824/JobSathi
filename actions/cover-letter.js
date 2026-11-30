"use server";

import { db } from "@/lib/prisma";
import { auth } from "@clerk/nextjs/server";
import { GoogleGenerativeAI } from "@google/generative-ai";

/**
 * Generate a new cover letter for the user
 */
export async function generateCoverLetter(data) {
  const { userId } = await auth();
  if (!userId) throw new Error("Unauthorized");

  const user = await db.user.findUnique({
    where: { clerkUserId: userId },
  });
  if (!user) throw new Error("User not found");

  const prompt = `
Write a professional cover letter for a ${data.jobTitle} position at ${data.companyName}.

About the candidate:
- Industry: ${user.industry}
- Years of Experience: ${user.experience}
- Skills: ${user.skills?.join(", ")}
- Professional Background: ${user.bio}

Job Description:
${data.jobDescription}

Guidelines:
1. Use a confident, enthusiastic, and professional tone.
2. Highlight the candidate's most relevant skills and achievements.
3. Show clear understanding of the company's goals and needs.
4. Keep the letter concise (max 400 words).
5. Format as a proper business letter in markdown.
6. Include specific examples of accomplishments where possible.
7. Connect the candidate's experience directly to the job requirements.

Output the cover letter in clean markdown format, ready to copy and use.
`;

  let content;
  try {
    const model = getModel();

    const result = await model.generateContent(prompt);
    content = result.response.text().trim();

    // Validate AI output
    if (!content || content.length < 20) {
      throw new Error("AI returned empty or invalid content");
    }
  } catch (error) {
    console.error("AI generation failed:", error.message || error);
    content = "Failed to generate cover letter at this time. Please try again.";
  }

  // Save cover letter in DB (whether AI succeeded or fallback)
  const coverLetter = await db.coverLetter.create({
    data: {
      content,
      jobDescription: data.jobDescription,
      companyName: data.companyName,
      jobTitle: data.jobTitle,
      status: content.startsWith("Failed") ? "failed" : "completed",
      userId: user.id,
    },
  });

  return coverLetter;
}

/**
 * Get all cover letters for the authenticated user
 */
export async function getCoverLetters() {
  try {
    const { userId } = await auth();
    if (!userId) return [];

    const user = await db.user.findUnique({ where: { clerkUserId: userId } });
    if (!user) return [];

    return await db.coverLetter.findMany({
      where: { userId: user.id },
      orderBy: { createdAt: "desc" },
    });
  } catch (error) {
    console.error("Error fetching cover letters:", error);
    return [];
  }
}

/**
 * Get a single cover letter by ID
 */
export async function getCoverLetter(id) {
  try {
    const { userId } = await auth();
    if (!userId) return null;

    const user = await db.user.findUnique({ where: { clerkUserId: userId } });
    if (!user) return null;

    return await db.coverLetter.findUnique({
      where: { id, userId: user.id },
    });
  } catch (error) {
    console.error("Error fetching cover letter:", error);
    return null;
  }
}

/**
 * Delete a cover letter by ID
 */
export async function deleteCoverLetter(id) {
  try {
    const { userId } = await auth();
    if (!userId) return null;

    const user = await db.user.findUnique({ where: { clerkUserId: userId } });
    if (!user) return null;

    return await db.coverLetter.delete({
      where: { id, userId: user.id },
    });
  } catch (error) {
    console.error("Error deleting cover letter:", error);
    return null;
  }
}
