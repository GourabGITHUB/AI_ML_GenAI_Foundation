import React, { useState, useEffect, useRef } from 'react';
import {
  Bookmark,
  Copy,
  Check,
  ChevronDown,
  ChevronUp,
  Info,
  AlertTriangle,
  Lightbulb,
  Binary,
  Share2,
  FileText,
  Sparkles,
  Link2
} from 'lucide-react';
import {
  DocumentSection,
  ContentNode,
  ReaderSettings,
  Highlight,
  Bookmark as BookmarkType,
  ConceptDefinition
} from '../types';
import { DOCUMENT_METADATA } from '../data/documentData';
import { KEY_CONCEPTS } from '../data/concepts';

interface DocumentViewerProps {
  sections: DocumentSection[];
  settings: ReaderSettings;
  activeSectionId: string;
  onSectionIntersect: (sectionId: string) => void;
  bookmarks: BookmarkType[];
  onToggleBookmark: (sectionId: string, sectionTitle: string) => void;
  highlights: Highlight[];
  onTextSelected: (
    selectedText: string,
    position: { x: number; y: number },
    sectionId: string,
    sectionTitle: string
  ) => void;
  onOpenConcept: (concept: ConceptDefinition, position: { x: number; y: number }) => void;
  searchMatchToScroll?: { sectionId: string; matchText: string } | null;
}

