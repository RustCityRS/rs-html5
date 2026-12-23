// 858 bootstrap.bfx (module 666)
import type { PacketLong } from '../../../bytepacking/Packet';

export class ClanChannelUser {
    name: string | undefined;
    member8321: number;
    worldId: number;

    readonly member9739: number | PacketLong;

    member9740: boolean | undefined;
    member3535: PacketLong | undefined;

    constructor(name: string | undefined, rank: number, worldId: number, userId: number | PacketLong, flag?: boolean) {
        this.name = name;
        this.member8321 = rank;
        this.worldId = worldId;
        this.member9739 = userId;
        this.member9740 = flag;
    }

    getDisplayName() {
        return this.name;
    }

    getWorldID() {
        return this.worldId;
    }

    getRank() {
        return this.member8321;
    }

    member9741() {
        return this.member9739;
    }

    member9742() {
        return this.member9740;
    }

    member9743(e: number, worldId: number, d: PacketLong, g: string, b?: boolean) {
        this.member8321 = e;
        this.worldId = worldId;
        this.member3535 = d;
        this.name = g;
        this.member9740 = b;
    }
}
