/**
 * Nkap — remittance comparison data + calculation engine.
 *
 * PROVENANCE (read before editing):
 * - The US→Cameroon figures for Remitly and Xe, and the USD/XAF mid-market
 *   reference, were first verified for Money in America Episode 2 on
 *   2026-11-05 from each provider's OWN pages. Source of record:
 *   ~/workspace/goals/money-in-america-diaspora-money-channel/hidden_files/2026-11-05/sources-nov5.md
 *   (earlier checks: ep2-rate-snapshot-2026-11-03.md, hidden_files/2026-11-04/sources.md).
 * - LIVE RE-VERIFICATION 2026-11-13: every corridor's mid-market reference and
 *   every Remitly, Wise and Xe quote was re-checked on the provider's own
 *   pages and flipped to `verified` with checkedDate 2026-11-13; each entry's
 *   note records the exact page and quote it came from. Exception: the NGN
 *   mid-market reference comes from Wise's own currency converter
 *   (1 USD = 1,403.85 NGN) rather than Xe's converter (1,344.4) — Xe's
 *   converter feed tracks a reference window ~4% below the market rate that
 *   providers actually quote against, which would put Xe's and Remitly's own
 *   send rates ABOVE "mid-market" and produce negative costs. Wise's
 *   converter matches the rate Wise itself converts at.
 * - LIVE RE-VERIFICATION 2026-11-16: every corridor's mid-market reference and
 *   every Remitly, Wise and Xe quote was re-checked on the provider's own
 *   pages and updated with checkedDate 2026-11-16; each entry's note records
 *   the exact page and quote. Remitly Nigeria and Kenya pages showed a
 *   headline promo rate different from the calculator's welcome rate — the
 *   calculator figures (the operative $1,000 quotes) are the ones recorded.
 *   Western Union, WorldRemit and Sendwave pages now expose figures, but
 *   only first-transfer / intro promo rates (Sendwave at $100 only, its
 *   calculator breaking at $1,000) — not standard comparable quotes — so
 *   they stay seed.
 * - LIVE RE-VERIFICATION 2026-11-23: every corridor's mid-market reference and
 *   every Remitly, Wise and Xe quote was re-checked live on the provider's own
 *   pages and updated with checkedDate 2026-11-23. Remitly's Nigeria and Kenya
 *   promo rates moved within a minute during the check — the calculator
 *   figures at a $1,000 send are the ones recorded. Wise Nigeria's compare-page
 *   rate (1,432.60) sat slightly below Wise's converter mid-market (1,433.31)
 *   this run. Western Union still exposes only new-customer promo rates;
 *   WorldRemit's only quote is explicitly a first-transfer rate; Sendwave's
 *   Nigeria figure is an intro-discount rate and its Ghana calculator returned
 *   a stale NGN figure mislabelled as GHS — all three stay seed.
 * - LIVE RE-VERIFICATION 2026-11-19: every corridor's mid-market reference and
 *   every Remitly, Wise and Xe quote was re-checked on the provider's own
 *   pages and updated with checkedDate 2026-11-19; each entry's note records
 *   the exact page and quote. Remitly's Nigeria and Kenya headline promo
 *   rates this time matched their calculators' welcome rates. Western Union
 *   still exposes only first-transfer offers; WorldRemit's Nigeria quote is
 *   explicitly a first-transfer rate and its other corridors do not confirm
 *   standard vs enhanced rate; Sendwave's web calculator returned no figure
 *   for any corridor — all three stay seed.
 * - LIVE RE-VERIFICATION 2026-11-26: every corridor's mid-market reference and
 *   every Remitly, Wise and Xe quote was re-checked live on the provider's own
 *   pages and updated with checkedDate 2026-11-26, EXCEPT Wise Nigeria: Wise's
 *   compare pages returned "We don't have any information for this amount or
 *   currency pair" at both $500 and $1,000, so that entry keeps its verified
 *   2026-11-23 figures and date (first failed re-check; not carried forward as
 *   a Nov 26 figure). Western Union still exposes only new-customer promo
 *   rates; WorldRemit's Nigeria calculator returned no figure and its only
 *   rate language is a first-transfer promotion; Sendwave's Nigeria figure is
 *   explicitly an intro-discount rate — all three stay seed.
 * - LIVE RE-VERIFICATION 2026-11-30: every corridor's mid-market reference and
 *   every Remitly, Wise and Xe quote was re-checked live on the provider's own
 *   pages and updated with checkedDate 2026-11-30. Wise Nigeria's compare page
 *   worked again this run ($500 -> rate 1,448.23, fees $4.40, recipient
 *   717,742.79 NGN), so that entry is refreshed after the 2026-11-26 failure.
 *   Wise Ghana's fee rose to $14.56 on a $1,000 send (1.456%). Western Union
 *   still exposes only new-customer offers / blank receiver figures;
 *   WorldRemit's Cameroon rates are explicitly first-transfer rates and its
 *   Ghana/Kenya calculators returned no figure; Sendwave shows only intro
 *   rates (its Ghana figure is unlabeled but at $100 only) — all three stay
 *   seed.
 * - LIVE RE-VERIFICATION 2026-12-03: every corridor's mid-market reference and
 *   every Remitly, Wise and Xe quote was re-checked live on the provider's own
 *   pages and updated with checkedDate 2026-12-03, EXCEPT Wise Ghana: Wise's
 *   compare pages returned "We don't have any information for this amount or
 *   currency pair" and its send-to-Ghana page read "not quite there yet", so
 *   that entry keeps its verified 2026-11-30 figures and date (first failed
 *   re-check; not carried forward as a Dec 3 figure). MAJOR CHANGE: Wise now
 *   offers US→Cameroon (XAF) — its send-money-to-Cameroon page quotes a rate
 *   with fees — so Wise Cameroon flips from `unavailable` to `verified`
 *   (fee modeled as $1.88 + 0.92%, reproducing both its $500 fee $6.48 and
 *   its $1,000 fee $11.08). Western Union still exposes only new-customer
 *   figures / blank receiver boxes; WorldRemit's Nigeria quote is explicitly
 *   a first-transfer rate and its other corridors' standard status could not
 *   be confirmed against its first-transfer promotion; Sendwave shows intro
 *   rates at $100 only (standard rates shown struck-through for Nigeria and
 *   Kenya, not confirmed at a standard $500/$1,000 send) — all three stay seed.
 * - LIVE RE-VERIFICATION 2026-12-07: every corridor's mid-market reference and
 *   every Remitly, Wise and Xe quote was re-checked live on the provider's own
 *   pages and updated with checkedDate 2026-12-07, EXCEPT Wise Ghana: Wise's
 *   compare pages again returned "We don't have any information for this amount
 *   or currency pair" and its send-to-Ghana page says it does not currently
 *   offer transfers to Ghana, so that entry keeps its verified 2026-11-30
 *   figures and date (second consecutive failed re-check). Western Union still
 *   exposes only new-customer / first-transfer figures; WorldRemit's Nigeria
 *   and Kenya quotes are explicitly first-transfer rates, its Ghana calculator
 *   returned no figure and it has no Cameroon page; Sendwave shows intro rates
 *   (standard rates only struck-through for Nigeria/Kenya, Ghana at $100 only,
 *   Cameroon intro only) — all three stay seed.
 * - LIVE RE-VERIFICATION 2026-12-10: every corridor's mid-market reference and
 *   every Remitly, Wise and Xe quote was re-checked live on the provider's own
 *   pages and updated with checkedDate 2026-12-10. Wise Ghana WORKED again
 *   this run (compare + send-money pages agree: $1,000 -> rate 11.885, fees
 *   $12.91, recipient 11,731.56 GHS), so that entry is refreshed after the
 *   failed 2026-12-03 and 2026-12-07 re-checks; its fee is now modeled as
 *   1.291% from the $1,000 quote. Sendwave now flips to `verified` for
 *   Nigeria, Ghana and Kenya: its own corridor pages at a $500 send expose a
 *   standard rate distinct from the intro rate (Nigeria standard 1,456.055
 *   vs intro 1,474.222, fee $0; Kenya standard 128.206 vs intro 128.856, fee
 *   $0.49; Ghana 11.85 with no intro line on the page, fee $0). Sendwave
 *   Cameroon shows only an intro rate, so it stays seed. Western Union still
 *   exposes only new-customer figures / blank calculators; WorldRemit's
 *   Nigeria quote is explicitly a first-transfer rate and its other
 *   corridors' standard status could not be confirmed against its
 *   first-transfer promotion — both stay seed.
 * - LIVE RE-VERIFICATION 2026-12-14: every corridor's mid-market reference and
 *   every Remitly, Wise and Xe quote was re-checked live on the provider's own
 *   pages and updated with checkedDate 2026-12-14; each entry's note records
 *   the exact page and quote. Xe Ghana now charges a $4.00 send fee on a
 *   $1,000 ACH send (was $0). Wise Nigeria's $500 fee still fits the standing
 *   $1.80 + 0.52% model ($4.40), but its $1,000 page fee this run was $7.78,
 *   which that model does not reproduce ($7.00) — the $500-based model is
 *   retained per the standing convention and the discrepancy is noted on the
 *   entry. Sendwave flips nothing new: Nigeria/Ghana/Kenya stay verified at
 *   their page standard rates, Cameroon still shows only an intro rate and
 *   stays seed. Western Union still exposes only new-customer figures /
 *   blank calculators; WorldRemit's Nigeria quote is explicitly a
 *   first-transfer rate and its other corridors' standard status could not
 *   be confirmed against its first-3-transfers promotion — both stay seed.
 * - LIVE RE-VERIFICATION 2026-12-17: every corridor's mid-market reference and
 *   every Remitly, Wise, Xe and Sendwave quote was re-checked live on the
 *   provider's own pages and updated with checkedDate 2026-12-17. Wise Ghana
 *   and Kenya fees no longer fit a flat percentage — both are now modeled
 *   from their $500 and $1,000 fee points (Ghana $2.79 + 1.012%; Kenya
 *   $2.53 + 1.088%). Xe Ghana's $1,000 fee fell back to $0 (was $4.00).
 *   Western Union flips to `verified` for Cameroon and Kenya: its calculator
 *   now displays the standard rate and the standard fee as struck-through
 *   values beside the first-transfer promo (Cameroon rate 604.2918, standard
 *   fee $1.99; Kenya standard rate 128.4587, standard fee $3.99). Western
 *   Union Nigeria/Ghana show a rate but no standard fee, so they stay seed.
 *   WorldRemit's Nigeria quote is still explicitly a first-transfer rate and
 *   its other corridors remain covered by generic first-3-transfers promo
 *   terms, so WorldRemit stays seed on all corridors. Sendwave Cameroon
 *   still shows only an intro rate, so it stays seed.
 * - LIVE RE-VERIFICATION 2026-12-21: every corridor's mid-market reference and
 *   every Remitly, Wise, Xe and Sendwave quote was re-checked live on the
 *   provider's own pages and updated with checkedDate 2026-12-21. Wise Ghana's
 *   fee is now modeled as $2.81 + 1.048% (reproducing its $500 fee $8.05 and
 *   $1,000 fee $13.29); Wise Cameroon's fee model is unchanged ($1.88 + 0.92%).
 *   Wise Nigeria's $500 fee still fits $1.80 + 0.52% ($4.40), but its $1,000 fee
 *   was $7.78, which that model does not reproduce — the $500 model is retained.
 *   Western Union Cameroon/Kenya standard figures updated (Cameroon rate
 *   604.1789, fee $1.99; Kenya standard rate 128.4144, fee $3.99); Western Union
 *   Nigeria/Ghana still show no standard fee, so they stay seed. WorldRemit's
 *   Nigeria quote is still explicitly a first-transfer rate and its other
 *   corridors cannot be confirmed as standard against its generic first-transfer
 *   promotion, so WorldRemit stays seed. Sendwave Cameroon still shows only an
 *   intro rate (600.199), so it stays seed.
 * - LIVE RE-VERIFICATION 2026-12-24: every corridor's mid-market reference and
 *   every Remitly, Wise, Xe and Sendwave quote was re-checked live on the
 *   provider's own pages and updated with checkedDate 2026-12-24, EXCEPT Wise
 *   Cameroon: Wise's send-money-to-Cameroon page showed Cameroon as currently
 *   unavailable / waitlist with no calculator and its compare page returned no
 *   XAF quote, so that entry keeps its verified 2026-12-21 figures and date
 *   (first failed re-check; not carried forward as a Dec 24 figure).
 *   Western Union Cameroon/Kenya standard figures updated (Cameroon rate
 *   605.3665, fee $1.99; Kenya standard rate 128.0894, fee $3.99); Western
 *   Union Nigeria/Ghana still show no standard fee, so they stay seed.
 *   WorldRemit's Nigeria quote is still explicitly a first-transfer rate and
 *   its other corridors cannot be confirmed as standard against its generic
 *   first-transfer promotion, so WorldRemit stays seed. Sendwave Cameroon
 *   still shows only an intro rate (602.241), so it stays seed.
 * - STILL SEED after the 2026-11-13 pass: Western Union and WorldRemit on all
 *   corridors and Sendwave everywhere (their public pages render rates only
 *   via JavaScript calculators that return no figures, or expose only
 *   first-transfer promo rates). Western Union's Cameroon rate is a
 *   converter-page crawl from 2026-11-03 that Ep. 2 deliberately did NOT
 *   use. Seed rows are marked `status: 'seed'` in this file AND badged
 *   "Preview rate" in the UI. NEVER present a seed figure as verified.
 * - UNAVAILABLE (superseded 2026-12-03): Wise did not offer US→Cameroon
 *   (XAF) sends through 2026-11-30 — its own send-money page said the
 *   corridor was "not quite there yet" — so the Cameroon table carried Wise
 *   as an `unavailable` entry with NO quote at all. On 2026-12-03 Wise's own
 *   page began quoting US→XAF, so the entry is now `verified` (see above).
 *
 * RANKING RULE (non-negotiable, from the build plan): results are ranked by
 * what the RECEIVER GETS, descending — never by referral bounty.
 */

