// 858 bootstrap.bng (module 509)
import type { Client } from '../../../Client';
import type { Packet } from '../../bytepacking/Packet';
import { CoordFine } from '../../game/shared/movement/CoordFine';
import { CoordGrid } from '../../game/shared/movement/CoordGrid';
import { PlayerGroupMembershipStatus } from '../../game/runetek5/group/PlayerGroupMembershipStatus';
import { GraphNode } from '../../graphics/runetek7/scenegraph/GraphNode';
import { PlayerEntity } from './entities/PlayerEntity';
import { MapConstants } from '../../constants/MapConstants';
import { MoveSpeed } from '../../game/runetek5/movement/MoveSpeed';

interface PlayerSlot {
    position: CoordGrid & { member2017?: number };
    member7660: number;
    member8338: number;
    member8339: number;
    member8340: boolean;
    member8341: boolean;
    member8342: boolean;
    member7687: number;
    member2017?: number;
    member8332?: PlayerEntity;
    member8336?: Packet;
    member8337?: Packet;
}

export class PlayerList {
    static member8331: number;

    static init(gameClient: typeof Client) {
        client = gameClient;
    }

    static changeMainState(K: number, J: number) {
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
    }

    static mainLogic() {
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
    }

    static mainDraw() {
        for (let J = 0; J < i; J++) {
            const H = k[J];
            const I = players[H].member8332;
            if (I === undefined) {
                throw new Error('1599 ' + H);
            }
            I.member7708();
            I.build();
        }
    }

    static getPlayer(H: number) {
        if (players[H] !== undefined) {
            return players[H].member8332;
        } else {
            return undefined;
        }
    }

    static handleAbsolutePlayerPositions(packet: Packet, O: number) {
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
                players[selfPlayerUid].position.x * MapConstants.FINE_PER_TILE + (M.getSize() * MapConstants.FINE_PER_TILE) / 2,
                players[selfPlayerUid].position.z * MapConstants.FINE_PER_TILE + (M.getSize() * MapConstants.FINE_PER_TILE) / 2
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
    }

    static getPlayerInfo(H: Packet, I: number) {
        q = 0;
        s(H);
        n(H);
        if (H.getPos() !== I) {
            throw new Error('1603 ' + H.getPos() + '1603 ' + I);
        }
    }

    static member7929() {
        return i;
    }

