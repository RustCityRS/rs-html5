// 858 bootstrap.cci (module 680)
import { CoordGrid } from '../../../game/shared/movement/CoordGrid';
import { CoordFine } from '../../../game/shared/movement/CoordFine';
import { vec3 } from '../../../glMatrix/vec3';
import { ServerProt } from '../../../game/runetek5/network/protocol/ServerProt';
import { MapConstants } from '../../../constants/MapConstants';
import { ZoneProt } from '../../../game/runetek5/network/protocol/ZoneProt';
import { LocShape } from '../../../game/runetek5/config/loctype/LocShape';
import { ChangeLocationRequest } from '../../../game/runetek5/scene/ChangeLocationRequest';
import { LocTypeCustomisation } from '../../../game/runetek5/config/loctype/LocTypeCustomisation';
import { SoundSystem } from '../../../game/runetek5/audio/SoundSystem';
import { SoundType } from '../../../game/runetek5/audio/SoundType';
import { SubBussType } from '../../../game/runetek5/audio/SubBussType';
import { SoundShape } from '../../../game/runetek5/audio/SoundShape';
export class ZoneUpdate {
    declare static init: typeof init;
    static member9788() {
        return base.level;
    }
}
let client;
const g = false;
var base = new CoordGrid();
let coordFine = new CoordFine();
const i = new CoordFine();
const c = vec3.create();
const h = new CoordFine();
const init = function (k) {
    client = k;
};
ZoneUpdate.init = init;
ServerProt.UPDATE_ZONE_PARTIAL_FOLLOWS.handler = function (packet, size) {
    const worldOrigin = client.mainLogicManager.getWorldOrigin();
    base.level = packet.g1_alt1();
    base.z = packet.g1s_alt1() * MapConstants.TILES_PER_ZONE + worldOrigin.z;
    base.x = packet.g1s() * MapConstants.TILES_PER_ZONE + worldOrigin.x;
};
ServerProt.UPDATE_ZONE_FULL_FOLLOWS.handler = function (packet, size) {
    const worldOrigin = client.mainLogicManager.getWorldOrigin();
    base.level = packet.g1_alt1();
    base.x = packet.g1s() * MapConstants.TILES_PER_ZONE + worldOrigin.x;
    base.z = packet.g1s_alt1() * MapConstants.TILES_PER_ZONE + worldOrigin.z;
    coordFine = base.toFine(false);
    i.level = coordFine.level;
    i.position[0] = coordFine.position[0] + MapConstants.TILES_PER_ZONE * MapConstants.FINE_PER_TILE;
    i.position[2] = coordFine.position[2] + MapConstants.TILES_PER_ZONE * MapConstants.FINE_PER_TILE;
    client.objStackManager.member8382(coordFine, i);
    const activeWorld = client.sceneManager.getActiveWorld();
    const v = Math.floor(base.x / MapConstants.TILES_PER_SQUARE);
    const s = Math.floor(base.z / MapConstants.TILES_PER_SQUARE);
    const square = activeWorld.getSquare(v, s);
    if (square === undefined) {
        return;
    }
    const m = base.x % MapConstants.TILES_PER_SQUARE;
    const x = base.z % MapConstants.TILES_PER_SQUARE;
    const locationContainer = square.getLocationContainer(m, x);
    if (locationContainer === null) {
        return;
    }
    const k = locationContainer.member4454();
    i.position[0] %= k;
    i.position[2] %= k;
    coordFine.position[0] %= k;
    coordFine.position[2] %= k;
    locationContainer.member4493(coordFine, i);
};
ServerProt.UPDATE_ZONE_PARTIAL_ENCLOSED.handler = function (packet, size) {
    const worldOrigin = client.mainLogicManager.getWorldOrigin();
    base.z = packet.g1s_alt3() * MapConstants.TILES_PER_ZONE + worldOrigin.z;
    base.level = packet.g1_alt1();
    base.x = packet.g1s_alt1() * MapConstants.TILES_PER_ZONE + worldOrigin.x;
    while (packet.getPos() < size) {
        const n = packet.g1();
        const q = ZoneProt.byId[n];
        if (q === undefined) {
            throw new Error('1109 ' + n);
        }
        if (q.handler === undefined) {
            packet.setPos(packet.getPos() + q.protSize);
        } else {
            q.handler(packet, q.protSize);
        }
    }
};
ServerProt.LOC_ADD_CHANGE.handler = function (packet, size) {
    const properties = packet.g1_alt3();
    const angle = properties & 3;
    const shape = properties >> 2;
    const layer = LocShape.getLayer(shape);
    const type = packet.g4_alt1();
    const coord = packet.g1();
    const tileX = base.x + ((coord >> 4) & 7);
    const tileZ = base.z + (coord & 7);
    const request = ChangeLocationRequest({
        type,
        tileX$0: tileX,
        tileZ$0: tileZ,
        level: base.level,
        angle,
        shape,
        layer$0: layer
    });
    client.changeLocationRequestManager.addRequest(request);
    client.interfaceManager.member9122();
};
ZoneProt.LOC_ADD_CHANGE.handler = ServerProt.LOC_ADD_CHANGE.handler;
ServerProt.LOC_CUSTOMISE.handler = function (packet, size) {
    const E = packet.g1_alt3();
    const q = base.x + ((E >> 4) & 7);
    const n = base.z + (E & 7);
    const o = packet.g1_alt1();
    const y = packet.g4_alt1();
    const x = packet.g1_alt3();
    const r = x & 3;
    let s = x >> 2;
    const layer = LocShape.getLayer(s);
    if (s === LocShape.CENTREPIECE_DIAGONAL) {
        s = LocShape.CENTREPIECE_STRAIGHT;
    }
    let customisation;
    if ((o & 1) === 0) {
        var k, C, G;
        if ((o & 2) !== 0) {
            const t = packet.g1();
            k = new Array(t);
            for (var F = 0; F < t; F++) {
                k[F] = packet.g4();
            }
        }
        var C;
        if ((o & 4) !== 0) {
            const B = packet.g1();
            C = new Array(B);
            for (var F = 0; F < B; F++) {
                C[F] = packet.g2();
            }
        }
        var G;
        if ((o & 8) !== 0) {
            const D = packet.g1();
            G = new Array(D);
            for (var F = 0; F < D; F++) {
                G[F] = packet.g2();
            }
        }
        if (k !== undefined || C !== undefined || G !== undefined) {
            customisation = LocTypeCustomisation({
                model$0: k,
                recol_d: C,
                member2602: G
            });
        }
    }
    const A = ChangeLocationRequest({
        type: y,
        tileX$0: q,
        tileZ$0: n,
        level: base.level,
        angle: r,
        shape: s,
        layer$0: layer,
        customisation
    });
    client.changeLocationRequestManager.addRequest(A);
};
ZoneProt.LOC_CUSTOMISE.handler = ServerProt.LOC_CUSTOMISE.handler;
ServerProt.LOC_DEL.handler = function (packet, size) {
    const v = packet.g1_alt1();
    const o = packet.g1_alt3();
    const u = base.x + ((o >> 4) & 7);
    const r = base.z + (o & 7);
    const q = v & 3;
    const s = v >> 2;
    const layer = LocShape.getLayer(s);
    const k = ChangeLocationRequest({
        type: -1,
        tileX$0: u,
        tileZ$0: r,
        level: base.level,
        angle: q,
        shape: s,
        layer$0: layer
    });
    client.changeLocationRequestManager.addRequest(k);
    client.interfaceManager.member9122();
};
ZoneProt.LOC_DEL.handler = ServerProt.LOC_DEL.handler;
ServerProt.LOC_ANIM.handler = function (packet, size) {
    const m = packet.g1_alt2();
    const k = packet.g4();
    const s = packet.g1_alt3();
    const x = base.x + ((s >> 4) & 7);
    const u = base.z + (s & 7);
    const y = packet.g1_alt3();
    const r = y & 3;
    const t = y >> 2;
    const layer = LocShape.getLayer(t);
    const n = ChangeLocationRequest({
        tileX$0: x,
        tileZ$0: u,
        level: base.level,
        angle: r,
        shape: t,
        layer$0: layer,
        seq: k,
        delay: m
    });
    client.changeLocationRequestManager.addRequest(n);
};
ZoneProt.LOC_ANIM.handler = ServerProt.LOC_ANIM.handler;
ServerProt.MAP_PROJANIM.handler = function (packet, size) {
    const gameCycle = client.gameStateManager.getGameCycle();
    const u = packet.g1();
    const m = (u & 128) !== 0;
    let B = base.x + ((u >> 3) & 7);
    let y = base.z + (u & 7);
    let z = B + packet.g1s();
    let x = y + packet.g1s();
    const o = packet.g2s();
    const D = packet.g2();
    let k = packet.g1() * 4;
    let C = packet.g1() * 4;
    const n = packet.g2();
    const s = packet.g2();
    let v = packet.g1();
    if (v === 255) {
        v = -1;
    }
    let r = packet.g2();
    packet.g2();
    B = (B + 0.5) * MapConstants.FINE_PER_TILE;
    y = (y + 0.5) * MapConstants.FINE_PER_TILE;
    z = (z + 0.5) * MapConstants.FINE_PER_TILE;
    x = (x + 0.5) * MapConstants.FINE_PER_TILE;
    k *= 4;
    C *= 4;
    r *= 4;
    client.projectileList.add({
        member6315: D,
        member873: n + gameCycle,
        member875: s + gameCycle,
        member6316: 0,
        member6317: o,
        member6318: m,
        member6319: k,
        member6320: C,
        member6321: -1,
        member6322: B,
        member6323: y,
        member6324: z,
        member6325: x,
        member6326: r,
        member1788: v
    });
};
ZoneProt.MAP_PROJANIM.handler = ServerProt.MAP_PROJANIM.handler;
ServerProt.MAP_PROJANIM_HALFSQ.handler = function (packet, size) {
    const gameCycle = client.gameStateManager.getGameCycle();
    const G = packet.g1();
    let B = base.x * 2 + ((G >> 4) & 15);
    let A = base.z * 2 + (G & 15);
    const y = packet.g1();
    const o = (y & 1) !== 0;
    const x = (y & 2) !== 0;
    const H = x ? y >> 2 : -1;
    let F = B + packet.g1s();
    let E = A + packet.g1s();
    const r = packet.g2s();
    const q = packet.g2s();
    const C = packet.g2();
    let n = packet.g1();
    if (!x) {
        n *= 4;
    }
    let m = packet.g1() * 4;
    const k = packet.g2();
    const s = packet.g2();
    let z = packet.g1();
    if (z === 255) {
        z = -1;
    }
    let D = packet.g2();
    packet.g2();
    B = (B * MapConstants.FINE_PER_TILE) / 2;
    A = (A * MapConstants.FINE_PER_TILE) / 2;
    F = (F * MapConstants.FINE_PER_TILE) / 2;
    E = (E * MapConstants.FINE_PER_TILE) / 2;
    n *= 4;
    m *= 4;
    D *= 4;
    client.projectileList.add({
        member6315: C,
        member873: k + gameCycle,
        member875: s + gameCycle,
        member6316: r,
        member6317: q,
        member6318: o,
        member6319: n,
        member6320: m,
        member6321: H,
        member6322: B,
        member6323: A,
        member6324: F,
        member6325: E,
        member6326: D,
        member1788: z
    });
};
ZoneProt.MAP_PROJANIM_HALFSQ.handler = ServerProt.MAP_PROJANIM_HALFSQ.handler;
ServerProt.MAP_ANIM.handler = function (packet, size) {
    const y = client.gameStateManager.getGameCycle();
    const r = packet.g1();
    const v = base.x + ((r >> 4) & 7);
    const k = base.z + (r & 7);
    let A = packet.g2();
    if (A === 65535) {
        A = -1;
    }
    let z = packet.g2();
    const t = packet.g2();
    const u = (packet.g1() * Math.PI) / 4;
    packet.g2s();
    const q = (v + 0.5) * MapConstants.FINE_PER_TILE;
    const m = (k + 0.5) * MapConstants.FINE_PER_TILE;
    const o = client.sceneManager.getActiveWorld().member4082().isLinkBelow(v, k) && base.level < 3 ? 1 : 0;
    z += client.sceneManager
        .getActiveWorld()
        .getHeightMap()
        .member4646(base.level + o, v, k, false, true);
    if (A === -1) {
        client.spotAnimationList.member6330(q, m);
    } else {
        client.spotAnimationList.add({
            member6315: A,
            member4234: t,
            member6322: q,
            member6323: m,
            member6331: z,
            level: base.level + o,
            member1788: u,
            member6332: false,
            entity: null
        });
    }
};
ZoneProt.MAP_ANIM.handler = ServerProt.MAP_ANIM.handler;
ServerProt.OBJ_ADD.handler = function (packet, size) {
    const m = packet.g1_alt2();
    const r = base.x + ((m >> 4) & 7);
    const s = base.z + (m & 7);
    h.level = base.level;
    h.position[0] = r * MapConstants.FINE_PER_TILE;
    h.position[2] = s * MapConstants.FINE_PER_TILE;
    const k = packet.g2_alt3();
    const o = packet.g2_alt1();
    const n = client.objStackManager.member8375(h);
    if (n || client.mainLogicManager.member4472().member4421) {
        client.objStackManager.member9789(new CoordFine(h), o, k);
    }
};
ZoneProt.OBJ_ADD.handler = ServerProt.OBJ_ADD.handler;
ServerProt.OBJ_DEL.handler = function (packet, size) {
    const k = packet.g1();
    const o = base.x + ((k >> 4) & 7);
    const q = base.z + (k & 7);
    h.level = base.level;
    h.position[0] = o * MapConstants.FINE_PER_TILE;
    h.position[2] = q * MapConstants.FINE_PER_TILE;
    const m = packet.g2_alt3();
    client.objStackManager.member9790(new CoordFine(h), m);
};
ZoneProt.OBJ_DEL.handler = ServerProt.OBJ_DEL.handler;
ServerProt.OBJ_REVEAL.handler = function (packet, size) {
    const o = packet.g1_alt3();
    const t = base.x + ((o >> 4) & 7);
    const r = base.z + (o & 7);
    h.level = base.level;
    h.position[0] = t * MapConstants.FINE_PER_TILE;
    h.position[2] = r * MapConstants.FINE_PER_TILE;
    const k = packet.g2_alt1();
    const n = packet.g2();
    const s = packet.g2_alt1();
    const slotID = client.getUserDetails().getSlotID();
    if (k !== slotID) {
        const u = client.objStackManager.member8375(h);
        if (u || client.mainLogicManager.member4472().member4421) {
            client.objStackManager.member9789(new CoordFine(h), s, n);
        }
    }
};
ZoneProt.OBJ_REVEAL.handler = ServerProt.OBJ_REVEAL.handler;
ServerProt.OBJ_COUNT.handler = function (packet, size) {
    const n = packet.g1();
    const t = base.x + ((n >> 4) & 7);
    const q = base.z + (n & 7);
    h.level = base.level;
    h.position[0] = t * MapConstants.FINE_PER_TILE;
    h.position[2] = q * MapConstants.FINE_PER_TILE;
    const s = packet.g2();
    const r = packet.g2();
    const m = packet.g2();
    const u = client.getUserDetails().getSlotID();
    client.objStackManager.member9791(new CoordFine(h), s, r, m);
};
ZoneProt.OBJ_COUNT.handler = ServerProt.OBJ_COUNT.handler;
ServerProt.SOUND_AREA.handler = function (packet, size) {
    const q = packet.g1();
    const o = packet.g2();
    const A = packet.g1();
    const k = (A >> 4) & 15;
    const z = A & 7;
    const x = packet.g1();
    const r = packet.g1();
    const v = packet.g2();
    const u = base.x + ((q >> 4) & 7);
    const s = base.z + (q & 7);
    h.level = base.level;
    h.position[0] = u * MapConstants.FINE_PER_TILE;
    h.position[2] = s * MapConstants.FINE_PER_TILE;
    const y = client.objStackManager.member8375(h);
    if (y) {
        const activeWorld = client.sceneManager.getActiveWorld();
        c[0] = h.position[0];
        c[2] = h.position[2];
        c[1] = activeWorld.getHeightMap().member4086(h.level, c[0], c[2], true);
        SoundSystem.playSound(
            SoundType.member3752,
            o,
            z,
            r,
            SubBussType.SFX_SUB,
            SoundShape.member3889,
            {
                member3985: 1,
                maxDistance: k
            },
            c,
            0,
            v,
            x
        );
    }
};
ZoneProt.SOUND_AREA.handler = ServerProt.SOUND_AREA.handler;
ZoneProt.SOUND_VORBIS_AREA.handler = function (packet, u) {
    const r = packet.g1();
    const q = packet.g2();
    const C = packet.g1();
    const m = (C >> 4) & 15;
    const A = C & 7;
    const y = packet.g1();
    const s = packet.g1();
    const x = packet.g2();
    const k = packet.g1() === 1;
    const v = base.x + ((r >> 4) & 7);
    const t = base.z + (r & 7);
    h.level = base.level;
    h.position[0] = v * MapConstants.FINE_PER_TILE;
    h.position[2] = t * MapConstants.FINE_PER_TILE;
    const z = client.objStackManager.member8375(h);
    if (z) {
        const activeWorld = client.sceneManager.getActiveWorld();
        c[0] = h.position[0];
        c[2] = h.position[2];
        c[1] = activeWorld.getHeightMap().member4086(h.level, c[0], c[2], true);
        const B = k ? SubBussType.DIALOG_SUB : SubBussType.SFX_SUB;
        SoundSystem.playSound(
            SoundType.member3752,
            q,
            A,
            s,
            B,
            SoundShape.member3889,
            {
                member3985: 1,
                maxDistance: m
            },
            c,
            0,
            x,
            y
        );
    }
};
