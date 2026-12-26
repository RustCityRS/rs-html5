import type { GameStateManager } from '../../GameStateManager';
import type { LocationContainer } from '../../../game/runetek5/scene/entities/LocationContainer';
import type { Packet } from '../../../bytepacking/Packet';
import { MapConstants } from '../../../constants/MapConstants';
import { SoundShape } from '../../../game/runetek5/audio/SoundShape';
import { SoundSystem } from '../../../game/runetek5/audio/SoundSystem';
import { SoundType } from '../../../game/runetek5/audio/SoundType';
import { SubBussType } from '../../../game/runetek5/audio/SubBussType';
import { LocShape } from '../../../game/runetek5/config/loctype/LocShape';
import { LocTypeCustomisation } from '../../../game/runetek5/config/loctype/LocTypeCustomisation';
import { ServerProt } from '../../../game/runetek5/network/protocol/ServerProt';
import { ZoneProt } from '../../../game/runetek5/network/protocol/ZoneProt';
import { ChangeLocationRequest } from '../../../game/runetek5/scene/ChangeLocationRequest';
import { CoordFine } from '../../../game/shared/movement/CoordFine';
import { CoordGrid } from '../../../game/shared/movement/CoordGrid';
import { vec3 } from '../../../glMatrix/vec3';

// 858 obf: bootstrap.cci.a
let field_4802: {
    // 858 obf: bootstrap._cpb
    mainLogicManager: {
        getWorldOrigin: () => { x: number; z: number } | { z: number; x: number };
        method_1340: () => { field_1301: unknown };
    };
    // 858 obf: bootstrap._crn
    objStackManager: {
        method_2118: (arg0: CoordFine, arg1: CoordFine) => void;
        method_2113: (arg0: CoordFine) => unknown;
        method_2679: (arg0: CoordFine, arg1: number, arg2: number) => void;
        method_2680: (arg0: CoordFine, arg1: number) => void;
        method_2681: (arg0: CoordFine, arg1: number, arg2: number, arg3: number) => void;
    };
    // 858 obf: bootstrap._cmi
    sceneManager: {
        getActiveWorld: () =>
            | { getSquare: (arg0: number, arg1: number) => { getLocationContainer: unknown } }
            | { method_1125: () => { isLinkBelow: unknown } }
            | { getHeightMap: () => { method_1380: unknown } }
            | { getHeightMap: () => { method_1126: unknown } };
    };
    // 858 obf: bootstrap._crp
    changeLocationRequestManager: { addRequest: (arg0: unknown) => void };
    // 858 obf: bootstrap._cpt
    interfaceManager: { method_2451: () => void };
    // 858 obf: bootstrap._bxu
    field_1434: typeof GameStateManager;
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
    };

    // 858 obf: bootstrap._cll
    getUserDetails: () => { getSlotID: () => number } | { getSlotID: () => unknown };
};
// 858 obf: bootstrap.cci.g
const field_4803 = false;
// 858 obf: bootstrap.cci.j
const field_4804 = new CoordGrid();
// 858 obf: bootstrap.cci.e
let field_4805 = CoordFine();
// 858 obf: bootstrap.cci.i
const field_4806 = CoordFine();
// 858 obf: bootstrap.cci.c
const field_4807 = vec3.create();
// 858 obf: bootstrap.cci.h
const field_4808 = CoordFine();

// 858 obf: bootstrap.cci.d
// 858 obf: bootstrap.cci
export class ZoneUpdate {
    private constructor() {}

