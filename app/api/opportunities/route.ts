import { NextRequest, NextResponse } from 'next/server';
import { getOpportunities, filterOpportunities, addOpportunity } from '@/lib/data';

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const type = searchParams.get('type');
    const country = searchParams.get('country');
    const search = searchParams.get('search');

    const opportunities = await filterOpportunities({
      type: type || undefined,
      country: country || undefined,
      search: search || undefined,
    });

    return NextResponse.json(opportunities);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch opportunities' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Validate required fields
    if (!body.title || !body.type || !body.organization) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    const newOpportunity = await addOpportunity({
      title: body.title,
      description: body.description || '',
      type: body.type,
      organization: body.organization,
      location: body.location || '',
      country: body.country || '',
      deadline: body.deadline,
      url: body.url || '',
      tags: body.tags || [],
      eligibility: body.eligibility,
      funding: body.funding,
      duration: body.duration,
      requirements: body.requirements || [],
      source: body.source || 'Manual Entry',
    });

    return NextResponse.json(newOpportunity, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to create opportunity' }, { status: 500 });
  }
}
