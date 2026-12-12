import { thumbnail } from '@/utils/thumbnail';
import React, { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown, ChevronLeft, ChevronRight } from 'lucide-react';
import '../styles/goals.css';

export default function GoalBrowser({ goals, activeGoal, table }) {
  const [expanded, setExpanded] = useState(false);
  const strip = useRef(null);
  const sheets = expanded ? 0 : Math.floor(goals.length / 4);

  // Keep the selected goal in view on direct visits and when collapsing the gallery.
  useEffect(() => {
    if (expanded) return;
    const container = strip.current;
    const selected = container.querySelector('[aria-current]');
    if (!selected) return;

    const reveal = () => {
      const left = selected.offsetLeft;
      if (left < container.scrollLeft || left + selected.offsetWidth > container.scrollLeft + container.clientWidth) {
        container.scrollTo({ left, behavior: 'instant' });
      }
    };
    reveal();
    const observer = new ResizeObserver(reveal);
    observer.observe(container);
    return () => observer.disconnect();
  }, [activeGoal, expanded]);

  function move(direction) {
    const row = strip.current;
    const end = row.scrollWidth - row.clientWidth;
    const next = row.scrollLeft + direction * row.clientWidth;
    const left = direction > 0 && row.scrollLeft >= end - 1 ? 0
      : direction < 0 && row.scrollLeft <= 1 ? end : next;
    row.scrollTo({ left });
  }

  return (
    <section className="goals" aria-labelledby="goals-heading">
      <div className="goals-heading">
        <h2 id="goals-heading">I want to…</h2>
        <button className="goals-expand" aria-expanded={expanded} aria-controls="goal-options"
          onClick={() => setExpanded(!expanded)}>
          {expanded ? 'Show fewer' : `All ${goals.length} goals`} <ChevronDown />
        </button>
        {!expanded && <>
          <button className="goals-arrow" aria-label="Previous goals" onClick={() => move(-1)}><ChevronLeft /></button>
          <button className="goals-arrow" aria-label="Next goals" onClick={() => move(1)}><ChevronRight /></button>
        </>}
      </div>
      <div ref={strip} className={expanded ? 'goal-options expanded' : 'goal-options'} id="goal-options">
        {goals.map(({ slug, href, title, color }, index) => {
          const image = `/goals/${slug}.webp`;
          const small = thumbnail(image);
          return (
            <a key={slug} href={href + (table ? '?view=table' : '')} className="goal-tile"
              style={{ '--goal-color': color }} aria-current={slug === activeGoal ? 'page' : undefined}>
              {index >= sheets * 4 &&
                <img src={image} srcSet={`${small} 1x, ${small} 2x, ${image} 3x`} loading="lazy" alt="" />}
              <span>{title}</span>
              {slug === activeGoal && <Check aria-hidden="true" />}
            </a>
          );
        })}
        {Array.from({ length: sheets }, (_, i) => (
          <img key={i} className="goal-art" alt="" src={`/goals/art/${goals[i * 4].slug}.svg`}
            style={{ '--sheet': i }} loading={i === 0 ? 'eager' : 'lazy'} fetchPriority={i === 0 ? 'high' : 'low'} />
        ))}
      </div>
    </section>
  );
}
