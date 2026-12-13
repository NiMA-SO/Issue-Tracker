import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/prisma/client";
import { issueSchema } from "../../validationSchemas";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

export async function POST(request: NextRequest) {
  const session = await getServerSession(authOptions)
  if(!session)
    return NextResponse.json({}, { status:401 })

  const body = await request.json();
  const valdation = issueSchema.safeParse(body);
  if (!valdation.success)
    return NextResponse.json(valdation.error.format(), { status: 400 });

  const newIssue= await prisma.issue.create({
    data: { title: body.title, description: body.description },
  });

  return NextResponse.json(newIssue, { status: 201 })
}
