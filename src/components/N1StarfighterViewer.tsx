import React from 'react';
import { Scene3DViewer } from './Scene3DViewer';

export interface N1StarfighterViewerProps {
  code?: string;
}

export const N1StarfighterViewer: React.FC<N1StarfighterViewerProps> = () => <Scene3DViewer slug="n-1-starfighter" />;
