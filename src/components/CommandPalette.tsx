import React, { useState, useEffect, useRef } from 'react';
import {
  Command,
  BookOpen,
  Sun,
  Moon,
  Type,
  Maximize2,
  Minimize2,
  FileText,
  Search,
  Download,
  HelpCircle,
  ChevronRight
} from 'lucide-react';
import { DocumentSection, ReaderSettings, ThemeMode, FontFamily } from '../types';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  sections: DocumentSection[];
  onSelectSection: (sectionId: string) => void;
  settings: ReaderSettings;
  onUpdateSettings: (newSettings: Partial<ReaderSettings>) => void;
  isFocusMode: boolean;
  onToggleFocusMode: () => void;
  onOpenSearch: () => void;
  onOpenAnnotations: () => void;
  onOpenShortcuts: () => void;
  onExportAnnotations: (format: 'json' | 'markdown') => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  isOpen,
  onClose,
  sections,
  onSelectSection,
  settings,
  onUpdateSettings,
  isFocusMode,
  onToggleFocusMode,
  onOpenSearch,
  onOpenAnnotations,
  onOpenShortcuts,
  onExportAnnotations
}) => {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  interface CommandItem {
    id: string;
    icon: React.ReactNode;
    title: string;
    subtitle?: string;
    category: 'Sections' | 'Themes' | 'Typography' | 'Actions';
    action: () => void;
  }

  const commands: CommandItem[] = [
    // Action commands
    {
      id: 'cmd-search',
      icon: <Search className="w-4 h-4 text-accent-color" />,
      title: 'Full-text Search',
      subtitle: 'Search across all document sections and formulas',
      category: 'Actions',
      action: () => {
        onClose();
        onOpenSearch();
      }
    },
    {
      id: 'cmd-focus',
      icon: isFocusMode ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />,
      title: isFocusMode ? 'Exit Focus Mode' : 'Enter Focus Mode',
      subtitle: 'Hide topbar and sidebars for distraction-free reading',
      category: 'Actions',
      action: () => {
        onToggleFocusMode();
        onClose();
      }
    },
    {
      id: 'cmd-annotations',
      icon: <FileText className="w-4 h-4" />,
      title: 'View Highlights & Notes',
      subtitle: 'Open the annotations drawer',
      category: 'Actions',
      action: () => {
        onClose();
        onOpenAnnotations();
      }
    },
    {
      id: 'cmd-export-md',
      icon: <Download className="w-4 h-4" />,
      title: 'Export Notes as Markdown',
      subtitle: 'Download your saved notes and highlights in .md format',
      category: 'Actions',
      action: () => {
        onExportAnnotations('markdown');
        onClose();
      }
    },
    {
      id: 'cmd-shortcuts',
      icon: <HelpCircle className="w-4 h-4" />,
      title: 'Keyboard Shortcuts Help',
      subtitle: 'Show hotkey cheatsheet',
      category: 'Actions',
      action: () => {
        onClose();
        onOpenShortcuts();
      }
    },

    // Themes
    ...(['light', 'dark', 'sepia', 'contrast'] as ThemeMode[]).map((t) => ({
      id: `theme-${t}`,
      icon: t === 'dark' || t === 'contrast' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />,
      title: `Theme: ${t.charAt(0).toUpperCase() + t.slice(1)} Mode`,
      subtitle: `Switch reading background and typography contrast to ${t}`,
      category: 'Themes' as const,
      action: () => {
        onUpdateSettings({ theme: t });
        onClose();
      }
    })),

    // Typography
    ...(['serif', 'sans', 'mono', 'dyslexic'] as FontFamily[]).map((f) => ({
      id: `font-${f}`,
      icon: <Type className="w-4 h-4" />,
      title: `Font: ${f.charAt(0).toUpperCase() + f.slice(1)}`,
      subtitle: `Change main reading typeface to ${f}`,
      category: 'Typography' as const,
      action: () => {
        onUpdateSettings({ fontFamily: f });
        onClose();
      }
    })),

    // Sections
    ...sections.map((sec) => ({
      id: `sec-${sec.id}`,
      icon: <BookOpen className="w-4 h-4 text-sub-text" />,
      title: `${sec.number ? sec.number + '. ' : ''}${sec.title}`,
      subtitle: `Jump to section ${sec.number || sec.title}`,
      category: 'Sections' as const,
      action: () => {
        onSelectSection(sec.id);
        onClose();
      }
    }))
  ];

  const filteredCommands = commands.filter((cmd) => {
    if (!query.trim()) return true;
    const q = query.toLowerCase();
    return cmd.title.toLowerCase().includes(q) || (cmd.subtitle && cmd.subtitle.toLowerCase().includes(q));
  });

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      onClose();
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % Math.max(1, filteredCommands.length));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev - 1 + filteredCommands.length) % Math.max(1, filteredCommands.length));
    } else if (e.key === 'Enter' && filteredCommands[selectedIndex]) {
      e.preventDefault();
      filteredCommands[selectedIndex].action();
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-150"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl rounded-2xl border border-line-color bg-primary-surface shadow-2xl overflow-hidden flex flex-col max-h-[75vh] animate-in zoom-in-95 duration-150"
        onClick={(e) => e.stopPropagation()}
        onKeyDown={handleKeyDown}
      >
        <div className="p-3.5 border-b border-line-color flex items-center gap-2.5">
          <Command className="w-4 h-4 text-accent-color shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelectedIndex(0);
            }}
            placeholder="Type a command or jump to section..."
            className="w-full text-xs sm:text-sm bg-transparent text-main-text placeholder:text-sub-text focus:outline-none"
          />
        </div>

        <div className="flex-1 overflow-y-auto p-2 space-y-1">
          {filteredCommands.length === 0 ? (
            <div className="p-6 text-center text-xs text-sub-text">
              No command or section matches "{query}"
            </div>
          ) : (
            filteredCommands.map((cmd, idx) => {
              const isSelected = idx === selectedIndex;
              return (
                <div
                  key={cmd.id}
                  onClick={cmd.action}
                  onMouseEnter={() => setSelectedIndex(idx)}
                  className={`flex items-center justify-between p-2.5 rounded-xl text-xs cursor-pointer transition-colors ${
                    isSelected
                      ? 'bg-accent-color/15 text-main-text font-medium'
                      : 'hover:bg-hover-surface text-main-text'
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0 pr-2">
                    <span className="shrink-0">{cmd.icon}</span>
                    <div className="truncate">
                      <div className="font-medium truncate">{cmd.title}</div>
                      {cmd.subtitle && (
                        <div className="text-[11px] text-sub-text truncate">{cmd.subtitle}</div>
                      )}
                    </div>
                  </div>

                  <ChevronRight className="w-3.5 h-3.5 text-sub-text shrink-0" />
                </div>
              );
            })
          )}
        </div>

        <div className="p-2.5 border-t border-line-color bg-input-bg text-[11px] text-sub-text flex items-center justify-between">
          <span>Use ↑↓ to navigate, Enter to select</span>
          <kbd className="px-1.5 py-0.5 rounded border border-line-color bg-primary-surface font-mono">Esc</kbd>
        </div>
      </div>
    </div>
  );
};
