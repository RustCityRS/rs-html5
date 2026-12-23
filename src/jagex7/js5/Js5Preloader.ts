// 858 bootstrap.baq (module 541)
import type { Js5MasterIndex } from './index/Js5MasterIndex';
import type { Js5ArchiveSet } from './Js5ArchiveSet';
import type { Js5ArchiveSettings } from './Js5ArchiveSettings';
import type { Js5ResourceProvider } from './Js5ResourceProvider';

type Archive = Js5ArchiveSettings;
type Provider = Pick<typeof Js5ResourceProvider, 'getMasterIndex' | 'getIndex' | 'prefetchGroup'>;

interface ArchiveProgress {
    archive: Archive;
    bytes: number;
    groups?: Uint32Array;
    completed: number;
}

export class Js5Preloader {
    private readonly ordered: Archive[] = [];

    private limit = 0;
    private master: Js5MasterIndex | null = null;
    private totalBytes = 0;
    private archiveIndex = 0;
    private groupIndex = 0;

    private readonly plan: ArchiveProgress[] = [];
    private readonly pending: { entry: ArchiveProgress; group: number }[] = [];

    constructor(
        private readonly provider: Provider,
        archives: Js5ArchiveSet
    ) {
        if (this.provider === undefined) {
            throw new Error('1171 ');
        }

        for (let archive = archives.getFirst(); archive !== undefined; archive = archives.getNext()) {
            if (archive.getArchivePriority() !== undefined) {
                this.ordered.push(archive);
            }
        }
        this.ordered.sort((a, b) => a.getArchivePriority() - b.getArchivePriority());
    }

    member4277(): void {
        this.master = null;
        this.totalBytes = this.archiveIndex = this.groupIndex = 0;
        this.plan.length = this.pending.length = 0;
    }

    service(): void {
        if (!this.limit) {
            return;
        }
        const current = this.provider.getMasterIndex();
        if (!current) {
            return;
        }
        if (current !== this.master) {
            this.member4277();
            this.master = current;
            for (const archive of this.ordered) {
                // An archive that cannot fit in its disk allocation is loaded on demand.
                const bytes = archive.member791();
                if (!Number.isFinite(bytes) || bytes <= 0) {
                    continue;
                }
                this.totalBytes += bytes;
                this.plan.push({ archive, bytes, completed: 0 });
            }
        }

        // A null result means the cache is still waiting for this group.
        for (let i = this.pending.length - 1; i >= 0; i--) {
            const { entry, group } = this.pending[i];
            if (this.provider.prefetchGroup(entry.archive, group) === null) {
                continue;
            }
            entry.completed++;
            this.pending.splice(i, 1);
        }
        while (this.archiveIndex < this.plan.length && this.pending.length < this.limit) {
            const entry = this.plan[this.archiveIndex];
            entry.groups ??= this.provider.getIndex(entry.archive)?.getGroupIds();
            if (!entry.groups) {
                return;
            }
            if (this.groupIndex === entry.groups.length) {
                this.archiveIndex++;
                this.groupIndex = 0;
                continue;
            }
            const group = entry.groups[this.groupIndex++];
            if (this.provider.prefetchGroup(entry.archive, group) === null) {
                this.pending.push({ entry, group });
            } else {
                entry.completed++;
            }
        }
    }

    member8649(): number {
        if (!this.totalBytes) {
            return 0;
        }
        let loaded = 0;
        for (const { groups, bytes, completed } of this.plan) {
            if (!groups) {
                break;
            }
            loaded += completed === groups.length ? bytes : bytes * (completed / groups.length);
        }
        return Math.floor((loaded * 100) / this.totalBytes);
    }

    member8647(): number {
        return this.limit;
    }

    member8648(requests = 0): void {
        this.limit = requests;
    }

    member3238(): string {
        return this.member8649() + '%';
    }
}
