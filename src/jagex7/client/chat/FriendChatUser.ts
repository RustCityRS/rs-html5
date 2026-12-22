// 858 bootstrap.kc (module 740)
import { StringTools } from '../../core/stringtools/StringTools';
export class FriendChatUser {
    declare name: any;
    declare member10097: any;
    declare world: any;
    declare member8321: any;
    declare member9329: any;
    constructor(e, world, d, b) {
        if (e === undefined || world === undefined || d === undefined || b === undefined) {
            throw new Error('1300 ');
        }
        this.name = e;
        this.member10097 = StringTools.toBaseDisplayName(this.name);
        this.world = world;
        this.member8321 = d;
        this.member9329 = b;
    }
    getDisplayName() {
        return this.name;
    }
    member10098() {
        return this.member10097;
    }
    getWorld() {
        return this.world;
    }
    getRank() {
        return this.member8321;
    }
    member8175() {
        return this.member9329;
    }
}
