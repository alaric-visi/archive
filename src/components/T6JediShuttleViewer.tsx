import React from 'react';
import { Scene3DViewer } from './Scene3DViewer';

export interface T6JediShuttleViewerProps {
  code?: string;
}

export const T6JediShuttleViewer: React.FC<T6JediShuttleViewerProps> = () => <Scene3DViewer slug="t-6-jedi-shuttle" />;