    // 858 obf: bootstrap.cci._bf
    static method_7(arg0: {
        // 858 obf: bootstrap._cpb
        mainLogicManager: {
            getWorldOrigin: () => { x: number; z: number } | { z: number; x: number };
            method_1340: () => { field_1301: unknown };
        };
        // 858 obf: bootstrap._crn
        objStackManager: {
            method_2118: (arg0: CoordFine, arg1: CoordFine) => void;
            method_2113: (arg0: CoordFine) => unknown;
            method_2679: (arg0: CoordFine, arg1: number, arg2: number) => void;
            method_2680: (arg0: CoordFine, arg1: number) => void;
            method_2681: (arg0: CoordFine, arg1: number, arg2: number, arg3: number) => void;
        };
        // 858 obf: bootstrap._cmi
        sceneManager: {
            getActiveWorld: () =>
                | { getSquare: (arg0: number, arg1: number) => { getLocationContainer: unknown } }
                | { method_1125: () => { isLinkBelow: unknown } }
                | { getHeightMap: () => { method_1380: unknown } }
                | { getHeightMap: () => { method_1126: unknown } };
        };
        // 858 obf: bootstrap._crp
        changeLocationRequestManager: { addRequest: (arg0: unknown) => void };
        // 858 obf: bootstrap._cpt
        interfaceManager: { method_2451: () => void };
        // 858 obf: bootstrap._bxu
        field_1434: typeof GameStateManager;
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
        };

        // 858 obf: bootstrap._cll
        getUserDetails: () => { getSlotID: () => number } | { getSlotID: () => unknown };
    }): void {
        field_4802 = arg0;
    }

    // 858 obf: bootstrap.cci._hxe
    static method_2682(): number {
        return field_4804.level;
    }
}

// 858 obf: bootstrap.bih._fky._bec
ServerProt.UPDATE_ZONE_PARTIAL_FOLLOWS.handler = (arg0: Packet, arg1): void => {
    const var1 = field_4802.mainLogicManager.getWorldOrigin();
    field_4804.level = arg0.g1_alt1();
    field_4804.x = arg0.g1s() * MapConstants.TILES_PER_ZONE + var1.x;
    field_4804.z = arg0.g1s_alt2() * MapConstants.TILES_PER_ZONE + var1.z;
};

// 858 obf: bootstrap.bih._fkz._bec
ServerProt.UPDATE_ZONE_FULL_FOLLOWS.handler = (arg0: Packet, arg1) => {
    const var1 = field_4802.mainLogicManager.getWorldOrigin();
    field_4804.z = arg0.g1s() * MapConstants.TILES_PER_ZONE + var1.z;
    field_4804.level = arg0.g1_alt2();
    field_4804.x = arg0.g1s_alt1() * MapConstants.TILES_PER_ZONE + var1.x;
    field_4805 = field_4804.method_826(false)!;
    field_4806.level = field_4805.level;
    field_4806.field_851[0] = field_4805.field_851[0] + MapConstants.TILES_PER_ZONE * MapConstants.FINE_PER_TILE;
    field_4806.field_851[2] = field_4805.field_851[2] + MapConstants.TILES_PER_ZONE * MapConstants.FINE_PER_TILE;
    field_4802.objStackManager.method_2118(field_4805, field_4806);
    const var2 = field_4802.sceneManager.getActiveWorld();
    const var3 = Math.floor(field_4804.x / MapConstants.TILES_PER_SQUARE);
    const var4 = Math.floor(field_4804.z / MapConstants.TILES_PER_SQUARE);
    const var5 = (var2 as typeof var2 & { getSquare: (arg0: number, arg1: number) => unknown }).getSquare(var3, var4);
    if (var5 === undefined) {
        return;
    }
    const var6 = field_4804.x % MapConstants.TILES_PER_SQUARE;
    const var7 = field_4804.z % MapConstants.TILES_PER_SQUARE;
    const var8 = (var5 as typeof var5 & { getLocationContainer: (arg0: number, arg1: number) => LocationContainer }).getLocationContainer(
        var6,
        var7
    );
    if (var8 === null) {
        return;
    }
    const var9 = var8.method_1317();
    field_4806.field_851[0] %= var9;
    field_4806.field_851[2] %= var9;
    field_4805.field_851[0] %= var9;
    field_4805.field_851[2] %= var9;
    var8.method_1334(field_4805, field_4806);
};

// 858 obf: bootstrap.bih._fla._bec
ServerProt.UPDATE_ZONE_PARTIAL_ENCLOSED.handler = (arg0: Packet, arg1: number): void => {
    const var1 = field_4802.mainLogicManager.getWorldOrigin();
    field_4804.level = arg0.g1_alt2();
    field_4804.x = arg0.g1s_alt3() * MapConstants.TILES_PER_ZONE + var1.x;
    field_4804.z = arg0.g1s_alt3() * MapConstants.TILES_PER_ZONE + var1.z;
    while (arg0.getPos() < arg1) {
        const var2 = arg0.g1();
        const var3 = ZoneProt.byId[var2];
        if (var3 === undefined) {
            throw new Error('1109 ' + var2);
        }
        if (var3.handler === undefined) {
            arg0.setPos(arg0.getPos() + var3.protSize);
        } else {
            var3.handler(arg0, var3.protSize);
        }
    }
};

