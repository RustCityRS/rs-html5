// 858 bootstrap.bfq (module 285)
import type { CacheStorage, FileSuccess, ReadSuccess, FileFailure, ListSuccess } from '../../hal/file/CacheStorage';

interface Operation {
    id: number;
    name: string;
}

interface PendingOperation {
    requestType: Operation;
    filename?: string;
    run(): void;
}

export class DiskCache {
    static readonly member3563 = { id: 0, name: '' };
    static readonly WRITE = { id: 1, name: '' };
    static readonly DELETE = { id: 2, name: '' };
    static readonly RESET = { id: 3, name: '' };
    static readonly BUSY = { id: 4, name: '' };
    static readonly member3564 = { id: 5, name: '' };

    private readonly active = new Map<string, Operation>();
    private readonly pending: PendingOperation[] = [];

    private resetRequested = false;
    private resetting = false;
    private status = 'Wait...';

    constructor(private readonly storage: CacheStorage) {
        storage.member3560 = () => this.drain();
    }

    static printStacks(): void {}

    member3238(): string {
        return this.status;
    }

    member3558(): void {
        this.storage.member3558();
        this.status = 'FQ:' + this.active.size + ', ' + this.storage.member3238();
    }

    member3559(): number {
        return this.active.size;
    }

    ready(): boolean {
        return this.storage.ready() && !this.resetRequested;
    }

    getFileStatus(filename: string): Operation | undefined {
        return this.ready() ? this.active.get(filename) : DiskCache.BUSY;
    }

    member3562(filename: string, type: Operation): boolean {
        return (
            this.active.get(filename) === type || this.pending.some((entry) => entry.filename === filename && entry.requestType === type)
        );
    }

    writeFile(filename: string, data: ArrayBuffer, append: boolean, success?: FileSuccess, failure?: FileFailure): void {
        if (!this.ready() || this.active.has(filename)) {
            this.pending.push({
                filename,
                requestType: DiskCache.WRITE,
                run: () => this.writeFile(filename, data, append, success, failure)
            });
            return;
        }
        this.active.set(filename, DiskCache.WRITE);
        this.storage.writeFile(
            filename,
            data,
            append,
            (name) => {
                this.complete(name);
                success?.(name);
            },
            (name) => {
                this.complete(name);
                failure?.(name, '');
            }
        );
    }

    readFile(filename: string, success?: ReadSuccess, failure?: FileFailure): void {
        if (!this.ready() || this.active.has(filename)) {
            this.pending.push({ filename, requestType: DiskCache.member3563, run: () => this.readFile(filename, success, failure) });
            return;
        }
        this.active.set(filename, DiskCache.member3563);
        this.storage.readFile(
            filename,
            (name, data) => {
                this.complete(name);
                success?.(name, data);
            },
            (name) => {
                this.complete(name);
                failure?.(name, '');
            }
        );
    }

    deleteFile(filename: string, success?: FileSuccess, failure?: FileFailure): void {
        if (!this.ready() || this.active.has(filename)) {
            this.pending.push({ filename, requestType: DiskCache.DELETE, run: () => this.deleteFile(filename, success, failure) });
            return;
        }
        this.active.set(filename, DiskCache.DELETE);
        this.storage.deleteFile(
            filename,
            (name) => {
                this.complete(name);
                success?.(name);
            },
            (name) => {
                this.complete(name);
                failure?.(name, '');
            }
        );
    }

    reset(success?: () => void, failure?: () => void): void {
        this.resetRequested = true;
        if (!this.storage.ready()) {
            this.pending.unshift({ requestType: DiskCache.RESET, run: () => this.reset(success, failure) });
            return;
        }
        if (this.resetting || this.active.size > 0) {
            this.pending.push({ requestType: DiskCache.RESET, run: () => this.reset(success, failure) });
            return;
        }
        this.resetting = true;
        this.storage.reset(() => {
            this.active.clear();
            this.resetting = this.resetRequested = false;
            this.drain();
            success?.();
        }, failure);
    }

    listFiles(success: ListSuccess, failure?: FileFailure): void {
        if (!this.ready()) {
            this.pending.push({ requestType: DiskCache.member3564, run: () => this.listFiles(success, failure) });
            return;
        }
        this.storage.listFiles(success, failure);
    }

    private drain(): void {
        const count = this.pending.length;
        for (let i = 0; i < count; i++) {
            this.pending.shift().run();
        }
    }

    private complete(filename: string): void {
        this.active.delete(filename);
        for (let i = 0; i < this.pending.length; i++) {
            const operation = this.pending[i];
            if (operation.filename === filename || (operation.filename === undefined && i === 0)) {
                this.pending.splice(i, 1);
                operation.run();
                return;
            }
            if (operation.filename === undefined) {
                return;
            }
        }
    }
}
