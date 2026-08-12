import React from 'react';
import { X, ExternalLink, Sparkles } from 'lucide-react';
import { ConceptDefinition } from '../types';

interface ConceptTooltipProps {
  concept: ConceptDefinition;
  position: { x: number; y: number };
  onClose: () => void;
  onJumpToSection: (sectionId: string) => void;
}

export const ConceptTooltip: React.FC<ConceptTooltipProps> = ({
  concept,
  position,
  onClose,
  onJumpToSection
}) => {
  return (
    <div
      className="fixed z-50 w-72 md:w-80 p-4 rounded-xl border border-line-color bg-primary-surface shadow-2xl text-xs space-y-2 animate-in fade-in zoom-in-95 duration-150"
      style={{
        left: `${Math.min(window.innerWidth - 340, Math.max(16, position.x - 160))}px`,
        top: `${Math.min(window.innerHeight - 180, Math.max(70, position.y + 12))}px`
      }}
    >
      <div className="flex items-center justify-between pb-1 border-b border-line-color">
        <div className="flex items-center gap-1.5 font-bold text-main-text">
          <Sparkles className="w-3.5 h-3.5 text-accent-color" />
          <span>{concept.term}</span>
        </div>
        <button
          onClick={onClose}
          className="p-1 rounded hover:bg-hover-surface text-sub-text hover:text-main-text"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>

      <p className="text-sub-text leading-relaxed">{concept.summary}</p>

      <div className="pt-2 flex justify-end">
        <button
          onClick={() => {
            onJumpToSection(concept.targetSectionId);
            onClose();
          }}
          className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-accent-color text-white font-medium text-[11px] hover:opacity-90 transition-opacity"
        >
          <span>Jump to Section</span>
          <ExternalLink className="w-3 h-3" />
        </button>
      </div>
    </div>
  );
};
