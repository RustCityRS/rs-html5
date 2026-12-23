// 858 module 2. Shared by the window and its workers.
import type { RequestFileSystem, WebSqlDatabase } from '../../hal/file/LegacyStorage';

export type QuotaCallback = (usage: number, quota: number) => void;
export type QuotaErrorCallback = (error: { member3463?: string; code?: number }) => void;

interface BrowserStorage {
    queryUsageAndQuota(success: QuotaCallback, failure?: QuotaErrorCallback): void;
    requestQuota(size: number, success: (size: number) => void, failure: QuotaErrorCallback): void;
}

interface StorageInfo {
    PERSISTENT: number;
    TEMPORARY: number;
    queryUsageAndQuota(type: number, success: QuotaCallback, failure?: QuotaErrorCallback): void;
    requestQuota(type: number, size: number, success: (size: number) => void, failure: QuotaErrorCallback): void;
}

interface BlobBuilder {
    append(buffer: ArrayBuffer): void;
    getBlob(type: string): Blob;
}

type OpenDatabase = (name: string, version: string, description: string, size: number) => WebSqlDatabase;

export class BrowserRuntime {
    static readonly debug = false;
    static readonly clientPage = /client|bestiary|worldviewer/.test(self.location.href);
    // A directory URL can serve the launcher without a page filename.
    static readonly preloadPage = BrowserRuntime.clientPage || /^\/html5\/?$/.test(self.location.pathname);

    static getPrefixedProperty<T>(target: { postMessage: T }, name: 'postMessage'): T;
    static getPrefixedProperty(target: Window, name: 'requestAnimationFrame'): typeof window.requestAnimationFrame | undefined;
    static getPrefixedProperty(target: Window, name: 'cancelAnimationFrame'): typeof window.cancelAnimationFrame | undefined;
    static getPrefixedProperty(target: Window, name: 'indexedDB'): IDBFactory | undefined;
    static getPrefixedProperty(target: Window, name: 'localStorage' | 'sessionStorage'): Storage | undefined;
    static getPrefixedProperty(target: Window, name: 'Blob'): typeof Blob | undefined;
    static getPrefixedProperty(target: Window, name: 'BlobBuilder'): (() => BlobBuilder) | undefined;
    static getPrefixedProperty(target: Window, name: 'requestFileSystem'): RequestFileSystem | undefined;
    static getPrefixedProperty(target: Window, name: 'openDatabase'): OpenDatabase | undefined;
    static getPrefixedProperty(target: Window, name: 'storageInfo'): StorageInfo | undefined;
    static getPrefixedProperty(target: Navigator, name: 'persistentStorage' | 'temporaryStorage'): BrowserStorage | undefined;
    static getPrefixedProperty(target: Window | Document, name: 'audioContext'): typeof AudioContext | undefined;
    static getPrefixedProperty(target: object, name: string): unknown;
    static getPrefixedProperty(target: object, name: string): unknown {
        const properties = target as Record<string, unknown>;
        if (properties[name]) {
            return properties[name];
        }
        const suffix = name[0].toUpperCase() + name.slice(1);
        return properties['webkit' + suffix] ?? properties['moz' + suffix] ?? properties['ms' + suffix];
    }
}
