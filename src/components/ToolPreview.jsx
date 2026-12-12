import { toolPath } from '@/utils/seo';
import React, { useLayoutEffect, useRef, useState } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import LikeButton from './LikeButton';

export default function ToolPreview({ tool, onClose, onLikeCount, children }) {
  const dialog = useRef(null);
  const article = useRef(null);
  const [failed, setFailed] = useState(false);
  const url = toolPath(tool.slug);

  useLayoutEffect(() => {
    const panel = dialog.current;
    const opener = document.activeElement;
    const controller = new AbortController();
    const previousTitle = document.title;
    const canonical = document.querySelector('link[rel="canonical"]');
    const previousUrl = canonical.href;
    canonical.href = new URL(url, previousUrl).href;
    document.title = `${tool.name} | Printer.tools`;
    panel.showModal();

    // Read just the prerendered Markdown. The inert template never mounts the page's scripts or ads.
    async function loadArticle() {
      const response = await fetch(url, { signal: controller.signal });
      if (!response.ok) throw new Error('Detail page unavailable');
      const template = document.createElement('template');
      template.innerHTML = await response.text();
      const content = template.content.querySelector('[data-tool-content]');
      if (!content) throw new Error('Missing tool article');
      if (!controller.signal.aborted) {
        article.current.replaceChildren(content);
        article.current.removeAttribute('aria-busy');
      }
    }

    loadArticle().catch(() => {
      if (!controller.signal.aborted) setFailed(true);
    });
    return () => {
      controller.abort();
      panel.close();
      if (opener?.isConnected) opener.focus({ preventScroll: true });
      document.title = previousTitle;
      canonical.href = previousUrl;
    };
  }, [tool.name, url]);

  return (
    <dialog ref={dialog} className="tool-preview" aria-labelledby="preview-title"
      onCancel={event => { event.preventDefault(); onClose(); }}
      onClick={event => { if (event.target === event.currentTarget) onClose(); }}>
      <div>
        <div className="preview-heading">
          <img src={tool.icon} width="36" height="36" alt="" />
          <h2 id="preview-title">{tool.name}</h2>
          {children}
          <button autoFocus aria-label="Close preview" onClick={onClose}><X /></button>
        </div>
        <div className="preview-content">
          <div className="preview-links">
            <a className="suggest" href={tool.website} target="_blank" rel="noopener noreferrer">
              Visit website <ArrowUpRight />
            </a>
            <LikeButton resourceId={tool.slug} resourceName={tool.name} onCountChange={onLikeCount} />
            <a href={url}>Full page <ArrowUpRight /></a>
          </div>
          <p>{tool.description}</p>
          <dl>
            <div><dt>Price</dt><dd>{tool.price}</dd></div>
            <div><dt>Platform</dt><dd>{tool.platforms.join(', ')}</dd></div>
          </dl>
          {tool.screenshot && <img className="tool-screen" src={tool.screenshot} alt={`${tool.name} screenshot`} />}
          {failed ? <a href={url}>Read the full details on the tool page</a> :
            <div ref={article} className="preview-article" aria-busy="true" />}
        </div>
      </div>
    </dialog>
  );
}
