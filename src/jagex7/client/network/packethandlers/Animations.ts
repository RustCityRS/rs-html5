import type { NPCEntity } from '../../scene/entities/NPCEntity';
import type { PlayerEntity } from '../../scene/entities/PlayerEntity';
import type { MainLogicManager } from '../../logic/MainLogicManager';
import type { Packet } from '../../../bytepacking/Packet';
import { MapConstants } from '../../../constants/MapConstants';
import { LocShape } from '../../../game/runetek5/config/loctype/LocShape';
import { MoveSpeed } from '../../../game/runetek5/movement/MoveSpeed';
import { ServerProt } from '../../../game/runetek5/network/protocol/ServerProt';
import { ChangeLocationRequest } from '../../../game/runetek5/scene/ChangeLocationRequest';
import { CoordFine } from '../../../game/shared/movement/CoordFine';

// 858 obf: bootstrap.bvs.c
let method_3481: (arg0: {
    // 858 obf: bootstrap._mdy
    method_1244: () => void;
}) => void;
// 858 obf: bootstrap.bvs.a
let method_3482: (arg0: {
    // 858 obf: bootstrap._mdy
    method_1244: () => void;
}) => void;

// 858 obf: bootstrap.bvs.b
let field_3815: {
    // 858 obf: bootstrap._crp
    changeLocationRequestManager: { addRequest: (arg0: unknown) => void };
    // 858 obf: bootstrap._cpb
    mainLogicManager: typeof MainLogicManager;
    // 858 obf: bootstrap._cok
    projectileList: {
        add: (arg0: {
            field_1495: number;
            field_358: number;
            field_74: number;
            field_1496: number;
            field_1497: number;
            field_1498: boolean;
            field_1499: number;
            field_1500: number;
            field_1501: number;
            field_1502: number;
            field_1503: number;
            field_1504: number;
            field_1505: number;
            field_1506: number;
            field_548: number;
        }) => void;
    };
    // 858 obf: bootstrap._cmi
    sceneManager: { getActiveWorld: () => { getHeightMap: () => { method_1126: unknown } } };
    // 858 obf: bootstrap._coo
    spotAnimationList: {
        method_1460: (arg0: number, arg1: number) => void;
        add: (arg0: {
            field_1495: number;
            field_1159: number;
            field_1502: number;
            field_1503: number;
            field_1507: number;
            level: number;
            field_548: number;
            field_1508: boolean;
            entity: null;
        }) => void;
        method_1461: (arg0: {
            field_1495: number;
            field_1159: number;
            field_1502: number;
            field_1503: number;
            field_1507: number;
            level: unknown;
            field_548: number;
            field_1508: boolean;
            entity: { getLevel: unknown };
            slotID: number;
        }) => void;
    };
    // 858 obf: bootstrap._od
    npcList: {
        getNPC: (arg0: number) => NPCEntity | undefined;
        iterateNPCs: (arg0: (arg0: { method_1244: () => unknown }) => void) => void;
    };
    // 858 obf: bootstrap._cod
    playerList: {
        getPlayer: (arg0: number) => PlayerEntity | undefined;
        iteratePlayers: (arg0: (arg0: { method_1244: () => unknown }) => void) => void;
    };
};

// 858 obf: bootstrap.bvs.d
// 858 obf: bootstrap.bvs
export class Animations {
    private constructor() {}

