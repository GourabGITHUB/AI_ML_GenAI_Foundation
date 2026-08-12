import React, { useState, useEffect, useRef } from 'react';
import { Search, X, ChevronUp, ChevronDown, BookOpen, ArrowRight } from 'lucide-react';
import { DocumentSection, SearchMatch } from '../types';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  sections: DocumentSection[];
  onSelectMatch: (sectionId: string, matchText: string) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  isOpen,
  onClose,
  sections,
  onSelectMatch
}) => {
  const [query, setQuery] = useState('');
  const [matches, setMatches] = useState<SearchMatch[]>([]);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [isOpen]);

  useEffect(() => {
    if (!query.trim() || query.length < 2) {
      setMatches([]);
      setSelectedIndex(0);
      return;
    }

    const searchTerm = query.toLowerCase();
    const results: SearchMatch[] = [];

    sections.forEach((sec) => {
      sec.nodes.forEach((node, nodeIdx) => {
        const textContent =
          node.text ||
          node.items?.join(' ') ||
          node.qa?.question + ' ' + node.qa?.answer ||
          node.code ||
          '';

        if (!textContent) return;

        const lowerText = textContent.toLowerCase();
        let startIndex = 0;
        let foundPos = lowerText.indexOf(searchTerm, startIndex);

        while (foundPos !== -1 && results.length < 150) {
          const before = textContent.slice(Math.max(0, foundPos - 40), foundPos);
          const match = textContent.slice(foundPos, foundPos + searchTerm.length);
          const after = textContent.slice(
            foundPos + searchTerm.length,
            Math.min(textContent.length, foundPos + searchTerm.length + 60)
          );

          results.push({
            id: `${sec.id}-${nodeIdx}-${foundPos}`,
            sectionId: sec.id,
            sectionTitle: `${sec.number ? sec.number + '. ' : ''}${sec.title}`,
            nodeIndex: nodeIdx,
            matchText: match,
            contextBefore: before,
            contextAfter: after
          });

          startIndex = foundPos + searchTerm.length;
          foundPos = lowerText.indexOf(searchTerm, startIndex);
        }
      });
    });

    setMatches(results);
    setSelectedIndex(0);
  }, [query, sections]);

  if (!isOpen) return null;

  const handleNextMatch = () => {
    if (matches.length === 0) return;
    const next = (selectedIndex + 1) % matches.length;
    setSelectedIndex(next);
    onSelectMatch(matches[next].sectionId, matches[next].matchText);
  };

  const handlePrevMatch = () => {
    if (matches.length === 0) return;
    const prev = (selectedIndex - 1 + matches.length) % matches.length;
    setSelectedIndex(prev);
    onSelectMatch(matches[prev].sectionId, matches[prev].matchText);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      onClose();
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      handleNextMatch();
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      handlePrevMatch();
    } else if (e.key === 'Enter' && matches[selectedIndex]) {
      e.preventDefault();
      onSelectMatch(matches[selectedIndex].sectionId, matches[selectedIndex].matchText);
      onClose();
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-150"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl rounded-2xl border border-line-color bg-primary-surface shadow-2xl overflow-hidden flex flex-col max-h-[80vh] animate-in zoom-in-95 duration-150"
        onClick={(e) => e.stopPropagation()}
        onKeyDown={handleKeyDown}
      >
        {/* Search Header Input */}
        <div className="p-4 border-b border-line-color flex items-center gap-3">
          <Search className="w-5 h-5 text-accent-color shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search all content, formulas, questions, code, line maps..."
            className="w-full text-sm bg-transparent text-main-text placeholder:text-sub-text focus:outline-none"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="p-1 rounded text-sub-text hover:text-main-text"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Results Bar */}
        <div className="px-4 py-2 bg-input-bg border-b border-line-color text-xs flex items-center justify-between text-sub-text">
          <div>
            {matches.length > 0 ? (
              <span>
                Found <strong className="text-main-text">{matches.length}</strong> occurrences
                (Showing match {selectedIndex + 1} of {matches.length})
              </span>
            ) : query.length >= 2 ? (
              <span>No matches found for "{query}"</span>
            ) : (
              <span>Type at least 2 characters to search...</span>
            )}
          </div>

          {matches.length > 0 && (
            <div className="flex items-center gap-1">
              <button
                onClick={handlePrevMatch}
                className="p-1 rounded hover:bg-hover-surface text-main-text"
                title="Previous match (Up)"
              >
                <ChevronUp className="w-4 h-4" />
              </button>
              <button
                onClick={handleNextMatch}
                className="p-1 rounded hover:bg-hover-surface text-main-text"
                title="Next match (Down)"
              >
                <ChevronDown className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>

        {/* Results List */}
        <div className="flex-1 overflow-y-auto p-3 space-y-2">
          {matches.map((m, idx) => {
            const isSelected = idx === selectedIndex;
            return (
              <div
                key={m.id}
                onClick={() => {
                  setSelectedIndex(idx);
                  onSelectMatch(m.sectionId, m.matchText);
                  onClose();
                }}
                className={`p-3 rounded-xl border text-xs cursor-pointer transition-all ${
                  isSelected
                    ? 'border-accent-color bg-accent-color/10 shadow-sm'
                    : 'border-line-color bg-primary-surface hover:bg-hover-surface'
                }`}
              >
                <div className="flex items-center justify-between mb-1 font-semibold text-accent-color">
                  <span className="flex items-center gap-1.5 truncate">
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>{m.sectionTitle}</span>
                  </span>
                  <ArrowRight className="w-3.5 h-3.5 opacity-60" />
                </div>

                <p className="text-sub-text leading-relaxed font-mono text-[11px] break-words">
                  ...{m.contextBefore}
                  <mark className="bg-yellow-300 dark:bg-yellow-500/50 text-black dark:text-white px-1 py-0.5 rounded font-bold">
                    {m.matchText}
                  </mark>
                  {m.contextAfter}...
                </p>
              </div>
            );
          })}
        </div>

        {/* Footer shortcuts */}
        <div className="p-3 border-t border-line-color bg-input-bg text-[11px] text-sub-text flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span><kbd className="px-1 py-0.5 rounded border border-line-color bg-primary-surface">↑↓</kbd> Navigate</span>
            <span><kbd className="px-1 py-0.5 rounded border border-line-color bg-primary-surface">Enter</kbd> Jump</span>
            <span><kbd className="px-1 py-0.5 rounded border border-line-color bg-primary-surface">Esc</kbd> Close</span>
          </div>
        </div>
      </div>
    </div>
  );
};