// 858 obf: bootstrap.bih._flb._bec
ServerProt.LOC_ADD_CHANGE.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.g1_alt3();
    const var2 = var1 & 3;
    const var3 = var1 >> 2;
    const var4 = LocShape.getLayer(var3);
    const var5 = arg0.g4_alt1();
    const var6 = arg0.g1();
    const var7 = field_4804.x + ((var6 >> 4) & 7);
    const var8 = field_4804.z + (var6 & 7);
    const var9 = new ChangeLocationRequest({
        field_1126: var5,
        tileX$0: var7,
        tileZ$0: var8,
        level: field_4804.level,
        angle: var2,
        shape: var3,
        layer$0: var4
    });
    field_4802.changeLocationRequestManager.addRequest(var9);
    field_4802.interfaceManager.method_2451();
};
// 858 obf: bootstrap.bci._flb._bec
ZoneProt.LOC_ADD_CHANGE.handler = ServerProt.LOC_ADD_CHANGE.handler;

// 858 obf: bootstrap.bih._fle._bec
ServerProt.LOC_CUSTOMISE.handler = (arg0: Packet, arg1): void => {
    let var1: number[] | undefined;
    let var2: number[] | undefined;

    let var3: number[] | undefined;

    const var4 = arg0.g1_alt3();
    const var5 = field_4804.x + ((var4 >> 4) & 7);
    const var6 = field_4804.z + (var4 & 7);
    const var7 = arg0.g1_alt1();
    const var8 = arg0.g4_alt1();
    const var9 = arg0.g1_alt3();
    const var10 = var9 & 3;
    let var11 = var9 >> 2;
    const var12 = LocShape.getLayer(var11);
    if (var11 === LocShape.CENTREPIECE_DIAGONAL) {
        var11 = LocShape.CENTREPIECE_STRAIGHT;
    }
    let var13: unknown;
    if ((var7 & 1) === 0) {
        if ((var7 & 2) !== 0) {
            const var14 = arg0.g1();
            var3 = new Array<number>(var14);
            for (let var15 = 0; var15 < var14; var15++) {
                var3[var15] = arg0.g4();
            }
        }
        if ((var7 & 4) !== 0) {
            const var16 = arg0.g1();
            var1 = new Array<number>(var16);
            for (let var17 = 0; var17 < var16; var17++) {
                var1[var17] = arg0.g2();
            }
        }
        if ((var7 & 8) !== 0) {
            const var18 = arg0.g1();
            var2 = new Array<number>(var18);
            for (let var19 = 0; var19 < var18; var19++) {
                var2[var19] = arg0.g2();
            }
        }
        if (var3 !== undefined || var1 !== undefined || var2 !== undefined) {
            var13 = new LocTypeCustomisation({
                model$0: var3,
                recol_d: var1,
                retextureTo: var2
            });
        }
    }
    const var20 = new ChangeLocationRequest({
        field_1126: var8,
        tileX$0: var5,
        tileZ$0: var6,
        level: field_4804.level,
        angle: var10,
        shape: var11,
        layer$0: var12,
        customisation: var13
    });
    field_4802.changeLocationRequestManager.addRequest(var20);
};
// 858 obf: bootstrap.bci._fle._bec
ZoneProt.LOC_CUSTOMISE.handler = ServerProt.LOC_CUSTOMISE.handler;