    // 858 obf: bootstrap.bvs._bf
    static method_7(arg0: {
        // 858 obf: bootstrap._crp
        changeLocationRequestManager: { addRequest: (arg0: unknown) => void };
        // 858 obf: bootstrap._cpb
        mainLogicManager: typeof MainLogicManager;
        // 858 obf: bootstrap._cok
        projectileList: {
            add: (arg0: {
                field_1495: number;
                field_358: number;
                field_74: number;
                field_1496: number;
                field_1497: number;
                field_1498: boolean;
                field_1499: number;
                field_1500: number;
                field_1501: number;
                field_1502: number;
                field_1503: number;
                field_1504: number;
                field_1505: number;
                field_1506: number;
                field_548: number;
            }) => void;
        };
        // 858 obf: bootstrap._cmi
        sceneManager: { getActiveWorld: () => { getHeightMap: () => { method_1126: unknown } } };
        // 858 obf: bootstrap._coo
        spotAnimationList: {
            method_1460: (arg0: number, arg1: number) => void;
            add: (arg0: {
                field_1495: number;
                field_1159: number;
                field_1502: number;
                field_1503: number;
                field_1507: number;
                level: number;
                field_548: number;
                field_1508: boolean;
                entity: null;
            }) => void;
            method_1461: (arg0: {
                field_1495: number;
                field_1159: number;
                field_1502: number;
                field_1503: number;
                field_1507: number;
                level: unknown;
                field_548: number;
                field_1508: boolean;
                entity: { getLevel: unknown };
                slotID: number;
            }) => void;
        };
        // 858 obf: bootstrap._od
        npcList: {
            getNPC: (arg0: number) => NPCEntity | undefined;
            iterateNPCs: (arg0: (arg0: { method_1244: () => unknown }) => void) => void;
        };
        // 858 obf: bootstrap._cod
        playerList: {
            getPlayer: (arg0: number) => PlayerEntity | undefined;
            iteratePlayers: (arg0: (arg0: { method_1244: () => unknown }) => void) => void;
        };
    }): void {
        field_3815 = arg0;
    }

    // 858 obf: bootstrap.bvs.e
    static readonly #field_3817 = CoordFine();
}

// 858 obf: bootstrap.bih._fiz._bec
ServerProt.LOC_ANIM_SPECIFIC.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.g4_alt1();
    const var2 = arg0.g1_alt2();
    const var3 = arg0.g4();
    const var4 = arg0.g1_alt1();
    const var5 = (var1 >> 28) & 3;
    const var6 = (var1 >> 14) & 16383;
    const var7 = var1 & 16383;
    const var8 = var2 & 3;
    const var9 = var2 >> 2;
    const var10 = LocShape.getLayer(var9);
    const var11 = new ChangeLocationRequest({
        tileX$0: var6,
        tileZ$0: var7,
        level: var5,
        angle: var8,
        shape: var9,
        layer$0: var10,
        seq: var3,
        delay: var4
    });
    field_3815.changeLocationRequestManager.addRequest(var11);
};

// 858 obf: bootstrap.bih._fjc._bec
ServerProt.PROJANIM_SPECIFIC.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.g2s_alt3();
    const var2 = arg0.g2s_alt3();
    let var3 = arg0.g1_alt3();
    if (var3 === 255) {
        var3 = -1;
    }
    let var4 = arg0.g1_alt1();
    let var5 = arg0.g1s();
    const var6 = arg0.g2_alt2();
    const var7 = arg0.g1_alt2();
    const var8 = arg0.g2();
    const var9 = arg0.g2_alt1();
    let var10 = arg0.g2_alt2();
    let var11 = arg0.g1() * 4;
    let var12 = arg0.g1s_alt3();
    const var13 = arg0.g2();
    const var14 = arg0.g2_alt1();
    const var15 = (var7 & 1) !== 0;
    const var16 = (var7 & 2) !== 0;
    const var17 = var16 ? var7 >> 2 : -1;
    if (!var16) {
        var4 *= 4;
    }
    const var18 = field_3815.mainLogicManager.getWorldOrigin();
    let var19 = var9 - var18.x * 2;
    let var20 = var14 - var18.z * 2;
    var5 += var9;
    var12 += var14;
    var19 = (var19 * MapConstants.FINE_PER_TILE) / 2;
    var20 = (var20 * MapConstants.FINE_PER_TILE) / 2;
    var5 = (var5 * MapConstants.FINE_PER_TILE) / 2;
    var12 = (var12 * MapConstants.FINE_PER_TILE) / 2;
    var4 *= 4;
    var11 *= 4;
    var10 *= 4;
    field_3815.projectileList.add({
        field_1495: var8,
        field_358: var6,
        field_74: var13,
        field_1496: var1,
        field_1497: var2,
        field_1498: var15,
        field_1499: var4,
        field_1500: var11,
        field_1501: var17,
        field_1502: var19,
        field_1503: var20,
        field_1504: var5,
        field_1505: var12,
        field_1506: var10,
        field_548: var3
    });
};

