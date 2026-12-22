// 858 bootstrap.bng (module 509)
import { CoordFine } from '../../game/shared/movement/CoordFine';
import { CoordGrid } from '../../game/shared/movement/CoordGrid';
import { PlayerGroupMembershipStatus } from '../../game/runetek5/group/PlayerGroupMembershipStatus';
import { GraphNode } from '../../graphics/runetek7/scenegraph/GraphNode';
import { PlayerEntity } from './entities/PlayerEntity';
import { MapConstants } from '../../constants/MapConstants';
import { MoveSpeed } from '../../game/runetek5/movement/MoveSpeed';
export class PlayerList {
    declare static member8331: number;
    declare static init: typeof y;
    declare static changeMainState: typeof D;
    declare static mainLogic: typeof C;
    declare static mainDraw: typeof G;
    declare static getPlayer: typeof E;
    declare static handleAbsolutePlayerPositions: typeof b;
    declare static getPlayerInfo: typeof a;
    static member7929() {
        return i;
    }
    static iteratePlayers(callback) {
        for (let K = 0; K < i; K++) {
            const H = k[K];
            const player = players[H].member8332;
            if (player === undefined) {
                throw new Error('1600 ' + H);
            }
            callback(player);
        }
    }
    static getFirst() {
        o = 0;
        return d();
    }
    static getNext() {
        if (o >= i) {
            return undefined;
        }
        const H = k[o];
        const I = players[H].member8332;
        if (I === undefined) {
            throw new Error('1601 ' + H);
        }
        o++;
        return I;
    }
    static member8333(H, J) {
        for (let L = 0; L < i; L++) {
            const I = k[L];
            const K = players[I].member8332;
            if (K === undefined) {
                throw new Error('1602 ' + I);
            }
            if (H(K, J)) {
                return K;
            }
        }
        return null;
    }
    static member8334(H) {
        if (players[H] !== undefined) {
            return players[H].member7687;
        } else {
            return -1;
        }
    }
    static member8335(H, I) {
        if (players[H] !== undefined) {
            players[H].member7687 = I;
        }
    }
    static member7926(H, I) {
        if (players[H] !== undefined) {
            players[H].member8336 = I;
        }
    }
    static member7921(H, I) {
        if (players[H] !== undefined) {
            players[H].member8337 = I;
        }
    }
}
let client;
const coordFine = new CoordFine();
const v = false;
PlayerList.member8331 = 2048;
const A = PlayerList.member8331;
var players = new Array(A);
var i = 0;
var k = new Array(A);
let h = 0;
const m = new Array(A);
const g = new Array(0);
let q = 0;
const t = new Array(A);
var o = 0;
const y = function (H) {
    client = H;
};
PlayerList.init = y;
const D = function (K, J) {
    i = 0;
    for (let H = 0; H < A; H++) {
        if (players[H] !== undefined) {
            if (players[H].member8332 !== undefined) {
                const I = players[H].member8332.member7019();
                if (I !== null && I !== undefined) {
                    I.destroy();
                }
                players[H].member8332.destroy();
            }
            players[H] = undefined;
        }
    }
};
PlayerList.changeMainState = D;
const C = function () {
    if (g.length > 0) {
        j();
    }
    for (let J = 0; J < i; J++) {
        const H = k[J];
        const I = players[H].member8332;
        if (I === undefined) {
            throw new Error('1598 ' + H);
        }
        I.member7708();
        if (I.member3400()) {
            I.member7736();
        }
    }
};
PlayerList.mainLogic = C;
const G = function () {
    for (let J = 0; J < i; J++) {
        const H = k[J];
        const I = players[H].member8332;
        if (I === undefined) {
            throw new Error('1599 ' + H);
        }
        I.member7708();
        I.build();
    }
};
PlayerList.mainDraw = G;
const e = PlayerList.getFirst;
var d = PlayerList.getNext;
const E = function (H) {
    if (players[H] !== undefined) {
        return players[H].member8332;
    } else {
        return undefined;
    }
};
PlayerList.getPlayer = E;
const b = function (packet, O) {
    packet.enterBitMode();
    const selfPlayerUid = client.getUserDetails().getSlotID();
    const R = packet.gBit(30);
    players[selfPlayerUid] = {
        position: new CoordGrid(R),
        member7660: 0,
        member8338: -1,
        member8339: PlayerGroupMembershipStatus.NO,
        member8340: false,
        member8341: false,
        member8342: false,
        member7687: 0
    };
    const graphNode = new GraphNode();
    const M = (players[selfPlayerUid].member8332 = new PlayerEntity({
        node: graphNode,
        parent: null,
        world: null,
        level: players[selfPlayerUid].position.level,
        client: client,
        slotID: selfPlayerUid
    }));
    M.member7732(
        new CoordFine(
            players[selfPlayerUid].position.level,
            players[selfPlayerUid].position.x * MapConstants.FINE_PER_TILE + (M.member7678() * MapConstants.FINE_PER_TILE) / 2,
            players[selfPlayerUid].position.z * MapConstants.FINE_PER_TILE + (M.member7678() * MapConstants.FINE_PER_TILE) / 2
        )
    );
    graphNode.setEntity(M);
    i = 0;
    k[i++] = selfPlayerUid;
    h = 0;
    for (let P = 1; P < A; P++) {
        if (P === selfPlayerUid) {
            continue;
        }
        const H = packet.gBit(18);
        const I = (H >> 16) & 3;
        const L = (H >> 8) & 255;
        const K = H & 255;
        players[P] = {
            position: new CoordGrid((I << 28) | (L << 14) | K),
            member7660: 0,
            member8338: -1,
            member8339: PlayerGroupMembershipStatus.NO,
            member8340: false,
            member8341: false,
            member8342: false,
            member7687: MoveSpeed.member6110
        };
        m[h++] = P;
    }
    packet.leaveBitMode();
};
PlayerList.handleAbsolutePlayerPositions = b;
const a = function (H, I) {
    q = 0;
    s(H);
    n(H);
    if (H.getPos() !== I) {
        throw new Error('1603 ' + H.getPos() + '1603 ' + I);
    }
};
PlayerList.getPlayerInfo = a;
var s = function (packet) {
    let K = 0;
    packet.enterBitMode();
    for (var L = 0; L < i; L++) {
        var H: any = k[L];
        if (!players[H].member8342) {
            if (K > 0) {
                K--;
                players[H].member8341 = true;
                continue;
            }
            var I = packet.gBit(1);
            if (I === 0) {
                K = readStationary(packet);
                players[H].member8341 = true;
                continue;
            }
            getHighResolutionPlayerPosition(packet, H);
        }
    }
    packet.leaveBitMode();
    if (K !== 0) {
        throw new Error('1604 ' + K);
    }
    packet.enterBitMode();
    for (var L = 0; L < i; L++) {
        var H: any = k[L];
        if (players[H].member8342) {
            if (K > 0) {
                K--;
                players[H].member8341 = true;
                continue;
            }
            var I = packet.gBit(1);
            if (I === 0) {
                K = readStationary(packet);
                players[H].member8341 = true;
                continue;
            }
            getHighResolutionPlayerPosition(packet, H);
        }
    }
    packet.leaveBitMode();
    if (K !== 0) {
        throw new Error('1605 ' + K);
    }
    packet.enterBitMode();
    for (var L = 0; L < h; L++) {
        var H: any = m[L];
        if (players[H].member8342) {
            if (K > 0) {
                K--;
                players[H].member8341 = true;
                continue;
            }
            var I = packet.gBit(1);
            if (I === 0) {
                K = readStationary(packet);
                players[H].member8341 = true;
                continue;
            }
            if (getLowResolutionPlayerPosition(packet, H)) {
                players[H].member8341 = true;
            }
        }
    }
    packet.leaveBitMode();
    if (K !== 0) {
        throw new Error('1606 ' + K);
    }
    packet.enterBitMode();
    for (var L = 0; L < h; L++) {
        var H: any = m[L];
        if (!players[H].member8342) {
            if (K > 0) {
                K--;
                players[H].member8341 = true;
                continue;
            }
            var I = packet.gBit(1);
            if (I === 0) {
                K = readStationary(packet);
                players[H].member8341 = true;
                continue;
            }
            if (getLowResolutionPlayerPosition(packet, H)) {
                players[H].member8341 = true;
            }
        }
    }
    packet.leaveBitMode();
    if (K !== 0) {
        throw new Error('1607 ' + K);
    }
    i = 0;
    h = 0;
    for (var H: any = 1; H < A; H++) {
        if (players[H].member8341) {
            players[H].member8342 = true;
        } else {
            players[H].member8342 = false;
        }
        players[H].member8341 = false;
        if (players[H].member8332 !== undefined) {
            k[i++] = H;
        } else {
            m[h++] = H;
        }
    }
};
var readStationary = function (packet) {
    const I = packet.gBit(2);
    let H;
    if (I === 0) {
        H = 0;
    } else if (I === 1) {
        H = packet.gBit(5);
    } else if (I === 2) {
        H = packet.gBit(8);
    } else {
        H = packet.gBit(11);
    }
    return H;
};
var getHighResolutionPlayerPosition = function (packet, K) {
    const I = client.mainLogicManager.getWorldOrigin();
    const aa = packet.gBit(1) === 1;
    if (aa) {
        t[q++] = K;
    }
    const Y = packet.gBit(2);
    const L = players[K].member8332;
    if (Y === 0) {
        if (aa) {
            return;
        }
        if (K === client.getUserDetails().getSlotID()) {
            throw new Error('1608 ');
        }
        players[K].member8332.member7721(coordFine);
        const position = players[K].position;
        position.x = Math.floor(coordFine.position[0] / MapConstants.FINE_PER_SQUARE);
        position.z = Math.floor(coordFine.position[2] / MapConstants.FINE_PER_SQUARE);
        position.member2017 = players[K].member7687;
        players[K].member8332.getNode().removeFromParent();
        players[K].member8332.destroy();
        players[K].member8332 = undefined;
        if (packet.gBit(1) !== 0) {
            getLowResolutionPlayerPosition(packet, K);
        }
        return;
    }
    if (Y === 1) {
        const P = packet.gBit(3);
        const H = packet.gBit(1) === 1;
        L.member7722(coordFine);
        var O = coordFine.position[0],
            N = coordFine.position[2];
        if (H) {
            const V = packet.gBit(2);
            if (V === 0) {
                N += MapConstants.FINE_PER_TILE;
            } else if (V === 1) {
                O -= MapConstants.FINE_PER_TILE;
            } else if (V === 2) {
                O += MapConstants.FINE_PER_TILE;
            } else if (V === 3) {
                N -= MapConstants.FINE_PER_TILE;
            }
            O = coordFine.position[0];
            N = coordFine.position[2];
        }
        if (P === 0) {
            O -= MapConstants.FINE_PER_TILE;
            N -= MapConstants.FINE_PER_TILE;
        } else if (P === 1) {
            N -= MapConstants.FINE_PER_TILE;
        } else if (P === 2) {
            O += MapConstants.FINE_PER_TILE;
            N -= MapConstants.FINE_PER_TILE;
        } else if (P === 3) {
            O -= MapConstants.FINE_PER_TILE;
        } else if (P === 4) {
            O += MapConstants.FINE_PER_TILE;
        } else if (P === 5) {
            O -= MapConstants.FINE_PER_TILE;
            N += MapConstants.FINE_PER_TILE;
        } else if (P === 6) {
            N += MapConstants.FINE_PER_TILE;
        } else if (P === 7) {
            O += MapConstants.FINE_PER_TILE;
            N += MapConstants.FINE_PER_TILE;
        }
        var T = new CoordFine(coordFine.level, O, N);
        L.member7662(T, players[K].member7687);
        return;
    }
    if (Y == 2) {
        const ac = packet.gBit(4);
        L.member7722(coordFine);
        var O = coordFine.position[0],
            N = coordFine.position[2];
        if (ac === 0) {
            O -= MapConstants.FINE_PER_TILE * 2;
            N -= MapConstants.FINE_PER_TILE * 2;
        } else if (ac === 1) {
            O -= MapConstants.FINE_PER_TILE;
            N -= MapConstants.FINE_PER_TILE * 2;
        } else if (ac === 2) {
            N -= MapConstants.FINE_PER_TILE * 2;
        } else if (ac === 3) {
            O += MapConstants.FINE_PER_TILE;
            N -= MapConstants.FINE_PER_TILE * 2;
        } else if (ac === 4) {
            O += MapConstants.FINE_PER_TILE * 2;
            N -= MapConstants.FINE_PER_TILE * 2;
        } else if (ac === 5) {
            O -= MapConstants.FINE_PER_TILE * 2;
            N -= MapConstants.FINE_PER_TILE;
        } else if (ac === 6) {
            O += MapConstants.FINE_PER_TILE * 2;
            N -= MapConstants.FINE_PER_TILE;
        } else if (ac === 7) {
            O -= MapConstants.FINE_PER_TILE * 2;
        } else if (ac === 8) {
            O += MapConstants.FINE_PER_TILE * 2;
        } else if (ac === 9) {
            O -= MapConstants.FINE_PER_TILE * 2;
            N += MapConstants.FINE_PER_TILE;
        } else if (ac === 10) {
            O += MapConstants.FINE_PER_TILE * 2;
            N += MapConstants.FINE_PER_TILE;
        } else if (ac === 11) {
            O -= MapConstants.FINE_PER_TILE * 2;
            N += MapConstants.FINE_PER_TILE * 2;
        } else if (ac === 12) {
            O -= MapConstants.FINE_PER_TILE;
            N += MapConstants.FINE_PER_TILE * 2;
        } else if (ac === 13) {
            N += MapConstants.FINE_PER_TILE * 2;
        } else if (ac === 14) {
            O += MapConstants.FINE_PER_TILE;
            N += MapConstants.FINE_PER_TILE * 2;
        } else if (ac === 15) {
            O += MapConstants.FINE_PER_TILE * 2;
            N += MapConstants.FINE_PER_TILE * 2;
        }
        var T = new CoordFine(coordFine.level, O, N);
        L.member7662(T, players[K].member7687);
        return;
    }
    const X = packet.gBit(1);
    if (X === 0) {
        const S = packet.gBit(15);
        var Q: any = (S >> 12) & 7;
        var Z = (S >> 10) & 3;
        let R = (S >> 5) & 31;
        if (R > 15) {
            R -= 32;
        }
        let ab = S & 31;
        if (ab > 15) {
            ab -= 32;
        }
        L.member7722(coordFine);
        var O = coordFine.position[0] + R * MapConstants.FINE_PER_TILE,
            N = coordFine.position[2] + ab * MapConstants.FINE_PER_TILE;
        var T = new CoordFine((coordFine.level + Z) & 3, O, N);
        if (Q - 1 == MoveSpeed.member6114) {
            L.member7732(T, true);
        } else {
            players[K].member7687 = Q - 1;
            L.member7662(T, players[K].member7687);
        }
        L.setLevel((coordFine.level + Z) & 3);
        return;
    }
    var Q: any = packet.gBit(3);
    const J = packet.gBit(30);
    var Z = (J >> 28) & 3;
    const M = ((J >> 14) & 16383) * MapConstants.FINE_PER_TILE;
    const W = (J & 16383) * MapConstants.FINE_PER_TILE;
    L.member7722(coordFine);
    var O = (coordFine.position[0] + M) & (16384 * MapConstants.FINE_PER_TILE - 1);
    var N = (coordFine.position[2] + W) & (16384 * MapConstants.FINE_PER_TILE - 1);
    var T = new CoordFine((coordFine.level + Z) & 3, O, N);
    if (Q - 1 == MoveSpeed.member6114) {
        L.member7732(T, true);
    } else {
        players[K].member7687 = Q - 1;
        L.member7662(T, players[K].member7687);
    }
    L.setLevel((coordFine.level + Z) & 3);
};
var getLowResolutionPlayerPosition = function (packet, J) {
    const S = packet.gBit(2);
    if (S === 0) {
        if (packet.gBit(1) !== 0) {
            getLowResolutionPlayerPosition(packet, J);
        }
        const T = packet.gBit(6);
        const ab = packet.gBit(6);
        const V = packet.gBit(1) === 1;
        if (V) {
            t[q++] = J;
        }
        if (players[J].member8332 !== undefined) {
            throw new Error('1609 ');
        }
        const position = players[J].position;
        const Y = (position.x << 6) + T,
            X = (position.z << 6) + ab;
        const graphNode = new GraphNode();
        const L = (players[J].member8332 = new PlayerEntity({
            node: graphNode,
            parent: null,
            world: null,
            level: position.level,
            client: client,
            slotID: J
        }));
        graphNode.setEntity(L);
        if (players[J].member8336 !== undefined && !L.member7907(players[J].member8336)) {
            g.push(J);
        }
        if (players[J].member8337 !== undefined) {
            L.setHeadIcons(players[J].member8337);
        }
        L.member7732(
            new CoordFine(
                players[J].position.level,
                Y * MapConstants.FINE_PER_TILE + (L.member7678() * MapConstants.FINE_PER_TILE) / 2,
                X * MapConstants.FINE_PER_TILE + (L.member7678() * MapConstants.FINE_PER_TILE) / 2
            )
        );
        return true;
    }
    if (S === 1) {
        var U: any = packet.gBit(2);
        players[J].position.level = (players[J].position.level + U) & 3;
        return false;
    }
    if (S === 2) {
        const aa = packet.gBit(5);
        var U: any = (aa >> 3) & 3;
        const M = aa & 7;
        var I = (players[J].position.level + U) & 3;
        var Q = players[J].position.x & 255,
            P = players[J].position.z & 255;
        if (M == 0) {
            Q--;
            P--;
        }
        if (M == 1) {
            P--;
        }
        if (M == 2) {
            Q++;
            P--;
        }
        if (M == 3) {
            Q--;
        }
        if (M == 4) {
            Q++;
        }
        if (M == 5) {
            Q--;
            P++;
        }
        if (M == 6) {
            P++;
        }
        if (M == 7) {
            Q++;
            P++;
        }
        players[J].position.level = I;
        players[J].position.x = Q;
        players[J].position.z = P;
        return false;
    }
    const Z = packet.gBit(20);
    const N = (Z >> 18) & 3;
    var U: any = (Z >> 16) & 3;
    const O = (Z >> 8) & 255;
    const W = Z & 255;
    var I = (players[J].position.level + U) & 3;
    var Q = (players[J].position.x + O) & 255,
        P = (players[J].position.z + W) & 255;
    players[J].member2017 = N - 1;
    players[J].position.level = I;
    players[J].position.x = Q;
    players[J].position.z = P;
    return false;
};
var n = function (packet) {
    for (let L = 0; L < q; L++) {
        const H = t[L];
        const K = players[H].member8332;
        const I = packet.g2();
        K.member7685(packet, I);
    }
};
var j = function () {
    for (let H = 0; H < g.length; H++) {
        const I = g[H];
        if (
            I === undefined ||
            players[I].member8336 === undefined ||
            players[I].member8332 == undefined ||
            players[I].member8332.member7907(players[I].member8336)
        ) {
            g.splice(H, 1);
            H--;
            continue;
        }
    }
};
