export async function loadLikeCounts() {
  try {
    const response = await fetch('/api/likes/top?limit=all');
    if (!response.ok) throw new Error('Likes unavailable');
    const { topLiked } = await response.json();
    return Object.fromEntries(topLiked.map(({ slug, count }) => [slug, count]));
  } catch {
    // Match the preview when offline or when the API is unavailable.
    try {
      return JSON.parse(localStorage.getItem('printerToolsLikes')) || {};
    } catch {
      return {};
    }
  }
}

export function likeLabel(count) {
  return `${count} ${count === 1 ? 'like' : 'likes'}`;
}

export function formatCount(count) {
  if (count >= 1000000) return (count / 1000000).toFixed(1) + 'M';
  if (count >= 1000) return (count / 1000).toFixed(1) + 'K';
  return count.toString();
}
