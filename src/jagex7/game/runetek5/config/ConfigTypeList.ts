// 858 bootstrap.nu (module 781)
import { Js5Archive } from './Js5Archive';
import { Js5ConfigGroup } from './Js5ConfigGroup';
import { LRUCache } from '../../../datastructure/LRUCache';
import { Js5FetchPriority } from '../../../constants/Js5FetchPriority';
import type { Packet } from '../../../bytepacking/Packet';
import type { Js5ResourceProvider } from '../../../js5/Js5ResourceProvider';
import type { Js5ArchiveSettings } from '../../../js5/Js5ArchiveSettings';

interface ConfigRecord {
    decode(packet: Packet): void;
}

type ConfigTypeConstructor<T extends ConfigRecord> = new (id: number, list: ConfigTypeList<T>) => T;

/** Small config types share a single JS5 group. Larger ones split each ID into a group and a file number. */
export class ConfigTypeList<T extends ConfigRecord> {
    private readonly resources: typeof Js5ResourceProvider;
    private readonly recordConstructor: ConfigTypeConstructor<T>;
    private readonly archive: Js5ArchiveSettings;
    private readonly cache: LRUCache<T>;
    private readonly groupId: number;
    private readonly fileBits: number | undefined;
    private readonly priority: number;
    private readonly capacity: number;

    constructor(
        resources: typeof Js5ResourceProvider,
        group: { groupId: number; fileBits?: number; priority: number },
        recordConstructor: ConfigTypeConstructor<T>,
        archive: Js5ArchiveSettings = Js5Archive.JS5_CONFIG
    ) {
        this.resources = resources;
        this.recordConstructor = recordConstructor;
        this.archive = archive;
        this.cache = new LRUCache<T>({ cacheSize: 512 });

        const { groupId, fileBits, priority } = group;
        this.groupId = groupId;
        this.fileBits = fileBits;
        this.priority = priority;

        const index = this.resources.getIndex(this.archive);
        const highest = this.fileBits === undefined ? this.groupId : index.getHighestGroupId();
        const firstId = this.fileBits === undefined ? 0 : highest * Js5ConfigGroup.getGroupSize(this.fileBits);
        this.capacity = firstId + index.getGroupFileArrayLength(highest);
    }

    getResourceProvider(): typeof Js5ResourceProvider {
        return this.resources;
    }

    getCapacity(): number {
        return this.capacity;
    }

    list(id: number): T | null {
        const cached = this.cache.find(id);
        if (cached !== null) {
            return cached;
        }

        const group = this.fileBits === undefined ? this.groupId : Js5ConfigGroup.getClientGroupID(id, this.fileBits);
        const file = this.fileBits === undefined ? id : Js5ConfigGroup.getClientFileID(id, this.fileBits);
        const data = this.resources.getFile(this.archive, group, file, Js5FetchPriority.SHARED, this.priority);
        // A null response means the request is pending. Missing files use the default record.
        if (data === null) {
            return null;
        }
        const record = new this.recordConstructor(id, this);
        if (data !== undefined) {
            record.decode(data);
        }
        this.cache.put(record, 1, id);
        return record;
    }

    resetCache(): void {
        this.cache.reset();
    }

    cleanCache(age: number): void {
        this.cache.clean(age);
    }
}
