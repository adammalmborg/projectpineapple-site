/**
 * Industry landing pages. One template (src/pages/[industry].astro), swapped
 * content. To add an industry, add an entry here; no layout work needed.
 *
 * These are paid-search landing pages first, SEO pages second: single
 * purpose, wordmark-only header, no nav, one CTA repeated top and bottom, no
 * testimonial.
 *
 * NOTE: the attribution claims in `breaks` are the highest-risk copy on the
 * site. They were drafted during design, not client-supplied. Confirm before
 * the DNS cutover.
 */

import { worksWith } from './integrations';

export interface Industry {
  slug: string;
  title: string;
  description: string;
  eyebrow: string;
  headline: string;
  subhead: string;
  breaksHeading: string;
  breaks: { heading: string; body: string }[];
  /** One customer's record split across four systems, and the result nobody can trace to an ad. */
  trail: {
    systems: { system: string; record: string; knows: string; when: string }[];
    result: string;
    source: string;
  };
  methodHeading: string;
  method: string[];
  /** Illustrative month for the "two reports" funnel. Never client data. */
  funnel: {
    heading: string;
    lead: string;
    stages: { label: string; value: number }[];
    spend: number;
    paidNoun: string;
  };
  /** A made-up search and ad for the illustrated results page. Never a real ad. */
  search: {
    query: string;
    business: string;
    ad: { url: string; headline: string; body: string; extras?: string[] };
  };
  /** Tool names for the "works with" row; the source of truth is integrations.ts. */
  worksWith: string[];
  /** What the dashboard calls the business's result, e.g. "new patients". */
  dashboardNoun: string;
  closingHeading: string;
  closingBody: string;
}

