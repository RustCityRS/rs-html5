import type { Js5ArchiveSet } from './Js5ArchiveSet';
import type { Js5MasterIndex } from './index/Js5MasterIndex';
import type { Js5ArchiveSettings } from './Js5ArchiveSettings';
import type { Js5ResourceProvider } from './Js5ResourceProvider';

// 858 mapped synthetic type
type PreloadArchive = Js5ArchiveSettings;

// 858 obf: bootstrap.baq.a
// 858 obf: bootstrap.baq
export class Js5Preloader {
    #field_2 = 0;
    readonly #field_3: Pick<typeof Js5ResourceProvider, 'method_1046' | 'method_1047' | 'getIndex'>;
    readonly #field_4: PreloadArchive[];
    #master: Js5MasterIndex | null = null;
    #totalBytes = 0;
    #archiveIndex = 0;
    #groupIndex = 0;
    readonly #plan: {
        // 858 mapped synthetic member
        archive: PreloadArchive;
        // 858 mapped synthetic member
        bytes: number;
        // 858 obf: bootstrap._nmc
        completed: number;
        // 858 mapped synthetic member
        groups?: Uint32Array | null;
    }[];
    readonly #pending: {
        entry: {
            // 858 mapped synthetic member
            archive: PreloadArchive;
            // 858 mapped synthetic member
            bytes: number;
            // 858 obf: bootstrap._nmc
            completed: number;
            // 858 mapped synthetic member
            groups?: Uint32Array | null;
        };
        group: number;
    }[];

    // 858 obf: bootstrap.baq.<init>
    constructor(arg0: Pick<typeof Js5ResourceProvider, 'method_1046' | 'method_1047' | 'getIndex'>, arg1: Js5ArchiveSet) {
        if (arg0 === undefined || arg1 === undefined) {
            throw new Error('1171 ');
        }
        const var1 = false;
        this.#plan = [];
        this.#pending = [];

        this.#field_3 = arg0;
        this.#field_4 = [];
        for (let var5 = arg1.getFirst(); var5 !== undefined; var5 = arg1.getNext()) {
            if (var5.getArchivePriority() !== undefined) {
                this.#field_4.push(var5);
            }
        }
        this.#field_4.sort((arg0: Js5ArchiveSettings, arg1: Js5ArchiveSettings): number => {
            return arg0.getArchivePriority()! - arg1.getArchivePriority()!;
        });
    }

    // 858 obf: bootstrap.baq._pk
    service(): undefined {
        if (!this.#field_2) {
            return;
        }
        const current = this.#field_3.method_1046();
        if (current === null) {
            return;
        }
        if (this.#master !== current) {
            this.method_1226();
            this.#master = current;
            for (const archive of this.#field_4) {
                const bytes = archive.method_381();
                if (Number.isFinite(bytes) && bytes > 0) {
                    this.#plan.push({ archive, bytes, completed: 0 });
                    this.#totalBytes += bytes;
                }
            }
        }
        for (let var1 = this.#pending.length - 1; var1 >= 0; var1--) {
            const { entry, group } = this.#pending[var1];
            if (this.#field_3.method_1047(entry.archive, group) !== null) {
                entry.completed++;
                this.#pending.splice(var1, 1);
            }
        }
        while (this.#pending.length < this.#field_2 && this.#archiveIndex < this.#plan.length) {
            const entry = this.#plan[this.#archiveIndex];
            entry.groups ??= this.#field_3.getIndex(entry.archive)?.method_1012();
            if (!entry.groups) {
                return;
            }
            if (this.#groupIndex === entry.groups.length) {
                this.#archiveIndex++;
                this.#groupIndex = 0;
                continue;
            }
            const group = entry.groups[this.#groupIndex++];
            if (this.#field_3.method_1047(entry.archive, group) === null) {
                this.#pending.push({ entry, group });
            } else {
                entry.completed++;
            }
        }
    }

    // 858 obf: bootstrap.baq._jcf
    method_2176(): number {
        return this.#field_2;
    }

    // 858 obf: bootstrap.baq._jch
    method_2177(arg0: number): void {
        this.#field_2 = arg0;
    }

    // 858 obf: bootstrap.baq._blv
    method_1226(): void {
        this.#master = null;
        this.#totalBytes = this.#archiveIndex = this.#groupIndex = 0;
        this.#plan.length = this.#pending.length = 0;
    }

    // 858 obf: bootstrap.baq._dry
    method_709(): string {
        return this.method_2178() + '%';
    }

    // 858 obf: bootstrap.baq._jcj
    method_2178(): number {
        if (!this.#totalBytes) {
            return 0;
        }
        let loaded = 0;
        for (const { completed, groups, bytes } of this.#plan) {
            if (!groups) {
                break;
            }
            loaded += completed === groups.length ? bytes : bytes * (completed / groups.length);
        }
        return Math.floor((loaded * 100) / this.#totalBytes);
    }
}
