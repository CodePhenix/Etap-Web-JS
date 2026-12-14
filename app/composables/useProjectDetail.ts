export function useProjectDetail(slug: string) {
  return useFetch(`/api/projects/${slug}`)
}