export type VerificationStatus = 'verified' | 'seed'

export interface RateQuote {
  /** Flat fee in USD, charged on top of the send amount. */
  feeUsd: number
  /** Fee as a fraction of the send amount (e.g. 0.005 = 0.5%). */
  feePct: number
  /** Destination currency the receiver gets per 1 USD sent (after the provider's rate margin). */
  ratePerUsd: number
  /** Optional new-customer promotional rate and the cap it applies to. */
  promoRatePerUsd?: number
  promoAppliesToFirstUsd?: number
  promoNote?: string
  status: VerificationStatus
  /** ISO date the figure was checked on the provider's own page (null for seeds). */
  checkedDate: string | null
  source: string
  note?: string
}

/**
 * A provider that does not serve a corridor at all. Carries NO rate, fee or
 * receiver-gets figures — the UI shows it as an availability note only, and
 * it is excluded from the ranking. Never put numbers on one of these.
 */
export interface UnavailableQuote {
  status: 'unavailable'
  source: string
  note: string
}

export type QuoteEntry = RateQuote | UnavailableQuote

export function isRateQuote(q: QuoteEntry | undefined): q is RateQuote {
  return !!q && q.status !== 'unavailable'
}

export interface Provider {
  id: string
  name: string
  blurb: string
  href: string
  /** Referral arrangement, if any. Code-based referrals carry instructions. */
  referral: {
    type: 'code'
    code: string
    instructions: string
  } | null
  quotes: Record<string, QuoteEntry>
}

