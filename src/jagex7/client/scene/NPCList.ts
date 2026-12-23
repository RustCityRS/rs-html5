// 858 bootstrap.ek (module 789)
import type { Client } from '../../../Client';
import type { Packet } from '../../bytepacking/Packet';
import { CoordGrid } from '../../game/shared/movement/CoordGrid';
import { MoveSpeed } from '../../game/runetek5/movement/MoveSpeed';
import { CoordFine } from '../../game/shared/movement/CoordFine';
import { Direction } from '../../game/shared/movement/Direction';
import { MapConstants } from '../../constants/MapConstants';
import { NPCConstants } from './NPCConstants';
import { GraphNode } from '../../graphics/runetek7/scenegraph/GraphNode';
import { NPCEntity } from './entities/NPCEntity';
import { AngleConversion } from '../../math/conversion/AngleConversion';

export class NPCList {
    static init(gameClient: typeof Client) {
        client = gameClient;
    }

    static changeMainState(F: number, E: number) {
        n = {};
        A = 0;
        q = 0;
    }

    static mainLogic() {
        for (let G = 0; G < A; G++) {
            const E = g[G];
            const F = n[E];
            if (F === undefined) {
                throw new Error('915 ' + E);
            }
            F.member7708();
            if (F.member3400()) {
                F.member7736();
            }
        }
    }

    static mainDraw() {
        for (let G = 0; G < A; G++) {
            const E = g[G];
            const F = n[E];
            if (F === undefined) {
                throw new Error('916 ' + E);
            }
            F.member7708();
            F.build();
        }
    }

    static member9882(G: Packet, H: number) {
        let E: NPCEntity | undefined;

        B++;
        q = 0;
        j = 0;
        G.enterBitMode();
        i(G);
        y(G, H);
        G.leaveBitMode();
        x(G);
        for (let J = 0; J < q; J++) {
            const I = C[J];
            E = n[I];
            if (E !== undefined && E.getLastUpdateCycle() !== B) {
                if (client.miniMenu.isOpen() && client.miniMenu.member9734(I)) {
                    client.miniMenu.member9427();
                }
                E.getNode().removeFromParent();
                E.destroy();
                n[I] = undefined;
            }
        }
        if (G.getPos() !== H) {
            throw new Error('919 ' + G.getPos() + '919 ' + H);
        }
        for (let J = 0; J < A; J++) {
            if (n[g[J]] === undefined) {
                throw new Error('920 ' + J + '920 ' + A);
            }
        }
        for (const F in n) {
            E = n[F];
            if (E !== undefined && E.getLastUpdateCycle() !== B) {
                throw new Error('921 ' + E.slotID);
            }
        }
    }

    static iterateNPCs(callback: (npc: NPCEntity) => void) {
        for (let H = 0; H < A; H++) {
            const E = g[H];
            const npc = n[E];
            if (npc === undefined) {
                throw new Error('917 ' + E);
            }
            callback(npc);
        }
    }

    static getFirst() {
        h = 0;
        return NPCList.getNext();
    }

    static getNext() {
        if (h >= A) {
            return undefined;
        }
        const E = g[h];
        const F = n[E];
        if (F === undefined) {
            throw new Error('918 ' + E);
        }
        h++;
        return F;
    }

    static getNPC(E: number) {
        return n[E];
    }

    static member10085(E: number) {
        o = E;
    }
}
let client: typeof Client;
const coordGrid = new CoordGrid();

const k = 1024;
let B = 0;
let o: number;
let n: Record<number, NPCEntity | undefined> = {};
let A = 0;
const g = new Array<number>(k);
let q = 0;
const C = new Array<number>(k);
let j = 0;
const r = new Array<number>(k);
let h = 0;

