// APIs exposed by the 858 client's prefixed filesystem and WebSQL backends.
export interface LegacyFileWriter {
    length: number;
    onwriteend: () => void;
    onerror: (error: DOMException) => void;
    seek(position: number): void;
    truncate(length: number): void;
    write(data: Blob, type?: string): void;
}

export interface LegacyFile {
    name: string;
    getMetadata(success: (metadata: { modificationTime: Date; size: number }) => void, failure: () => void): void;
    file(success: (file: File) => void, failure: (error: DOMException) => void): void;
    remove(success: () => void, failure: (error: DOMException) => void): void;
    moveTo(directory: LegacyDirectory, filename: string, success: (file: LegacyFile) => void): void;
    createWriter(success: (writer: LegacyFileWriter) => void, failure: (error: DOMException) => void): void;
}

export interface LegacyDirectory {
    getDirectory(
        path: string,
        options: { create: boolean },
        success: (dir: LegacyDirectory) => void,
        failure: (error: DOMException) => void
    ): void;
    getFile(
        path: string,
        options: { create?: boolean; member9813?: boolean },
        success: (file: LegacyFile) => void,
        failure: (error: DOMException) => void
    ): void;
    removeRecursively(success: () => void, failure?: () => void): void;
    createReader(): { readEntries(success: (files: LegacyFile[]) => void, failure?: () => void): void };
}

export interface LegacyFileSystem {
    root: LegacyDirectory;
}

export type RequestFileSystem = (
    type: number,
    size: number,
    success: (fs: LegacyFileSystem) => void,
    error: (e: DOMException) => void
) => void;

interface SqlResult {
    rows: {
        length: number;
        item(index: number): { filename: string; data: string; updateTime: number };
    };
}

export interface SqlError {
    message: string;
    member3463?: string;
}

interface SqlTransaction {
    executeSql(
        statement: string,
        values?: (string | number)[],
        success?: (transaction: SqlTransaction, result: SqlResult) => void,
        failure?: (transaction: SqlTransaction, error: SqlError) => void
    ): void;
}

export interface WebSqlDatabase {
    version: string;
    changeVersion(
        previous: string,
        next: string,
        update: (transaction: SqlTransaction) => void,
        failure: (error: SqlError) => void,
        success: () => void
    ): void;
    transaction(update: (transaction: SqlTransaction) => void): void;
    readTransaction(read: (transaction: SqlTransaction) => void): void;
}
