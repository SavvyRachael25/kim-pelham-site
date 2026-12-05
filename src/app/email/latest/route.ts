import { readdirSync } from 'node:fs';
import path from 'node:path';
import { NextResponse } from 'next/server';

/**
 * GET /email/latest
 *
 * Redirects to the Pelham Post issue Kim should be reviewing.
 *
 * Why this exists: Kim's "Pelham Post review" calendar block is a recurring
 * event, and a recurring event carries ONE description. A hardcoded issue URL
 * in it is right for one issue and wrong after that, so the event links here.
 *
 * How it picks (since December 2026):
 *   1. The earliest issue file dated today or later (Pacific). That is the
 *      upcoming issue, the one being built, or today's on the morning it sends.
 *   2. If no upcoming issue exists yet, the newest issue that does exist.
 * It only ever points at an issue file that is actually in public/email, so
 * it cannot send Kim to a missing page. It follows whatever schedule the
 * issues follow (every other Thursday from December 10, 2026, skipping
 * December 24, then January 7 and every other Thursday) without code changes:
 * add the issue file and the link moves to it.
 *
 * Issue files are public/email/pelham-post-YYYY-MM-DD.html. Variants such as
 * pelham-post-2026-09-22.long.html are ignored.
 *
 * The issue files are traced into this function by
 * experimental.outputFileTracingIncludes in next.config.mjs. If the folder
 * can't be read, it falls back to the every-other-Thursday schedule.
 */

export const dynamic = 'force-dynamic';

const ISSUE_FILE = /^pelham-post-(\d{4}-\d{2}-\d{2})\.html$/;

function pacificToday(now = new Date()): { y: number; m: number; d: number; iso: string } {
  // Read "today" in Pacific, not in the server's zone. en-CA gives YYYY-MM-DD.
  const pacific = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'America/Los_Angeles',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(now);

  const part = (t: string) => pacific.find((p) => p.type === t)?.value ?? '';
  const y = Number(part('year'));
  const m = Number(part('month'));
  const d = Number(part('day'));
  const iso = `${part('year')}-${part('month')}-${part('day')}`;
  return { y, m, d, iso };
}

function issueDatesOnDisk(): string[] {
  try {
    const dir = path.join(process.cwd(), 'public', 'email');
    return readdirSync(dir)
      .map((f) => ISSUE_FILE.exec(f)?.[1])
      .filter((d): d is string => Boolean(d))
      .sort();
  } catch {
    return [];
  }
}

/**
 * Fallback only: the scheduled issue on or after today. Dec 10, 2026, then
 * Jan 7, 2027 and every 14 days after (Dec 24 is skipped).
 */
function scheduledIssueDate(now = new Date()): string {
  const { y, m, d, iso } = pacificToday(now);
  if (iso <= '2026-12-10') return '2026-12-10';
  // Anchor at noon UTC so no daylight-saving shift can roll the date.
  const today = Date.UTC(y, m - 1, d, 12, 0, 0);
  const anchor = Date.UTC(2027, 0, 7, 12, 0, 0);
  const day = 24 * 60 * 60 * 1000;
  const steps = today <= anchor ? 0 : Math.ceil((today - anchor) / (14 * day));
  return new Date(anchor + steps * 14 * day).toISOString().slice(0, 10);
}

function issueDateFor(now = new Date()): { date: string; source: 'files' | 'schedule' } {
  const dates = issueDatesOnDisk();
  if (dates.length === 0) return { date: scheduledIssueDate(now), source: 'schedule' };
  const { iso } = pacificToday(now);
  return { date: dates.find((d) => d >= iso) ?? dates[dates.length - 1], source: 'files' };
}

export async function GET(): Promise<NextResponse> {
  const { date, source } = issueDateFor();
  const res = NextResponse.redirect(
    `https://thepelhamgroupnw.com/email/pelham-post-${date}.html`,
    302, // never cache a "latest" pointer as permanent
  );
  // Says whether the pick came from the issue files or the fallback schedule.
  res.headers.set('x-pelham-issue-source', source);
  return res;
}