export const DocumentViewer: React.FC<DocumentViewerProps> = ({
  sections,
  settings,
  activeSectionId,
  onSectionIntersect,
  bookmarks,
  onToggleBookmark,
  highlights,
  onTextSelected,
  onOpenConcept,
  searchMatchToScroll
}) => {
  const [copiedCodeId, setCopiedCodeId] = useState<string | null>(null);
  const [copiedSectionId, setCopiedSectionId] = useState<string | null>(null);
  const [collapsedQAs, setCollapsedQAs] = useState<Record<string, boolean>>({});
  const containerRef = useRef<HTMLDivElement>(null);

  // Setup IntersectionObserver for active section tracking
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            onSectionIntersect(entry.target.id);
          }
        });
      },
      {
        rootMargin: '-20% 0px -70% 0px',
        threshold: 0
      }
    );

    sections.forEach((sec) => {
      const el = document.getElementById(sec.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [sections, onSectionIntersect]);

  // Handle Mouse Selection for Floating Toolbar
  const handleMouseUp = (sectionId: string, sectionTitle: string) => {
    const selection = window.getSelection();
    if (!selection || selection.isCollapsed) return;

    const selectedText = selection.toString().trim();
    if (selectedText.length < 3) return;

    const range = selection.getRangeAt(0);
    const rect = range.getBoundingClientRect();

    onTextSelected(
      selectedText,
      {
        x: rect.left + rect.width / 2,
        y: rect.top
      },
      sectionId,
      sectionTitle
    );
  };

  const copyToClipboard = (text: string, id: string, type: 'code' | 'section') => {
    navigator.clipboard.writeText(text);
    if (type === 'code') {
      setCopiedCodeId(id);
      setTimeout(() => setCopiedCodeId(null), 1500);
    } else {
      setCopiedSectionId(id);
      setTimeout(() => setCopiedSectionId(null), 1500);
    }
  };

  const toggleQA = (qaId: string) => {
    setCollapsedQAs((prev) => ({ ...prev, [qaId]: !prev[qaId] }));
  };

  const isBookmarked = (secId: string) => bookmarks.some((b) => b.sectionId === secId);

  // Helper to render text with clickable concept keywords
  const renderTextWithConcepts = (text: string) => {
    if (!text) return null;

    // Check if text matches any concept terms
    let elements: (string | React.ReactNode)[] = [text];

    KEY_CONCEPTS.forEach((concept) => {
      const newElements: (string | React.ReactNode)[] = [];

      elements.forEach((el) => {
        if (typeof el !== 'string') {
          newElements.push(el);
          return;
        }

        const regex = new RegExp(`\\b(${concept.term})\\b`, 'gi');
        const parts = el.split(regex);

        if (parts.length > 1) {
          parts.forEach((part, i) => {
            if (part.toLowerCase() === concept.term.toLowerCase()) {
              newElements.push(
                <span
                  key={`${concept.id}-${i}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    const rect = e.currentTarget.getBoundingClientRect();
                    onOpenConcept(concept, { x: rect.left + rect.width / 2, y: rect.top });
                  }}
                  className="cursor-pointer border-b border-dashed border-accent-color text-accent-color font-medium hover:bg-accent-color/10 px-0.5 rounded transition-colors inline"
                  title={`Concept: ${concept.term} (Click for quick summary)`}
                >
                  {part}
                </span>
              );
            } else if (part) {
              newElements.push(part);
            }
          });
        } else {
          newElements.push(el);
        }
      });

      elements = newElements;
    });

    return elements;
  };

  // Font family class mapping
  const fontFamilyClass =
    settings.fontFamily === 'serif'
      ? 'font-serif'
      : settings.fontFamily === 'mono'
      ? 'font-mono'
      : settings.fontFamily === 'dyslexic'
      ? 'font-sans tracking-wide leading-loose'
      : 'font-sans';

  return (
    <main
      ref={containerRef}
      className={`w-full mx-auto px-4 sm:px-6 py-8 md:py-12 transition-all duration-200 ${fontFamilyClass}`}
      style={{
        maxWidth: `${settings.contentWidth}px`,
        fontSize: `${settings.fontSize}px`,
        lineHeight: settings.lineHeight,
        textAlign: settings.justifyText ? 'justify' : 'left'
      }}
    >
      {/* Editorial Title Banner */}
      <header className="mb-12 pb-8 border-b-2 border-line-color space-y-4">
        <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-wider text-accent-color">
          <span className="px-2.5 py-1 rounded-full bg-accent-color/15 border border-accent-color/30">
            Official Study Document
          </span>
          <span className="text-sub-text">•</span>
          <span className="text-sub-text">{DOCUMENT_METADATA.sourceDoc}</span>
          <span className="text-sub-text">•</span>
          <span className="text-sub-text">{DOCUMENT_METADATA.lastUpdated}</span>
        </div>

        <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-main-text leading-tight">
          {DOCUMENT_METADATA.title}
        </h1>

        <p className="text-base sm:text-lg text-sub-text font-medium italic">
          {DOCUMENT_METADATA.subtitle}
        </p>

        <div className="p-4 rounded-xl border border-line-color bg-input-bg text-xs space-y-2 text-sub-text">
          <div className="flex items-center gap-2 font-bold text-main-text">
            <Sparkles className="w-4 h-4 text-accent-color" />
            <span>Document Provenance & Integrity</span>
          </div>
          <p className="leading-relaxed">{DOCUMENT_METADATA.stats}</p>
          <div className="flex flex-wrap gap-4 pt-1 font-mono text-[11px] text-main-text">
            <span>⏱ ~{DOCUMENT_METADATA.estimatedReadingTimeMinutes} min read</span>
            <span>📚 {DOCUMENT_METADATA.totalSections} Sections</span>
            <span>❓ {DOCUMENT_METADATA.totalQAs} Q&A Pairs</span>
          </div>
        </div>
      </header>

      {/* Main Document Sections Loop */}
      <div className="space-y-16">
        {sections.map((section) => {
          const bookmarked = isBookmarked(section.id);

          return (
            <section
              key={section.id}
              id={section.id}
              onMouseUp={() =>
                handleMouseUp(
                  section.id,
                  `${section.number ? section.number + '. ' : ''}${section.title}`
                )
              }
              className="scroll-mt-20 space-y-6 group/section"
            >
              {/* Section Heading */}
              <div className="flex items-start justify-between gap-4 border-b border-line-color pb-3">
                <div className="flex items-center gap-2 min-w-0">
                  {section.number && (
                    <span className="text-accent-color font-mono font-bold text-lg md:text-2xl shrink-0">
                      {section.number}.
                    </span>
                  )}
                  <h2 className="text-xl md:text-2xl font-bold text-main-text tracking-tight leading-snug">
                    {section.title}
                  </h2>
                </div>

                {/* Section Controls */}
                <div className="flex items-center gap-1 shrink-0 opacity-80 group-hover/section:opacity-100 transition-opacity">
                  <button
                    onClick={() =>
                      copyToClipboard(
                        `${window.location.origin}#${section.id}`,
                        section.id,
                        'section'
                      )
                    }
                    className="p-1.5 rounded-lg hover:bg-hover-surface text-sub-text hover:text-main-text transition-colors"
                    title="Copy direct section link"
                  >
                    {copiedSectionId === section.id ? (
                      <Check className="w-4 h-4 text-emerald-500" />
                    ) : (
                      <Link2 className="w-4 h-4" />
                    )}
                  </button>

                  <button
                    onClick={() =>
                      onToggleBookmark(
                        section.id,
                        `${section.number ? section.number + '. ' : ''}${section.title}`
                      )
                    }
                    className={`p-1.5 rounded-lg hover:bg-hover-surface transition-colors ${
                      bookmarked ? 'text-accent-color fill-accent-color' : 'text-sub-text'
                    }`}
                    title={bookmarked ? 'Remove Bookmark' : 'Bookmark Section'}
                  >
                    <Bookmark className={`w-4 h-4 ${bookmarked ? 'fill-current' : ''}`} />
                  </button>
                </div>
              </div>

              {/* Section Nodes */}
              <div className="space-y-5">
                {section.nodes.map((node) => {
                  return (
                    <React.Fragment key={node.id}>
                      {/* Paragraph */}
                      {node.type === 'paragraph' && node.text && (
                        <p className="text-main-text leading-relaxed">
                          {renderTextWithConcepts(node.text)}
                        </p>
                      )}

                      {/* Subheading */}
                      {node.type === 'subheading' && node.subheadingTitle && (
                        <h3 className="text-base md:text-lg font-bold text-main-text mt-6 mb-2 tracking-tight flex items-center gap-2">
                          <span className="w-2 h-2 rounded-full bg-accent-color inline-block" />
                          <span>{node.subheadingTitle}</span>
                        </h3>
                      )}

                      {/* Bullet List */}
                      {node.type === 'bullet_list' && node.items && (
                        <ul className="space-y-2 my-3 pl-4 list-none text-main-text">
                          {node.items.map((item, i) => (
                            <li key={i} className="flex items-start gap-2.5">
                              <span className="w-1.5 h-1.5 rounded-full bg-accent-color mt-2.5 shrink-0" />
                              <span className="leading-relaxed">{renderTextWithConcepts(item)}</span>
                            </li>
                          ))}
                        </ul>
                      )}

                      {/* Numbered List */}
                      {node.type === 'numbered_list' && node.items && (
                        <ol className="space-y-2.5 my-3 pl-2 text-main-text font-medium">
                          {node.items.map((item, i) => (
                            <li key={i} className="flex items-start gap-3">
                              <span className="px-2 py-0.5 text-xs font-mono font-bold rounded bg-accent-color/15 text-accent-color shrink-0 mt-0.5">
                                {i + 1}
                              </span>
                              <span className="leading-relaxed font-normal">
                                {renderTextWithConcepts(item)}
                              </span>
                            </li>
                          ))}
                        </ol>
                      )}

                      {/* Table or Line Map Table */}
                      {(node.type === 'table' || node.type === 'line_map_table') &&
                        node.tableData && (
                          <div className="my-6 overflow-x-auto rounded-xl border border-line-color shadow-xs bg-primary-surface">
                            <table className="w-full text-left text-xs md:text-sm border-collapse">
                              <thead>
                                <tr className="bg-input-bg border-b border-line-color text-main-text font-bold">
                                  {node.tableData.headers.map((h, i) => (
                                    <th key={i} className="p-3 md:p-4 tracking-wider uppercase text-[11px] text-sub-text">
                                      {h}
                                    </th>
                                  ))}
                                </tr>
                              </thead>
                              <tbody className="divide-y divide-line-color">
                                {node.tableData.rows.map((row, rIdx) => (
                                  <tr
                                    key={rIdx}
                                    className="hover:bg-hover-surface/50 transition-colors"
                                  >
                                    {row.map((cell, cIdx) => (
                                      <td key={cIdx} className="p-3 md:p-4 text-main-text leading-normal align-top">
                                        {typeof cell === 'string'
                                          ? renderTextWithConcepts(cell)
                                          : cell.text}
                                      </td>
                                    ))}
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        )}

                      {/* Code Block */}
                      {node.type === 'code_block' && node.code && (
                        <div className="my-6 rounded-xl border border-line-color bg-[#0D1117] text-slate-100 overflow-hidden shadow-md font-mono text-xs md:text-sm">
                          <div className="flex items-center justify-between px-4 py-2 border-b border-slate-800 bg-[#161B22] text-slate-400 text-xs">
                            <span className="font-semibold uppercase tracking-wider">
                              {node.language || 'python'}
                            </span>
                            <button
                              onClick={() => copyToClipboard(node.code!, node.id, 'code')}
                              className="flex items-center gap-1.5 px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 transition-colors text-[11px]"
                            >
                              {copiedCodeId === node.id ? (
                                <>
                                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                                  <span>Copied!</span>
                                </>
                              ) : (
                                <>
                                  <Copy className="w-3.5 h-3.5" />
                                  <span>Copy Code</span>
                                </>
                              )}
                            </button>
                          </div>
                          <pre className="p-4 overflow-x-auto leading-relaxed">
                            <code>{node.code}</code>
                          </pre>
                        </div>
                      )}

                      {/* Math Formula */}
                      {node.type === 'math_formula' && node.text && (
                        <div className="my-6 p-4 md:p-6 rounded-xl border border-accent-color/30 bg-accent-color/5 text-center font-serif font-bold text-lg md:text-xl text-main-text shadow-xs">
                          <span className="tracking-widest leading-loose">{node.text}</span>
                        </div>
                      )}

                      {/* Callout */}
                      {node.type === 'callout' && node.text && (
                        <div
                          className={`my-5 p-4 rounded-xl border flex items-start gap-3 shadow-xs ${
                            node.calloutType === 'warning'
                              ? 'border-amber-500/40 bg-amber-500/10 text-main-text'
                              : node.calloutType === 'insight'
                              ? 'border-emerald-500/40 bg-emerald-500/10 text-main-text'
                              : node.calloutType === 'formula'
                              ? 'border-purple-500/40 bg-purple-500/10 text-main-text font-serif'
                              : 'border-accent-color/40 bg-accent-color/10 text-main-text'
                          }`}
                        >
                          <div className="shrink-0 mt-0.5">
                            {node.calloutType === 'warning' ? (
                              <AlertTriangle className="w-5 h-5 text-amber-500" />
                            ) : node.calloutType === 'insight' ? (
                              <Lightbulb className="w-5 h-5 text-emerald-500" />
                            ) : node.calloutType === 'formula' ? (
                              <Binary className="w-5 h-5 text-purple-500" />
                            ) : (
                              <Info className="w-5 h-5 text-accent-color" />
                            )}
                          </div>
                          <div className="text-xs md:text-sm leading-relaxed font-medium">
                            {renderTextWithConcepts(node.text)}
                          </div>
                        </div>
                      )}

                      {/* Q&A Pair */}
                      {node.type === 'qa_pair' && node.qa && (
                        <div className="my-3 rounded-xl border border-line-color bg-input-bg overflow-hidden transition-all">
                          <div
                            onClick={() => toggleQA(node.id)}
                            className="p-4 flex items-start justify-between gap-3 cursor-pointer hover:bg-hover-surface transition-colors"
                          >
                            <div className="flex items-start gap-3">
                              <span className="px-2 py-0.5 text-xs font-bold rounded bg-accent-color text-white shrink-0 mt-0.5">
                                Q
                              </span>
                              <h4 className="font-bold text-main-text text-sm md:text-base leading-snug">
                                {node.qa.question}
                              </h4>
                            </div>
                            <button className="text-sub-text shrink-0">
                              {collapsedQAs[node.id] ? (
                                <ChevronDown className="w-4 h-4" />
                              ) : (
                                <ChevronUp className="w-4 h-4" />
                              )}
                            </button>
                          </div>

                          {!collapsedQAs[node.id] && (
                            <div className="p-4 pt-0 border-t border-line-color/50 bg-primary-surface text-xs md:text-sm leading-relaxed text-sub-text space-y-2">
                              <div className="flex items-start gap-3 pt-3">
                                <span className="px-2 py-0.5 text-xs font-bold rounded bg-emerald-500 text-white shrink-0 mt-0.5">
                                  A
                                </span>
                                <div className="text-main-text font-medium leading-relaxed">
                                  {renderTextWithConcepts(node.qa.answer)}
                                </div>
                              </div>
                            </div>
                          )}
                        </div>
                      )}
                    </React.Fragment>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>

      {/* Footer Closing Credits */}
      <footer className="mt-20 pt-8 border-t-2 border-line-color text-center text-xs text-sub-text space-y-2">
        <p className="font-semibold text-main-text">
          AI / ML / Deep Learning / GenAI Foundations Reader
        </p>
        <p>100% Faithful Retention • Interactive Study & Revision System</p>
      </footer>
    </main>
  );
};
