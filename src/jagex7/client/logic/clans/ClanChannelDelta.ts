// 858 bootstrap.tu (module 669)
const b = 1;
const c = 3;
const d = 4;
const a = 5;
export const ClanChannelDelta = function (k) {
    const m = {} as { applyToClanChannel: typeof q };
    let j;
    let o;
    class ClanChannelDeltaPartg {
        declare name: any;
        declare worldId: any;
        declare member8321: any;
        declare member9739: any;
        constructor() {}
        decode(packet) {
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
        apply(r) {
            r.member9757(this.name, this.member8321, this.worldId, this.member9739);
        }
    }
    class ClanChannelDeltaPartn {
        declare member8319: any;
        declare member9759: any;
        constructor() {}
        decode(packet) {
            this.member8319 = packet.g2();
            this.member9759 = packet.g1();
            if (packet.g1() !== 255) {
                throw new Error();
            }
        }
        apply(r) {
            r.member9758(this.member8319);
        }
    }
    class ClanChannelDeltaParti {
        declare member8319: any;
        declare member8321: any;
        declare worldId: any;
        declare member3535: any;
        declare name: any;
        declare member9740: any;
        constructor() {}
        decode(packet) {
            packet.g1();
            this.member8319 = packet.g2();
            this.member8321 = packet.g1s();
            this.worldId = packet.g2();
            this.member3535 = packet.g8();
            this.name = packet.gjstr();
            this.member9740 = packet.g1() === 1;
        }
        apply(s) {
            const user = s.getUser(this.member8319);
            user.member9743(this.member8321, this.worldId, this.member3535, this.name, this.member9740);
        }
    }
    class ClanChannelDeltaParth {
        declare member2790: any;
        declare member9751: any;
        declare member9752: any;
        declare member9753: any;
        constructor() {}
        decode(packet) {
            this.member2790 = packet.gjstr();
            if (this.member2790 === '') {
                this.member2790 = undefined;
            } else {
                this.member9751 = packet.g1() === 1;
                this.member9752 = packet.g1s();
                this.member9753 = packet.g1s();
            }
        }
        apply(r) {
            r.member8439(this.member2790, this.member9751, this.member9752, this.member9753);
        }
    }
    const e = function (packet) {
        packet.g8();
        const r = packet.g8();
        o = r.high * Math.pow(2, 32) + r.low;
        j = [];
        let s = packet.g1();
        while (s !== 0) {
            var u;
            switch (s) {
                case b:
                    u = new ClanChannelDeltaPartg();
                    break;
                case c:
                    u = new ClanChannelDeltaPartn();
                    break;
                case d:
                    u = new ClanChannelDeltaParth();
                    break;
                case a:
                    u = new ClanChannelDeltaParti();
                    break;
                default:
                    throw new Error();
            }
            u.decode(packet);
            j.push(u);
            s = packet.g1();
        }
    };
    const q = function (s) {
        if (s.member8408() !== o) {
            throw new Error();
        }
        for (let r = 0; r < j.length; r++) {
            j[r].apply(s);
        }
        s.member8409();
    };
    m.applyToClanChannel = q;
    if (k !== undefined) {
        e(k);
    } else {
        throw new Error('1167 ');
    }
    return m;
};
