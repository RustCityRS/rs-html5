export type FileSuccess = (filename: string) => void;
export type ReadSuccess = (filename: string, bytes: ArrayBuffer | null) => void;
export type FileFailure = (filename: string, reason: string) => void;
export type FileListing = Record<string, { name: string; member3781?: Date | number; size?: number }>;
export type ListSuccess = (files: FileListing) => void;

export interface CacheStorage {
    member3560?: () => void;
    member3238(): string;
    member3558(): void;
    ready(): boolean;
    writeFile(filename: string, bytes: ArrayBuffer, append: boolean, success?: FileSuccess, failure?: FileFailure): void;
    readFile(filename: string, success?: ReadSuccess, failure?: FileFailure): void;
    deleteFile(filename: string, success?: FileSuccess, failure?: FileFailure): void;
    reset(success?: () => void, failure?: () => void): void;
    listFiles(success: ListSuccess, failure?: FileFailure): void;
}
