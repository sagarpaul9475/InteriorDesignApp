import { NextResponse } from "next/server"

import {
  getVendorProfile,
  updateVendor,
} from "@/lib/actions/vendor.action"

import { IVendor } from "@/lib/model/types/vendor-type"

//-------------GET VENDOR PROFILE-------------//
export async function GET() {
  const { vendor, error } = await getVendorProfile()

  if (error) {
    return NextResponse.json(
      { error },
      { status: 500 }
    )
  }

  return NextResponse.json(vendor)
}

//-------------UPDATE VENDOR-------------//
export async function POST(request: Request) {
  const body = await request.json()

  const { vendor, error } = (await updateVendor(
    body
  )) as {
    vendor: IVendor
    error?: string
  }

  if (error) {
    return NextResponse.json(
      { error },
      { status: 500 }
    )
  }

  return NextResponse.json(vendor)
}