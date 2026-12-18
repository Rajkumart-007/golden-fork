import type { DetailedHTMLProps, HTMLAttributes, ReactNode } from "react";

export interface ModelViewerElement extends HTMLElement {
  readonly canActivateAR?: boolean;
  activateAR?: () => Promise<void>;
  fieldOfView?: string;
  cameraOrbit?: string;
  resetTurntableRotation?: () => void;
}

export interface ModelViewerAttributes
  extends DetailedHTMLProps<
    HTMLAttributes<ModelViewerElement>,
    ModelViewerElement
  > {
  src?: string;
  "ios-src"?: string;
  poster?: string;
  alt?: string;
  ar?: boolean | string;
  "ar-modes"?: string;
  "ar-placement"?: "floor" | "wall";
  "ar-scale"?: string;
  "xr-environment"?: boolean | string;
  "camera-controls"?: boolean | string;
  "auto-rotate"?: boolean | string;
  "shadow-intensity"?: string;
  "touch-action"?: string;
  "interaction-prompt"?: string;
  loading?: "auto" | "lazy" | "eager";
  children?: ReactNode;
}

declare module "react" {
  namespace JSX {
    interface IntrinsicElements {
      "model-viewer": ModelViewerAttributes;
    }
  }
}