export interface Corridor {
  slug: string
  country: string
  currencyCode: string
  currencyName: string
  flag: string
  /** Mid-market reference rate (destination currency per 1 USD). */
  midMarketRate: number
  midMarketStatus: VerificationStatus
  midMarketCheckedDate: string | null
  payoutNotes: string
  localContext: string
}

export const CORRIDORS: Corridor[] = [
  {
    slug: 'cameroon',
    country: 'Cameroon',
    currencyCode: 'XAF',
    currencyName: 'Central African CFA francs',
    flag: '🇨🇲',
    // Xe currency converter, live 2026-12-24: 1 USD = 612.565 XAF.
    midMarketRate: 612.565,
    midMarketStatus: 'verified',
    midMarketCheckedDate: '2026-12-24',
    payoutNotes:
      'Most families receive on MTN Mobile Money or Orange Money, with bank deposit and cash pickup also widely available.',
    localContext:
      'From Columbus to Douala and Yaoundé, payday sends to Cameroon usually land as mobile money within minutes — but the amount that lands depends on the rate, not the headline fee.',
  },
  {
    slug: 'nigeria',
    country: 'Nigeria',
    currencyCode: 'NGN',
    currencyName: 'Nigerian naira',
    flag: '🇳🇬',
    // Wise currency converter, live 2026-12-24: 1 USD = 1,456.18 NGN.
    // (Xe's converter tracks ~4% below this for NGN — see header note.)
    midMarketRate: 1456.18,
    midMarketStatus: 'verified',
    midMarketCheckedDate: '2026-12-24',
    payoutNotes:
      'Bank transfer is the standard payout in Nigeria, with cash pickup available at agent locations in most cities.',
    localContext:
      'Sends to Nigeria live or die on the naira rate. Two apps can show the same “$0 fee” and deliver thousands of naira apart on the same day.',
  },
  {
    slug: 'ghana',
    country: 'Ghana',
    currencyCode: 'GHS',
    currencyName: 'Ghanaian cedis',
    flag: '🇬🇭',
    // Xe currency converter, live 2026-12-24: 1 USD = 12.009 GHS.
    midMarketRate: 12.009,
    midMarketStatus: 'verified',
    midMarketCheckedDate: '2026-12-24',
    payoutNotes:
      'MTN Mobile Money is the everyday payout rail in Ghana, alongside bank deposit and cash pickup.',
    localContext:
      'For Ghana, mobile money is king — and the cedi rate moves fast, so the app that was best last payday may not be best today.',
  },
  {
    slug: 'kenya',
    country: 'Kenya',
    currencyCode: 'KES',
    currencyName: 'Kenyan shillings',
    flag: '🇰🇪',
    // Xe currency converter, live 2026-12-24: 1 USD = 130.01 KES.
    midMarketRate: 130.01,
    midMarketStatus: 'verified',
    midMarketCheckedDate: '2026-12-24',
    payoutNotes:
      'M-PESA is the default payout in Kenya — fast, everywhere, and usually the cheapest rail to receive on.',
    localContext:
      'Sends to Kenya almost always end on M-PESA. The difference between providers is the shilling rate they quietly apply.',
  },
]