// 858 obf: bootstrap.bih._fld._bec
ServerProt.LOC_DEL.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.g1_alt1();
    const var2 = arg0.g1_alt3();
    const var3 = field_4804.x + ((var2 >> 4) & 7);
    const var4 = field_4804.z + (var2 & 7);
    const var5 = var1 & 3;
    const var6 = var1 >> 2;
    const var7 = LocShape.getLayer(var6);
    const var8 = new ChangeLocationRequest({
        field_1126: -1,
        tileX$0: var3,
        tileZ$0: var4,
        level: field_4804.level,
        angle: var5,
        shape: var6,
        layer$0: var7
    });
    field_4802.changeLocationRequestManager.addRequest(var8);
    field_4802.interfaceManager.method_2451();
};
// 858 obf: bootstrap.bci._fld._bec
ZoneProt.LOC_DEL.handler = ServerProt.LOC_DEL.handler;

// 858 obf: bootstrap.bih._fli._bec
ServerProt.LOC_ANIM.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.g1_alt2();
    const var2 = arg0.g4();
    const var3 = arg0.g1_alt3();
    const var4 = field_4804.x + ((var3 >> 4) & 7);
    const var5 = field_4804.z + (var3 & 7);
    const var6 = arg0.g1_alt3();
    const var7 = var6 & 3;
    const var8 = var6 >> 2;
    const var9 = LocShape.getLayer(var8);
    const var10 = new ChangeLocationRequest({
        tileX$0: var4,
        tileZ$0: var5,
        level: field_4804.level,
        angle: var7,
        shape: var8,
        layer$0: var9,
        seq: var2,
        delay: var1
    });
    field_4802.changeLocationRequestManager.addRequest(var10);
};
// 858 obf: bootstrap.bci._fli._bec
ZoneProt.LOC_ANIM.handler = ServerProt.LOC_ANIM.handler;

// 858 obf: bootstrap.bih._flo._bec
ServerProt.MAP_PROJANIM.handler = (arg0, arg1): void => {
    const var1 = field_4802.field_1434.method_1634();
    const var2 = arg0.g1();
    const var3 = (var2 & 128) !== 0;
    let var4 = field_4804.x + ((var2 >> 3) & 7);
    let var5 = field_4804.z + (var2 & 7);
    let var6 = var4 + arg0.g1s();
    let var7 = var5 + arg0.g1s();
    const var8 = arg0.g2s();
    const var9 = arg0.g2();
    let var10 = arg0.g1() * 4;
    let var11 = arg0.g1() * 4;
    const var12 = arg0.g2();
    const var13 = arg0.g2();
    let var14 = arg0.g1();
    if (var14 === 255) {
        var14 = -1;
    }
    let var15 = arg0.g2();
    arg0.g2();
    var4 = (var4 + 0.5) * MapConstants.FINE_PER_TILE;
    var5 = (var5 + 0.5) * MapConstants.FINE_PER_TILE;
    var6 = (var6 + 0.5) * MapConstants.FINE_PER_TILE;
    var7 = (var7 + 0.5) * MapConstants.FINE_PER_TILE;
    var10 *= 4;
    var11 *= 4;
    var15 *= 4;
    field_4802.projectileList.add({
        field_1495: var9,
        field_358: var12 + var1,
        field_74: var13 + var1,
        field_1496: 0,
        field_1497: var8,
        field_1498: var3,
        field_1499: var10,
        field_1500: var11,
        field_1501: -1,
        field_1502: var4,
        field_1503: var5,
        field_1504: var6,
        field_1505: var7,
        field_1506: var15,
        field_548: var14
    });
};
// 858 obf: bootstrap.bci._flo._bec
ZoneProt.MAP_PROJANIM.handler = ServerProt.MAP_PROJANIM.handler;

