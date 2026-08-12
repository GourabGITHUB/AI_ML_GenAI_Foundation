import React, { useState } from 'react';
import { X, Search, ChevronRight, ChevronDown, Bookmark, CheckCircle2, BookOpen } from 'lucide-react';
import { DocumentSection, Bookmark as BookmarkType } from '../types';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  sections: DocumentSection[];
  activeSectionId: string;
  onSelectSection: (sectionId: string) => void;
  bookmarks: BookmarkType[];
  readingProgress: number;
}

export const Sidebar: React.FC<SidebarProps> = ({
  isOpen,
  onClose,
  sections,
  activeSectionId,
  onSelectSection,
  bookmarks,
  readingProgress
}) => {
  const [searchFilter, setSearchFilter] = useState('');
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({
    'sec-0': true,
    'sec-2': true,
    'sec-4': true,
    'sec-7': true,
    'sec-8': true,
    'sec-10': true,
    'sec-12': true,
    'sec-13': true,
    'sec-15': true
  });

  const toggleExpand = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setExpandedSections((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const filteredSections = sections.filter((sec) => {
    if (!searchFilter.trim()) return true;
    const query = searchFilter.toLowerCase();
    return (
      sec.title.toLowerCase().includes(query) ||
      (sec.number && sec.number.includes(query)) ||
      sec.nodes.some(
        (n) =>
          n.text?.toLowerCase().includes(query) ||
          n.items?.some((i) => i.toLowerCase().includes(query))
      )
    );
  });

  const isBookmarked = (secId: string) => bookmarks.some((b) => b.sectionId === secId);

  return (
    <>
      {/* Mobile overlay backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 backdrop-blur-xs md:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar container */}
      <aside
        className={`fixed top-14 bottom-0 left-0 z-40 w-80 max-w-[85vw] border-r border-line-color bg-primary-surface transition-transform duration-300 ease-in-out flex flex-col ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Header with Search */}
        <div className="p-4 border-b border-line-color space-y-3 shrink-0">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-accent-color" />
              <h2 className="text-xs font-bold uppercase tracking-wider text-sub-text">
                Document Outline
              </h2>
            </div>
            <button
              onClick={onClose}
              className="p-1 rounded-md hover:bg-hover-surface text-sub-text hover:text-main-text"
              aria-label="Close outline"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="relative">
            <Search className="w-3.5 h-3.5 absolute left-3 top-2.5 text-sub-text" />
            <input
              type="text"
              placeholder="Filter outline..."
              value={searchFilter}
              onChange={(e) => setSearchFilter(e.target.value)}
              className="w-full pl-8 pr-3 py-1.5 text-xs rounded-lg border border-line-color bg-input-bg text-main-text placeholder:text-sub-text focus:outline-none focus:border-accent-color transition-colors"
            />
            {searchFilter && (
              <button
                onClick={() => setSearchFilter('')}
                className="absolute right-2 top-2 text-xs text-sub-text hover:text-main-text"
              >
                Clear
              </button>
            )}
          </div>

          {/* Reading stats */}
          <div className="flex items-center justify-between text-xs text-sub-text pt-1">
            <span>Overall Progress</span>
            <span className="font-semibold text-main-text">{Math.round(readingProgress)}%</span>
          </div>
        </div>

        {/* Sections list */}
        <div className="flex-1 overflow-y-auto p-2 space-y-1">
          {filteredSections.length === 0 ? (
            <div className="p-4 text-center text-xs text-sub-text">
              No sections match "{searchFilter}"
            </div>
          ) : (
            filteredSections.map((sec) => {
              const isActive = activeSectionId === sec.id;
              const hasBookmarked = isBookmarked(sec.id);
              const isExpanded = expandedSections[sec.id] ?? false;

              return (
                <div key={sec.id} className="space-y-0.5">
                  <div
                    onClick={() => onSelectSection(sec.id)}
                    className={`group flex items-center justify-between px-3 py-2 rounded-lg text-xs cursor-pointer transition-colors ${
                      isActive
                        ? 'bg-accent-color/15 text-accent-color font-semibold border-l-2 border-accent-color'
                        : 'text-main-text hover:bg-hover-surface'
                    }`}
                  >
                    <div className="flex items-center gap-2 min-w-0 pr-1">
                      {sec.number && (
                        <span className="font-mono text-[11px] text-sub-text shrink-0 w-6">
                          {sec.number}.
                        </span>
                      )}
                      <span className="truncate leading-tight">{sec.title}</span>
                    </div>

                    <div className="flex items-center gap-1 shrink-0">
                      {hasBookmarked && (
                        <Bookmark className="w-3.5 h-3.5 fill-accent-color text-accent-color shrink-0" />
                      )}
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Footer info */}
        <div className="p-3 border-t border-line-color bg-input-bg text-[11px] text-sub-text flex items-center justify-between shrink-0">
          <span>24 Sections • 21 Q&As</span>
          <span className="flex items-center gap-1">
            <CheckCircle2 className="w-3 h-3 text-emerald-500" /> 100% Faithful
          </span>
        </div>
      </aside>
    </>
  );
};
