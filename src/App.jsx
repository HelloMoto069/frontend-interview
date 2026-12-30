import React, { useEffect, useMemo, useState } from 'react';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import SearchBar from './components/SearchBar.jsx';
import AnswerPanel from './components/AnswerPanel.jsx';
import { useTheme } from './hooks/useTheme.js';
import { SECTIONS, DATA } from './data/index.js';

// Difficulty helper: default unlabeled questions to "Medium".
export function getDifficulty(item) {
  const raw = (item && item.difficulty) ? String(item.difficulty).trim() : '';
  if (raw.toLowerCase() === 'easy') return 'Easy';
  if (raw.toLowerCase() === 'hard') return 'Hard';
  return 'Medium';
}

const DIFF_OPTIONS = ['All', 'Easy', 'Medium', 'Hard'];

export default function App() {
  const { theme, toggle } = useTheme();
  const [screen, setScreen] = useState('home'); // 'home' | 'section'
  const [activeSection, setActiveSection] = useState(null); // section key
  const [homeQuery, setHomeQuery] = useState('');
  const [sectionQuery, setSectionQuery] = useState('');
  const [difficultyFilter, setDifficultyFilter] = useState('All');
  const [selectedKey, setSelectedKey] = useState(null); // question key inside section

  // When global search has text, hide section grid and show results.
  const globalResults = useMemo(() => {
    const q = homeQuery.trim().toLowerCase();
    if (!q) return [];
    const out = [];
    SECTIONS.forEach((sec) => {
      (DATA[sec.key] || []).forEach((item) => {
        const hay = (item.question || '').toLowerCase();
        if (hay.includes(q)) out.push({ section: sec, item });
      });
    });
    return out.sort((a, b) => a.item.question.localeCompare(b.item.question));
  }, [homeQuery]);

  const sectionItems = useMemo(() => {
    if (!activeSection) return [];
    let list = (DATA[activeSection] || []).slice();
    if (difficultyFilter !== 'All') {
      list = list.filter((it) => getDifficulty(it) === difficultyFilter);
    }
    const q = sectionQuery.trim().toLowerCase();
    if (!q) return list;
    return list.filter((it) => {
      const hay = (it.question || '').toLowerCase();
      return hay.includes(q);
    });
  }, [activeSection, sectionQuery, difficultyFilter]);

  const activeSectionMeta = SECTIONS.find((s) => s.key === activeSection);

  function openSection(key) {
    setActiveSection(key);
    setScreen('section');
    setSelectedKey(null);
    setSectionQuery('');
    setDifficultyFilter('All');
    window.scrollTo({ top: 0 });
  }
  function goHome() {
    setScreen('home');
    setActiveSection(null);
    setSelectedKey(null);
    setSectionQuery('');
    setDifficultyFilter('All');
    window.scrollTo({ top: 0 });
  }

  // Keep selectedKey valid (filtered list may remove it).
  useEffect(() => {
    if (!activeSection) return;
    if (!selectedKey) return;
    const stillVisible = sectionItems.some((it) => it.question === selectedKey);
    if (!stillVisible) setSelectedKey(null);
  }, [sectionItems, selectedKey, activeSection]);

  // Open from global search: jump into that section with the question preselected.
  function openResult(sectionKey, questionTitle) {
    setActiveSection(sectionKey);
    setScreen('section');
    setSectionQuery('');
    setDifficultyFilter('All');
    setSelectedKey(questionTitle);
    setHomeQuery('');
    window.scrollTo({ top: 0 });
  }

  return (
    <div className="app">
      <Header
        title={screen === 'home' ? 'Interview QnA' : activeSectionMeta?.label || 'Section'}
        showBack={screen === 'section'}
        onBack={goHome}
        theme={theme}
        onToggleTheme={toggle}
      />

      <main className="main">
        {screen === 'home' ? (
          <HomeView
            homeQuery={homeQuery}
            setHomeQuery={setHomeQuery}
            globalResults={globalResults}
            onOpenSection={openSection}
            onOpenResult={openResult}
          />
        ) : (
          <SectionView
            section={activeSectionMeta}
            items={sectionItems}
            query={sectionQuery}
            setQuery={setSectionQuery}
            difficultyFilter={difficultyFilter}
            setDifficultyFilter={setDifficultyFilter}
            selectedKey={selectedKey}
            setSelectedKey={setSelectedKey}
          />
        )}
      </main>

      <Footer theme={theme} />
    </div>
  );
}

