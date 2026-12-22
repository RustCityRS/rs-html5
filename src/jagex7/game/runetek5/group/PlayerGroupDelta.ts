// 858 bootstrap.mz (module 507)
import { PlayerGroupMember } from './PlayerGroupMember';
import { PlayerGroupBanned } from './PlayerGroupBanned';
const b = 1;
const o = 2;
const q = 3;
const m = 4;
const i = 5;
const j = 6;
const n = 7;
const d = 8;
const c = 9;
const k = 10;
const e = 11;
const a = 12;
const h = 13;
const g = 14;
export const PlayerGroupDelta = function (I, K) {
    const L = {} as { member8299: () => number; member8317: (N?: any) => void; member8318: () => boolean };
    let H = -1;
    L.member8299 = function () {
        return H;
    };
    let G;
    L.member8317 = function (N) {
        if (N.member8299() !== H) {
            throw new Error('966 ');
        }
        for (let M = 0; M < G.length; M++) {
            G[M].apply(N);
        }
        N.member8300();
    };
    L.member8318 = function () {
        return G.length > 0;
    };
    class PlayerGroupDeltaPartx {
        declare member2996: any;
        constructor() {}
        decode(packet, N) {
            if (packet.g1() !== 255) {
                throw new Error('967 ');
            }
            this.member2996 = PlayerGroupMember(packet, N);
        }
        apply(M) {
            M.member8304(this.member2996);
        }
    }
    class PlayerGroupDeltaPartA {
        declare member8319: any;
        constructor() {}
        decode(packet, N) {
            this.member8319 = packet.g2();
        }
        apply(M) {
            M.member8305(this.member8319);
        }
    }
    class PlayerGroupDeltaPartD {
        declare member8320: any;
        constructor() {}
        decode(packet, N) {
            if (packet.g1() !== 255) {
                throw new Error('968 ');
            }
            this.member8320 = PlayerGroupBanned(packet);
        }
        apply(M) {
            M.member8306(this.member8320);
        }
    }
    class PlayerGroupDeltaPartr {
        declare member8319: any;
        constructor() {}
        decode(packet, N) {
            this.member8319 = packet.g2();
        }
        apply(M) {
            M.member8307(this.member8319);
        }
    }
    class PlayerGroupDeltaPartt {
        declare member8319: any;
        declare member8321: any;
        constructor() {}
        decode(packet, N) {
            this.member8319 = packet.g2();
            this.member8321 = packet.g1();
        }
        apply(M) {
            M.member8308(this.member8319, this.member8321);
        }
    }
    class PlayerGroupDeltaPartB {
        declare member8319: any;
        declare worldId: any;
        constructor() {}
        decode(packet, N) {
            this.member8319 = packet.g2();
            this.worldId = packet.g2();
        }
        apply(M) {
            M.member8309(this.member8319, this.worldId);
        }
    }
    class PlayerGroupDeltaPartz {
        declare member8319: any;
        constructor() {}
        decode(packet, N) {
            this.member8319 = packet.g2();
        }
        apply(M) {
            M.member8310(this.member8319);
        }
    }
    class PlayerGroupDeltaPartC {
        declare member8319: any;
        declare ready: any;
        constructor() {}
        decode(packet, N) {
            this.member8319 = packet.g2();
            this.ready = packet.g1() === 1;
        }
        apply(M) {
            M.member8311(this.member8319, this.ready);
        }
    }
    class PlayerGroupDeltaPartu {
        declare member8319: any;
        declare team: any;
        constructor() {}
        decode(packet, N) {
            this.member8319 = packet.g2();
            this.team = packet.g1();
        }
        apply(M) {
            M.member8312(this.member8319, this.team);
        }
    }
    class PlayerGroupDeltaPartv {
        constructor() {}
        decode(M, N) {}
        apply(M) {
            M.member8313();
        }
    }
    class PlayerGroupDeltaParty {
        constructor() {}
        decode(M, N) {}
        apply(M) {
            M.member8314();
        }
    }
    class PlayerGroupDeltaParts {
        declare member8319: any;
        declare member2996: any;
        constructor() {}
        decode(packet, N) {
            this.member8319 = packet.g2();
            this.member2996 = PlayerGroupMember(packet, N);
        }
        apply(M) {
            M.member8315(this.member8319, this.member2996);
        }
    }
    class PlayerGroupDeltaPartE {
        declare member8323: any;
        constructor() {}
        decode(packet, O) {
            const pos = packet.getPos();
            if (packet.g2() !== 65535) {
                packet.setPos(pos);
                this.member8323 = O.getVarPlayerGroupTypeList().member3000(packet);
            } else {
                this.member8323 = undefined;
            }
        }
        apply(M) {
            if (this.member8323 === undefined) {
                return;
            }
            M.member8295().setVarValue(K.getVarPlayerGroupTypeList().list(this.member8323.id), this.member8323.value);
        }
    }
    class PlayerGroupDeltaPartF {
        declare member8324: number;
        declare member8325: number;
        constructor() {}
        decode(packet, O) {
            const M = packet.g2();
            if (M !== 65535) {
                this.member8324 = M;
                this.member8325 = packet.g4();
            } else {
                this.member8324 = -1;
                this.member8325 = 0;
            }
        }
        apply(M) {
            if (this.member8324 !== -1) {
                M.member8295().setVarBitValue(K.getVarBitTypeList().list(this.member8324), this.member8325);
            }
        }
    }
    const J = function (packet, P) {
        const N = packet.g8();
        H = packet.g4();
        let Q = packet.g1();
        G = new Array();
        while (Q !== 0) {
            var M;
            switch (Q) {
                case b:
                    M = new PlayerGroupDeltaPartx();
                    break;
                case o:
                    M = new PlayerGroupDeltaPartA();
                    break;
                case q:
                    M = new PlayerGroupDeltaPartD();
                    break;
                case m:
                    M = new PlayerGroupDeltaPartr();
                    break;
                case i:
                    M = new PlayerGroupDeltaPartt();
                    break;
                case j:
                    M = new PlayerGroupDeltaPartB();
                    break;
                case n:
                    M = new PlayerGroupDeltaPartz();
                    break;
                case d:
                    M = new PlayerGroupDeltaPartC();
                    break;
                case c:
                    M = new PlayerGroupDeltaPartv();
                    break;
                case k:
                    M = new PlayerGroupDeltaParty();
                    break;
                case e:
                    M = new PlayerGroupDeltaParts();
                    break;
                case a:
                    M = new PlayerGroupDeltaPartE();
                    break;
                case h:
                    M = new PlayerGroupDeltaPartF();
                    break;
                case g:
                    M = new PlayerGroupDeltaPartu();
                    break;
                default:
                    throw new Error();
            }
            M.decode(packet, P);
            G.push(M);
            Q = packet.g1();
        }
    };
    if (I !== undefined && K !== undefined) {
        J(I, K);
    } else {
        throw new Error('970 ');
    }
    return L;
};
