import { oldUseCaseSlugs } from './useCases';

/** Old URLs that must keep working: they redirect to the current page. */
export const redirects: { from: string; to: string }[] = oldUseCaseSlugs.map((slug) => ({
  from: `/use-cases/${slug}`,
  to: '/use-cases/',
}));
