// Optional browser hooks provided by the original 858 launcher or a local host.
interface Window {
    loggedout?: () => void;
    zap?: () => void;
    unzap?: () => void;
    clientParametersObfuscated?: Record<string, string>;
    clientParametersLocal?: Record<string, string>;
    debugMonitorUsingHTML?: boolean;
    openjs?(url: string): void;
    setLocalStorageCallbacks(onGet: unknown, onSet: unknown): void;
    webkitAudioContext?: typeof AudioContext;
    requestFileSystem?: import('./jagex7/hal/file/LegacyStorage').RequestFileSystem;
    readonly PERSISTENT: number;
    readonly TEMPORARY: number;
    gc?(): void;
    requireJS_logConstructionCounts?(): string;
}

// Bun embeds these resources in the main bundle.
interface ImportMeta {
    readonly clientWorkers: Record<import('./host/ClientWorker').WorkerName, string>;
    readonly clientImages: Record<string, string>;
}