const EP2_SOURCE =
  'Money in America Ep. 2 rate set, re-verified 2026-11-05 from the provider’s own page'
const NOV13_SOURCE = 'Live re-verification 2026-11-13 from the provider’s own page'
const NOV16_SOURCE = 'Live re-verification 2026-11-16 from the provider’s own page'
const NOV19_SOURCE = 'Live re-verification 2026-11-19 from the provider’s own page'
const NOV23_SOURCE = 'Live re-verification 2026-11-23 from the provider’s own page'
const NOV26_SOURCE = 'Live re-verification 2026-11-26 from the provider’s own page'
const NOV30_SOURCE = 'Live re-verification 2026-11-30 from the provider’s own page'
const DEC03_SOURCE = 'Live re-verification 2026-12-03 from the provider’s own page'
const DEC07_SOURCE = 'Live re-verification 2026-12-07 from the provider’s own page'
const DEC10_SOURCE = 'Live re-verification 2026-12-10 from the provider’s own page'
const DEC14_SOURCE = 'Live re-verification 2026-12-14 from the provider’s own page'
const DEC17_SOURCE = 'Live re-verification 2026-12-17 from the provider’s own page'
const DEC21_SOURCE = 'Live re-verification 2026-12-21 from the provider’s own page'
const DEC24_SOURCE = 'Live re-verification 2026-12-24 from the provider’s own page'
const SEED_SOURCE = 'Seed estimate — pending re-verification on the provider’s own page'

