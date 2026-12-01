# STEPHON — Operating Costs & Unit Economics

**No paid service is active.** Nothing here is purchased or enabled without
creative-director approval (brief §16). Prices researched 2026-11-30 from
vendor pages and current third-party summaries; re-verify on vendor pricing
pages before committing — they change without notice.

## 1. Unit prices

### AI — Claude API (per million tokens)
| Model | Input | Output | Use |
|---|---|---|---|
| Claude Haiku 5.5 (prompts ≤ 100k tokens) | $0.10 | $0.50 | Chat replies, pooled-line personalisation |
| Claude Sonnet 5.5 | $2 | $10 | Monthly/annual reviews, Wrapped |
| Claude Opus 5.5 | $4 | $20 | Not planned |

Prompt caching makes the repeated system prompt much cheaper (Haiku 5.5 cache
reads ≈ $0.01/M). Source: Anthropic pricing as reported by multiple
publications Oct–Nov 2026 — confirm on platform.claude.com pricing page.

### Push notifications
Apple Push Notification service: no per-message charge. Requires the Apple
Developer Program (annual fee — confirm current amount).

### Email (Resend, example provider)
| Plan | Price | Included |
|---|---|---|
| Free | $0 | 3,000 emails/mo, max 100/day |
| Pro | $20/mo | 50,000 emails/mo ($35 for 100,000); overage $0.90 per 1,000 |
Amazon SES is cheaper at high volume (~$0.10 per 1,000) but more setup.

### SMS — Twilio US (deferred upgrade)
| Item | Price |
|---|---|
| Outbound or inbound SMS segment (long code) | $0.0083 |
| Carrier fee, outbound (registered 10DLC) | AT&T $0.0035, T-Mobile $0.0045, Verizon $0.0045 |
| Carrier fee, inbound | T-Mobile $0.0025 (AT&T applies to inbound too) |
| Local phone number | $1.15/mo |
| A2P 10DLC brand registration | $4.50 one-time (+ $41.50 secondary vetting for Standard brands) |
| Campaign vetting | $15 one-time |
| Campaign monthly fee | $1.50–$10 depending on use case |
Effective all-in: ~**$0.012–0.013 per outbound segment**. Emoji or long
replies multiply segments (GSM-7 160 chars; Unicode 70).

### Infrastructure
| Item | Price |
|---|---|
| Supabase Pro | $25/mo per org, includes $10 compute credit (one Micro project) |
| Vercel Pro | per-seat monthly — confirm current price |
| Apple Developer Program | annual — confirm current price |

### App Store commission
Small Business Program: **15%** on subscriptions and in-app purchases while
proceeds stay under $1M/year (otherwise 30% in a subscriber's first year,
15% after).

## 2. Per-Pro-subscriber model ($4.99/month, approved channels)

Assumptions (per subscriber per month): 60 Claude chat replies (Haiku 5.5,
~3,000 input tokens incl. cached system prompt, ~60 output); 4 weekly + 1
monthly review (Sonnet 5.5, ~4,000 in / 300 out); ~60 push notifications;
6 emails.

| Line | Cost |
|---|---|
| Price | $4.99 |
| Apple commission (15%) | −$0.75 |
| Claude chat replies (60 × ~$0.00033) | −$0.02 |
| Claude reviews (5 × ~$0.011) | −$0.06 |
| Push | $0.00 |
| Email (6 × ~$0.0004) | −$0.003 |
| Infrastructure share (at ~1,000 users) | −$0.05 |
| **Contribution** | **≈ $4.10 (≈ 82%)** |

Heavy chatter (300 replies/mo) adds ~$0.08 — AI is not the cost risk; Apple's
commission is the largest line.

**If SMS is added later** (60 outbound + 30 inbound segments): −$1.05 →
contribution ≈ $3.05 (≈ 61%), plus fixed SMS costs below.

## 3. Fixed monthly costs (launch channels)
| Item | Monthly |
|---|---|
| Supabase Pro | $25 |
| Vercel Pro (1 seat) | confirm (~$20) |
| Resend Pro (once past free tier) | $20 |
| Apple Developer Program (annual ÷ 12) | confirm (~$8) |
| **Total** | **≈ $73** → break-even ≈ **18 Pro subscribers** |

SMS adds ≈ $1.15/number + $1.50–$10 campaign + one-time ~$61 registration.

## 4. Free tier cost
Pool lines only (no Claude), push free, optional weekly email (~$0.002/mo).
≈ $0.01–0.05 per active free user per month, driven by Supabase usage.

## 5. Proposed allowances & guards
| Guard | Free | Pro |
|---|---|---|
| Proactive pushes | 1/day | 3/day |
| Claude chat replies | 0 (pool lines in chat) | 100/mo, then "I'm rationing my genius until the 1st." |
| Review emails | Weekly (pooled text) | Weekly + monthly + annual (Claude) |
| Global AI budget | $5/day kill switch during beta, alerts at 50/80/100% |

## 6. Before charging money (brief §16 checklist)
- [x] AI cost per subscriber — §2
- [x] Messaging cost per subscriber — §2
- [x] Infrastructure — §3
- [x] Messaging registration (SMS only) — §1
- [x] App Store fees — §1
- [x] Margin — §2
- [x] Allowances — §5
- [ ] Re-verify all prices on vendor pages at purchase time
- [ ] Creative-director approval of price and allowances (D-02)
