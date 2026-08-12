import React, { useState } from 'react';
import { X, FileText, Highlighter, Bookmark, Trash2, Download, ExternalLink, Edit2, Check } from 'lucide-react';
import { Highlight, Note, Bookmark as BookmarkType } from '../types';

interface AnnotationsDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  highlights: Highlight[];
  notes: Note[];
  bookmarks: BookmarkType[];
  onDeleteHighlight: (id: string) => void;
  onDeleteNote: (id: string) => void;
  onEditNote: (id: string, text: string) => void;
  onDeleteBookmark: (id: string) => void;
  onJumpToSection: (sectionId: string) => void;
  onExport: (format: 'json' | 'markdown') => void;
}

export const AnnotationsDrawer: React.FC<AnnotationsDrawerProps> = ({
  isOpen,
  onClose,
  highlights,
  notes,
  bookmarks,
  onDeleteHighlight,
  onDeleteNote,
  onEditNote,
  onDeleteBookmark,
  onJumpToSection,
  onExport
}) => {
  const [activeTab, setActiveTab] = useState<'highlights' | 'notes' | 'bookmarks'>('highlights');
  const [editingNoteId, setEditingNoteId] = useState<string | null>(null);
  const [editingNoteText, setEditingNoteText] = useState('');

  if (!isOpen) return null;

  const handleStartEditNote = (note: Note) => {
    setEditingNoteId(note.id);
    setEditingNoteText(note.text);
  };

  const handleSaveEditNote = (id: string) => {
    if (editingNoteText.trim()) {
      onEditNote(id, editingNoteText.trim());
    }
    setEditingNoteId(null);
  };

  return (
    <>
      <div className="fixed inset-0 z-40 bg-black/50 backdrop-blur-xs" onClick={onClose} />

      <aside className="fixed top-0 bottom-0 right-0 z-50 w-80 sm:w-96 max-w-[90vw] border-l border-line-color bg-primary-surface shadow-2xl flex flex-col animate-in slide-in-from-right duration-200">
        {/* Header */}
        <div className="p-4 border-b border-line-color flex items-center justify-between">
          <div className="flex items-center gap-2 font-bold text-main-text text-sm">
            <FileText className="w-4 h-4 text-accent-color" />
            <span>Annotations & Saved Reader Data</span>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-md hover:bg-hover-surface text-sub-text hover:text-main-text"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-line-color text-xs bg-input-bg">
          <button
            onClick={() => setActiveTab('highlights')}
            className={`flex-1 py-2.5 font-medium border-b-2 transition-colors flex items-center justify-center gap-1.5 ${
              activeTab === 'highlights'
                ? 'border-accent-color text-accent-color font-bold bg-primary-surface'
                : 'border-transparent text-sub-text hover:text-main-text'
            }`}
          >
            <Highlighter className="w-3.5 h-3.5" />
            <span>Highlights ({highlights.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('notes')}
            className={`flex-1 py-2.5 font-medium border-b-2 transition-colors flex items-center justify-center gap-1.5 ${
              activeTab === 'notes'
                ? 'border-accent-color text-accent-color font-bold bg-primary-surface'
                : 'border-transparent text-sub-text hover:text-main-text'
            }`}
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Notes ({notes.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('bookmarks')}
            className={`flex-1 py-2.5 font-medium border-b-2 transition-colors flex items-center justify-center gap-1.5 ${
              activeTab === 'bookmarks'
                ? 'border-accent-color text-accent-color font-bold bg-primary-surface'
                : 'border-transparent text-sub-text hover:text-main-text'
            }`}
          >
            <Bookmark className="w-3.5 h-3.5" />
            <span>Bookmarks ({bookmarks.length})</span>
          </button>
        </div>

        {/* List Content */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3 text-xs">
          {activeTab === 'highlights' && (
            <>
              {highlights.length === 0 ? (
                <div className="p-8 text-center text-sub-text">
                  No highlights saved yet. Select text in the document to create a highlight.
                </div>
              ) : (
                highlights.map((h) => (
                  <div
                    key={h.id}
                    className="p-3 rounded-xl border border-line-color bg-input-bg space-y-2 relative group"
                  >
                    <div className="flex items-center justify-between text-[11px] text-sub-text">
                      <span className="font-semibold text-accent-color">{h.sectionTitle}</span>
                      <button
                        onClick={() => onDeleteHighlight(h.id)}
                        className="text-sub-text hover:text-rose-500 p-1 opacity-70 hover:opacity-100"
                        title="Delete highlight"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <p className="font-serif italic p-2 rounded bg-yellow-300/30 dark:bg-yellow-500/20 text-main-text leading-relaxed border-l-2 border-yellow-500">
                      "{h.text}"
                    </p>

                    <div className="flex justify-end">
                      <button
                        onClick={() => {
                          onJumpToSection(h.sectionId);
                          onClose();
                        }}
                        className="flex items-center gap-1 text-[11px] text-accent-color font-medium hover:underline"
                      >
                        <span>Jump to Section</span>
                        <ExternalLink className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </>
          )}

          {activeTab === 'notes' && (
            <>
              {notes.length === 0 ? (
                <div className="p-8 text-center text-sub-text">
                  No notes saved yet. Select text to attach a note or write key takeaways.
                </div>
              ) : (
                notes.map((n) => (
                  <div
                    key={n.id}
                    className="p-3 rounded-xl border border-line-color bg-input-bg space-y-2"
                  >
                    <div className="flex items-center justify-between text-[11px] text-sub-text">
                      <span className="font-semibold text-accent-color">{n.sectionTitle}</span>
                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => handleStartEditNote(n)}
                          className="text-sub-text hover:text-main-text p-1"
                          title="Edit note"
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => onDeleteNote(n.id)}
                          className="text-sub-text hover:text-rose-500 p-1"
                          title="Delete note"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    {n.selectedText && (
                      <p className="text-[11px] text-sub-text italic border-l-2 border-line-color pl-2">
                        "{n.selectedText}"
                      </p>
                    )}

                    {editingNoteId === n.id ? (
                      <div className="space-y-1.5 pt-1">
                        <textarea
                          rows={3}
                          value={editingNoteText}
                          onChange={(e) => setEditingNoteText(e.target.value)}
                          className="w-full p-2 text-xs rounded border border-line-color bg-primary-surface text-main-text"
                        />
                        <button
                          onClick={() => handleSaveEditNote(n.id)}
                          className="flex items-center gap-1 px-2.5 py-1 rounded bg-accent-color text-white font-medium text-[11px]"
                        >
                          <Check className="w-3 h-3" /> Save
                        </button>
                      </div>
                    ) : (
                      <p className="text-main-text font-medium leading-relaxed">{n.text}</p>
                    )}

                    <div className="flex justify-end pt-1">
                      <button
                        onClick={() => {
                          onJumpToSection(n.sectionId);
                          onClose();
                        }}
                        className="flex items-center gap-1 text-[11px] text-accent-color font-medium hover:underline"
                      >
                        <span>Jump to Section</span>
                        <ExternalLink className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </>
          )}

          {activeTab === 'bookmarks' && (
            <>
              {bookmarks.length === 0 ? (
                <div className="p-8 text-center text-sub-text">
                  No section bookmarks saved yet. Click the bookmark icon on any section or press 'B'.
                </div>
              ) : (
                bookmarks.map((b) => (
                  <div
                    key={b.id}
                    className="p-3 rounded-xl border border-line-color bg-input-bg flex items-center justify-between gap-2"
                  >
                    <div className="min-w-0 flex items-center gap-2">
                      <Bookmark className="w-4 h-4 fill-accent-color text-accent-color shrink-0" />
                      <span className="font-semibold text-main-text truncate">{b.sectionTitle}</span>
                    </div>

                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        onClick={() => {
                          onJumpToSection(b.sectionId);
                          onClose();
                        }}
                        className="p-1 text-accent-color hover:underline text-[11px] font-medium"
                      >
                        Jump
                      </button>
                      <button
                        onClick={() => onDeleteBookmark(b.id)}
                        className="p-1 text-sub-text hover:text-rose-500"
                        title="Remove bookmark"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </>
          )}
        </div>

        {/* Export Options Footer */}
        <div className="p-4 border-t border-line-color bg-input-bg space-y-2 text-xs">
          <span className="font-semibold text-main-text block">Export Annotations</span>
          <div className="flex gap-2">
            <button
              onClick={() => onExport('markdown')}
              className="flex-1 flex items-center justify-center gap-1.5 p-2 rounded-lg border border-line-color bg-primary-surface text-main-text font-medium hover:border-accent-color transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Markdown (.md)</span>
            </button>
            <button
              onClick={() => onExport('json')}
              className="flex-1 flex items-center justify-center gap-1.5 p-2 rounded-lg border border-line-color bg-primary-surface text-main-text font-medium hover:border-accent-color transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              <span>JSON (.json)</span>
            </button>
          </div>
        </div>
      </aside>
    </>
  );
};
