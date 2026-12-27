import React from 'react';
import { Scene3DViewer } from './Scene3DViewer';

export interface CanyonRunViewerProps {
  code?: string;
}

export const CanyonRunViewer: React.FC<CanyonRunViewerProps> = () => <Scene3DViewer slug="canyon-run" />;
