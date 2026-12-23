// 858 bootstrap.ban (module 772)
import type { Js5ResourceProvider } from '../../../../../js5/Js5ResourceProvider';
import type { ConfigProvider } from '../../../../../client/config/ConfigProvider';
import { LRUCache } from '../../../../../datastructure/LRUCache';
import { Js5Archive } from '../../Js5Archive';
import { Js5ConfigGroup } from '../../Js5ConfigGroup';
import { Js5FetchPriority } from '../../../../../constants/Js5FetchPriority';
import { VarBitType } from './VarBitType';

export class VarBitTypeList {
    private readonly lruCache = new LRUCache<VarBitType>({ cacheSize: 128 });
    private readonly capacity: number;

    constructor(
        private readonly resources: typeof Js5ResourceProvider,
        private readonly configs: typeof ConfigProvider
    ) {
        this.capacity = resources.getIndex(Js5Archive.JS5_CONFIG).getGroupFileArrayLength(Js5ConfigGroup.VAR_BIT.groupId);
    }

    getCapacity(): number {
        return this.capacity;
    }

    list(id: number): VarBitType | null {
        const cached = this.lruCache.find(id);
        if (cached !== null) {
            return cached;
        }
        const group = Js5ConfigGroup.VAR_BIT;
        const file = this.resources.getFile(Js5Archive.JS5_CONFIG, group.groupId, id, Js5FetchPriority.SHARED, group.priority);
        if (file === null) {
            return null;
        }
        const type = new VarBitType(id);
        if (file !== undefined && !type.decode(file, this.configs)) {
            return null;
        }
        this.lruCache.put(type, 1, id);
        return type;
    }

    resetCache() {
        this.lruCache.reset();
    }

    cleanCache(age: number) {
        this.lruCache.clean(age);
    }
}
