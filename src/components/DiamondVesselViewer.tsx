import React from 'react';
import { Scene3DViewer } from './Scene3DViewer';

export interface DiamondVesselViewerProps {
  code?: string;
}

export const DiamondVesselViewer: React.FC<DiamondVesselViewerProps> = () => <Scene3DViewer slug="borg-diamond" />;