export const PROVIDERS: Provider[] = [
  {
    id: 'remitly',
    name: 'Remitly',
    blurb: 'Digital-first sends with new-customer welcome rates. Chiale is a Remitly Ambassador.',
    href: 'https://www.remitly.com',
    referral: {
      type: 'code',
      code: 'AMB887P',
      instructions:
        'New to Remitly? Enter ambassador code AMB887P when you sign up or before your first transfer of $40 or more to get $20 off that transfer. Money in America earns a referral bonus when you do — at no extra cost to you.',
    },
    quotes: {
      cameroon: {
        feeUsd: 0,
        feePct: 0,
        ratePerUsd: 600.73,
        promoRatePerUsd: 612.89,
        promoAppliesToFirstUsd: 500,
        promoNote:
          'Welcome rate 612.89 XAF per $1 — new customers only, first $500 only. Standard rate shown in the ranking.',
        status: 'verified',
        checkedDate: '2026-12-24',
        source: DEC24_SOURCE,
        note: 'Remitly’s own Cameroon pricing page (live 2026-12-24, remitly.com/us/en/cameroon/pricing) confirms zero fees on USD→XAF, the 612.89 welcome rate on the first $500 and the 600.73 standard rate on the rest ($1,000 send → 606,810 XAF).',
      },
      nigeria: {
        feeUsd: 0,
        feePct: 0,
        ratePerUsd: 1443.13,
        promoRatePerUsd: 1496.19,
        promoAppliesToFirstUsd: 500,
        promoNote:
          'Welcome rate 1,496.19 NGN per $1 — new customers only, first $500 only. Standard rate shown in the ranking.',
        status: 'verified',
        checkedDate: '2026-12-24',
        source: DEC24_SOURCE,
        note: 'Remitly’s own USD→NGN converter page (live 2026-12-24, remitly.com/us/en/currency-converter/usd-to-ngn-rate): calculator at $1,000 uses welcome 1,496.19 NGN per $1 on the first $500 and standard 1,443.13 on the rest ($1,000 → 1,469,660 NGN), zero fees in the calculator (fee table: Economy $0, Express $3.99). The $1,000 calculator figures are the ones recorded, per the standing convention.',
      },
      ghana: {
        feeUsd: 0,
        feePct: 0,
        ratePerUsd: 11.832,
        status: 'verified',
        checkedDate: '2026-12-24',
        source: DEC24_SOURCE,
        note: '“Everyday rate” 11.8320 GHS per $1 with zero fees, from Remitly’s own USD→GHS converter page (live 2026-12-24, remitly.com/us/en/currency-converter/usd-to-ghs-rate; $1,000 send → 11,832.00 GHS). Ghana shows a single everyday rate rather than a welcome/standard split, so no promo rate is shown. The calculator also showed a −$15.00 discount (total to pay $985.00 on a $1,000 send); the rate and fee recorded are the everyday figures.',
      },
      kenya: {
        feeUsd: 0,
        feePct: 0,
        ratePerUsd: 128.09,
        promoRatePerUsd: 132.25,
        promoAppliesToFirstUsd: 500,
        promoNote:
          'Welcome rate 132.25 KES per $1 — new customers only, first $500 only. Standard rate shown in the ranking.',
        status: 'verified',
        checkedDate: '2026-12-24',
        source: DEC24_SOURCE,
        note: 'Remitly’s own USD→KES converter page (live 2026-12-24, remitly.com/us/en/currency-converter/usd-to-kes-rate): calculator at $1,000 uses welcome 132.25 KES per $1 on the first $500 and standard 128.09 on the rest ($1,000 → 130,170 KES), zero fees.',
      },
    },
  },
  {
    id: 'wise',
    name: 'Wise',
    blurb: 'Mid-market rate with an upfront percentage fee. Listed for honest comparison — no referral link yet.',
    href: 'https://wise.com',
    referral: null,
    quotes: {
      cameroon: {
        feeUsd: 1.88,
        feePct: 0.0092,
        ratePerUsd: 612.649,
        status: 'verified',
        checkedDate: '2026-12-21',
        source: DEC21_SOURCE,
        note: 'Wise’s own send-money-to-Cameroon page (live 2026-12-21, wise.com/us/send-money/send-money-to-cameroon) offers US→XAF: $1,000 send → rate 612.649, total fees $11.08, recipient gets 605,861 XAF; $500 send → total fees $6.48, recipient gets 302,355 XAF. Fee modeled as $1.88 + 0.92%, which reproduces both fee points exactly. Wise deducts its fee from the amount sent before converting, so Wise’s own page shows the smaller recipient figures quoted above; Nkap’s table instead converts the full amount you enter and counts the fee in the Total cost column — one convention for every provider, so all services compare on an equal basis. That is why the table’s Wise figure is higher than the one on Wise’s page.',
      },
      nigeria: {
        feeUsd: 1.8,
        feePct: 0.0052,
        ratePerUsd: 1456.43,
        status: 'verified',
        checkedDate: '2026-12-24',
        source: DEC24_SOURCE,
        note: 'Wise’s own compare page (live 2026-12-24, wise.com/us/compare/?sendAmount=500&sourceCurrency=USD&targetCurrency=NGN): $500 send → rate 1,456.43, total fees $4.40, recipient gets 721,806.71 NGN; $1,000 send → total fees $7.78, recipient gets 1,445,098.97 NGN. Fee modeled as $1.80 + 0.52%, which reproduces the $500 fee exactly but not the $1,000 fee ($7.00 modelled vs $7.78 shown) — the $500-based model is retained per the standing convention. Wise’s converter mid-market this run was 1,456.18. Wise deducts its fee from the amount sent before converting, so Wise’s own page shows the smaller recipient figures quoted above; Nkap’s table instead converts the full amount you enter and counts the fee in the Total cost column — one convention for every provider, so all services compare on an equal basis. That is why the table’s Wise figure is higher than the one on Wise’s page.',
      },
      ghana: {
        feeUsd: 2.81,
        feePct: 0.01048,
        ratePerUsd: 11.9625,
        status: 'verified',
        checkedDate: '2026-12-24',
        source: DEC24_SOURCE,
        note: 'Wise’s own send-money-to-Ghana page (live 2026-12-24, wise.com/us/send-money/send-money-to-ghana): $1,000 send → rate 11.9625, total fees $13.29, recipient gets 11,803.52 GHS; $500 send → total fees $8.05, recipient gets 5,884.95 GHS. Fee modeled as $2.81 + 1.048%, which reproduces both fee points exactly. Wise deducts its fee from the amount sent before converting, so Wise’s own page shows the smaller recipient figures quoted above; Nkap’s table instead converts the full amount you enter and counts the fee in the Total cost column — one convention for every provider, so all services compare on an equal basis. That is why the table’s Wise figure is higher than the one on Wise’s page.',
      },
      kenya: {
        feeUsd: 2.53,
        feePct: 0.01088,
        ratePerUsd: 130.1,
        status: 'verified',
        checkedDate: '2026-12-24',
        source: DEC24_SOURCE,
        note: 'Wise’s own send-money-to-Kenya page (live 2026-12-24, wise.com/us/send-money/send-money-to-kenya): $1,000 send → rate 130.100, total fees $13.41, recipient gets 128,355 KES; $500 send → total fees $7.97, recipient gets 64,013 KES. Fee modeled as $2.53 + 1.088%, which reproduces both fee points exactly (the previous flat 1.341% model only held at $1,000). Wise deducts its fee from the amount sent before converting, so Wise’s own page shows the smaller recipient figures quoted above; Nkap’s table instead converts the full amount you enter and counts the fee in the Total cost column — one convention for every provider, so all services compare on an equal basis. That is why the table’s Wise figure is higher than the one on Wise’s page.',
      },
    },
  },
  {
    id: 'xe',
    name: 'Xe',
    blurb: 'Currency-exchange specialist; bank-transfer sends priced close to the market rate.',
    href: 'https://www.xe.com',
    referral: null,
    quotes: {
      cameroon: {
        feeUsd: 0,
        feePct: 0,
        ratePerUsd: 609.2245,
        status: 'verified',
        checkedDate: '2026-12-24',
        source: DEC24_SOURCE,
        note: 'Quoted on a $1,000 transfer by bank transfer (Direct Debit / ACH): recipient gets 609,225 XAF, $0.00 additional fee (Xe’s own send-money calculator, live 2026-12-24; a $500 send showed a $4.00 fee).',
      },
      nigeria: {
        feeUsd: 0,
        feePct: 0,
        ratePerUsd: 1440.07,
        status: 'verified',
        checkedDate: '2026-12-24',
        source: DEC24_SOURCE,
        note: 'Quoted on a $1,000 transfer by bank transfer (Direct Debit / ACH): recipient gets 1,440,070 NGN, $0.00 additional fee (Xe’s own send-money calculator, live 2026-12-24; a $500 send also showed no fee this run).',
      },
      ghana: {
        feeUsd: 0,
        feePct: 0,
        ratePerUsd: 11.91,
        status: 'verified',
        checkedDate: '2026-12-24',
        source: DEC24_SOURCE,
        note: 'Quoted on a $1,000 transfer by bank transfer (Direct Debit / ACH): recipient gets 11,910.00 GHS, $0.00 additional fee (Xe’s own send-money calculator, live 2026-12-24; a $500 send showed a $4.00 fee).',
      },
      kenya: {
        feeUsd: 0,
        feePct: 0,
        ratePerUsd: 126.9548,
        status: 'verified',
        checkedDate: '2026-12-24',
        source: DEC24_SOURCE,
        note: 'Quoted on a $1,000 transfer by bank transfer (Direct Debit / ACH): recipient gets 126,954.80 KES, $0.00 additional fee (Xe’s own send-money calculator, live 2026-12-24; a $500 send showed a $4.00 fee).',
      },
    },
  },
  {
    id: 'sendwave',
    name: 'Sendwave',
    blurb: 'Mobile-money specialist for Africa sends, no transfer fee — the cost sits in the rate.',
    href: 'https://www.sendwave.com',
    referral: null,
    quotes: {
      // No fresh Sendwave rate could be verified for Ep. 2 (only stale
      // aggregator figures, deliberately excluded) — seed, flagged.
      // Re-checked 2026-11-13: Sendwave's own converter pages render their
      // rates only via JavaScript (a live fetch returns blanks), and cached
      // copies conflict across crawl dates — stays seed.
      cameroon: { feeUsd: 0, feePct: 0, ratePerUsd: 576.2, status: 'seed', checkedDate: null, source: SEED_SOURCE, note: 'Re-checked 2026-12-24: Sendwave’s own Cameroon page shows only an intro rate (602.241 XAF at $500) with no standard rate — stays seed; the seed figure is NOT that intro rate.' },
      nigeria: {
        feeUsd: 0,
        feePct: 0,
        ratePerUsd: 1445.043,
        status: 'verified',
        checkedDate: '2026-12-24',
        source: DEC24_SOURCE,
        note: 'Sendwave’s own Nigeria page (live 2026-12-24, sendwave.com/en-us/countries/nigeria) at a $500 send lists a standard rate of 1,445.043 NGN per $1 distinct from its intro rate (1,463.244), with $0.00 transfer fees. The page’s displayed recipient figure is at the intro rate; the standard rate recorded here is the page’s own standard figure.',
      },
      ghana: {
        feeUsd: 0,
        feePct: 0,
        ratePerUsd: 12,
        status: 'verified',
        checkedDate: '2026-12-24',
        source: DEC24_SOURCE,
        note: 'Sendwave’s own Ghana page (live 2026-12-24, sendwave.com/en-us/countries/ghana) at a $500 send quotes 12.00 GHS per $1 (recipient 6,000.00 GHS) with $0.00 transfer fees and no intro-rate line on the page — recorded as its standard rate.',
      },
      kenya: {
        feeUsd: 0.49,
        feePct: 0,
        ratePerUsd: 128.354,
        status: 'verified',
        checkedDate: '2026-12-24',
        source: DEC24_SOURCE,
        note: 'Sendwave’s own Kenya page (live 2026-12-24, sendwave.com/en-us/countries/kenya) at a $500 send lists a standard rate of 128.354 KES per $1 distinct from its intro rate (129.003), with a $0.49 transfer fee as shown at that $500 send. The page’s displayed recipient figure is at the intro rate; the standard rate recorded here is the page’s own standard figure.',
      },
    },
  },
  {
    id: 'worldremit',
    name: 'WorldRemit',
    blurb: 'Digital sends with bank, mobile money and cash pickup options in most corridors.',
    href: 'https://www.worldremit.com',
    referral: null,
    quotes: {
      cameroon: { feeUsd: 2.99, feePct: 0, ratePerUsd: 570.4, status: 'seed', checkedDate: null, source: SEED_SOURCE },
      nigeria: { feeUsd: 2.99, feePct: 0, ratePerUsd: 1436, status: 'seed', checkedDate: null, source: SEED_SOURCE },
      ghana: { feeUsd: 2.99, feePct: 0, ratePerUsd: 10.67, status: 'seed', checkedDate: null, source: SEED_SOURCE },
      kenya: { feeUsd: 2.99, feePct: 0, ratePerUsd: 125.3, status: 'seed', checkedDate: null, source: SEED_SOURCE },
    },
  },
  {
    id: 'western-union',
    name: 'Western Union',
    blurb: 'The cash-agent giant — everywhere, but the cost usually sits in both the fee and the rate.',
    href: 'https://www.westernunion.com',
    referral: null,
    quotes: {
      cameroon: {
        feeUsd: 1.99,
        feePct: 0,
        ratePerUsd: 605.3665,
        status: 'verified',
        checkedDate: '2026-12-24',
        source: DEC24_SOURCE,
        note: 'Western Union’s own homepage calculator (live 2026-12-24, westernunion.com/us/en/home.html) at a $500 send to Cameroon shows rate 605.3665 XAF per $1 (recipient 302,683.25 XAF) with the standard $1.99 fee struck through to $0.00 under its first-transfer promotion — the standard rate and standard fee recorded here are the page’s own unpromoted figures. Fee may vary by funding method (cash costs more).',
      },
      nigeria: { feeUsd: 4.99, feePct: 0, ratePerUsd: 1421, status: 'seed', checkedDate: null, source: SEED_SOURCE },
      ghana: { feeUsd: 4.99, feePct: 0, ratePerUsd: 10.56, status: 'seed', checkedDate: null, source: SEED_SOURCE },
      kenya: {
        feeUsd: 3.99,
        feePct: 0,
        ratePerUsd: 128.0894,
        status: 'verified',
        checkedDate: '2026-12-24',
        source: DEC24_SOURCE,
        note: 'Western Union’s own homepage calculator (live 2026-12-24, westernunion.com/us/en/home.html) at a $500 send to Kenya shows a promo rate of 129.3898 KES per $1 with the standard rate 128.0894 struck through, and the standard $3.99 fee struck through to $0.00 under its first-transfer promotion — the standard rate and standard fee recorded here are the page’s own unpromoted figures. Fee may vary by funding method (cash costs more).',
      },
    },
  },
]