    static iteratePlayers(callback: (player: PlayerEntity) => void) {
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
        return PlayerList.getNext();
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

    static member8333<T>(H: (player: PlayerEntity, value: T) => boolean, J: T) {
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

    static member8334(H: number) {
        if (players[H] !== undefined) {
            return players[H].member7687;
        } else {
            return -1;
        }
    }

    static member8335(H: number, I: number) {
        if (players[H] !== undefined) {
            players[H].member7687 = I;
        }
    }

    static applyAppearance(H: number, I: Packet) {
        if (players[H] !== undefined) {
            players[H].member8336 = I;
        }
    }

    static cacheHeadIcons(H: number, I: Packet) {
        if (players[H] !== undefined) {
            players[H].member8337 = I;
        }
    }
}
let client: typeof Client;
const coordFine = new CoordFine();

PlayerList.member8331 = 2048;
const A = PlayerList.member8331;
const players = new Array<PlayerSlot | undefined>(A);
let i = 0;
const k = new Array<number>(A);
let h = 0;
const m = new Array<number>(A);
const g = new Array<number>(0);
let q = 0;
const t = new Array<number>(A);
let o = 0;

function s(packet: Packet) {
    let H: number;
    let I: number;

    let K = 0;
    packet.enterBitMode();
    for (let L = 0; L < i; L++) {
        H = k[L];
        if (!players[H].member8342) {
            if (K > 0) {
                K--;
                players[H].member8341 = true;
                continue;
            }
            I = packet.gBit(1);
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
    for (let L = 0; L < i; L++) {
        H = k[L];
        if (players[H].member8342) {
            if (K > 0) {
                K--;
                players[H].member8341 = true;
                continue;
            }
            I = packet.gBit(1);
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
    for (let L = 0; L < h; L++) {
        H = m[L];
        if (players[H].member8342) {
            if (K > 0) {
                K--;
                players[H].member8341 = true;
                continue;
            }
            I = packet.gBit(1);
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
    for (let L = 0; L < h; L++) {
        H = m[L];
        if (!players[H].member8342) {
            if (K > 0) {
                K--;
                players[H].member8341 = true;
                continue;
            }
            I = packet.gBit(1);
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
    for (H = 1; H < A; H++) {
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
}
function readStationary(packet: Packet) {
    const I = packet.gBit(2);
    let H: number;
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
}
function getHighResolutionPlayerPosition(packet: Packet, K: number) {
    let O: number;
    let N: number;
    let T: CoordFine;
    let Q: number;
    let Z: number;

    client.mainLogicManager.getWorldOrigin();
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
        ((O = coordFine.position[0]), (N = coordFine.position[2]));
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
        T = new CoordFine(coordFine.level, O, N);
        L.member7662(T, players[K].member7687);
        return;
    }
    if (Y == 2) {
        const ac = packet.gBit(4);
        L.member7722(coordFine);
        ((O = coordFine.position[0]), (N = coordFine.position[2]));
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
        T = new CoordFine(coordFine.level, O, N);
        L.member7662(T, players[K].member7687);
        return;
    }
    const X = packet.gBit(1);
    if (X === 0) {
        const S = packet.gBit(15);
        Q = (S >> 12) & 7;
        Z = (S >> 10) & 3;
        let R = (S >> 5) & 31;
        if (R > 15) {
            R -= 32;
        }
        let ab = S & 31;
        if (ab > 15) {
            ab -= 32;
        }
        L.member7722(coordFine);
        ((O = coordFine.position[0] + R * MapConstants.FINE_PER_TILE), (N = coordFine.position[2] + ab * MapConstants.FINE_PER_TILE));
        T = new CoordFine((coordFine.level + Z) & 3, O, N);
        if (Q - 1 == MoveSpeed.member6114) {
            L.member7732(T, true);
        } else {
            players[K].member7687 = Q - 1;
            L.member7662(T, players[K].member7687);
        }
        L.setLevel((coordFine.level + Z) & 3);
        return;
    }
    Q = packet.gBit(3);
    const J = packet.gBit(30);
    Z = (J >> 28) & 3;
    const M = ((J >> 14) & 16383) * MapConstants.FINE_PER_TILE;
    const W = (J & 16383) * MapConstants.FINE_PER_TILE;
    L.member7722(coordFine);
    O = (coordFine.position[0] + M) & (16384 * MapConstants.FINE_PER_TILE - 1);
    N = (coordFine.position[2] + W) & (16384 * MapConstants.FINE_PER_TILE - 1);
    T = new CoordFine((coordFine.level + Z) & 3, O, N);
    if (Q - 1 == MoveSpeed.member6114) {
        L.member7732(T, true);
    } else {
        players[K].member7687 = Q - 1;
        L.member7662(T, players[K].member7687);
    }
    L.setLevel((coordFine.level + Z) & 3);
}
function getLowResolutionPlayerPosition(packet: Packet, J: number) {
    let U: number;
    let I: number;
    let Q: number;
    let P: number;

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
                Y * MapConstants.FINE_PER_TILE + (L.getSize() * MapConstants.FINE_PER_TILE) / 2,
                X * MapConstants.FINE_PER_TILE + (L.getSize() * MapConstants.FINE_PER_TILE) / 2
            )
        );
        return true;
    }
    if (S === 1) {
        U = packet.gBit(2);
        players[J].position.level = (players[J].position.level + U) & 3;
        return false;
    }
    if (S === 2) {
        const aa = packet.gBit(5);
        U = (aa >> 3) & 3;
        const M = aa & 7;
        I = (players[J].position.level + U) & 3;
        ((Q = players[J].position.x & 255), (P = players[J].position.z & 255));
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
    U = (Z >> 16) & 3;
    const O = (Z >> 8) & 255;
    const W = Z & 255;
    I = (players[J].position.level + U) & 3;
    ((Q = (players[J].position.x + O) & 255), (P = (players[J].position.z + W) & 255));
    players[J].member2017 = N - 1;
    players[J].position.level = I;
    players[J].position.x = Q;
    players[J].position.z = P;
    return false;
}
function n(packet: Packet) {
    for (let L = 0; L < q; L++) {
        const H = t[L];
        const K = players[H].member8332;
        const I = packet.g2();
        K.member7685(packet, I);
    }
}
function j() {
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
}