export const industries: Record<string, Industry> = {
  dental: {
    slug: 'dental',
    title: 'Dental practice marketing that tracks patients, not form fills',
    description:
      'Paid advertising for dental practices, connected to booked appointments rather than leads. Flat fee. Free competitive analysis.',
    eyebrow: 'For dental practices',
    headline: 'Your ads are measured in form fills. Your practice is measured in patients who show up.',
    subhead:
      'Most dental accounts optimize toward whatever the platform can see: form submissions and clicks on your phone number, and neither one tells you whether a patient sat in the chair. I connect the spend to booked appointments, then rebuild the campaigns around it.',
    breaksHeading: 'What breaks in dental attribution',
    breaks: [
      {
        heading: "The call is the conversion, and it's counted wrong.",
        body: "Google counts a click on your phone number. It doesn't know whether the phone was answered, whether the caller booked, or whether they arrived.",
      },
      {
        heading: 'A cleaning and an implant case count as the same lead.',
        body: 'Until the bidding knows what each kind of new patient is worth, it treats them the same.',
      },
      {
        heading: 'No-shows report as wins.',
        body: 'A booked appointment that never arrives still looks like a conversion in the account.',
      },
      {
        heading: 'Cost per lead hides the treatment mix.',
        body: 'Two practices with the same cost per lead can have very different months.',
      },
      {
        heading: 'Google restricts what you can do with health data.',
        body: 'Personalized advertising rules limit targeting and remarketing for dental, and accounts get assets pulled without warning when the settings are wrong. Most agencies find out after it happens.',
      },
    ],
    trail: {
      systems: [
        { system: 'Ad account', record: 'Click on "dentist near me"', knows: 'Knows which ad, but not who clicked.', when: 'Day 0' },
        { system: 'Phone system', record: 'Call, 3 minutes', knows: 'Knows a phone number, but not which ad.', when: 'Day 0' },
        { system: 'Scheduling', record: 'New patient appointment', knows: 'Knows a name, but not the ad.', when: 'Week 2' },
        { system: 'Practice software', record: '$1,850 paid', knows: 'Knows the amount, but not where it came from.', when: 'Month 2' },
      ],
      result: '$1,850 paid',
      source: 'Google Ads',
    },
    methodHeading: 'How I work in a dental account',
    method: [
      'Establish what a new patient is worth by treatment type, not on average.',
      'Connect the booking back to its source using call tracking and your scheduling data.',
      'Rebuild the campaigns around booked patients, so the same budget reaches different patients.',
      "Report on what actually happened, including what I can't attribute yet.",
    ],
    funnel: {
      heading: 'The account counts the call. The practice counts the patient.',
      lead: "Google stops at the form or the tap on your number. Whether the phone was answered, whether they booked, whether they arrived: all of that happens in your front office, where the account can't see.",
      stages: [
        { label: 'Calls and forms', value: 120 },
        { label: 'Answered', value: 88 },
        { label: 'Booked', value: 52 },
        { label: 'Arrived', value: 40 },
        { label: 'Started treatment', value: 30 },
      ],
      spend: 6000,
      paidNoun: 'new patients',
    },
    search: {
      query: 'dentist accepting new patients',
      business: 'Example Dental',
      ad: {
        url: 'exampledental.com',
        headline: 'New Patients Welcome | Example Dental',
        body: 'Appointments this week. Most insurance accepted. Book online or call.',
        extras: ['Call now', 'Book online'],
      },
    },
    worksWith: worksWith.dental,
    dashboardNoun: 'new patients',
    closingHeading: 'Start with a free competitive analysis',
    closingBody:
      "See who's getting the patients you should be getting and where you're losing them. It takes about a minute and is built from public data. On a thirty-minute call I go through the fixes worth making.",
  },

  legal: {
    slug: 'legal',
    title: 'Law firm marketing that tracks signed cases, not leads',
    description:
      'Paid advertising for law firms, connected to signed clients rather than form fills. Flat fee. Free competitive analysis.',
    eyebrow: 'For law firms',
    headline: 'Your ads are measured in leads. Your firm is measured in cases that close.',
    subhead:
      'Most law firm accounts optimize toward form fills and phone clicks, and the sales cycle means nobody finds out for months whether any of it turned into a case. I connect the spend to signed clients, then rebuild the campaigns around it.',
    breaksHeading: 'What breaks in legal attribution',
    breaks: [
      {
        heading: 'Intake is the conversion, not the click.',
        body: 'A call that rings out, a form that sits for two days, a consult that never gets scheduled. The account counts all of them as wins.',
      },
      {
        heading: 'Case values vary by an order of magnitude.',
        body: 'A traffic matter and a serious injury case can come from the same keyword. Until the bidding knows what a case in each practice area is worth, it bids on them the same way.',
      },
      {
        heading: 'The cycle is long, so the report lies by omission.',
        body: 'What entered the pipeline this month and what closed this month are different numbers, and most reporting shows one as if it were the other.',
      },
      {
        heading: 'You have more lead sources than you can attribute.',
        body: 'Directories, referral networks, agencies sending leads, your own paid search. When nobody can say which source produced the good cases, the money keeps going to all of them.',
      },
    ],
    trail: {
      systems: [
        { system: 'Ad account', record: 'Click on "car accident lawyer"', knows: 'Knows which ad, but not who clicked.', when: 'Day 0' },
        { system: 'Phone system', record: 'Call, 6 minutes', knows: 'Knows a phone number, but not which ad.', when: 'Day 0' },
        { system: 'Intake', record: 'Consult held', knows: 'Knows a name, but not the ad.', when: 'Week 2' },
        { system: 'Case management', record: 'Case signed', knows: 'Knows the case, but not where it came from.', when: 'Month 8' },
      ],
      result: 'Case signed',
      source: 'Google Ads',
    },
    methodHeading: 'How I work in a law firm account',
    method: [
      'Establish what a signed case is worth by practice area, not on average.',
      'Connect the signed client back to its source using call tracking and your intake or case management data.',
      'Rebuild the campaigns around signed cases, so the same budget reaches different callers.',
      "Report on what actually happened, and be clear about what's pipeline and what's closed.",
    ],
    funnel: {
      heading: 'The account counts the lead. The firm counts the signed case.',
      lead: 'Google stops at the form or the call. Whether intake reached them, whether a consult was held, whether they signed: all of that happens in your intake process, months later, where the account never looks.',
      stages: [
        { label: 'Calls and forms', value: 140 },
        { label: 'Reached by intake', value: 96 },
        { label: 'Consult booked', value: 44 },
        { label: 'Consult held', value: 33 },
        { label: 'Signed', value: 10 },
      ],
      spend: 9000,
      paidNoun: 'signed cases',
    },
    search: {
      query: 'car accident lawyer near me',
      business: 'Example Law',
      ad: {
        url: 'examplelaw.com',
        headline: 'Car Accident Lawyer | Example Law',
        body: 'Talk to an attorney today. Free case review, by phone or in person.',
        extras: ['Call now', 'Free case review'],
      },
    },
    worksWith: worksWith.legal,
    dashboardNoun: 'signed cases',
    closingHeading: 'Start with a free competitive analysis',
    closingBody:
      "See who's getting the clients you should be getting and where you're losing them. It takes about a minute and is built from public data. On a thirty-minute call I go through the fixes worth making.",
  },

  'home-services': {
    slug: 'home-services',
    title: 'Home services marketing that tracks paid jobs, not calls',
    description:
      'Paid advertising for home services companies, connected to booked and paid jobs rather than calls. Flat fee. Free competitive analysis.',
    eyebrow: 'For home services',
    headline: 'Your ads are measured in calls. Your business is measured in jobs that get paid.',
    subhead:
      'Most home services accounts optimize toward calls and form fills, and neither one tells you whether the estimate turned into a job or whether the job was worth the drive. I connect the spend to booked and paid jobs, then rebuild the campaigns around it.',
    breaksHeading: 'What breaks in home services attribution',
    breaks: [
      {
        heading: 'A call is counted whether or not it was a job.',
        body: 'Existing customers, vendors, wrong numbers and price shoppers all count as conversions in the account.',
      },
      {
        heading: 'A $150 repair and a $15,000 install count as the same lead.',
        body: 'Until the bidding knows what each kind of job is worth, it chases whichever is cheapest to get.',
      },
      {
        heading: 'The estimate happens offline.',
        body: 'Someone drives out, quotes the job, and the customer decides a week later, but the ad account never hears how it ended.',
      },
      {
        heading: 'Missed calls disappear.',
        body: 'A call that rings out after hours still cost you the click, and the caller usually phones the next company on the list.',
      },
    ],
    trail: {
      systems: [
        { system: 'Ad account', record: 'Click on "AC repair near me"', knows: 'Knows which ad, but not who clicked.', when: 'Day 0' },
        { system: 'Phone system', record: 'Call, 4 minutes', knows: 'Knows a phone number, but not which ad.', when: 'Day 0' },
        { system: 'Job software', record: 'Estimate, then job booked', knows: 'Knows a name, but not the ad.', when: 'Week 1' },
        { system: 'Invoicing', record: '$4,200 paid', knows: 'Knows the amount, but not where it came from.', when: 'Week 3' },
      ],
      result: '$4,200 paid',
      source: 'Google Ads',
    },
    methodHeading: 'How I work in a home services account',
    method: [
      'Establish what a job is worth by type of work, not on average.',
      'Connect the booked and paid job back to its source using call tracking and your job software.',
      'Rebuild the campaigns around paid jobs, so the same budget reaches different callers.',
      "Report on what actually happened, including what I can't attribute yet.",
    ],
    funnel: {
      heading: 'The account counts the call. You count the paid job.',
      lead: "Google stops at the call or the form. Whether someone answered, whether the estimate happened, whether the job was booked and paid: all of that happens in your office and your trucks, where the account can't see.",
      stages: [
        { label: 'Calls and forms', value: 120 },
        { label: 'Answered', value: 96 },
        { label: 'Estimate given', value: 60 },
        { label: 'Job booked', value: 38 },
        { label: 'Paid', value: 34 },
      ],
      spend: 6000,
      paidNoun: 'paid jobs',
    },
    search: {
      query: 'ac repair near me',
      business: 'Example Home Co.',
      ad: {
        url: 'examplehomeco.com',
        headline: 'Same-Day AC Repair | Example Home Co.',
        body: 'Licensed technicians and upfront pricing. Call now or book online.',
        extras: ['Call now', 'Book online'],
      },
    },
    worksWith: worksWith.homeServices,
    dashboardNoun: 'booked jobs',
    closingHeading: 'Start with a free competitive analysis',
    closingBody:
      "See who's getting the calls you should be getting and where you're losing them. It takes about a minute and is built from public data. On a thirty-minute call I go through the fixes worth making.",
  },

  'custom-retail': {
    slug: 'custom-retail',
    title: 'Custom retail marketing that tracks paid orders, not bookings',
    description:
      'Paid advertising for custom and appointment-based retail, connected to paid orders rather than bookings. Flat fee. Free competitive analysis.',
    eyebrow: 'For custom and appointment retail',
    headline: 'Your ads are measured in bookings. Your shop is measured in orders that get paid.',
    subhead:
      'When the sale happens at an appointment and the money arrives weeks later, the ad account sees the booking and nothing after it. I connect the spend to the orders customers actually paid for, then rebuild the campaigns around it.',
    breaksHeading: 'What breaks in custom retail attribution',
    breaks: [
      {
        heading: 'The appointment is counted, the order is not.',
        body: "A booking that never shows, or shows and doesn't buy, looks the same in the account as your best customer.",
      },
      {
        heading: 'The money arrives weeks after the click.',
        body: "There's a deposit at the fitting and the balance at pickup, and by then the ad platform stopped looking weeks ago.",
      },
      {
        heading: 'One customer and a wedding party of eight count as the same lead.',
        body: 'Until the bidding knows what an order is worth, it treats them identically.',
      },
      {
        heading: 'Returning customers get credited to ads.',
        body: 'Someone who has bought from you for years searches your name, clicks the ad, and the account calls it a new customer.',
      },
    ],
    trail: {
      systems: [
        { system: 'Ad account', record: 'Click on "custom suit"', knows: 'Knows which ad, but not who clicked.', when: 'Day 0' },
        { system: 'Booking system', record: 'Fitting booked', knows: 'Knows a name, but not which ad.', when: 'Day 0' },
        { system: 'The shop', record: 'Fitting, order placed', knows: 'Knows the order, but not the ad.', when: 'Week 1' },
        { system: 'Point of sale', record: '$1,900 paid at pickup', knows: 'Knows the amount, but not where it came from.', when: 'Week 8' },
      ],
      result: '$1,900 paid',
      source: 'Google Ads',
    },
    methodHeading: 'How I work in a custom retail account',
    method: [
      'Establish what an order is worth by type of customer, not on average.',
      'Connect the paid order back to its source using your booking system and your point of sale.',
      'Rebuild the campaigns around paid orders, so the same budget reaches different customers.',
      "Report on what actually happened, including what I can't attribute yet.",
    ],
    funnel: {
      heading: 'The account counts the booking. The shop counts the paid order.',
      lead: "Google stops at the booking. Whether they showed up, whether they ordered, whether the balance was paid at pickup: all of that happens in your shop, weeks later, where the account can't see.",
      stages: [
        { label: 'Appointments booked', value: 80 },
        { label: 'Showed up', value: 62 },
        { label: 'Ordered', value: 41 },
        { label: 'Paid in full', value: 38 },
      ],
      spend: 6000,
      paidNoun: 'paid orders',
    },
    search: {
      query: 'custom suit near me',
      business: 'Example Tailoring',
      ad: {
        url: 'exampletailoring.com',
        headline: 'Custom Suits, Made to Measure | Example Tailoring',
        body: 'Wedding and event suits made to your measurements. Book a fitting.',
        extras: ['Book a fitting', 'Get directions'],
      },
    },
    worksWith: worksWith.retail,
    dashboardNoun: 'orders',
    closingHeading: 'Start with a free competitive analysis',
    closingBody:
      "See who's getting the customers you should be getting and where you're losing them. It takes about a minute and is built from public data. On a thirty-minute call I go through the fixes worth making.",
  },
};
