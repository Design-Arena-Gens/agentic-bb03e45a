import { NextRequest, NextResponse } from 'next/server';
import { addOpportunity } from '@/lib/data';

// Telegram webhook handler
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Telegram update structure
    if (body.message && body.message.text) {
      const text = body.message.text;

      // Parse opportunity from message
      // Expected format: #scholarship or #internship followed by details
      if (text.includes('#scholarship') || text.includes('#internship')) {
        const opportunity = parseTelegramMessage(text);

        if (opportunity) {
          await addOpportunity(opportunity);
          console.log('Added opportunity from Telegram:', opportunity.title);
        }
      }
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error('Telegram webhook error:', error);
    return NextResponse.json({ error: 'Webhook processing failed' }, { status: 500 });
  }
}

function parseTelegramMessage(text: string) {
  try {
    const type = text.includes('#scholarship') ? 'scholarship' : 'internship';

    // Extract title (first line after hashtag)
    const lines = text.split('\n').filter(line => line.trim());
    const title = lines[0]?.replace(/#scholarship|#internship/gi, '').trim() || 'Untitled';

    // Extract URL
    const urlMatch = text.match(/https?:\/\/[^\s]+/);
    const url = urlMatch ? urlMatch[0] : '';

    // Extract deadline
    const deadlineMatch = text.match(/deadline:?\s*(\d{4}-\d{2}-\d{2})/i);
    const deadline = deadlineMatch ? deadlineMatch[1] : undefined;

    // Extract location/country
    const locationMatch = text.match(/location:?\s*([^\n]+)/i);
    const location = locationMatch ? locationMatch[1].trim() : '';

    return {
      title,
      description: text,
      type: type as 'scholarship' | 'internship',
      organization: 'Telegram Source',
      location,
      country: location.includes('Algeria') ? 'Algeria' : 'Europe',
      deadline,
      url,
      tags: extractHashtags(text),
      source: 'Telegram',
    };
  } catch (error) {
    console.error('Error parsing Telegram message:', error);
    return null;
  }
}

function extractHashtags(text: string): string[] {
  const hashtags = text.match(/#[a-zA-Z0-9_]+/g) || [];
  return hashtags.map(tag => tag.substring(1).toLowerCase());
}