// 858 obf: bootstrap.bih._flv._bec
ServerProt.MAP_PROJANIM_HALFSQ.handler = (arg0, arg1): void => {
    const var1 = field_4802.field_1434.method_1634();
    const var2 = arg0.g1();
    let var3 = field_4804.x * 2 + ((var2 >> 4) & 15);
    let var4 = field_4804.z * 2 + (var2 & 15);
    const var5 = arg0.g1();
    const var6 = (var5 & 1) !== 0;
    const var7 = (var5 & 2) !== 0;
    const var8 = var7 ? var5 >> 2 : -1;
    let var9 = var3 + arg0.g1s();
    let var10 = var4 + arg0.g1s();
    const var11 = arg0.g2s();
    const var12 = arg0.g2s();
    const var13 = arg0.g2();
    let var14 = arg0.g1();
    if (!var7) {
        var14 *= 4;
    }
    let var15 = arg0.g1() * 4;
    const var16 = arg0.g2();
    const var17 = arg0.g2();
    let var18 = arg0.g1();
    if (var18 === 255) {
        var18 = -1;
    }
    let var19 = arg0.g2();
    arg0.g2();
    var3 = (var3 * MapConstants.FINE_PER_TILE) / 2;
    var4 = (var4 * MapConstants.FINE_PER_TILE) / 2;
    var9 = (var9 * MapConstants.FINE_PER_TILE) / 2;
    var10 = (var10 * MapConstants.FINE_PER_TILE) / 2;
    var14 *= 4;
    var15 *= 4;
    var19 *= 4;
    field_4802.projectileList.add({
        field_1495: var13,
        field_358: var16 + var1,
        field_74: var17 + var1,
        field_1496: var11,
        field_1497: var12,
        field_1498: var6,
        field_1499: var14,
        field_1500: var15,
        field_1501: var8,
        field_1502: var3,
        field_1503: var4,
        field_1504: var9,
        field_1505: var10,
        field_1506: var19,
        field_548: var18
    });
};
// 858 obf: bootstrap.bci._flv._bec
ZoneProt.MAP_PROJANIM_HALFSQ.handler = ServerProt.MAP_PROJANIM_HALFSQ.handler;

// 858 obf: bootstrap.bih._flq._bec
ServerProt.MAP_ANIM.handler = (arg0, arg1): void => {
    const var1 = field_4802.field_1434.method_1634();
    const var2 = arg0.g1();
    const var3 = field_4804.x + ((var2 >> 4) & 7);
    const var4 = field_4804.z + (var2 & 7);
    let var5 = arg0.g2();
    if (var5 === 65535) {
        var5 = -1;
    }
    let var6 = arg0.g2();
    const var7 = arg0.g2();
    const var8 = (arg0.g1() * Math.PI) / 4;
    arg0.g2s();
    const var9 = (var3 + 0.5) * MapConstants.FINE_PER_TILE;
    const var10 = (var4 + 0.5) * MapConstants.FINE_PER_TILE;
    const var11 =
        (
            (
                field_4802.sceneManager.getActiveWorld() as (
                    | { getSquare: (arg0: number, arg1: number) => { getLocationContainer: unknown } }
                    | { method_1125: () => { isLinkBelow: unknown } }
                    | { getHeightMap: () => { method_1380: unknown } }
                    | { getHeightMap: () => { method_1126: unknown } }
                ) & { method_1125: () => { isLinkBelow: (arg0: number, arg1: number) => unknown } }
            ).method_1125().isLinkBelow as (arg0: number, arg1: number) => unknown
        )(var3, var4) && field_4804.level < 3
            ? 1
            : 0;
    var6 += (
        (
            field_4802.sceneManager.getActiveWorld() as (
                | { getSquare: (arg0: number, arg1: number) => { getLocationContainer: unknown } }
                | { method_1125: () => { isLinkBelow: unknown } }
                | { getHeightMap: () => { method_1380: unknown } }
                | { getHeightMap: () => { method_1126: unknown } }
            ) & { getHeightMap: () => { method_1380: (arg0: number, arg1: number, arg2: number, arg3: boolean, arg4: boolean) => number } }
        ).getHeightMap() as ({ method_1380: unknown } | { method_1126: unknown }) & {
            method_1380: (arg0: number, arg1: number, arg2: number, arg3: boolean, arg4: boolean) => number;
        }
    ).method_1380(field_4804.level + var11, var3, var4, false, true);
    if (var5 === -1) {
        field_4802.spotAnimationList.method_1460(var9, var10);
    } else {
        field_4802.spotAnimationList.add({
            field_1495: var5,
            field_1159: var7,
            field_1502: var9,
            field_1503: var10,
            field_1507: var6,
            level: field_4804.level + var11,
            field_548: var8,
            field_1508: false,
            entity: null
        });
    }
};
// 858 obf: bootstrap.bci._flq._bec
ZoneProt.MAP_ANIM.handler = ServerProt.MAP_ANIM.handler;

