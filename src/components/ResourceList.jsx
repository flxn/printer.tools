import { toolPath } from '@/utils/seo';
import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, ArrowUpDown, ArrowUpRight, ChevronDown, LayoutGrid, List, Plus, Search, Star } from 'lucide-react';
import LikeCount from './LikeCount';
import { loadLikeCounts } from '../utils/likeCounts';
import GoalBrowser from './GoalBrowser';
import ToolPreview from './ToolPreview';
import ThemeSwitch from './ThemeSwitch';
import '../styles/directory.css';

const favoritesKey = 'printerToolsFavorites';
const emptyFilters = { q: '', category: '', platform: '', price: '', saved: '' };
const prices = ['Free', 'Free tier', 'Paid'];
const priceType = price => price === 'Free' ? 'Free' : price.startsWith('Free ') ? 'Free tier' : 'Paid';

function readFavorites() {
  try {
    const ids = JSON.parse(localStorage.getItem(favoritesKey));
    return Array.isArray(ids) ? ids : [];
  } catch {
    return [];
  }
}

function ToolLink({ tool, onPreview }) {
  return (
    <a className="tool-name" href={toolPath(tool.slug)} onClick={event => onPreview(event, tool)}>
      <img src={tool.icon} alt="" width="28" height="28" loading="lazy" />
      {tool.name}
    </a>
  );
}

function ToolActions({ tool, saved, toggle, preview = false }) {
  const label = `${saved ? 'Unsave' : 'Save'} ${tool.name}`;
  return (
    <>
      <button className="save" aria-pressed={saved} aria-label={label} title={label} onClick={() => toggle(tool.id)}>
        <Star />
      </button>
      {!preview && <a className="visit" href={tool.website} aria-label={`Visit ${tool.name}`} title={`Visit ${tool.name}`}
        target="_blank" rel="noopener noreferrer">
        <ArrowUpRight />
      </a>}
    </>
  );
}

function CardGroup({ title, tools, limited, actions, onPreview, likes }) {
  const count = limited ? (title === 'Generators' ? 8 : 4) : tools.length;
  const grid = items => (
    <div className="tool-grid">
      {items.map(tool => (
        <article key={tool.id}>
          <ToolLink tool={tool} onPreview={onPreview} />
          <p>{tool.shortDescription}</p>
          <div className="facts">
            <span><span className={tool.price === 'Free' ? 'free' : ''}>{tool.price}</span>
              {' · '}{tool.platforms.join(', ')}</span>
            {likes[tool.slug] > 0 && <LikeCount count={likes[tool.slug]} />}
          </div>
          {actions(tool)}
        </article>
      ))}
    </div>
  );

  return (
    <section className="tool-group">
      <h2>{title} <span>{tools.length}</span></h2>
      {grid(tools.slice(0, count))}
      {tools.length > count && (
        <details>
          <summary>
            <span className="expand">View all {tools.length}</span>
            <span className="collapse-label">Show fewer</span>
            <ArrowRight />
          </summary>
          {grid(tools.slice(count))}
        </details>
      )}
    </section>
  );
}

const columns = { name: 'Tool', shortDescription: 'What it does', group: 'Category', platforms: 'Platform', price: 'Price' };

