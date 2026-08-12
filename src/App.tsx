import React, { useState, useEffect, useCallback } from 'react';
import { TopToolbar } from './components/TopToolbar';
import { Sidebar } from './components/Sidebar';
import { DocumentViewer } from './components/DocumentViewer';
import { TextSelectionMenu } from './components/TextSelectionMenu';
import { SearchModal } from './components/SearchModal';
import { CommandPalette } from './components/CommandPalette';
import { SettingsDrawer } from './components/SettingsDrawer';
import { AnnotationsDrawer } from './components/AnnotationsDrawer';
import { KeyboardShortcutsModal } from './components/KeyboardShortcutsModal';
import { ConceptTooltip } from './components/ConceptTooltip';

import {
  ReaderSettings,
  Highlight,
  Note,
  Bookmark,
  HighlightColor,
  ConceptDefinition
} from './types';
import { DOCUMENT_METADATA, DOCUMENT_SECTIONS } from './data/documentData';

const SETTINGS_KEY = 'ai_foundations_reader_settings_v1';
const HIGHLIGHTS_KEY = 'ai_foundations_reader_highlights_v1';
const NOTES_KEY = 'ai_foundations_reader_notes_v1';
const BOOKMARKS_KEY = 'ai_foundations_reader_bookmarks_v1';
const POSITION_KEY = 'ai_foundations_reader_position_v1';

const DEFAULT_SETTINGS: ReaderSettings = {
  fontSize: 18,
  lineHeight: 1.7,
  contentWidth: 760,
  fontFamily: 'serif',
  theme: 'light',
  justifyText: false,
  smoothScroll: true
};

