// 858 bootstrap.bvs (module 420)
import type { NPCEntity } from '../../scene/entities/NPCEntity';
import type { PlayerEntity } from '../../scene/entities/PlayerEntity';
import type { PathingEntity } from '../../scene/entities/PathingEntity';
import { client } from '../PacketContext';
import { ServerProt } from '../../../game/runetek5/network/protocol/ServerProt';
import { LocShape } from '../../../game/runetek5/config/loctype/LocShape';
import { ChangeLocationRequest } from '../../../game/runetek5/scene/ChangeLocationRequest';
import { MapConstants } from '../../../constants/MapConstants';
import { MoveSpeed } from '../../../game/runetek5/movement/MoveSpeed';

ServerProt.LOC_ANIM_SPECIFIC.handler = (packet, size) => {
    const coord = packet.g4();
    const seq = packet.g4_alt1();
    const shapeAndAngle = packet.g1();
    const delay = packet.g1_alt1();
    const level = (coord >> 28) & 3;
    const t = (coord >> 14) & 16383;
    const r = coord & 16383;
    const angle = shapeAndAngle & 3;
    const shape = shapeAndAngle >> 2;
    const layer = LocShape.getLayer(shape);
    const request = new ChangeLocationRequest({
        tileX$0: t,
        tileZ$0: r,
        level,
        angle,
        shape,
        layer$0: layer,
        seq,
        delay
    });
    client.changeLocationRequestManager.addRequest(request);
};
ServerProt.PROJANIM_SPECIFIC.handler = (packet, size) => {
    const h = packet.g2s_alt3();
    const o = packet.g2s_alt3();
    let z = packet.g1_alt3();
    if (z === 255) {
        z = -1;
    }
    let k = packet.g1_alt1();
    let F = packet.g1s();
    const i = packet.g2_alt2();
    const y = packet.g1_alt2();
    const D = packet.g2();
    const s = packet.g2_alt1();
    let C = packet.g2_alt2();
    let j = packet.g1() * 4;
    let E = packet.g1s_alt3();
    const n = packet.g2();
    const q = packet.g2_alt1();
    const m = (y & 1) !== 0;
    const v = (y & 2) !== 0;
    const G = v ? y >> 2 : -1;
    if (!v) {
        k *= 4;
    }
    const worldOrigin = client.mainLogicManager.getWorldOrigin();
    let B = s - worldOrigin.x * 2;
    let A = q - worldOrigin.z * 2;
    F += s;
    E += q;
    B = (B * MapConstants.FINE_PER_TILE) / 2;
    A = (A * MapConstants.FINE_PER_TILE) / 2;
    F = (F * MapConstants.FINE_PER_TILE) / 2;
    E = (E * MapConstants.FINE_PER_TILE) / 2;
    k *= 4;
    j *= 4;
    C *= 4;
    client.projectileList.add({
        member6315: D,
        member873: i,
        member875: n,
        member6316: h,
        member6317: o,
        member6318: m,
        member6319: k,
        member6320: j,
        member6321: G,
        member6322: B,
        member6323: A,
        member6324: F,
        member6325: E,
        member6326: C,
        member1788: z
    });
};
ServerProt.SPOTANIM_SPECIFIC.handler = (packet, size) => {
    const s = packet.g4();
    const r = packet.g1_alt3();
    let y = packet.g2_alt2();
    const t = packet.g2_alt3();
    const v = packet.g1_alt1();
    let x = packet.g2_alt1();
    if (y === 65535) {
        y = -1;
    }
    const u = ((r & 7) * Math.PI) / 4;
    const m = ((r >> 7) & 1) === 1;
    if (s >> 30 !== 0) {
        const i = (s >> 28) & 3;
        const o = ((s >> 14) & 16383) * MapConstants.FINE_PER_TILE + MapConstants.FINE_HALF_TILE;
        const j = (s & 16383) * MapConstants.FINE_PER_TILE + MapConstants.FINE_HALF_TILE;
        x += client.sceneManager.getActiveWorld().getHeightMap().member4086(i, o, j, true);
        if (y === -1) {
            client.spotAnimationList.member6330(o, j);
        } else {
            client.spotAnimationList.add({
                member6315: y,
                member4234: t,
                member6322: o,
                member6323: j,
                member6331: x,
                level: i,
                member1788: u,
                member6332: m,
                entity: null
            });
        }
    } else {
        const h = s >> 29 !== 0;
        let n: NPCEntity | PlayerEntity | undefined;
        if (h) {
            n = client.npcList.getNPC(s & 65535);
        } else {
            n = client.playerList.getPlayer(s & 65535);
        }
        if (n !== undefined) {
            client.spotAnimationList.member6337({
                member6315: y,
                member4234: t,
                member6322: 0,
                member6323: 0,
                member6331: x,
                level: n.getLevel(),
                member1788: u,
                member6332: m,
                entity: n,
                slotID: v
            });
        }
    }
};
ServerProt.NPC_ANIM_SPECIFIC.handler = (packet, size) => {
    const o = packet.g1();
    const j = new Array<number>(MoveSpeed.COUNT);
    for (let h = 0; h < MoveSpeed.COUNT; h++) {
        j[h] = packet.g4_alt1();
    }
    const k = packet.g2_alt3();
    const npc = client.npcList.getNPC(k);
    if (npc !== undefined && npc !== null) {
        npc.member6338(j, o);
    }
};
ServerProt.RESET_ANIMS.handler = (packet, size) => {
    client.playerList.iteratePlayers(resetAnimations);
    client.npcList.iterateNPCs(resetAnimations);
};
ServerProt.SERVER_TICK_END.handler = (packet, size) => {};
function resetAnimations(entity: PathingEntity): void {
    entity.member4329();
}