function ToolTable({ tools, actions, onPreview }) {
  const [sort, setSort] = useState({ key: '', direction: 1 });
  const value = tool => String(tool[sort.key]);
  const rows = sort.key ? [...tools].sort((a, b) =>
    sort.direction * value(a).localeCompare(value(b), 'en', { numeric: true, ignorePunctuation: true })
  ) : tools;

  return (
    <table aria-label="3D printing tools">
      <thead>
        <tr>
          {Object.entries(columns).map(([key, title]) => (
            <th key={key} scope="col" aria-sort={sort.key !== key ? 'none' : sort.direction === 1 ? 'ascending' : 'descending'}>
              <button onClick={() => setSort({ key, direction: sort.key === key ? -sort.direction : 1 })}>
                {title} <ArrowUpDown />
              </button>
            </th>
          ))}
          <th scope="col"><span className="sr-only">Actions</span></th>
        </tr>
      </thead>
      <tbody>
        {rows.map(tool => (
          <tr key={tool.id}>
            <td><ToolLink tool={tool} onPreview={onPreview} /></td>
            <td>{tool.shortDescription}</td>
            <td>{tool.group}</td>
            <td>{tool.platforms.join(', ')}</td>
            <td className={tool.price === 'Free' ? 'free' : ''}>{tool.price}</td>
            <td>{actions(tool)}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default function ResourceList({ resources, groups, goals, activeGoal }) {
  const [filters, setFilters] = useState(emptyFilters);
  const [table, setTable] = useState(false);
  const [favorites, setFavorites] = useState([]);
  const [likes, setLikes] = useState({});
  const [preview, setPreview] = useState(null);
  const search = useRef(null);
  const goal = goals.find(item => item.slug === activeGoal);
  const platforms = [...new Set(resources.flatMap(tool => tool.platforms))];

  useEffect(() => {
    // A preview can change a count before the initial request finishes.
    loadLikeCounts().then(counts => setLikes(current => ({ ...counts, ...current })));
  }, []);

  function updateLikes(slug, count) {
    setLikes(current => ({ ...current, [slug]: count }));
  }

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const initial = { ...emptyFilters };
    for (const key of Object.keys(initial)) initial[key] = params.get(key) || '';
    if (activeGoal || !resources.some(tool => [tool.group, tool.category].includes(initial.category))) initial.category = '';
    if (!resources.some(tool => tool.platforms.includes(initial.platform))) initial.platform = '';
    if (!prices.includes(initial.price)) initial.price = '';
    if (activeGoal || initial.saved !== '1') initial.saved = '';
    setFilters(initial);
    setTable(params.get('view') === 'table');
    const sync = () => setFavorites(readFavorites());
    sync();
    const onHistory = () => setPreview(resources.find(tool => location.pathname === toolPath(tool.slug)));
    const onKey = event => {
      if (event.key === '/' && !event.metaKey && !event.ctrlKey && !document.querySelector('dialog[open]') &&
        !event.target.matches('input:not([type="radio"]), select, textarea, [contenteditable]')) {
        event.preventDefault();
        search.current?.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    window.addEventListener('popstate', onHistory);
    window.addEventListener('storage', sync);
    window.addEventListener('pageshow', sync);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('popstate', onHistory);
      window.removeEventListener('storage', sync);
      window.removeEventListener('pageshow', sync);
    };
  }, [resources, activeGoal]);

  // Categories and saved tools always browse the whole catalog.
  function browse(changes) {
    if (!goal) return update(changes);
    const url = new URL('/', location.origin);
    if (changes.category) url.searchParams.set('category', changes.category);
    if (changes.saved) url.searchParams.set('saved', '1');
    if (table) url.searchParams.set('view', 'table');
    location.assign(url);
  }

  function update(changes, nextTable = table) {
    const next = { ...filters, ...changes };
    setFilters(next);
    setTable(nextTable);
    const url = new URL(location.href);
    for (const [key, value] of Object.entries({ ...next, view: nextTable ? 'table' : '' })) {
      if (value) url.searchParams.set(key, value);
      else url.searchParams.delete(key);
    }
    history.replaceState(history.state, '', url);
  }

  function toggle(id) {
    const next = favorites.includes(id) ? favorites.filter(item => item !== id) : [...favorites, id];
    setFavorites(next);
    try {
      localStorage.setItem(favoritesKey, JSON.stringify(next));
    } catch {
      // Saving still works for this visit if browser storage is disabled.
    }
  }

  function onPreview(event, tool) {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey ||
      !window.HTMLDialogElement?.prototype.showModal) return;
    event.preventDefault();
    history.pushState(null, '', event.currentTarget.href);
    setPreview(tool);
  }

  const actions = (tool, inPreview = false) => <ToolActions preview={inPreview} tool={tool} saved={favorites.includes(tool.id)} toggle={toggle} />;
  const { q, category, platform, price, saved } = filters;
  function matchingTools(query) {
    const words = query.toLowerCase().trim().split(/\s+/);
    return resources.filter(tool => {
      if (category && category !== tool.group && category !== tool.category) return false;
      if (saved && !favorites.includes(tool.id)) return false;
      if (platform && !tool.platforms.includes(platform)) return false;
      if (price && priceType(tool.price) !== price) return false;
      const text = [tool.name, tool.group, tool.category, tool.description, tool.shortDescription, ...tool.tags].join(' ').toLowerCase();
      return words.every(word => text.includes(word));
    });
  }
  const visible = matchingTools(q);

  function submitSearch(event) {
    event.preventDefault();
    const query = search.current.value;
    update({ q: query });
    if (event.nativeEvent.agentInvoked) {
      const results = matchingTools(query).map(({ name, slug, shortDescription, price, platforms }) => ({
        name, shortDescription, price, platforms, url: new URL(toolPath(slug), location.origin).href,
      }));
      event.nativeEvent.respondWith(Promise.resolve(results));
    }
  }

  const filtered = Object.values(filters).some(Boolean);
  const categories = category && !groups.includes(category) ? [...groups, category] : groups;
  const select = (key, label, options) => (
    <label className="directory-filter">
      <select aria-label={label} value={goal && key === 'category' ? 'goal' : filters[key]} onChange={event => key === 'category' ? browse({ category: event.target.value }) : update({ [key]: event.target.value })}>
        {goal && key === 'category' && <option value="goal" disabled>Category</option>}
        <option value="">{label}</option>
        {options.map(option => <option key={option}>{option}</option>)}
      </select>
      <ChevronDown aria-hidden="true" />
    </label>
  );

  return (
    <div className="directory">
      <header>
        <div className="directory-width mast">
          <a href="/"><img src="/logo-full.svg" alt="Printer.tools" width="166" height="21" /></a>
          <form className="search-field" role="search" onSubmit={submitSearch}
            toolname="search_printing_tools" toolautosubmit=""
            tooldescription="Search 3D printing tools and guides within the current goal and filters. Returns matching names, descriptions, prices, platforms and detail URLs.">
            <Search />
            <input ref={search} type="search" name="q" toolparamdescription="Tool name or keywords, for example Gridfinity or STL repair"
              aria-label="Search tools" placeholder={goal ? `Search these ${resources.length} tools` : `Search ${resources.length} tools and guides`}
              value={q} onChange={event => update({ q: event.target.value })} />
            <kbd>/</kbd>
          </form>
          <a className="whats-new" href="/new/">What's new</a>
          <button className="saved" aria-pressed={!!saved} onClick={() => browse({ saved: saved ? '' : '1' })}>
            <Star /> <span className="saved-label">Saved</span> <span className="saved-count">{favorites.length}</span>
          </button>
          <ThemeSwitch />
          <a className="suggest" href="mailto:printertools@flxn.de?subject=Suggest%20a%20tool"><Plus /> Suggest a tool</a>
        </div>
        <div className="directory-width toolbar">
          <nav aria-label="Filter by category">
            {['', ...categories].map(name => (
              <button key={name} aria-pressed={!goal && category === name} onClick={() => browse({ category: name })}>
                {name || 'All tools'}
              </button>
            ))}
          </nav>
          {select('category', 'All tools', categories)}
          {select('platform', 'All platforms', platforms)}
          {select('price', 'Any price', prices)}
          <div className="views" role="group" aria-label="Directory view">
            <button title="Cards" aria-label="Cards" aria-pressed={!table} onClick={() => update({}, false)}><LayoutGrid /></button>
            <button title="Table" aria-label="Table" aria-pressed={table} onClick={() => update({}, true)}><List /></button>
          </div>
        </div>
      </header>

      <div className="directory-width results">
        <GoalBrowser goals={goals} activeGoal={activeGoal} table={table} />
        {filtered ? (
          <button className="clear-filters" onClick={() => update(emptyFilters)}>
            Clear filters
          </button>
        ) : goal && <a className="clear-filters" href={table ? '/?view=table' : '/'}>Clear goal</a>}
        {!visible.length ? <h2 role="status">{saved && !favorites.length ? 'No saved tools' : 'No matching tools'}</h2> :
          table ? (
            <>
              <h2>{goal?.title || (saved ? 'Saved tools' : category || 'All tools')} <span>{visible.length}</span></h2>
              <ToolTable tools={visible} actions={actions} onPreview={onPreview} />
            </>
          ) : goal ? (
            <CardGroup likes={likes} title={goal.title} tools={visible} actions={actions} onPreview={onPreview} />
          ) : groups.map(group => {
            const tools = visible.filter(tool => tool.group === group);
            return tools.length > 0 && <CardGroup key={group} likes={likes} title={group} tools={tools} limited={!filtered}
              actions={actions} onPreview={onPreview} />;
          })}
      </div>
      {preview && <ToolPreview key={preview.slug} tool={preview} onLikeCount={updateLikes} onClose={() => history.back()}>{actions(preview, true)}</ToolPreview>}
    </div>
  );
}
