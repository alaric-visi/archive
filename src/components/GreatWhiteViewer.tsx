import React from 'react';
import { Scene3DViewer } from './Scene3DViewer';

export interface GreatWhiteViewerProps {
  code?: string;
}

export const GreatWhiteViewer: React.FC<GreatWhiteViewerProps> = () => <Scene3DViewer slug="great-white" />;
