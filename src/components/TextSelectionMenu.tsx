import React, { useState } from 'react';
import { Highlighter, MessageSquarePlus, Copy, Bookmark, X, Check } from 'lucide-react';
import { HighlightColor } from '../types';

interface TextSelectionMenuProps {
  position: { x: number; y: number };
  selectedText: string;
  sectionId: string;
  sectionTitle: string;
  onAddHighlight: (color: HighlightColor) => void;
  onAddNote: (noteText: string) => void;
  onClose: () => void;
}

export const TextSelectionMenu: React.FC<TextSelectionMenuProps> = ({
  position,
  selectedText,
  onAddHighlight,
  onAddNote,
  onClose
}) => {
  const [showNoteInput, setShowNoteInput] = useState(false);
  const [noteText, setNoteText] = useState('');
  const [copied, setCopied] = useState(false);

  const colors: { color: HighlightColor; bg: string; border: string; label: string }[] = [
    { color: 'yellow', bg: 'bg-yellow-300 dark:bg-yellow-500/40', border: 'border-yellow-500', label: 'Yellow' },
    { color: 'green', bg: 'bg-emerald-300 dark:bg-emerald-500/40', border: 'border-emerald-500', label: 'Green' },
    { color: 'blue', bg: 'bg-sky-300 dark:bg-sky-500/40', border: 'border-sky-500', label: 'Blue' },
    { color: 'purple', bg: 'bg-purple-300 dark:bg-purple-500/40', border: 'border-purple-500', label: 'Purple' },
    { color: 'pink', bg: 'bg-rose-300 dark:bg-rose-500/40', border: 'border-rose-500', label: 'Pink' }
  ];

  const handleCopy = () => {
    navigator.clipboard.writeText(selectedText);
    setCopied(true);
    setTimeout(() => {
      setCopied(false);
      onClose();
    }, 800);
  };

  const handleSaveNote = () => {
    if (noteText.trim()) {
      onAddNote(noteText.trim());
      onClose();
    }
  };

  return (
    <div
      className="fixed z-50 p-2 rounded-xl border border-line-color bg-primary-surface shadow-2xl text-xs space-y-2 animate-in fade-in zoom-in-95 duration-150 max-w-sm"
      style={{
        left: `${Math.min(window.innerWidth - 300, Math.max(16, position.x - 120))}px`,
        top: `${Math.max(65, position.y - 55)}px`
      }}
    >
      {!showNoteInput ? (
        <div className="flex items-center gap-1.5">
          {/* Highlight Color Pickers */}
          <div className="flex items-center gap-1 pr-1.5 border-r border-line-color">
            {colors.map((c) => (
              <button
                key={c.color}
                onClick={() => {
                  onAddHighlight(c.color);
                  onClose();
                }}
                className={`w-5 h-5 rounded-full ${c.bg} border ${c.border} hover:scale-110 transition-transform`}
                title={`Highlight ${c.label}`}
              />
            ))}
          </div>

          {/* Add Note */}
          <button
            onClick={() => setShowNoteInput(true)}
            className="flex items-center gap-1 px-2 py-1 rounded hover:bg-hover-surface text-main-text font-medium"
            title="Add Note"
          >
            <MessageSquarePlus className="w-3.5 h-3.5 text-accent-color" />
            <span>Note</span>
          </button>

          {/* Copy Text */}
          <button
            onClick={handleCopy}
            className="flex items-center gap-1 px-2 py-1 rounded hover:bg-hover-surface text-main-text font-medium"
            title="Copy Selection"
          >
            {copied ? (
              <Check className="w-3.5 h-3.5 text-emerald-500" />
            ) : (
              <Copy className="w-3.5 h-3.5" />
            )}
            <span>{copied ? 'Copied' : 'Copy'}</span>
          </button>

          {/* Close */}
          <button
            onClick={onClose}
            className="p-1 rounded hover:bg-hover-surface text-sub-text hover:text-main-text"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      ) : (
        <div className="space-y-2 p-1 min-w-[240px]">
          <div className="flex items-center justify-between font-semibold text-main-text text-xs">
            <span>Add Note to Selection</span>
            <button onClick={() => setShowNoteInput(false)}>
              <X className="w-3.5 h-3.5 text-sub-text" />
            </button>
          </div>
          <p className="text-[11px] text-sub-text italic truncate max-w-[220px]">
            "{selectedText}"
          </p>
          <textarea
            autoFocus
            rows={2}
            value={noteText}
            onChange={(e) => setNoteText(e.target.value)}
            placeholder="Write your note or insight here..."
            className="w-full p-2 text-xs rounded-lg border border-line-color bg-input-bg text-main-text focus:outline-none focus:border-accent-color resize-none"
          />
          <div className="flex justify-end gap-1.5">
            <button
              onClick={() => setShowNoteInput(false)}
              className="px-2.5 py-1 text-[11px] rounded hover:bg-hover-surface text-sub-text"
            >
              Cancel
            </button>
            <button
              onClick={handleSaveNote}
              className="px-3 py-1 text-[11px] rounded bg-accent-color text-white font-medium hover:opacity-90"
            >
              Save Note
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
