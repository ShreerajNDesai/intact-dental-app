import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const data = await request.json();
    console.log("\n==============================");
    console.log("🔔 NEW APPOINTMENT REQUEST");
    console.log("==============================");
    console.log(`👤 Name:    ${data.name}`);
    console.log(`📞 Phone:   ${data.phone}`);
    console.log(`🦷 Service: ${data.service}`);
    console.log(`💬 Message: ${data.message || 'N/A'}`);
    console.log("==============================\n");
    
    // Simulate slight backend processing network delay
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    return NextResponse.json({ message: "Success" }, { status: 200 });
  } catch (err) {
    return NextResponse.json({ message: "Internal Server Error" }, { status: 500 });
  }
}
