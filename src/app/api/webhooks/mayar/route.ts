import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

// Disabled: the previous handler marked donations as paid with the service-role key
// without checking that the request came from Mayar, so anyone could forge a payment.
// The old implementation is in git history (commit 37938b2). Bring it back only
// together with a check that verifies the request really comes from Mayar.
export async function POST() {
  return NextResponse.json({ error: 'Webhook disabled' }, { status: 410 });
}