function i(packet: Packet) {
    let K: number;

    const J = packet.gBit(8);
    if (J < A) {
        for (let L: number = J; L < A; L++) {
            C[q++] = g[L];
        }
    }
    if (J > A) {
        throw new Error('922 ');
    }
    A = 0;
    for (let L: number = 0; L < J; L++) {
        const E = g[L];
        const F = n[E];
        const H = packet.gBit(1);
        if (H === 0) {
            g[A++] = E;
            F.setLastUpdateCycle(B);
            continue;
        }
        const G = packet.gBit(2);
        if (G === 0) {
            g[A++] = E;
            F.setLastUpdateCycle(B);
            r[j++] = E;
            continue;
        }
        if (G === 1) {
            g[A++] = E;
            F.setLastUpdateCycle(B);
            e(F, packet.gBit(3), MoveSpeed.WALK);
            K = packet.gBit(1);
            if (K === 1) {
                r[j++] = E;
            }
            continue;
        }
        if (G === 2) {
            g[A++] = E;
            F.setLastUpdateCycle(B);
            if (packet.gBit(1) === 1) {
                e(F, packet.gBit(3), MoveSpeed.member6113);
                e(F, packet.gBit(3), MoveSpeed.member6113);
            } else {
                e(F, packet.gBit(3), MoveSpeed.member6111);
            }
            K = packet.gBit(1);
            if (K === 1) {
                r[j++] = E;
            }
            continue;
        }
        if (G === 3) {
            C[q++] = E;
            continue;
        }
    }
}
function e(F: NPCEntity, G: number, H: number) {
    const coordFine = new CoordFine();
    F.member7722(coordFine);
    if (G === Direction.member10400) {
        coordFine.position[2] += MapConstants.FINE_PER_TILE;
    } else if (G === Direction.member10401) {
        coordFine.position[0] += MapConstants.FINE_PER_TILE;
        coordFine.position[2] += MapConstants.FINE_PER_TILE;
    } else if (G === Direction.member10402) {
        coordFine.position[0] += MapConstants.FINE_PER_TILE;
    } else if (G === Direction.member10403) {
        coordFine.position[0] += MapConstants.FINE_PER_TILE;
        coordFine.position[2] -= MapConstants.FINE_PER_TILE;
    } else if (G === Direction.member10404) {
        coordFine.position[2] -= MapConstants.FINE_PER_TILE;
    } else if (G === Direction.member10405) {
        coordFine.position[0] -= MapConstants.FINE_PER_TILE;
        coordFine.position[2] -= MapConstants.FINE_PER_TILE;
    } else if (G === Direction.member10406) {
        coordFine.position[0] -= MapConstants.FINE_PER_TILE;
    } else if (G === Direction.member10407) {
        coordFine.position[0] -= MapConstants.FINE_PER_TILE;
        coordFine.position[2] += MapConstants.FINE_PER_TILE;
    }
    F.member7662(coordFine, H);
}
function y(packet: Packet, J: number) {
    while (true) {
        if (packet.getRemainingBits(J) < NPCConstants.member9995) {
            break;
        }
        const N = packet.gBit(NPCConstants.member9995);
        if (N === NPCConstants.member9996 - 1) {
            break;
        }
        let F = false;
        let npcEntity = n[N];
        if (npcEntity === undefined) {
            const graphNode = new GraphNode();
            npcEntity = new NPCEntity({
                node: graphNode,
                parent: null,
                world: null,
                level: -1,
                client: client,
                slotID: N
            });
            graphNode.setEntity(npcEntity);
            n[N] = npcEntity;
            F = true;
        }
        g[A++] = N;
        npcEntity.setLastUpdateCycle(B);
        npcEntity.setNpcTypeId(packet.gBit(NPCConstants.member9998));
        let G = packet.gBit(o);
        if (G > (1 << (o - 1)) - 1) {
            G -= 1 << o;
        }
        const L = packet.gBit(1);
        if (L === 1) {
            r[j++] = N;
        }
        const O = packet.gBit(1);
        const K = AngleConversion.member4659(packet.gBit(3));
        const E = packet.gBit(2);
        let Q = packet.gBit(o);
        if (Q > (1 << (o - 1)) - 1) {
            Q -= 1 << o;
        }
        if (F) {
            npcEntity.member7762(K);
        }
        const player = client.getUserDetails().getPlayer();
        player.member7720(coordGrid);
        let I = MapConstants.FINE_PER_TILE / 2;
        if (!F) {
            I *= npcEntity.getSize();
        }
        const coordFine = new CoordFine({
            level: E,
            x: (coordGrid.x + Q) * MapConstants.FINE_PER_TILE + I,
            z: (coordGrid.z + G) * MapConstants.FINE_PER_TILE + I
        });
        npcEntity.member7732(coordFine, O === 1);
        if (F) {
            npcEntity.member7679();
        }
    }
}
function x(packet: Packet) {
    for (let I = 0; I < j; I++) {
        const E = r[I];
        const F = n[E];
        const G = packet.g2();
        F.member7685(packet, G);
    }
}
