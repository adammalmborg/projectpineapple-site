/**
 * "Works with" lists. Only tools that Pineapple pulls from in production for
 * at least one real client today (checked against the warehouse's pull
 * records on 2026-12-17). Plain names, no logos: "works with", never
 * "integrates with" or "partner". Dentrix is described only as "practice
 * management reports" (it works from exported reports, and naming it would
 * point at one client). Add a tool here when it goes live for a client.
 */

export const WORKS_WITH_HEADING = 'Works with the tools you already use';
export const WORKS_WITH_CLOSING = 'Using something else? I add new connections as clients need them.';

export type WorksWithKey = 'general' | 'homeServices' | 'dental' | 'legal' | 'retail';

export const worksWith: Record<WorksWithKey, string[]> = {
  general: ['Google Ads', 'Meta', 'Google Business Profile', 'CallRail', 'RingCentral', 'Podium', 'HubSpot', 'Jobber', 'Square'],
  homeServices: ['Google Ads', 'Meta', 'Google Business Profile', 'Google Analytics', 'CallRail', 'RingCentral', 'Jobber'],
  dental: ['Google Ads', 'Meta', 'Google Business Profile', 'CallRail', 'Practice management reports'],
  legal: ['Google Ads', 'Meta', 'Google Business Profile', 'CallRail'],
  retail: ['Google Ads', 'Meta', 'Google Business Profile', 'Podium', 'HubSpot', 'Square'],
};
