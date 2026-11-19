import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email, phone, message } = body;

    if (!name || !phone) {
      return NextResponse.json({ success: false, message: 'Name and Phone are mandatory fields' }, { status: 400 });
    }

    return NextResponse.json({
      success: true,
      message: 'Your inquiry has been registered. Our expert team will get in touch within 2 hours.',
      inquiryId: `INQ-${Date.now().toString().slice(-6)}`,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    return NextResponse.json({ success: false, message: 'Server error processing contact inquiry' }, { status: 500 });
  }
}
