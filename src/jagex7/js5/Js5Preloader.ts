// 858 bootstrap.baq (module 541)
import type { Js5ArchiveSet } from './Js5ArchiveSet';
import type { Js5ArchiveSettings } from './Js5ArchiveSettings';
import type { Js5ResourceProvider } from './Js5ResourceProvider';

type Archive = ReturnType<typeof Js5ArchiveSettings>;
type Provider = Pick<typeof Js5ResourceProvider, 'getMasterIndex' | 'getIndex' | 'prefetchGroup'>;

interface ArchiveProgress {
    archive: Archive;
    bytes: number;
    groups?: Uint32Array;
    completed: number;
}

export function Js5Preloader(provider: Provider, archives: ReturnType<typeof Js5ArchiveSet>) {
    if (provider === undefined || archives === undefined) throw new Error('1171 ');

    const ordered: Archive[] = [];
    for (let archive = archives.getFirst(); archive !== undefined; archive = archives.getNext()) {
        if (archive.getArchivePriority() !== undefined) ordered.push(archive);
    }
    ordered.sort((a, b) => a.getArchivePriority() - b.getArchivePriority());

    let limit = 0;
    let master: ReturnType<Provider['getMasterIndex']> = null;
    let totalBytes = 0;
    let archiveIndex = 0;
    let groupIndex = 0;
    const plan: ArchiveProgress[] = [];
    const pending: { entry: ArchiveProgress; group: number }[] = [];

    function reset(): void {
        master = null;
        totalBytes = archiveIndex = groupIndex = 0;
        plan.length = pending.length = 0;
    }

    function service(): void {
        if (!limit) return;
        const current = provider.getMasterIndex();
        if (!current) return;
        if (current !== master) {
            reset();
            master = current;
            for (const archive of ordered) {
                // An archive that cannot fit in its disk allocation is loaded on demand.
                const bytes = archive.member791();
                if (!Number.isFinite(bytes) || bytes <= 0) continue;
                totalBytes += bytes;
                plan.push({ archive, bytes, completed: 0 });
            }
        }

        // A null result means the cache is still waiting for this group.
        for (let i = pending.length - 1; i >= 0; i--) {
            const { entry, group } = pending[i];
            if (provider.prefetchGroup(entry.archive, group) === null) continue;
            entry.completed++;
            pending.splice(i, 1);
        }
        while (archiveIndex < plan.length && pending.length < limit) {
            const entry = plan[archiveIndex];
            entry.groups ??= provider.getIndex(entry.archive)?.getGroupIds();
            if (!entry.groups) return;
            if (groupIndex === entry.groups.length) {
                archiveIndex++;
                groupIndex = 0;
                continue;
            }
            const group = entry.groups[groupIndex++];
            if (provider.prefetchGroup(entry.archive, group) === null) pending.push({ entry, group });
            else entry.completed++;
        }
    }

    function percent(): number {
        if (!totalBytes) return 0;
        let loaded = 0;
        for (const { groups, bytes, completed } of plan) {
            if (!groups) break;
            loaded += completed === groups.length ? bytes : bytes * (completed / groups.length);
        }
        return Math.floor((loaded * 100) / totalBytes);
    }

    return {
        service,
        member8647: () => limit,
        member8648: (requests = 0) => {
            limit = requests;
        },
        member4277: reset,
        member3238: () => percent() + '%',
        member8649: percent
    };
}
