// 858 bootstrap.ep (module 711)
import { GWCClient } from '../../game/shared/framework/gwc/GWCClient';
import { WorldLobbyData } from './WorldLobbyData';
import { ClientProt } from '../../game/runetek5/network/protocol/ClientProt';
import { Packet } from '../../bytepacking/Packet';
export class WorldSwitcher {
    declare static init: typeof B;
    declare static getGWCWorld: typeof E;
    declare static setGWCWorld: typeof C;
    declare static autoWorld: typeof y;
    declare static fetchWorldList: typeof v;
    declare static decodeWorldList: typeof u;
    declare static firstWorld: typeof s;
    declare static nextWorld: typeof q;
    declare static listSort: typeof listSort;
    declare static member9984: typeof m;
    declare static member9985: typeof k;
    declare static member9986: typeof j;
    declare static member9987: typeof i;
    static member8151() {
        return H;
    }
    static member7110() {
        return g;
    }
    static member9977() {
        return a;
    }
    static member7024() {
        return e;
    }
    static member9978() {
        return A;
    }
    static member9979() {
        return F;
    }
    static member9980(K) {
        o = K;
    }
    static member9981() {
        return o;
    }
    static member9982() {
        return J;
    }
    static member9983() {
        return b;
    }
    static setLobby(K, worldId, N, M) {
        if (H === null) {
            H = WorldLobbyData({
                host: K,
                worldId: worldId,
                port: N,
                securePort: M
            });
        } else {
            H.member9937(K);
            H.setWorldID(worldId);
            H.member9939(N);
            H.member9941(M);
        }
    }
}
let D;
var H = null;
var g = null;
var a = null;
var c = undefined;
var h = false;
var e = null;
var A = null;
var F = null;
var o = null;
var c = null;
var h = false;
var J = false;
var b = 0;
let packet = null;
let worldList = new Array(0);
let r = 999999;
const B = function (L, N, M, K) {
    D = L;
    e = g = N;
    A = H = M;
    F = a = K;
};
WorldSwitcher.init = B;
const E = function (K) {
    return GWCClient.getWorld(K);
};
WorldSwitcher.getGWCWorld = E;
const C = function (worldId, M, K, N) {
    if (g !== null) {
        if (g.getWorldID() === worldId && g.member8152() === M) {
            return;
        }
        g.setWorldID(worldId);
        g.member9937(M);
        g.member9939(K);
        g.member9941(N);
    } else {
        g = WorldLobbyData({
            worldId: worldId,
            host: M,
            port: K,
            securePort: N
        });
    }
    return true;
};
WorldSwitcher.setGWCWorld = C;
const y = function () {
    if (o.getWorldID() !== -1) {
        C(o.getWorldID(), o.member8152(), o.member9938(), o.member9940());
    }
};
WorldSwitcher.autoWorld = y;
const v = function () {
    if (J) {
        return false;
    } else if (b > Date.now() - 1000) {
        return true;
    } else {
        const connection = D.connectionManager.getConnection();
        const L = connection.createGameMessage(ClientProt.WORLDLIST_FETCH);
        L.packet.p4(GWCClient.getWorldListLength());
        connection.sendClientMessage(L);
        J = true;
        return false;
    }
};
WorldSwitcher.fetchWorldList = v;
const u = function (O, P) {
    const M = O.g1() === 1;
    if (packet === null) {
        packet = new Packet(20000);
    }
    packet.pArrayBuffer(O.getData(), O.getPos(), P);
    if (M) {
        packet.setPos(0);
        GWCClient.decode(packet);
        worldList = new Array(GWCClient.getCount());
        let N = 0;
        for (let minWorldID = GWCClient.getMinWorldID(); minWorldID <= GWCClient.getMaxWorldID(); minWorldID++) {
            const world = GWCClient.getWorld(minWorldID);
            if (world !== undefined) {
                worldList[N++] = world;
            }
        }
        J = false;
        b = Date.now();
        packet = null;
    }
};
WorldSwitcher.decodeWorldList = u;
const s = function () {
    r = 0;
    return q();
};
WorldSwitcher.firstWorld = s;
var q = function () {
    if (r < worldList.length) {
        return worldList[r++];
    }
    return null;
};
WorldSwitcher.nextWorld = q;
const listSort = function (L, N, K, M) {
    quicksort(0, worldList.length - 1, L, N, K, M);
};
WorldSwitcher.listSort = listSort;
var quicksort = function (left, right, L, T, K, S) {
    if (left < right) {
        const pivot = Math.floor((left + right) / 2);
        let swap = left;
        const pivotWorld = worldList[pivot];
        worldList[pivot] = worldList[right];
        worldList[right] = pivotWorld;
        for (let U = left; U < right; U++) {
            if (compareTo(worldList[U], pivotWorld, L, T, K, S) <= 0) {
                const R = worldList[U];
                worldList[U] = worldList[swap];
                worldList[swap++] = R;
                continue;
            }
        }
        worldList[right] = worldList[swap];
        worldList[swap] = pivotWorld;
        quicksort(left, swap - 1, L, T, K, S);
        quicksort(swap + 1, right, L, T, K, S);
    }
};
var compareTo = function (leftWorld, rightWorld, O, R, sortType, sortAsc) {
    const P = compareToInner(leftWorld, rightWorld, O, R);
    if (P !== 0) {
        if (R) {
            return -P;
        } else {
            return P;
        }
    }
    if (sortType === -1) {
        return 0;
    }
    const N = compareToInner(leftWorld, rightWorld, sortType, sortAsc);
    if (sortAsc) {
        return -N;
    } else {
        return N;
    }
};
var compareToInner = function (leftWorld, rightWorld, worldSortType, sortAsc) {
    if (worldSortType === 1) {
        let leftPop = leftWorld.getPopulation(),
            rightPop = rightWorld.getPopulation();
        if (!sortAsc) {
            if (leftPop === -1) {
                leftPop = 2001;
            }
            if (rightPop === -1) {
                rightPop = 2001;
            }
        }
        return leftPop - rightPop;
    }
    if (worldSortType === 2) {
        return leftWorld.getLocationName().localeCompare(rightWorld.getLocationName());
    }
    if (worldSortType === 3) {
        if (leftWorld.activity === '-') {
            if (rightWorld.activity === '-') {
                return 0;
            }
            return sortAsc ? -1 : 1;
        } else if (rightWorld.activity === '-') {
            return sortAsc ? 1 : -1;
        }
        return leftWorld.activity.localeCompare(rightWorld.activity);
    }
    if (worldSortType === 4) {
        return leftWorld.isLootshare() ? (rightWorld.isLootshare() ? 0 : 1) : rightWorld.isLootshare() ? -1 : 0;
    }
    if (worldSortType === 5) {
        return leftWorld.isQuickchat() ? (rightWorld.isQuickchat() ? 0 : 1) : rightWorld.isQuickchat() ? -1 : 0;
    }
    if (worldSortType === 6) {
        return leftWorld.isPVP() ? (rightWorld.isPVP() ? 0 : 1) : rightWorld.isPVP() ? -1 : 0;
    }
    if (worldSortType === 7) {
        return leftWorld.isMembers() ? (rightWorld.isMembers() ? 0 : 1) : rightWorld.isMembers() ? -1 : 0;
    }
    if (worldSortType === 8) {
        let leftPing = -1,
            rightPing = -1;
        if (sortAsc) {
            if (leftPing === 1000) {
                leftPing = -1;
            }
            if (rightPing === 1000) {
                rightPing = -1;
            }
        } else {
            if (leftPing === -1) {
                leftPing = 1000;
            }
            if (rightPing === -1) {
                rightPing = 1000;
            }
        }
        return leftPing - rightPing;
    }
    return leftWorld.member9546() - rightWorld.member9546();
};
const m = function () {
    c = WorldLobbyData({
        worldId: g.getWorldID(),
        host: g.member8152(),
        port: g.member9938(),
        securePort: g.member9940()
    });
};
WorldSwitcher.member9984 = m;
const k = function () {
    if (c !== undefined) {
        C(c.getWorldID(), c.member8152(), c.member9938(), c.member9940());
    }
};
WorldSwitcher.member9985 = k;
const j = function (K) {
    h = K;
};
WorldSwitcher.member9986 = j;
const i = function () {
    return h;
};
WorldSwitcher.member9987 = i;