export default function App() {
  // --- Persistent State ---
  const [settings, setSettings] = useState<ReaderSettings>(() => {
    try {
      const saved = localStorage.getItem(SETTINGS_KEY);
      return saved ? { ...DEFAULT_SETTINGS, ...JSON.parse(saved) } : DEFAULT_SETTINGS;
    } catch {
      return DEFAULT_SETTINGS;
    }
  });

  const [highlights, setHighlights] = useState<Highlight[]>(() => {
    try {
      const saved = localStorage.getItem(HIGHLIGHTS_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [notes, setNotes] = useState<Note[]>(() => {
    try {
      const saved = localStorage.getItem(NOTES_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [bookmarks, setBookmarks] = useState<Bookmark[]>(() => {
    try {
      const saved = localStorage.getItem(BOOKMARKS_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // --- UI Layout & Modals State ---
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isAnnotationsOpen, setIsAnnotationsOpen] = useState(false);
  const [isShortcutsOpen, setIsShortcutsOpen] = useState(false);
  const [isFocusMode, setIsFocusMode] = useState(false);

  const [activeSectionId, setActiveSectionId] = useState<string>('sec-0');
  const [readingProgress, setReadingProgress] = useState(0);

  // Text selection floating menu
  const [selectionData, setSelectionData] = useState<{
    selectedText: string;
    position: { x: number; y: number };
    sectionId: string;
    sectionTitle: string;
  } | null>(null);

  // Concept Tooltip
  const [conceptData, setConceptData] = useState<{
    concept: ConceptDefinition;
    position: { x: number; y: number };
  } | null>(null);

  // LocalStorage sync
  useEffect(() => {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
    document.documentElement.setAttribute('data-theme', settings.theme);
  }, [settings]);

  useEffect(() => {
    localStorage.setItem(HIGHLIGHTS_KEY, JSON.stringify(highlights));
  }, [highlights]);

  useEffect(() => {
    localStorage.setItem(NOTES_KEY, JSON.stringify(notes));
  }, [notes]);

  useEffect(() => {
    localStorage.setItem(BOOKMARKS_KEY, JSON.stringify(bookmarks));
  }, [bookmarks]);

  // Restore scroll position on mount
  useEffect(() => {
    try {
      const savedPos = localStorage.getItem(POSITION_KEY);
      if (savedPos) {
        const { lastSectionId } = JSON.parse(savedPos);
        if (lastSectionId) {
          setTimeout(() => jumpToSection(lastSectionId, false), 300);
        }
      }
    } catch {
      // ignore
    }
  }, []);

  // Track reading progress & save position
  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        const currentProgress = (window.scrollY / totalHeight) * 100;
        setReadingProgress(currentProgress);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (activeSectionId) {
      localStorage.setItem(
        POSITION_KEY,
        JSON.stringify({ lastSectionId: activeSectionId, timestamp: Date.now() })
      );
    }
  }, [activeSectionId]);

  // Jump to section helper
  const jumpToSection = useCallback(
    (sectionId: string, smooth = true) => {
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: smooth ? 'smooth' : 'auto', block: 'start' });
        setActiveSectionId(sectionId);
      }
    },
    []
  );

  // Settings update helper
  const handleUpdateSettings = (newSettings: Partial<ReaderSettings>) => {
    setSettings((prev) => ({ ...prev, ...newSettings }));
  };

  // Bookmark active section toggle
  const handleToggleBookmarkCurrentSection = () => {
    const activeSec = DOCUMENT_SECTIONS.find((s) => s.id === activeSectionId);
    if (!activeSec) return;

    const title = `${activeSec.number ? activeSec.number + '. ' : ''}${activeSec.title}`;
    handleToggleBookmark(activeSec.id, title);
  };

  const handleToggleBookmark = (sectionId: string, sectionTitle: string) => {
    setBookmarks((prev) => {
      const exists = prev.some((b) => b.sectionId === sectionId);
      if (exists) {
        return prev.filter((b) => b.sectionId !== sectionId);
      } else {
        return [
          ...prev,
          {
            id: `bm-${Date.now()}`,
            sectionId,
            sectionTitle,
            createdAt: Date.now()
          }
        ];
      }
    });
  };

  // Add Highlight
  const handleAddHighlight = (color: HighlightColor) => {
    if (!selectionData) return;
    setHighlights((prev) => [
      ...prev,
      {
        id: `hl-${Date.now()}`,
        text: selectionData.selectedText,
        color,
        sectionId: selectionData.sectionId,
        sectionTitle: selectionData.sectionTitle,
        createdAt: Date.now()
      }
    ]);
  };

  // Add Note
  const handleAddNote = (noteText: string) => {
    if (!selectionData) return;
    setNotes((prev) => [
      ...prev,
      {
        id: `note-${Date.now()}`,
        text: noteText,
        selectedText: selectionData.selectedText,
        sectionId: selectionData.sectionId,
        sectionTitle: selectionData.sectionTitle,
        createdAt: Date.now(),
        updatedAt: Date.now()
      }
    ]);
  };

  // Export Annotations
  const handleExportAnnotations = (format: 'json' | 'markdown') => {
    if (format === 'json') {
      const dataStr = JSON.stringify({ highlights, notes, bookmarks }, null, 2);
      downloadFile(dataStr, 'ai_foundations_notes.json', 'application/json');
    } else {
      let md = `# Study Notes & Annotations: AI / ML / GenAI Foundations\n\n`;
      md += `*Exported on ${new Date().toLocaleDateString()}*\n\n`;

      if (bookmarks.length > 0) {
        md += `## Bookmarked Sections\n`;
        bookmarks.forEach((b) => {
          md += `- ${b.sectionTitle}\n`;
        });
        md += `\n`;
      }

      if (highlights.length > 0) {
        md += `## Highlights\n`;
        highlights.forEach((h) => {
          md += `### ${h.sectionTitle}\n> "${h.text}"\n\n`;
        });
      }

      if (notes.length > 0) {
        md += `## Notes & Key Insights\n`;
        notes.forEach((n) => {
          md += `### ${n.sectionTitle}\n`;
          if (n.selectedText) md += `*Context: "${n.selectedText}"*\n`;
          md += `**Note**: ${n.text}\n\n`;
        });
      }

      downloadFile(md, 'ai_foundations_notes.md', 'text/markdown');
    }
  };

  const downloadFile = (content: string, filename: string, type: string) => {
    const blob = new Blob([content], { type });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  // Keyboard Shortcuts Listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement
      ) {
        return;
      }

      if (e.key === '/' || (e.ctrlKey && e.key === 'f')) {
        e.preventDefault();
        setIsSearchOpen(true);
      } else if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsCommandPaletteOpen((prev) => !prev);
      } else if (e.key.toLowerCase() === 'f') {
        e.preventDefault();
        setIsFocusMode((prev) => !prev);
      } else if (e.key.toLowerCase() === 'b') {
        e.preventDefault();
        handleToggleBookmarkCurrentSection();
      } else if (e.key.toLowerCase() === 't') {
        e.preventDefault();
        const themes: ReaderSettings['theme'][] = ['light', 'dark', 'sepia', 'contrast'];
        const nextTheme = themes[(themes.indexOf(settings.theme) + 1) % themes.length];
        handleUpdateSettings({ theme: nextTheme });
      } else if (e.key === '?') {
        e.preventDefault();
        setIsShortcutsOpen(true);
      } else if (e.key.toLowerCase() === 'j') {
        e.preventDefault();
        jumpToNextSection(1);
      } else if (e.key.toLowerCase() === 'k') {
        e.preventDefault();
        jumpToNextSection(-1);
      } else if (e.key === 'Escape') {
        setIsSearchOpen(false);
        setIsCommandPaletteOpen(false);
        setIsSettingsOpen(false);
        setIsAnnotationsOpen(false);
        setIsShortcutsOpen(false);
        setSelectionData(null);
        setConceptData(null);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [settings.theme, activeSectionId]);

  const jumpToNextSection = (direction: 1 | -1) => {
    const currentIndex = DOCUMENT_SECTIONS.findIndex((s) => s.id === activeSectionId);
    if (currentIndex !== -1) {
      const nextIndex = Math.max(
        0,
        Math.min(DOCUMENT_SECTIONS.length - 1, currentIndex + direction)
      );
      jumpToSection(DOCUMENT_SECTIONS[nextIndex].id);
    }
  };

  const activeSec = DOCUMENT_SECTIONS.find((s) => s.id === activeSectionId);
  const activeSectionTitle = activeSec
    ? `${activeSec.number ? activeSec.number + '. ' : ''}${activeSec.title}`
    : undefined;

  const totalAnnotations = highlights.length + notes.length + bookmarks.length;
  const isCurrentSectionBookmarked = bookmarks.some((b) => b.sectionId === activeSectionId);

  return (
    <div className="min-h-screen bg-primary-bg text-main-text flex flex-col font-sans transition-colors duration-200">
      {/* Top Header Toolbar */}
      {!isFocusMode && (
        <TopToolbar
          title={DOCUMENT_METADATA.title}
          isSidebarOpen={isSidebarOpen}
          onToggleSidebar={() => setIsSidebarOpen((prev) => !prev)}
          onOpenSearch={() => setIsSearchOpen(true)}
          onOpenCommandPalette={() => setIsCommandPaletteOpen(true)}
          onOpenSettings={() => setIsSettingsOpen(true)}
          onOpenAnnotations={() => setIsAnnotationsOpen(true)}
          onOpenShortcuts={() => setIsShortcutsOpen(true)}
          isFocusMode={isFocusMode}
          onToggleFocusMode={() => setIsFocusMode((prev) => !prev)}
          settings={settings}
          onUpdateSettings={handleUpdateSettings}
          annotationsCount={totalAnnotations}
          readingProgress={readingProgress}
          activeSectionTitle={activeSectionTitle}
          isCurrentSectionBookmarked={isCurrentSectionBookmarked}
          onToggleBookmarkCurrentSection={handleToggleBookmarkCurrentSection}
        />
      )}

      {/* Main Container */}
      <div className="flex-1 flex min-w-0 relative">
        {/* Left Outline Sidebar */}
        {!isFocusMode && (
          <Sidebar
            isOpen={isSidebarOpen}
            onClose={() => setIsSidebarOpen(false)}
            sections={DOCUMENT_SECTIONS}
            activeSectionId={activeSectionId}
            onSelectSection={(secId) => jumpToSection(secId)}
            bookmarks={bookmarks}
            readingProgress={readingProgress}
          />
        )}

        {/* Center Main Reader Column */}
        <div
          className={`flex-1 min-w-0 transition-all duration-300 ${
            isSidebarOpen && !isFocusMode ? 'md:pl-80' : 'pl-0'
          }`}
        >
          <DocumentViewer
            sections={DOCUMENT_SECTIONS}
            settings={settings}
            activeSectionId={activeSectionId}
            onSectionIntersect={(secId) => setActiveSectionId(secId)}
            bookmarks={bookmarks}
            onToggleBookmark={handleToggleBookmark}
            highlights={highlights}
            onTextSelected={(text, pos, secId, secTitle) => {
              setSelectionData({
                selectedText: text,
                position: pos,
                sectionId: secId,
                sectionTitle: secTitle
              });
            }}
            onOpenConcept={(concept, pos) => setConceptData({ concept, position: pos })}
          />
        </div>
      </div>

      {/* Floating Popups & Modals */}
      {selectionData && (
        <TextSelectionMenu
          position={selectionData.position}
          selectedText={selectionData.selectedText}
          sectionId={selectionData.sectionId}
          sectionTitle={selectionData.sectionTitle}
          onAddHighlight={handleAddHighlight}
          onAddNote={handleAddNote}
          onClose={() => setSelectionData(null)}
        />
      )}

      {conceptData && (
        <ConceptTooltip
          concept={conceptData.concept}
          position={conceptData.position}
          onClose={() => setConceptData(null)}
          onJumpToSection={(secId) => jumpToSection(secId)}
        />
      )}

      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        sections={DOCUMENT_SECTIONS}
        onSelectMatch={(secId) => jumpToSection(secId)}
      />

      <CommandPalette
        isOpen={isCommandPaletteOpen}
        onClose={() => setIsCommandPaletteOpen(false)}
        sections={DOCUMENT_SECTIONS}
        onSelectSection={(secId) => jumpToSection(secId)}
        settings={settings}
        onUpdateSettings={handleUpdateSettings}
        isFocusMode={isFocusMode}
        onToggleFocusMode={() => setIsFocusMode((prev) => !prev)}
        onOpenSearch={() => setIsSearchOpen(true)}
        onOpenAnnotations={() => setIsAnnotationsOpen(true)}
        onOpenShortcuts={() => setIsShortcutsOpen(true)}
        onExportAnnotations={handleExportAnnotations}
      />

      <SettingsDrawer
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        settings={settings}
        onUpdateSettings={handleUpdateSettings}
      />

      <AnnotationsDrawer
        isOpen={isAnnotationsOpen}
        onClose={() => setIsAnnotationsOpen(false)}
        highlights={highlights}
        notes={notes}
        bookmarks={bookmarks}
        onDeleteHighlight={(id) => setHighlights((prev) => prev.filter((h) => h.id !== id))}
        onDeleteNote={(id) => setNotes((prev) => prev.filter((n) => n.id !== id))}
        onEditNote={(id, text) =>
          setNotes((prev) => prev.map((n) => (n.id === id ? { ...n, text, updatedAt: Date.now() } : n)))
        }
        onDeleteBookmark={(id) => setBookmarks((prev) => prev.filter((b) => b.id !== id))}
        onJumpToSection={(secId) => jumpToSection(secId)}
        onExport={handleExportAnnotations}
      />

      <KeyboardShortcutsModal
        isOpen={isShortcutsOpen}
        onClose={() => setIsShortcutsOpen(false)}
      />
    </div>
  );
}
