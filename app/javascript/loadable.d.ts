declare module '@loadable/component' {
  import type { ComponentType, ReactNode } from 'react';

  interface LoadableOptions {
    fallback?: ReactNode;
  }

  export default function loadable<Props extends object = Record<string, never>>(
    loader: () => Promise<{ default: ComponentType<Props> }>,
    options?: LoadableOptions
  ): ComponentType<Props>;

  export function loadableReady(done?: () => void): void;
}

declare module '@loadable/server' {
  import type { ReactElement } from 'react';

  interface ChunkExtractorOptions {
    entrypoints?: string[];
    statsFile: string;
  }

  export class ChunkExtractor {
    constructor(options: ChunkExtractorOptions);
    collectChunks(element: ReactElement): ReactElement;
    getLinkTags(): string;
    getStyleTags(): string;
    getScriptTags(): string;
  }
}
