/**
 * Canvas Navbar Component File
 * Hardcoded; Can be made generic when systemwide Navbar is implemented
 * Currently Recives Functionality/Logic from @function WorkflowNavbar of src\app\action-flow\work-flow\canvas.tsx
 */

'use client';

import React from 'react';
import { Button } from '@/cuteui/components/button/button';
import { ArrowLeft, FloppyDisk, Export } from '@phosphor-icons/react';

interface CanvasNavbarProps {
  onBack?: () => void;
  onSave?: () => void;
  onExport?: () => void;
}

export const CanvasNavbar: React.FC<CanvasNavbarProps> = ({ onBack, onSave, onExport }) => {
  return (
    <div className="absolute top-4 left-1/2 transform -translate-x-1/2 z-10 bg-white/90 backdrop-blur-sm rounded-xl shadow-lg border border-text-secondary/30 px-4 py-2 flex items-center gap-3">
      <Button
        variant="outlined"
        text={<ArrowLeft size={16} />}
        color="light"
        onClick={onBack || (() => {})}
        classname="min-w-0 px-3 py-2 rounded-lg"
      />

      <div className="mx-2 h-6 w-px bg-gray-300"></div>

      <Button
        variant="outlined"
        text={
          <span className="flex items-center gap-2 text-sm font-medium">
            <FloppyDisk size={16} />
            Save
          </span>
        }
        color="light"
        onClick={onSave || (() => {})}
        classname="min-w-0 px-3 py-2 rounded-lg"
      />

      <Button
        variant="outlined"
        text={
          <span className="flex items-center gap-2 p-2 text-sm font-medium">
            <Export size={16} />
            Export
          </span>
        }
        color="light"
        onClick={onExport || (() => {})}
        classname="min-w-0 px-3 py-2 rounded-lg"
      />
    </div>
  );
};