// 858 obf: bootstrap.bih._flk._bec
ServerProt.OBJ_ADD.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.g1_alt2();
    const var2 = field_4804.x + ((var1 >> 4) & 7);
    const var3 = field_4804.z + (var1 & 7);
    field_4808.level = field_4804.level;
    field_4808.field_851[0] = var2 * MapConstants.FINE_PER_TILE;
    field_4808.field_851[2] = var3 * MapConstants.FINE_PER_TILE;
    const var4 = arg0.g2_alt3();
    const var5 = arg0.g2_alt1();
    const var6 = field_4802.objStackManager.method_2113(field_4808);
    if (var6 || field_4802.mainLogicManager.method_1340().field_1301) {
        field_4802.objStackManager.method_2679(CoordFine(field_4808), var5, var4);
    }
};
// 858 obf: bootstrap.bci._flk._bec
ZoneProt.OBJ_ADD.handler = ServerProt.OBJ_ADD.handler;

// 858 obf: bootstrap.bih._flm._bec
ServerProt.OBJ_DEL.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.g1();
    const var2 = field_4804.x + ((var1 >> 4) & 7);
    const var3 = field_4804.z + (var1 & 7);
    field_4808.level = field_4804.level;
    field_4808.field_851[0] = var2 * MapConstants.FINE_PER_TILE;
    field_4808.field_851[2] = var3 * MapConstants.FINE_PER_TILE;
    const var4 = arg0.g2_alt3();
    field_4802.objStackManager.method_2680(CoordFine(field_4808), var4);
};
// 858 obf: bootstrap.bci._flm._bec
ZoneProt.OBJ_DEL.handler = ServerProt.OBJ_DEL.handler;

// 858 obf: bootstrap.bih._flr._bec
ServerProt.OBJ_REVEAL.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.g1_alt3();
    const var2 = field_4804.x + ((var1 >> 4) & 7);
    const var3 = field_4804.z + (var1 & 7);
    field_4808.level = field_4804.level;
    field_4808.field_851[0] = var2 * MapConstants.FINE_PER_TILE;
    field_4808.field_851[2] = var3 * MapConstants.FINE_PER_TILE;
    const var4 = arg0.g2_alt1();
    const var5 = arg0.g2();
    const var6 = arg0.g2_alt1();
    const var7 = field_4802.getUserDetails().getSlotID();
    if (var4 !== var7) {
        const var8 = field_4802.objStackManager.method_2113(field_4808);
        if (var8 || field_4802.mainLogicManager.method_1340().field_1301) {
            field_4802.objStackManager.method_2679(CoordFine(field_4808), var6, var5);
        }
    }
};
// 858 obf: bootstrap.bci._flr._bec
ZoneProt.OBJ_REVEAL.handler = ServerProt.OBJ_REVEAL.handler;

// 858 obf: bootstrap.bih._fls._bec
ServerProt.OBJ_COUNT.handler = (arg0, arg1): void => {
    const var1 = arg0.g1();
    const var2 = field_4804.x + ((var1 >> 4) & 7);
    const var3 = field_4804.z + (var1 & 7);
    field_4808.level = field_4804.level;
    field_4808.field_851[0] = var2 * MapConstants.FINE_PER_TILE;
    field_4808.field_851[2] = var3 * MapConstants.FINE_PER_TILE;
    const var4 = arg0.g2();
    const var5 = arg0.g2();
    const var6 = arg0.g2();
    const var7 = field_4802.getUserDetails().getSlotID();
    field_4802.objStackManager.method_2681(CoordFine(field_4808), var4, var5, var6);
};
// 858 obf: bootstrap.bci._fls._bec
ZoneProt.OBJ_COUNT.handler = ServerProt.OBJ_COUNT.handler;

