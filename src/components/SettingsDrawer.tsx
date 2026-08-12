import React from 'react';
import { X, Type, Sliders, Palette, AlignJustify, AlignLeft } from 'lucide-react';
import { ReaderSettings, ThemeMode, FontFamily } from '../types';

interface SettingsDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  settings: ReaderSettings;
  onUpdateSettings: (newSettings: Partial<ReaderSettings>) => void;
}

export const SettingsDrawer: React.FC<SettingsDrawerProps> = ({
  isOpen,
  onClose,
  settings,
  onUpdateSettings
}) => {
  if (!isOpen) return null;

  const themes: { mode: ThemeMode; name: string; bg: string; text: string; border: string }[] = [
    { mode: 'light', name: 'Light', bg: 'bg-[#FDFBF7]', text: 'text-slate-800', border: 'border-amber-200' },
    { mode: 'dark', name: 'Dark', bg: 'bg-[#0F172A]', text: 'text-slate-200', border: 'border-slate-700' },
    { mode: 'sepia', name: 'Sepia', bg: 'bg-[#FBF0D9]', text: 'text-[#433422]', border: 'border-amber-300' },
    { mode: 'contrast', name: 'Contrast', bg: 'bg-black', text: 'text-yellow-400', border: 'border-yellow-400' }
  ];

  const fontFamilies: { id: FontFamily; name: string; style: string }[] = [
    { id: 'serif', name: 'Editorial Serif', style: 'font-serif' },
    { id: 'sans', name: 'Clean Sans', style: 'font-sans' },
    { id: 'mono', name: 'Technical Mono', style: 'font-mono' },
    { id: 'dyslexic', name: 'Open Dyslexic / Accessible', style: 'font-sans tracking-wide' }
  ];

  return (
    <>
      <div
        className="fixed inset-0 z-40 bg-black/50 backdrop-blur-xs"
        onClick={onClose}
      />

      <aside className="fixed top-0 bottom-0 right-0 z-50 w-80 sm:w-96 max-w-[90vw] border-l border-line-color bg-primary-surface shadow-2xl flex flex-col animate-in slide-in-from-right duration-200">
        {/* Header */}
        <div className="p-4 border-b border-line-color flex items-center justify-between">
          <div className="flex items-center gap-2 font-bold text-main-text text-sm">
            <Sliders className="w-4 h-4 text-accent-color" />
            <span>Reading & Typography Settings</span>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-md hover:bg-hover-surface text-sub-text hover:text-main-text"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Settings Form Body */}
        <div className="flex-1 overflow-y-auto p-4 space-y-6 text-xs">
          {/* Themes */}
          <div className="space-y-2">
            <div className="flex items-center gap-1.5 font-semibold text-main-text">
              <Palette className="w-3.5 h-3.5 text-accent-color" />
              <span>Reading Theme</span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {themes.map((t) => {
                const isSelected = settings.theme === t.mode;
                return (
                  <button
                    key={t.mode}
                    onClick={() => onUpdateSettings({ theme: t.mode })}
                    className={`p-3 rounded-xl border flex flex-col items-center justify-center gap-1 transition-all ${
                      t.bg
                    } ${t.text} ${t.border} ${
                      isSelected ? 'ring-2 ring-accent-color scale-102 shadow-md' : 'opacity-80 hover:opacity-100'
                    }`}
                  >
                    <span className="font-bold text-xs">{t.name}</span>
                    <span className="text-[10px] opacity-75">Aa Bb Cc</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Typeface */}
          <div className="space-y-2">
            <div className="flex items-center gap-1.5 font-semibold text-main-text">
              <Type className="w-3.5 h-3.5 text-accent-color" />
              <span>Font Family</span>
            </div>
            <div className="space-y-1.5">
              {fontFamilies.map((f) => {
                const isSelected = settings.fontFamily === f.id;
                return (
                  <button
                    key={f.id}
                    onClick={() => onUpdateSettings({ fontFamily: f.id })}
                    className={`w-full p-2.5 rounded-lg border text-left transition-all flex items-center justify-between ${f.style} ${
                      isSelected
                        ? 'border-accent-color bg-accent-color/15 text-main-text font-bold'
                        : 'border-line-color bg-input-bg text-sub-text hover:text-main-text'
                    }`}
                  >
                    <span>{f.name}</span>
                    <span className="text-[11px] opacity-70">The quick brown fox</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Font Size */}
          <div className="space-y-2">
            <div className="flex items-center justify-between font-semibold text-main-text">
              <span>Font Size</span>
              <span className="font-mono text-accent-color">{settings.fontSize}px</span>
            </div>
            <input
              type="range"
              min="14"
              max="26"
              step="1"
              value={settings.fontSize}
              onChange={(e) => onUpdateSettings({ fontSize: Number(e.target.value) })}
              className="w-full accent-accent-color cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-sub-text">
              <span>14px (Compact)</span>
              <span>20px (Standard)</span>
              <span>26px (Large)</span>
            </div>
          </div>

          {/* Line Height */}
          <div className="space-y-2">
            <div className="flex items-center justify-between font-semibold text-main-text">
              <span>Line Spacing</span>
              <span className="font-mono text-accent-color">{settings.lineHeight}</span>
            </div>
            <input
              type="range"
              min="1.4"
              max="2.2"
              step="0.1"
              value={settings.lineHeight}
              onChange={(e) => onUpdateSettings({ lineHeight: Number(e.target.value) })}
              className="w-full accent-accent-color cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-sub-text">
              <span>1.4 (Tight)</span>
              <span>1.7 (Optimal)</span>
              <span>2.2 (Spacious)</span>
            </div>
          </div>

          {/* Reading Column Width */}
          <div className="space-y-2">
            <div className="flex items-center justify-between font-semibold text-main-text">
              <span>Content Column Width</span>
              <span className="font-mono text-accent-color">{settings.contentWidth}px</span>
            </div>
            <input
              type="range"
              min="600"
              max="1000"
              step="20"
              value={settings.contentWidth}
              onChange={(e) => onUpdateSettings({ contentWidth: Number(e.target.value) })}
              className="w-full accent-accent-color cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-sub-text">
              <span>600px</span>
              <span>760px (Standard)</span>
              <span>1000px (Wide)</span>
            </div>
          </div>

          {/* Text Alignment */}
          <div className="space-y-2">
            <span className="font-semibold text-main-text block">Text Alignment</span>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => onUpdateSettings({ justifyText: false })}
                className={`flex items-center justify-center gap-1.5 p-2 rounded-lg border text-xs font-medium transition-all ${
                  !settings.justifyText
                    ? 'border-accent-color bg-accent-color/15 text-main-text font-bold'
                    : 'border-line-color bg-input-bg text-sub-text'
                }`}
              >
                <AlignLeft className="w-3.5 h-3.5" />
                <span>Left Aligned</span>
              </button>

              <button
                onClick={() => onUpdateSettings({ justifyText: true })}
                className={`flex items-center justify-center gap-1.5 p-2 rounded-lg border text-xs font-medium transition-all ${
                  settings.justifyText
                    ? 'border-accent-color bg-accent-color/15 text-main-text font-bold'
                    : 'border-line-color bg-input-bg text-sub-text'
                }`}
              >
                <AlignJustify className="w-3.5 h-3.5" />
                <span>Justified</span>
              </button>
            </div>
          </div>
        </div>

        {/* Footer Reset */}
        <div className="p-4 border-t border-line-color bg-input-bg flex justify-between items-center text-xs">
          <button
            onClick={() =>
              onUpdateSettings({
                fontSize: 18,
                lineHeight: 1.7,
                contentWidth: 760,
                fontFamily: 'serif',
                theme: 'light',
                justifyText: false
              })
            }
            className="text-sub-text hover:text-main-text underline"
          >
            Reset Defaults
          </button>
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-lg bg-accent-color text-white font-medium hover:opacity-90"
          >
            Done
          </button>
        </div>
      </aside>
    </>
  );
};
