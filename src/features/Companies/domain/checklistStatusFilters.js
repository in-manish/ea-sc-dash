/**
 * Exhibitor status view filters <-> URL (?cs_checklist=incomplete&cs_page=2 …)
 * and the API query for GET /events/:id/exhibitor/setup-checklist/companies/.
 */

export const STATUS_PAGE_SIZE = 25;

/** URL key → API param. */
export const STATUS_FILTER_KEYS = {
  cs_checklist: 'checklist',
  cs_overdue: 'overdue',
  cs_reminded: 'reminded',
  cs_last_status: 'last_status',
  cs_has_poc: 'has_poc',
  cs_role: 'role',
  cs_search: 'search',
  cs_sort: 'sort_by',
  cs_order: 'sort_order',
};

export const EMPTY_STATUS_FILTERS = Object.fromEntries(
  Object.keys(STATUS_FILTER_KEYS).map((key) => [key, ''])
);

/** Summary chip → the filters it applies (other filters are cleared). */
export const SUMMARY_CHIP_FILTERS = {
  incomplete: { cs_checklist: 'incomplete' },
  overdue: { cs_overdue: 'true' },
  never_reminded: { cs_reminded: 'no' },
  last_failed: { cs_last_status: 'error' },
  no_poc: { cs_has_poc: 'false' },
};

export const SUMMARY_CHIPS = [
  { key: 'incomplete', label: 'Incomplete' },
  { key: 'overdue', label: 'Overdue' },
  { key: 'never_reminded', label: 'Never reminded' },
  { key: 'last_failed', label: 'Last reminder failed' },
  { key: 'no_poc', label: 'No POC' },
];

export function readStatusFilters(searchParams) {
  return Object.fromEntries(
    Object.keys(STATUS_FILTER_KEYS).map((key) => [key, searchParams.get(key) || ''])
  );
}

export function readStatusPage(searchParams) {
  const page = Number(searchParams.get('cs_page'));
  return Number.isInteger(page) && page > 0 ? page : 1;
}

/** Write filters (and page) into URL params; empty values are removed. */
export function writeStatusFilters(params, filters, page = 1) {
  Object.keys(STATUS_FILTER_KEYS).forEach((key) => {
    const value = filters[key];
    if (value) params.set(key, value);
    else params.delete(key);
  });
  if (page > 1) params.set('cs_page', String(page));
  else params.delete('cs_page');
}

export function buildStatusQuery(filters, page) {
  const params = new URLSearchParams();
  Object.entries(STATUS_FILTER_KEYS).forEach(([urlKey, apiKey]) => {
    if (filters[urlKey]) params.set(apiKey, filters[urlKey]);
  });
  params.set('page', String(page));
  params.set('page_size', String(STATUS_PAGE_SIZE));
  return params.toString();
}

/** Which summary chip matches the current filters exactly, if any. */
export function activeSummaryChip(filters) {
  const set = Object.entries(filters).filter(
    ([key, value]) => value && key !== 'cs_sort' && key !== 'cs_order'
  );
  return (
    Object.entries(SUMMARY_CHIP_FILTERS).find(([, chip]) => {
      const chipKeys = Object.keys(chip);
      return (
        set.length === chipKeys.length &&
        chipKeys.every((key) => filters[key] === chip[key])
      );
    })?.[0] || null
  );
}

/** Drop every cs_* param (leaving the Exhibitor status view). */
export function clearStatusParams(params) {
  writeStatusFilters(params, EMPTY_STATUS_FILTERS, 1);
}
