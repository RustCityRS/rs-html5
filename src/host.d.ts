// Optional browser hooks provided by the original 858 launcher or a local host.
interface Window {
    clientParametersObfuscated?: Record<string, string>;
    clientParametersLocal?: Record<string, string>;
    debugMonitorUsingHTML?: boolean;
    openjs?(url: string): void;
    setLocalStorageCallbacks(onGet: unknown, onSet: unknown): void;
    webkitAudioContext?: typeof AudioContext;
    requestFileSystem?(type: number, size: number, success: (fs: unknown) => void, error: (e: unknown) => void): void;
    readonly PERSISTENT: number;
    readonly TEMPORARY: number;
    gc?(): void;
    requireJS_logConstructionCounts?(): string;
}
