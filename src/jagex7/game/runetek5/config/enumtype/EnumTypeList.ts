// 858 bootstrap.bbi (module 770)
import type { Js5ArchiveSettings } from '../../../../js5/Js5ArchiveSettings';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { LRUCache } from '../../../../datastructure/LRUCache';
import type { Js5ResourceProvider } from '../../../../js5/Js5ResourceProvider';
import { Js5Archive } from '../Js5Archive';
import { Js5ConfigGroup } from '../Js5ConfigGroup';
import { EnumType } from './EnumType';

export class EnumTypeList {
    private readonly resources: typeof Js5ResourceProvider;

    private readonly cache: LRUCache<EnumType>;
    private readonly archive: Js5ArchiveSettings;
    private readonly fileBits: 8;
    private readonly priority: 0;
    private readonly capacity: number;

    constructor(resources: typeof Js5ResourceProvider) {
        this.resources = resources;
        this.cache = new LRUCache<EnumType>({ cacheSize: 128 });
        this.archive = Js5Archive.JS5_CONFIG_ENUM;
        const { fileBits, priority } = Js5ConfigGroup.ENUMTYPE;
        this.fileBits = fileBits;
        this.priority = priority;
        const index = resources.getIndex(this.archive);
        const lastGroup = index.getHighestGroupId();
        this.capacity = lastGroup * Js5ConfigGroup.getGroupSize(this.fileBits) + index.getGroupFileArrayLength(lastGroup);
    }

    getCapacity() {
        return this.capacity;
    }

    list(id: number): EnumType | null {
        const cached = this.cache.find(id);
        if (cached !== null) {
            return cached;
        }

        const groupId = Js5ConfigGroup.getClientGroupID(id, this.fileBits);
        const fileId = Js5ConfigGroup.getClientFileID(id, this.fileBits);
        const data = this.resources.getFile(this.archive, groupId, fileId, Js5FetchPriority.SHARED, this.priority);
        if (data === null) {
            return null;
        }

        const record = new EnumType();
        if (data !== undefined) {
            record.decode(data);
        }
        this.cache.put(record, 1, id);
        return record;
    }

    resetCache() {
        return this.cache.reset();
    }

    cleanCache(age: number) {
        return this.cache.clean(age);
    }
}
