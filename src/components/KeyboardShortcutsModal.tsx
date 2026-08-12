import React from 'react';
import { X, Keyboard } from 'lucide-react';

interface KeyboardShortcutsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const KeyboardShortcutsModal: React.FC<KeyboardShortcutsModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const shortcuts = [
    { key: '/', description: 'Focus search input' },
    { key: '⌘K or Ctrl+K', description: 'Open Command Palette' },
    { key: 'F', description: 'Toggle Focus Mode (Fullscreen reading)' },
    { key: 'Esc', description: 'Close modals, drawers, search, or sidebars' },
    { key: 'B', description: 'Bookmark / Unbookmark active section' },
    { key: 'T', description: 'Cycle through themes (Light, Dark, Sepia, Contrast)' },
    { key: 'J / K', description: 'Jump to Next (J) / Previous (K) section' },
    { key: '?', description: 'Show keyboard shortcuts cheatsheet' }
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-150"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-2xl border border-line-color bg-primary-surface shadow-2xl overflow-hidden p-5 space-y-4 animate-in zoom-in-95 duration-150"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-line-color pb-3">
          <div className="flex items-center gap-2 font-bold text-main-text text-sm">
            <Keyboard className="w-4 h-4 text-accent-color" />
            <span>Keyboard Shortcuts</span>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-md hover:bg-hover-surface text-sub-text hover:text-main-text"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="space-y-2 text-xs">
          {shortcuts.map((s, idx) => (
            <div
              key={idx}
              className="flex items-center justify-between p-2 rounded-lg bg-input-bg border border-line-color"
            >
              <span className="text-sub-text font-medium">{s.description}</span>
              <kbd className="px-2 py-0.5 text-[11px] font-mono font-semibold rounded bg-primary-surface border border-line-color text-accent-color shadow-xs">
                {s.key}
              </kbd>
            </div>
          ))}
        </div>

        <div className="pt-2 text-center text-[11px] text-sub-text border-t border-line-color">
          Press <kbd className="px-1 py-0.5 rounded bg-input-bg border">Esc</kbd> anytime to close this dialog.
        </div>
      </div>
    </div>
  );
};
