import React from 'react';
import { Heart } from 'lucide-react';
import { formatCount, likeLabel } from '../utils/likeCounts';

export default function LikeCount({ count, resourceSlug }) {
  const label = count > 0 ? likeLabel(count) : undefined;
  return (
    <span className="like-count" data-like-count={resourceSlug} hidden={!label}
      role="img" aria-label={label} title={label}>
      <Heart aria-hidden="true" fill="currentColor" />
      <span>{label && formatCount(count)}</span>
    </span>
  );
}
