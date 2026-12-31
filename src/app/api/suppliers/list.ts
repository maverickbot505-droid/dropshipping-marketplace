import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    
    const status = searchParams.get("status")
    const categoryId = searchParams.get("categoryId")
    
    const where: any = {
      status: status || "APPROVED",
    }
    
    if (categoryId) {
      where.supplierProducts = { some: { categoryId } }
    }
    
    const suppliers = await prisma.supplier.findMany({
      where,
      include: {
        _count: {
          select: { supplierProducts: true },
        },
      },
      orderBy: { createdAt: "desc" },
    })

    return NextResponse.json(suppliers)
  } catch (error) {
    console.error("Error fetching suppliers:", error)
    return Response.json(
      { error: "Failed to fetch suppliers" },
      { status: 500 }
    )
  }
}

