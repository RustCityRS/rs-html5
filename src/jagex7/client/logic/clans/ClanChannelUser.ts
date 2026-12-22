// 858 bootstrap.bfx (module 666)
export class ClanChannelUser {
    declare name: any;
    declare member8321: any;
    declare worldId: any;
    declare member9739: any;
    declare member9740: any;
    declare member3535: any;
    constructor(e, d, worldId, g, b?: any) {
        this.name = e;
        this.member8321 = d;
        this.worldId = worldId;
        this.member9739 = g;
        this.member9740 = b;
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
    member9743(e, worldId, d, g, b) {
        this.member8321 = e;
        this.worldId = worldId;
        this.member3535 = d;
        this.name = g;
        this.member9740 = b;
    }
}
