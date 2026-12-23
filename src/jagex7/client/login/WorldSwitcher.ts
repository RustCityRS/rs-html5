// 858 bootstrap.ep (module 711)
import type { GWCWorld } from '../../game/shared/framework/gwc/GWCWorld';
import type { Client } from '../../../Client';
import { GWCClient } from '../../game/shared/framework/gwc/GWCClient';
import { WorldLobbyData } from './WorldLobbyData';
import { ClientProt } from '../../game/runetek5/network/protocol/ClientProt';
import { Packet } from '../../bytepacking/Packet';

export class WorldSwitcher {
    static init(
        gameClient: typeof Client,
        world: WorldLobbyData,
        lobby: WorldLobbyData | undefined,
        streaming: WorldLobbyData | undefined
    ) {
        client = gameClient;
        initialWorldAddress = worldAddress = world;
        initialLobbyAddress = lobbyAddress = lobby;
        initialStreamingAddress = streamingAddress = streaming;
    }

    static getGWCWorld(K: number) {
        return GWCClient.getWorld(K);
    }

    static setGWCWorld(worldId: number, M: string, K: number, N: number) {
        if (worldAddress !== null) {
            if (worldAddress.getWorldID() === worldId && worldAddress.member8152() === M) {
                return;
            }
            worldAddress.setWorldID(worldId);
            worldAddress.member9937(M);
            worldAddress.member9939(K);
            worldAddress.member9941(N);
        } else {
            worldAddress = new WorldLobbyData({
                worldId: worldId,
                host: M,
                port: K,
                securePort: N
            });
        }
        return true;
    }

    static autoWorld() {
        if (suggestedWorldAddress.getWorldID() !== -1) {
            WorldSwitcher.setGWCWorld(
                suggestedWorldAddress.getWorldID(),
                suggestedWorldAddress.member8152(),
                suggestedWorldAddress.member9938(),
                suggestedWorldAddress.member9940()
            );
        }
    }

    static fetchWorldList() {
        if (fetchingWorldList) {
            return false;
        } else if (lastWorldListFetch > Date.now() - 1000) {
            return true;
        } else {
            const connection = client.connectionManager.getConnection();
            const L = connection.createGameMessage(ClientProt.WORLDLIST_FETCH);
            L.packet.p4(GWCClient.getWorldListLength());
            connection.sendClientMessage(L);
            fetchingWorldList = true;
            return false;
        }
    }

    static decodeWorldList(O: Packet, P: number) {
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
            fetchingWorldList = false;
            lastWorldListFetch = Date.now();
            packet = null;
        }
    }

    static firstWorld() {
        worldListIndex = 0;
        return WorldSwitcher.nextWorld();
    }

    static nextWorld() {
        if (worldListIndex < worldList.length) {
            return worldList[worldListIndex++];
        }
        return null;
    }

    static listSort(L: number, N: boolean, K: number, M: boolean) {
        quicksort(0, worldList.length - 1, L, N, K, M);
    }

    static member9984() {
        savedWorldAddress = new WorldLobbyData({
            worldId: worldAddress.getWorldID(),
            host: worldAddress.member8152(),
            port: worldAddress.member9938(),
            securePort: worldAddress.member9940()
        });
    }

    static member9985() {
        if (savedWorldAddress !== undefined) {
            WorldSwitcher.setGWCWorld(
                savedWorldAddress.getWorldID(),
                savedWorldAddress.member8152(),
                savedWorldAddress.member9938(),
                savedWorldAddress.member9940()
            );
        }
    }

    static member9986(K: boolean) {
        h = K;
    }

    static member9987() {
        return h;
    }

    static member8151() {
        return lobbyAddress;
    }

    static member7110() {
        return worldAddress;
    }

    static member9977() {
        return streamingAddress;
    }

    static member7024() {
        return initialWorldAddress;
    }

    static member9978() {
        return initialLobbyAddress;
    }

    static member9979() {
        return initialStreamingAddress;
    }

    static member9980(K: WorldLobbyData) {
        suggestedWorldAddress = K;
    }

    static member9981() {
        return suggestedWorldAddress;
    }

    static member9982() {
        return fetchingWorldList;
    }

    static member9983() {
        return lastWorldListFetch;
    }

    static setLobby(K: string, worldId: number, N: number, M: number) {
        if (lobbyAddress === null) {
            lobbyAddress = new WorldLobbyData({
                host: K,
                worldId: worldId,
                port: N,
                securePort: M
            });
        } else {
            lobbyAddress.member9937(K);
            lobbyAddress.setWorldID(worldId);
            lobbyAddress.member9939(N);
            lobbyAddress.member9941(M);
        }
    }
}
let client: typeof Client;
let lobbyAddress: WorldLobbyData | null | undefined = null;
let worldAddress: WorldLobbyData | null = null;
let streamingAddress: WorldLobbyData | null | undefined = null;
let initialWorldAddress: WorldLobbyData | null = null;
let initialLobbyAddress: WorldLobbyData | null | undefined = null;
let initialStreamingAddress: WorldLobbyData | null | undefined = null;
let suggestedWorldAddress: WorldLobbyData | null = null;
let savedWorldAddress: WorldLobbyData | null = null;
let h = false;
let fetchingWorldList = false;
let lastWorldListFetch = 0;
let packet: Packet | null = null;
let worldList: GWCWorld[] = [];
let worldListIndex = 999999;

function quicksort(left: number, right: number, L: number, T: boolean, K: number, S: boolean) {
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
}
function compareTo(leftWorld: GWCWorld, rightWorld: GWCWorld, O: number, R: boolean, sortType: number, sortAsc: boolean) {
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
}
function compareToInner(leftWorld: GWCWorld, rightWorld: GWCWorld, worldSortType: number, sortAsc: boolean) {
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
}