export interface ComparisonRow {
  provider: Provider
  quote: RateQuote
  feeUsd: number
  receiverGets: number
  /** If a promo rate exists, what a new customer would receive instead. */
  promoReceiverGets: number | null
  /** Total cost in USD terms: fee + value lost vs the mid-market rate. */
  totalCostUsd: number
  totalCostPct: number
}

export function compare(corridor: Corridor, amountUsd: number): ComparisonRow[] {
  const rows: ComparisonRow[] = []
  for (const provider of PROVIDERS) {
    const quote = provider.quotes[corridor.slug]
    // Unavailable providers (e.g. Wise → Cameroon) carry no quote and never rank.
    if (!isRateQuote(quote) || amountUsd <= 0) continue
    const feeUsd = quote.feeUsd + amountUsd * quote.feePct
    const receiverGets = amountUsd * quote.ratePerUsd
    let promoReceiverGets: number | null = null
    if (quote.promoRatePerUsd && quote.promoAppliesToFirstUsd) {
      const promoPart = Math.min(amountUsd, quote.promoAppliesToFirstUsd)
      promoReceiverGets =
        promoPart * quote.promoRatePerUsd +
        (amountUsd - promoPart) * quote.ratePerUsd
    }
    const lostToRate = amountUsd - receiverGets / corridor.midMarketRate
    const totalCostUsd = feeUsd + lostToRate
    rows.push({
      provider,
      quote,
      feeUsd,
      receiverGets,
      promoReceiverGets,
      totalCostUsd,
      totalCostPct: (totalCostUsd / amountUsd) * 100,
    })
  }
  // Ranked by what the receiver gets — never by referral bounty.
  return rows.sort((a, b) => b.receiverGets - a.receiverGets)
}

