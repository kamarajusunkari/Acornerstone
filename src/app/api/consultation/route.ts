import { NextRequest, NextResponse } from 'next/server';
import { ConsultationSubmission } from '@/lib/types';
import { COMPANY_INFO } from '@/lib/data';

export async function POST(request: NextRequest) {
  try {
    const data: ConsultationSubmission = await request.json();

    if (!data.fullName || !data.phone) {
      return NextResponse.json(
        { success: false, message: 'Name and Phone number are required' },
        { status: 400 }
      );
    }

    // Prepare WhatsApp instant redirect link
    const textMsg = encodeURIComponent(
      `Hello Cornerstone Team! I would like to request a consultation.\n\n*Name:* ${data.fullName}\n*Phone:* ${data.phone}\n*Property:* ${data.propertyType}\n*Service:* ${data.serviceCategory}\n*Details:* ${data.problemDescription || 'Need site inspection & guidance.'}`
    );

    const whatsappUrl = `https://wa.me/${COMPANY_INFO.whatsapp.replace(/[^0-9]/g, '')}?text=${textMsg}`;

    // Return structured payload and booking ticket
    const referenceId = `CS-${Math.floor(100000 + Math.random() * 900000)}`;

    return NextResponse.json({
      success: true,
      referenceId,
      message: 'Consultation request received successfully. Our technical specialist will contact you shortly.',
      whatsappUrl,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    return NextResponse.json({ success: false, message: 'Failed to process consultation' }, { status: 500 });
  }
}
