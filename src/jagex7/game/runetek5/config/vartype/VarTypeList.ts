// 858 bootstrap.bae (module 779)
import type { PacketLong, Packet } from '../../../../bytepacking/Packet';
import type { Js5ResourceProvider } from '../../../../js5/Js5ResourceProvider';
import type { VarDomainType } from './constants/VarDomainType';
import { LRUCache } from '../../../../datastructure/LRUCache';
import { Js5Archive } from '../Js5Archive';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { VarType } from './VarType';
import { BaseVarType } from './BaseVarType';

interface VarValue {
    readonly id: number;
    readonly value: number | string | PacketLong;
}

export class VarTypeList {
    private readonly lruCache = new LRUCache<VarType>({ cacheSize: 1024 });
    private readonly capacity: number;

    constructor(
        private readonly resources: typeof Js5ResourceProvider,
        private readonly group: { groupId: number; priority: number },
        private readonly domain: VarDomainType
    ) {
        this.capacity = resources.getIndex(Js5Archive.JS5_CONFIG).getGroupFileArrayLength(group.groupId);
    }

    getCapacity(): number {
        return this.capacity;
    }

    resetCache(): void {
        this.lruCache.reset();
    }

    cleanCache(age: number): void {
        this.lruCache.clean(age);
    }

    decodeValue(packet: Packet): VarValue | null {
        const id = packet.g2();
        const type = this.list(id);
        if (type === null) {
            return null;
        }

        const base = type.scriptVarType.baseVarType;
        if (base === BaseVarType.INTEGER) {
            return { id, value: packet.g4() };
        }
        if (base === BaseVarType.LONG) {
            return { id, value: packet.g8() };
        }
        if (base === BaseVarType.STRING) {
            return { id, value: packet.gjstr() };
        }
        throw new Error('Unsupported variable type for ' + id);
    }

    encodeValue({ id, value }: VarValue, packet: Packet): void {
        packet.p2(id);
        const base = this.list(id).scriptVarType.baseVarType;
        if (base === BaseVarType.INTEGER) {
            packet.p4(value as number);
        } else if (base === BaseVarType.LONG) {
            packet.p8(value as PacketLong);
        } else if (base === BaseVarType.STRING) {
            packet.pjstr(value as string, true);
        } else {
            throw new Error('Unsupported variable type for ' + id);
        }
    }

    list(id: number): VarType | null {
        const cached = this.lruCache.find(id);
        if (cached !== null) {
            return cached;
        }
        const file = this.resources.getFile(Js5Archive.JS5_CONFIG, this.group.groupId, id, Js5FetchPriority.SHARED, this.group.priority);
        if (file === null) {
            return null;
        }
        const type = new VarType(id, this.domain);
        if (file !== undefined) {
            type.decode(file);
        }
        this.lruCache.put(type, 1, id);
        return type;
    }
}
