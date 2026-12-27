import React from 'react';
import { Scene3DViewer } from './Scene3DViewer';

export interface PipViewerProps {
  code?: string;
}

export const PipViewer: React.FC<PipViewerProps> = () => <Scene3DViewer slug="pip" />;
