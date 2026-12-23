// 858 bootstrap.kc (module 740)
import { StringTools } from '../../core/stringtools/StringTools';

export class FriendChatUser {
    readonly name: string;
    readonly sortName: string;
    readonly world: number;
    readonly rank: number;
    readonly worldName: string;

    constructor(name: string, world: number, rank: number, worldName: string) {
        this.name = name;
        this.sortName = StringTools.toBaseDisplayName(this.name);
        this.world = world;
        this.rank = rank;
        this.worldName = worldName;
    }

    getDisplayName(): string {
        return this.name;
    }

    getSortName(): string {
        return this.sortName;
    }

    getWorld(): number {
        return this.world;
    }

    getRank(): number {
        return this.rank;
    }

    getWorldName(): string {
        return this.worldName;
    }
}
