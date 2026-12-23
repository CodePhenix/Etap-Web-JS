export function useSiteSettings() {
  return useFetch('/api/siteSettings')
}