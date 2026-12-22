// 858 bootstrap.nu (module 781)
import { Js5Archive } from './Js5Archive';
import { Js5ConfigGroup } from './Js5ConfigGroup';
import { LRUCache } from '../../../datastructure/LRUCache';
import { Js5FetchPriority } from '../../../constants/Js5FetchPriority';
import type { Packet } from '../../../bytepacking/Packet';
import type { Js5ResourceProvider } from '../../../js5/Js5ResourceProvider';

interface ConfigRecord {
    decode(packet: Packet): void;
}

interface ConfigListOptions<T extends ConfigRecord> {
    modeGame: unknown;
    language: unknown;
    js5ResourceProvider: typeof Js5ResourceProvider;
    group: { groupId: number; fileBits?: number; priority: number };
    archive?: typeof Js5Archive.JS5_CONFIG;
    configTypeConstructor: (options: { myID: number; myList: ConfigTypeList<T> }) => T;
}

export interface ConfigTypeList<T extends ConfigRecord> {
    getResourceProvider(): typeof Js5ResourceProvider;
    getCapacity(): number;
    list(id: number): T | null;
    resetCache(): void;
    cleanCache(age: number): void;
}

/** Small config types share a single JS5 group. Larger ones split each ID into a group and a file number. */
export function ConfigTypeList<T extends ConfigRecord>(options: ConfigListOptions<T>): ConfigTypeList<T> {
    const {
        modeGame,
        language,
        js5ResourceProvider: resources,
        group,
        configTypeConstructor: create,
        archive = Js5Archive.JS5_CONFIG
    } = options;
    if (modeGame === undefined || language === undefined || !resources || !group || !create) throw new Error('959 ');
    const cache = new LRUCache({ cacheSize: 512 });
    const { groupId, fileBits, priority } = group;
    const index = resources.getIndex(archive);
    const highest = fileBits === undefined ? groupId : index.getHighestGroupId();
    const firstId = fileBits === undefined ? 0 : highest * Js5ConfigGroup.getGroupSize(fileBits);
    const capacity = firstId + index.getGroupFileArrayLength(highest);
    const types: ConfigTypeList<T> = {
        getResourceProvider: () => resources,
        getCapacity: () => capacity,
        list(id) {
            const cached = cache.find(id);
            if (cached !== null) return cached;

            const group = fileBits === undefined ? groupId : Js5ConfigGroup.getClientGroupID(id, fileBits);
            const file = fileBits === undefined ? id : Js5ConfigGroup.getClientFileID(id, fileBits);
            const data = resources.getFile(archive, group, file, Js5FetchPriority.member840, priority);
            // A null response means the request is pending. Missing files use the default record.
            if (data === null) return null;
            const record = create({ myID: id, myList: types });
            if (data !== undefined) record.decode(data);
            cache.put(record, 1, id);
            return record;
        },
        resetCache: () => cache.reset(),
        cleanCache: (age) => cache.clean(age)
    };
    return types;
}
