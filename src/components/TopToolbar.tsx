import React from 'react';
import {
  Menu,
  Search,
  Command,
  Bookmark,
  FileText,
  SlidersHorizontal,
  Maximize2,
  Minimize2,
  Sun,
  Moon,
  BookOpen,
  HelpCircle
} from 'lucide-react';
import { ReaderSettings, ThemeMode } from '../types';

interface TopToolbarProps {
  title: string;
  isSidebarOpen: boolean;
  onToggleSidebar: () => void;
  onOpenSearch: () => void;
  onOpenCommandPalette: () => void;
  onOpenSettings: () => void;
  onOpenAnnotations: () => void;
  onOpenShortcuts: () => void;
  isFocusMode: boolean;
  onToggleFocusMode: () => void;
  settings: ReaderSettings;
  onUpdateSettings: (newSettings: Partial<ReaderSettings>) => void;
  annotationsCount: number;
  readingProgress: number; // 0 to 100
  activeSectionTitle?: string;
  isCurrentSectionBookmarked: boolean;
  onToggleBookmarkCurrentSection: () => void;
}

export const TopToolbar: React.FC<TopToolbarProps> = ({
  title,
  isSidebarOpen,
  onToggleSidebar,
  onOpenSearch,
  onOpenCommandPalette,
  onOpenSettings,
  onOpenAnnotations,
  onOpenShortcuts,
  isFocusMode,
  onToggleFocusMode,
  settings,
  onUpdateSettings,
  annotationsCount,
  readingProgress,
  activeSectionTitle,
  isCurrentSectionBookmarked,
  onToggleBookmarkCurrentSection
}) => {
  const toggleTheme = () => {
    const themes: ThemeMode[] = ['light', 'dark', 'sepia', 'contrast'];
    const currentIndex = themes.indexOf(settings.theme);
    const nextTheme = themes[(currentIndex + 1) % themes.length];
    onUpdateSettings({ theme: nextTheme });
  };

  return (
    <header className="sticky top-0 z-30 w-full transition-colors duration-200 border-b border-inherit bg-primary-surface/90 backdrop-blur-md">
      <div className="flex items-center justify-between h-14 px-3 md:px-6 max-w-7xl mx-auto gap-2">
        {/* Left side: Menu toggle & Title */}
        <div className="flex items-center gap-2 min-w-0">
          <button
            onClick={onToggleSidebar}
            className="p-2 rounded-lg hover:bg-hover-surface transition-colors focus:outline-none focus:ring-2 focus:ring-accent-color"
            title={isSidebarOpen ? 'Hide Document Outline' : 'Show Document Outline'}
            aria-label="Toggle Outline Sidebar"
          >
            <Menu className="w-5 h-5 text-main-text" />
          </button>

          <div className="flex items-center gap-2 min-w-0">
            <BookOpen className="w-5 h-5 text-accent-color shrink-0 hidden sm:block" />
            <div className="flex flex-col min-w-0">
              <h1 className="text-sm md:text-base font-semibold truncate text-main-text leading-tight">
                {title}
              </h1>
              {activeSectionTitle && (
                <span className="text-xs text-sub-text truncate hidden md:block">
                  {activeSectionTitle}
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Center: Search & Command trigger */}
        <div className="hidden md:flex items-center gap-2">
          <button
            onClick={onOpenSearch}
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-line-color bg-input-bg text-sub-text hover:text-main-text hover:border-accent-color transition-all text-xs font-medium w-48 lg:w-64 justify-between"
          >
            <span className="flex items-center gap-1.5 truncate">
              <Search className="w-3.5 h-3.5" />
              <span>Search document...</span>
            </span>
            <kbd className="px-1.5 py-0.5 text-[10px] font-mono rounded bg-pill-bg border border-line-color text-sub-text">
              /
            </kbd>
          </button>

          <button
            onClick={onOpenCommandPalette}
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-line-color bg-input-bg text-sub-text hover:text-main-text hover:border-accent-color transition-all text-xs font-medium"
            title="Command Palette (Cmd+K)"
          >
            <Command className="w-3.5 h-3.5" />
            <kbd className="px-1.5 py-0.5 text-[10px] font-mono rounded bg-pill-bg border border-line-color text-sub-text">
              ⌘K
            </kbd>
          </button>
        </div>

        {/* Right side: Tools & Controls */}
        <div className="flex items-center gap-1 sm:gap-2">
          <button
            onClick={onOpenSearch}
            className="p-2 rounded-lg hover:bg-hover-surface text-main-text md:hidden"
            title="Search"
            aria-label="Search"
          >
            <Search className="w-5 h-5" />
          </button>

          <button
            onClick={onToggleBookmarkCurrentSection}
            className={`p-2 rounded-lg hover:bg-hover-surface transition-colors ${
              isCurrentSectionBookmarked
                ? 'text-accent-color fill-accent-color'
                : 'text-main-text'
            }`}
            title={isCurrentSectionBookmarked ? 'Remove Bookmark' : 'Bookmark Section (B)'}
            aria-label="Bookmark section"
          >
            <Bookmark className={`w-5 h-5 ${isCurrentSectionBookmarked ? 'fill-current' : ''}`} />
          </button>

          <button
            onClick={onOpenAnnotations}
            className="p-2 rounded-lg hover:bg-hover-surface text-main-text relative transition-colors"
            title="Highlights, Notes & Bookmarks"
            aria-label="Annotations"
          >
            <FileText className="w-5 h-5" />
            {annotationsCount > 0 && (
              <span className="absolute top-1 right-1 px-1.5 py-0.2 text-[10px] font-bold rounded-full bg-accent-color text-white leading-none">
                {annotationsCount}
              </span>
            )}
          </button>

          <button
            onClick={onOpenSettings}
            className="p-2 rounded-lg hover:bg-hover-surface text-main-text transition-colors"
            title="Reader Settings & Typography"
            aria-label="Settings"
          >
            <SlidersHorizontal className="w-5 h-5" />
          </button>

          <button
            onClick={toggleTheme}
            className="p-2 rounded-lg hover:bg-hover-surface text-main-text transition-colors"
            title={`Current Theme: ${settings.theme.toUpperCase()}. Click to switch.`}
            aria-label="Toggle Theme"
          >
            {settings.theme === 'dark' || settings.theme === 'contrast' ? (
              <Moon className="w-5 h-5" />
            ) : (
              <Sun className="w-5 h-5" />
            )}
          </button>

          <button
            onClick={onToggleFocusMode}
            className="p-2 rounded-lg hover:bg-hover-surface text-main-text transition-colors hidden sm:block"
            title={isFocusMode ? 'Exit Focus Mode (F)' : 'Enter Focus Mode (F)'}
            aria-label="Focus Mode"
          >
            {isFocusMode ? <Minimize2 className="w-5 h-5" /> : <Maximize2 className="w-5 h-5" />}
          </button>

          <button
            onClick={onOpenShortcuts}
            className="p-2 rounded-lg hover:bg-hover-surface text-sub-text hover:text-main-text transition-colors hidden lg:block"
            title="Keyboard Shortcuts (?)"
            aria-label="Shortcuts"
          >
            <HelpCircle className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Progress Bar under top toolbar */}
      <div className="w-full bg-line-color h-1 overflow-hidden">
        <div
          className="bg-accent-color h-full transition-all duration-150 ease-out"
          style={{ width: `${Math.min(100, Math.max(0, readingProgress))}%` }}
        />
      </div>
    </header>
  );
};