export function getCorridor(slug: string): Corridor {
  const corridor = CORRIDORS.find((c) => c.slug === slug)
  if (!corridor) throw new Error(`Unknown corridor: ${slug}`)
  return corridor
}

/** Providers that do not serve this corridor at all (availability notes only). */
export function unavailableIn(
  corridor: Corridor,
): { provider: Provider; quote: UnavailableQuote }[] {
  const out: { provider: Provider; quote: UnavailableQuote }[] = []
  for (const provider of PROVIDERS) {
    const quote = provider.quotes[corridor.slug]
    if (quote && quote.status === 'unavailable') {
      out.push({ provider, quote })
    }
  }
  return out
}

/**
 * The earliest date among a corridor's verified figures (null if none).
 * Page-level "rates last checked" lines use this date so the claim holds
 * for EVERY verified figure on the page — including a provider whose last
 * successful re-check is older than the rest (e.g. Wise Ghana, whose
 * 2026-12-03 re-check failed and which keeps its 2026-11-30 figures).
 * Each row still shows its own checked date beside the figure.
 */
export function lastVerifiedDate(corridor: Corridor): string | null {
  const dates = PROVIDERS.map((p) => p.quotes[corridor.slug])
    .filter((q): q is RateQuote => isRateQuote(q) && q.status === 'verified')
    .map((q) => q.checkedDate)
    .filter((d): d is string => !!d)
  if (corridor.midMarketCheckedDate && corridor.midMarketStatus === 'verified') {
    dates.push(corridor.midMarketCheckedDate)
  }
  return dates.length ? dates.sort().at(0)! : null
}

export function corridorHasSeeds(corridor: Corridor): boolean {
  return PROVIDERS.some((p) => p.quotes[corridor.slug]?.status === 'seed')
}

const usdFmt = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
})

export function formatUsd(n: number): string {
  return usdFmt.format(n)
}

export function formatLocal(n: number, currencyCode: string): string {
  return `${new Intl.NumberFormat('en-US', { maximumFractionDigits: n < 100 ? 2 : 0 }).format(n)} ${currencyCode}`
}

export function formatRate(rate: number): string {
  return new Intl.NumberFormat('en-US', {
    minimumFractionDigits: rate < 100 ? 2 : 0,
    maximumFractionDigits: rate < 100 ? 4 : 2,
  }).format(rate)
}

export function formatDate(iso: string): string {
  return new Date(`${iso}T12:00:00Z`).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  })
}