/* --------------- Home --------------- */
function HomeView({ homeQuery, setHomeQuery, globalResults, onOpenSection, onOpenResult }) {
  return (
    <div className="screen">
      <div className="screen-top">
        <div className="container">
          <div className="home-intro">
            <span className="label">Pick a section or search across everything</span>
          </div>
          <SearchBar
            value={homeQuery}
            onChange={setHomeQuery}
            placeholder="Search across React, JS, TS, HR, Projects..."
          />
          {homeQuery && (
            <div className="row-between" style={{ marginTop: 10 }}>
              <span className="muted" style={{ fontSize: 13 }}>
                {globalResults.length} result{globalResults.length !== 1 ? 's' : ''}
              </span>
            </div>
          )}
        </div>
      </div>

      <div className="screen-body">
        <div className="container">
          {homeQuery ? (
            globalResults.length === 0 ? (
              <div className="empty">No match. Try different keywords.</div>
            ) : (
              <GroupedResults results={globalResults} onOpenResult={onOpenResult} />
            )
          ) : (
            <div className="section-grid">
              {SECTIONS.map((s) => (
                <button
                  key={s.key}
                  className="section-card"
                  onClick={() => onOpenSection(s.key)}
                >
                  <span className="ic" aria-hidden>{s.icon}</span>
                  <span style={{ flex: 1 }}>
                    <span className="title">{s.label}</span>
                    <span className="sub" style={{ display: 'block' }}>{s.sub}</span>
                  </span>
                  <span className="count">{(DATA[s.key] || []).length}</span>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function GroupedResults({ results, onOpenResult }) {
  // group by section, preserving order from SECTIONS
  const grouped = useMemo(() => {
    const byKey = new Map();
    results.forEach((r) => {
      if (!byKey.has(r.section.key)) byKey.set(r.section.key, { section: r.section, items: [] });
      byKey.get(r.section.key).items.push(r.item);
    });
    return SECTIONS.filter((s) => byKey.has(s.key)).map((s) => byKey.get(s.key));
  }, [results]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      {grouped.map((g) => (
        <div key={g.section.key}>
          <div className="row-between" style={{ marginBottom: 8 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span style={{ fontSize: 18 }} aria-hidden>{g.section.icon}</span>
              <strong>{g.section.label}</strong>
            </div>
            <span className="muted" style={{ fontSize: 12 }}>{g.items.length}</span>
          </div>
          <div className="result-list">
            {g.items.map((it) => (
              <button
                key={it.question}
                className="pill"
                onClick={() => onOpenResult(g.section.key, it.question)}
              >
                <span>{it.question}</span>
                <span className="tag">Open</span>
              </button>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

/* --------------- Section --------------- */
function SectionView({ section, items, query, setQuery, difficultyFilter, setDifficultyFilter, selectedKey, setSelectedKey }) {
  const [isDesktop, setIsDesktop] = useState(
    typeof window !== 'undefined' && window.matchMedia('(min-width: 900px)').matches
  );
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(min-width: 900px)');
    const onChange = () => setIsDesktop(mq.matches);
    mq.addEventListener?.('change', onChange);
    return () => mq.removeEventListener?.('change', onChange);
  }, []);

  if (!section) return null;
  const selectedItem = items.find((it) => it.question === selectedKey) || null;

  function togglePill(q) {
    setSelectedKey((prev) => (prev === q ? null : q));
  }

  const hasSelection = isDesktop && !!selectedItem;

  return (
    <div className="screen">
      <div className="screen-top">
        <div className="container">
          <div className="section-tools">
            <div style={{ flex: 1, minWidth: 200 }}>
              <SearchBar
                value={query}
                onChange={setQuery}
                placeholder={`Search in ${section.label}...`}
              />
            </div>
            <select
              className="diff-filter"
              value={difficultyFilter}
              onChange={(e) => setDifficultyFilter(e.target.value)}
              aria-label="Filter by difficulty"
            >
              {DIFF_OPTIONS.map((d) => (
                <option key={d} value={d}>{d}</option>
              ))}
            </select>
            <span className="count">{items.length} questions</span>
          </div>
        </div>
      </div>

      <div className={`screen-body ${hasSelection ? 'split' : ''}`}>
        <div className="container section-container">
          <div className={`section-layout ${hasSelection ? 'has-selection' : ''}`}>
            <div className="pill-col">
              <div className="pill-grid">
                {items.length === 0 && (
                  <div className="empty" style={{ width: '100%' }}>Nothing matches your search in this section.</div>
                )}
                {items.map((it) => {
                  const isOpen = selectedKey === it.question;
                  const diff = getDifficulty(it);
                  const diffClass = `diff-${diff.toLowerCase()}`;
                  return (
                    <React.Fragment key={it.question}>
                      <button
                        className={`pill ${diffClass} ${isOpen ? 'active' : ''}`}
                        onClick={() => togglePill(it.question)}
                        aria-pressed={isOpen}
                      >
                        <span style={{ flex: 1, minWidth: 0 }}>{it.question}</span>
                        {isDesktop && isOpen && <span aria-hidden style={{ marginLeft: 8 }}>→</span>}
                      </button>
                      {/* Mobile inline expansion */}
                      {!isDesktop && isOpen && (
                        <div style={{ width: '100%' }}>
                          <AnswerPanel item={it} categoryLabel={section.label} />
                        </div>
                      )}
                    </React.Fragment>
                  );
                })}
              </div>
            </div>

            {isDesktop && (
              <aside className="right-panel">
                <AnswerPanel item={selectedItem} categoryLabel={section.label} />
              </aside>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