// 858 obf: bootstrap.bih._fja._bec
ServerProt.SPOTANIM_SPECIFIC.handler = (arg0: Packet, arg1): void => {
    let var1 = arg0.g2();
    const var2 = arg0.g1_alt3();
    const var3 = arg0.g4();
    const var4 = arg0.g1();
    const var5 = arg0.g2();
    let var6 = arg0.g2();
    if (var6 === 65535) {
        var6 = -1;
    }
    const var7 = ((var4 & 7) * Math.PI) / 4;
    const var8 = ((var4 >> 7) & 1) === 1;
    if (var3 >> 30 !== 0) {
        const var9 = (var3 >> 28) & 3;
        const var10 = ((var3 >> 14) & 16383) * MapConstants.FINE_PER_TILE + MapConstants.FINE_HALF_TILE;
        const var11 = (var3 & 16383) * MapConstants.FINE_PER_TILE + MapConstants.FINE_HALF_TILE;
        var1 += (
            field_3815.sceneManager.getActiveWorld().getHeightMap().method_1126 as (
                arg0: number,
                arg1: number,
                arg2: number,
                arg3: boolean
            ) => number
        )(var9, var10, var11, true);
        if (var6 === -1) {
            field_3815.spotAnimationList.method_1460(var10, var11);
        } else {
            field_3815.spotAnimationList.add({
                field_1495: var6,
                field_1159: var5,
                field_1502: var10,
                field_1503: var11,
                field_1507: var1,
                level: var9,
                field_548: var7,
                field_1508: var8,
                entity: null
            });
        }
    } else {
        const var12 = var3 >> 29 !== 0;
        let var13: {
            // 858 obf: bootstrap._ftz
            getLevel: () => unknown;
        };
        if (var12) {
            var13 = field_3815.npcList.getNPC(var3 & 65535) as {
                // 858 obf: bootstrap._ftz
                getLevel: () => unknown;
            };
        } else {
            var13 = field_3815.playerList.getPlayer(var3 & 65535) as {
                // 858 obf: bootstrap._ftz
                getLevel: () => unknown;
            };
        }
        if (var13 !== undefined) {
            field_3815.spotAnimationList.method_1461({
                field_1495: var6,
                field_1159: var5,
                field_1502: 0,
                field_1503: 0,
                field_1507: var1,
                level: var13.getLevel(),
                field_548: var7,
                field_1508: var8,
                entity: var13,
                slotID: var2
            });
        }
    }
};

// 858 obf: bootstrap.bih._fiy._bec
ServerProt.NPC_ANIM_SPECIFIC.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.g1_alt2();
    const var2 = arg0.g2_alt3();
    const var3 = new Array<number>(MoveSpeed.COUNT);
    for (let var4 = 0; var4 < MoveSpeed.COUNT; var4++) {
        var3[var4] = arg0.g4();
    }
    const var5 = field_3815.npcList.getNPC(var2);
    if (var5 !== undefined && var5 !== null) {
        (var5 as typeof var5 & { method_1462: (arg0: number[], arg1: number) => void }).method_1462(var3, var1);
    }
};

// 858 obf: bootstrap.bih._fgn._bec
ServerProt.RESET_ANIMS.handler = (arg0, arg1): void => {
    field_3815.playerList.iteratePlayers(method_3481);
    field_3815.npcList.iterateNPCs(method_3482);
};

// 858 obf: bootstrap.bih._fqp._bec
ServerProt.SERVER_TICK_END.handler = (arg0, arg1): void => {};

// 858 obf: bootstrap.bvs.c
method_3481 = (arg0): void => {
    arg0.method_1244();
};

// 858 obf: bootstrap.bvs.a
method_3482 = (arg0): void => {
    arg0.method_1244();
};