// 858 obf: bootstrap.bih._flu._bec
ServerProt.SOUND_AREA.handler = (arg0, arg1): void => {
    const var1 = arg0.g1();
    const var2 = arg0.g2();
    const var3 = arg0.g1();
    const var4 = (var3 >> 4) & 15;
    const var5 = var3 & 7;
    const var6 = arg0.g1();
    const var7 = arg0.g1();
    const var8 = arg0.g2();
    const var9 = field_4804.x + ((var1 >> 4) & 7);
    const var10 = field_4804.z + (var1 & 7);
    field_4808.level = field_4804.level;
    field_4808.field_851[0] = var9 * MapConstants.FINE_PER_TILE;
    field_4808.field_851[2] = var10 * MapConstants.FINE_PER_TILE;
    const var11 = field_4802.objStackManager.method_2113(field_4808);
    if (var11) {
        const var12 = field_4802.sceneManager.getActiveWorld();
        field_4807[0] = field_4808.field_851[0];
        field_4807[2] = field_4808.field_851[2];
        field_4807[1] = (
            (
                var12 as typeof var12 & {
                    getHeightMap: () => { method_1126: (arg0: number, arg1: number, arg2: number, arg3: boolean) => number };
                }
            ).getHeightMap() as ({ method_1380: unknown } | { method_1126: unknown }) & {
                method_1126: (arg0: number, arg1: number, arg2: number, arg3: boolean) => number;
            }
        ).method_1126(field_4808.level, field_4807[0], field_4807[2], true);
        (
            SoundSystem.playSound as ((
                arg0: number,
                arg1: number,
                arg2: number,
                arg3: number,
                arg4: number,
                arg5: number,
                arg6: { field_1088: number; maxDistance: number },
                arg7: typeof field_4807,
                arg8: number,
                arg9: number,
                arg10: number
            ) => ReturnType<typeof SoundSystem.playSound>) &
                typeof SoundSystem.playSound
        )(
            SoundType.field_961,
            var2,
            var5,
            var7,
            SubBussType.SFX_SUB,
            SoundShape.field_1036,
            {
                field_1088: 1,
                maxDistance: var4
            },
            field_4807,
            0,
            var8,
            var6
        );
    }
};
// 858 obf: bootstrap.bci._flu._bec
ZoneProt.SOUND_AREA.handler = ServerProt.SOUND_AREA.handler;

// 858 obf: bootstrap.bci._mnl._bec
ZoneProt.SOUND_VORBIS_AREA.handler = (arg0, arg1): void => {
    const var1 = arg0.g1();
    const var2 = arg0.g2();
    const var3 = arg0.g1();
    const var4 = (var3 >> 4) & 15;
    const var5 = var3 & 7;
    const var6 = arg0.g1();
    const var7 = arg0.g1();
    const var8 = arg0.g2();
    const var9 = arg0.g1() === 1;
    const var10 = field_4804.x + ((var1 >> 4) & 7);
    const var11 = field_4804.z + (var1 & 7);
    field_4808.level = field_4804.level;
    field_4808.field_851[0] = var10 * MapConstants.FINE_PER_TILE;
    field_4808.field_851[2] = var11 * MapConstants.FINE_PER_TILE;
    const var12 = field_4802.objStackManager.method_2113(field_4808);
    if (var12) {
        const var13 = field_4802.sceneManager.getActiveWorld();
        field_4807[0] = field_4808.field_851[0];
        field_4807[2] = field_4808.field_851[2];
        field_4807[1] = (
            (
                var13 as typeof var13 & {
                    getHeightMap: () => { method_1126: (arg0: number, arg1: number, arg2: number, arg3: boolean) => number };
                }
            ).getHeightMap() as ({ method_1380: unknown } | { method_1126: unknown }) & {
                method_1126: (arg0: number, arg1: number, arg2: number, arg3: boolean) => number;
            }
        ).method_1126(field_4808.level, field_4807[0], field_4807[2], true);
        const var14 = var9 ? SubBussType.DIALOG_SUB : SubBussType.SFX_SUB;
        (
            SoundSystem.playSound as ((
                arg0: number,
                arg1: number,
                arg2: number,
                arg3: number,
                arg4: number,
                arg5: number,
                arg6: { field_1088: number; maxDistance: number },
                arg7: typeof field_4807,
                arg8: number,
                arg9: number,
                arg10: number
            ) => ReturnType<typeof SoundSystem.playSound>) &
                typeof SoundSystem.playSound
        )(
            SoundType.field_961,
            var2,
            var5,
            var7,
            var14,
            SoundShape.field_1036,
            {
                field_1088: 1,
                maxDistance: var4
            },
            field_4807,
            0,
            var8,
            var6
        );
    }
};
