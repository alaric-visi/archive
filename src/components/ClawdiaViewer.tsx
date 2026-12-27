import React from 'react';
import { Scene3DViewer } from './Scene3DViewer';

export interface ClawdiaViewerProps {
  code?: string;
}

export const ClawdiaViewer: React.FC<ClawdiaViewerProps> = () => <Scene3DViewer slug="clawdia" />;
