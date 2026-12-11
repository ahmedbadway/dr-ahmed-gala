export const getImageUrl = (path) => {
  return `${import.meta.env.BASE_URL}${path}`
}

/*
 * A photo that fails to load is hidden, and the frame behind it shows instead:
 * every photo frame on the site has its own token background, so the slot
 * stays an on-brand block rather than a broken-image icon. The image stays in
 * the accessibility tree, so screen readers still get its alt text.
 */
export const handleImageError = (e) => {
  const img = e.currentTarget
  img.onerror = null
  img.style.opacity = '0'
  img.dataset.failed = 'true'
}
