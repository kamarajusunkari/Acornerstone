import { NextRequest, NextResponse } from 'next/server';
import { EstimationRequest, EstimationResult } from '@/lib/types';

export async function POST(request: NextRequest) {
  try {
    const payload: EstimationRequest = await request.json();
    const { areaType, squareFeet, structureAge, leakageSeverity, brandPreference = 'Expert Recommended' } = payload;

    if (!areaType || !squareFeet || squareFeet <= 0) {
      return NextResponse.json({ success: false, message: 'Invalid area or square footage' }, { status: 400 });
    }

    // Rate card per sq.ft based on zone and severity
    let baseRatePerSqFt = 45; // in INR
    if (areaType === 'Terrace' || areaType === 'Roof') baseRatePerSqFt = 52;
    if (areaType === 'Bathroom') baseRatePerSqFt = 65;
    if (areaType === 'Basement') baseRatePerSqFt = 85;
    if (areaType === 'External Wall') baseRatePerSqFt = 38;
    if (areaType === 'Water Tank') baseRatePerSqFt = 75;

    // Severity multipliers
    let severityMultiplier = 1.0;
    if (leakageSeverity === 'Minor Dampness') severityMultiplier = 1.15;
    if (leakageSeverity === 'Active Water Seepage') severityMultiplier = 1.35;
    if (leakageSeverity === 'Severe Structural Cracks') severityMultiplier = 1.55;

    // Age multiplier
    let ageMultiplier = 1.0;
    if (structureAge === '5-15 Years') ageMultiplier = 1.1;
    if (structureAge === '15+ Years') ageMultiplier = 1.22;

    const unitMin = Math.round(baseRatePerSqFt * severityMultiplier * ageMultiplier);
    const unitMax = Math.round(unitMin * 1.25);

    const minTotal = Math.round(unitMin * squareFeet);
    const maxTotal = Math.round(unitMax * squareFeet);

    // Chemical Volume estimation
    const primerKg = Math.ceil(squareFeet * 0.12);
    const membraneLiters = Math.ceil(squareFeet * 0.35);
    const sealantTubes = Math.max(1, Math.ceil(squareFeet / 250));
    const topCoatLiters = Math.ceil(squareFeet * 0.22);

    // Duration estimation
    const estimatedDurationDays = Math.max(2, Math.ceil(squareFeet / 600));

    // Warranty calculation
    let warrantyYears = 7;
    if (leakageSeverity === 'Preventive Protection') warrantyYears = 10;
    if (leakageSeverity === 'Severe Structural Cracks') warrantyYears = 5;

    const layers = [
      {
        layerName: '01. Substrate Conditioning & Primer',
        chemicalSystem: `${brandPreference === 'Fosroc' ? 'Fosroc Nitoprime' : brandPreference === 'MYK Arment' ? 'MYK PrimeShield' : 'Dr. Fixit Primeseal'} Penetrating Primer`,
        coveragePerSqFt: '0.12 kg / sq.ft'
      },
      {
        layerName: '02. Crack Sealing & Joint Fillet',
        chemicalSystem: 'Polyurethane Elastomeric Polymer Joint Mastic',
        coveragePerSqFt: '100% of all structural & hairline fissures'
      },
      {
        layerName: '03. Primary Waterproofing Membrane',
        chemicalSystem: `${brandPreference === 'Fosroc' ? 'Fosroc Brushbond FX' : brandPreference === 'MYK Arment' ? 'MYK AquArm 2C' : 'Dr. Fixit Newcoat Ezee'} High-Elongation Membrane`,
        coveragePerSqFt: '0.35 L / sq.ft (2 coats + fiber mesh)'
      },
      {
        layerName: '04. Protective Top Coat / UV Armor',
        chemicalSystem: 'Aliphatic Weather-Resistant Polymer Top Shield',
        coveragePerSqFt: '0.22 L / sq.ft'
      }
    ];

    const result: EstimationResult = {
      estimatedCostRange: {
        min: minTotal,
        max: maxTotal,
        currency: 'INR (₹)'
      },
      recommendedLayers: layers,
      materialRequirement: {
        primerKg,
        membraneLiters,
        sealantTubes,
        topCoatLiters
      },
      estimatedDurationDays,
      warrantyYears,
      recommendedBrand: brandPreference === 'Expert Recommended' ? 'Fosroc / Dr. Fixit Dual Specification' : brandPreference
    };

    return NextResponse.json({
      success: true,
      data: result,
      input: payload,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    return NextResponse.json({ success: false, message: 'Estimation calculation error' }, { status: 500 });
  }
}
