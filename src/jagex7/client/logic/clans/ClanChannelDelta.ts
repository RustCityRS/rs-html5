// 858 bootstrap.tu (module 669)
import type { ClanChannel } from './ClanChannel';
import type { Packet, PacketLong } from '../../../bytepacking/Packet';

const b = 1;
const c = 3;
const d = 4;
const a = 5;
interface ChannelUpdate {
    decode(packet: Packet): void;
    apply(channel: ClanChannel): void;
}

export class ClanChannelDelta {
    private updates: ChannelUpdate[];
    private expectedRevision: number;

    constructor(packet: Packet) {
        this.decode(packet);
    }

    applyToClanChannel(s: ClanChannel) {
        if (s.getRevision() !== this.expectedRevision) {
            throw new Error();
        }
        for (let r = 0; r < this.updates.length; r++) {
            this.updates[r].apply(s);
        }
        s.member8409();
    }

    private decode(packet: Packet) {
        let u: ChannelUpdate;

        packet.g8();
        const r = packet.g8();
        this.expectedRevision = r.high * Math.pow(2, 32) + r.low;
        this.updates = [];
        let s = packet.g1();
        while (s !== 0) {
            if (s === b) {
                u = new AddUser();
            } else if (s === c) {
                u = new RemoveUser();
            } else if (s === d) {
                u = new UpdateChannel();
            } else if (s === a) {
                u = new UpdateUser();
            } else {
                throw new Error();
            }
            u.decode(packet);
            this.updates.push(u);
            s = packet.g1();
        }
    }
}

class AddUser {
    name: string | undefined;
    worldId: number;
    member8321: number;
    member9739: PacketLong;

    constructor() {}

    decode(packet: Packet) {
        if (packet.g1() !== 255) {
            throw new Error();
        }
        this.name = packet.gjstr();
        if (this.name === '') {
            this.name = undefined;
        }
        this.worldId = packet.g2();
        this.member8321 = packet.g1s();
        this.member9739 = packet.g8();
    }

    apply(r: ClanChannel) {
        r.member9757(this.name, this.member8321, this.worldId, this.member9739);
    }
}

class RemoveUser {
    member8319: number;
    member9759: number;

    constructor() {}

    decode(packet: Packet) {
        this.member8319 = packet.g2();
        this.member9759 = packet.g1();
        if (packet.g1() !== 255) {
            throw new Error();
        }
    }

    apply(r: ClanChannel) {
        r.member9758(this.member8319);
    }
}

class UpdateUser {
    member8319: number;
    member8321: number;
    worldId: number;
    member3535: PacketLong;
    name: string;
    member9740: boolean;

    constructor() {}

    decode(packet: Packet) {
        packet.g1();
        this.member8319 = packet.g2();
        this.member8321 = packet.g1s();
        this.worldId = packet.g2();
        this.member3535 = packet.g8();
        this.name = packet.gjstr();
        this.member9740 = packet.g1() === 1;
    }

    apply(s: ClanChannel) {
        const user = s.getUser(this.member8319);
        user.member9743(this.member8321, this.worldId, this.member3535, this.name, this.member9740);
    }
}

class UpdateChannel {
    member2790: string | undefined;
    member9751: boolean;
    member9752: number;
    member9753: number;

    constructor() {}

    decode(packet: Packet) {
        this.member2790 = packet.gjstr();
        if (this.member2790 === '') {
            this.member2790 = undefined;
        } else {
            this.member9751 = packet.g1() === 1;
            this.member9752 = packet.g1s();
            this.member9753 = packet.g1s();
        }
    }

    apply(r: ClanChannel) {
        r.member8439(this.member2790, this.member9751, this.member9752, this.member9753);
    }
}
