export function useFaq(params: { page: FaqPage } | { service: string }) {
  return useFetch('/api/faq', { query: params })
}