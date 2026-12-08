/**
 * quote-fn — a FaaS function (AWS Lambda, Node.js 20 runtime) that prices a job.
 *
 * Stateless and side-effect free: input in, quote out. Locally it runs in the official
 * Lambda base image, whose Runtime Interface Emulator exposes the standard Lambda invoke API:
 *   POST http://quote-fn:8080/2015-03-31/functions/function/invocations
 * The same file deploys unchanged to AWS Lambda (see README.md in this folder).
 */

const VAT_RATE = 0.19; // Romanian standard VAT
const CALLOUT_FEE = 50; // RON, flat travel fee
const WEEKEND_MULTIPLIER = 0.25; // +25% labour on Saturday/Sunday
const URGENT_MULTIPLIER = 0.5; // +50% labour for urgent jobs

const round = (n) => Math.round(n * 100) / 100;

export const handler = async (event) => {
  // Accept both a direct invoke payload and an API Gateway/Function URL event.
  const input = typeof event?.body === 'string' ? JSON.parse(event.body) : event ?? {};
  const { hourlyRate, hours, scheduledFor, urgent = false } = input;

  if (!(hourlyRate > 0) || !(hours > 0) || !/^\d{4}-\d{2}-\d{2}$/.test(String(scheduledFor))) {
    return {
      statusCode: 400,
      body: JSON.stringify({ error: 'hourlyRate > 0, hours > 0 and scheduledFor (YYYY-MM-DD) are required' }),
    };
  }

  const day = new Date(`${scheduledFor}T00:00:00Z`).getUTCDay();
  const isWeekend = day === 0 || day === 6;

  const labour = hourlyRate * hours;
  const weekendSurcharge = isWeekend ? labour * WEEKEND_MULTIPLIER : 0;
  const urgentSurcharge = urgent ? labour * URGENT_MULTIPLIER : 0;
  const net = labour + weekendSurcharge + urgentSurcharge + CALLOUT_FEE;
  const vat = net * VAT_RATE;

  return {
    statusCode: 200,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      currency: 'RON',
      labour: round(labour),
      weekendSurcharge: round(weekendSurcharge),
      urgentSurcharge: round(urgentSurcharge),
      calloutFee: CALLOUT_FEE,
      vat: round(vat),
      total: round(net + vat),
    }),
  };
};
