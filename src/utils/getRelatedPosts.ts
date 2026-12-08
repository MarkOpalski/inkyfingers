import type { CollectionEntry } from "astro:content";

/**
 * Related articles, as the original Field Notes build computed them:
 * rank other posts by number of shared tags, break ties by recency,
 * keep only posts that share at least one tag, return the top three.
 */
export default function getRelatedPosts(
  post: CollectionEntry<"blog">,
  posts: CollectionEntry<"blog">[],
  limit = 3
) {
  const tags = new Set(post.data.tags);
  return posts
    .filter(other => other.id !== post.id)
    .map(other => ({
      other,
      overlap: other.data.tags.filter(tag => tags.has(tag)).length,
      time: new Date(other.data.pubDatetime).getTime(),
    }))
    .filter(({ overlap }) => overlap > 0)
    .sort((a, b) => b.overlap - a.overlap || b.time - a.time)
    .slice(0, limit)
    .map(({ other }) => other);
}
