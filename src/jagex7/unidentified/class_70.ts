import type { NPCEntity } from '../client/scene/entities/NPCEntity';
import type { PlayerEntity } from '../client/scene/entities/PlayerEntity';
import type { MainLogicManager } from '../client/logic/MainLogicManager';
import type { Packet } from '../bytepacking/Packet';
import { MapConstants } from '../constants/MapConstants';
import { LocShape } from '../game/runetek5/config/loctype/LocShape';
import { MoveSpeed } from '../game/runetek5/movement/MoveSpeed';
import { ServerProt } from '../game/runetek5/network/protocol/ServerProt';
import { CoordFine } from '../game/shared/movement/CoordFine';
import { class_100 } from './class_100';

// 855 obf: bootstrap.cf.b
let method_4820: (arg0: {
    // 855 obf: bootstrap._mee
    method_1764: () => void;
}) => void;
// 855 obf: bootstrap.cf.a
let method_4821: (arg0: {
    // 855 obf: bootstrap._mee
    method_1764: () => void;
}) => void;

// 855 obf: bootstrap.cf.c
let field_5994: {
    // 855 obf: bootstrap._cqr
    field_2486: { addRequest: (arg0: unknown) => void };
    // 855 obf: bootstrap._cnr
    field_2774: typeof MainLogicManager;
    // 855 obf: bootstrap._cnb
    field_2487: {
        add: (arg0: {
            field_3338: unknown;
            field_807: unknown;
            field_809: unknown;
            field_3339: unknown;
            field_3340: unknown;
            field_3341: boolean;
            field_3342: number;
            field_3343: number;
            field_3344: number;
            field_3345: number;
            field_3346: number;
            field_3347: number;
            field_3348: number;
            field_3349: number;
            field_1002: number;
        }) => void;
    };
    // 855 obf: bootstrap._ckv
    sceneManager: { method_1323: () => { method_1330: () => { method_1331: unknown } } };
    // 855 obf: bootstrap._cne
    field_2490: {
        method_3162: (arg0: number, arg1: number) => void;
        add: (arg0: {
            field_3338: number;
            field_1811: unknown;
            field_3345: number;
            field_3346: number;
            field_3350: unknown;
            level: number;
            field_1002: number;
            field_3351: boolean;
            entity: null;
        }) => void;
        method_3163: (arg0: {
            field_3338: number;
            field_1811: unknown;
            field_3345: number;
            field_3346: number;
            field_3350: unknown;
            level: unknown;
            field_1002: number;
            field_3351: boolean;
            entity: { method_1151: unknown };
            slotID: unknown;
        }) => void;
    };
    // 855 obf: bootstrap._ol
    field_2318: {
        method_2010: (arg0: number) => NPCEntity | undefined;
        method_3164: (arg0: (arg0: { method_1764: () => unknown }) => void) => void;
    };
    // 855 obf: bootstrap._cmw
    field_1583: {
        method_1150: (arg0: number) => PlayerEntity | undefined;
        method_2475: (arg0: (arg0: { method_1764: () => unknown }) => void) => void;
    };
};

// 855 obf: bootstrap.cf.d
// 855 obf: bootstrap.cf
export class class_70 {
    private constructor() {}

    // 855 obf: bootstrap.cf._bg
    static method_1(arg0: {
        // 855 obf: bootstrap._cqr
        field_2486: { addRequest: (arg0: unknown) => void };
        // 855 obf: bootstrap._cnr
        field_2774: typeof MainLogicManager;
        // 855 obf: bootstrap._cnb
        field_2487: {
            add: (arg0: {
                field_3338: unknown;
                field_807: unknown;
                field_809: unknown;
                field_3339: unknown;
                field_3340: unknown;
                field_3341: boolean;
                field_3342: number;
                field_3343: number;
                field_3344: number;
                field_3345: number;
                field_3346: number;
                field_3347: number;
                field_3348: number;
                field_3349: number;
                field_1002: number;
            }) => void;
        };
        // 855 obf: bootstrap._ckv
        sceneManager: { method_1323: () => { method_1330: () => { method_1331: unknown } } };
        // 855 obf: bootstrap._cne
        field_2490: {
            method_3162: (arg0: number, arg1: number) => void;
            add: (arg0: {
                field_3338: number;
                field_1811: unknown;
                field_3345: number;
                field_3346: number;
                field_3350: unknown;
                level: number;
                field_1002: number;
                field_3351: boolean;
                entity: null;
            }) => void;
            method_3163: (arg0: {
                field_3338: number;
                field_1811: unknown;
                field_3345: number;
                field_3346: number;
                field_3350: unknown;
                level: unknown;
                field_1002: number;
                field_3351: boolean;
                entity: { method_1151: unknown };
                slotID: unknown;
            }) => void;
        };
        // 855 obf: bootstrap._ol
        field_2318: {
            method_2010: (arg0: number) => NPCEntity | undefined;
            method_3164: (arg0: (arg0: { method_1764: () => unknown }) => void) => void;
        };
        // 855 obf: bootstrap._cmw
        field_1583: {
            method_1150: (arg0: number) => PlayerEntity | undefined;
            method_2475: (arg0: (arg0: { method_1764: () => unknown }) => void) => void;
        };
    }): void {
        field_5994 = arg0;
    }

    // 855 obf: bootstrap.cf.e
    static readonly #field_5996 = CoordFine();
}

// 855 obf: bootstrap.zs._fjd._bdo
ServerProt.field_2561.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_679();
    const var2 = arg0.method_706();
    const var3 = arg0.g1();
    const var4 = arg0.method_704();
    const var5 = (var2 >> 28) & 3;
    const var6 = (var2 >> 14) & 16383;
    const var7 = var2 & 16383;
    const var8 = var3 & 3;
    const var9 = var3 >> 2;
    const var10 = LocShape.getLayer(var9);
    const var11 = new class_100({
        field_2895: var6,
        field_2896: var7,
        level: var5,
        angle: var8,
        field_2116: var9,
        field_3336: var10,
        seq: var4,
        field_3337: var1
    });
    field_5994.field_2486.addRequest(var11);
};

// 855 obf: bootstrap.zs._fjg._bdo
ServerProt.field_2563.handler = (arg0: Packet, arg1): void => {
    let var1 = arg0.method_677();
    if (var1 === 255) {
        var1 = -1;
    }
    let var2 = arg0.method_687();
    const var3 = arg0.method_142();
    const var4 = arg0.method_677();
    let var5 = arg0.method_679();
    const var6 = arg0.method_689();
    const var7 = arg0.method_142();
    const var8 = arg0.method_647();
    let var9 = arg0.method_681();
    const var10 = arg0.method_142();
    const var11 = arg0.method_142();
    let var12 = arg0.method_678() * 4;
    let var13 = arg0.method_682();
    const var14 = arg0.method_688();
    const var15 = (var4 & 1) !== 0;
    const var16 = (var4 & 2) !== 0;
    const var17 = var16 ? var4 >> 2 : -1;
    if (!var16) {
        var5 *= 4;
    }
    const var18 = field_5994.field_2774.method_2400();
    let var19 = var3 - var18.x * 2;
    let var20 = var7 - var18.field_1636 * 2;
    var13 += var3;
    var9 += var7;
    var19 = (var19 * MapConstants.field_1418) / 2;
    var20 = (var20 * MapConstants.field_1418) / 2;
    var13 = (var13 * MapConstants.field_1418) / 2;
    var9 = (var9 * MapConstants.field_1418) / 2;
    var5 *= 4;
    var12 *= 4;
    var2 *= 4;
    field_5994.field_2487.add({
        field_3338: var11,
        field_807: var14,
        field_809: var10,
        field_3339: var8,
        field_3340: var6,
        field_3341: var15,
        field_3342: var5,
        field_3343: var12,
        field_3344: var17,
        field_3345: var19,
        field_3346: var20,
        field_3347: var13,
        field_3348: var9,
        field_3349: var2,
        field_1002: var1
    });
};

// 855 obf: bootstrap.zs._fjf._bdo
ServerProt.field_2562.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_679();
    const var2 = arg0.method_704();
    let var3 = arg0.method_686();
    if (var3 === 65535) {
        var3 = -1;
    }
    const var4 = arg0.method_687();
    const var5 = arg0.method_678();
    let var6 = arg0.method_142();
    const var7 = ((var5 & 7) * Math.PI) / 4;
    const var8 = ((var5 >> 7) & 1) === 1;
    if (var2 >> 30 !== 0) {
        const var9 = (var2 >> 28) & 3;
        const var10 = ((var2 >> 14) & 16383) * MapConstants.field_1418 + MapConstants.field_1433;
        const var11 = (var2 & 16383) * MapConstants.field_1418 + MapConstants.field_1433;
        var6 += (
            field_5994.sceneManager.method_1323().method_1330().method_1331 as (
                arg0: number,
                arg1: number,
                arg2: number,
                arg3: boolean
            ) => number
        )(var9, var10, var11, true);
        if (var3 === -1) {
            field_5994.field_2490.method_3162(var10, var11);
        } else {
            field_5994.field_2490.add({
                field_3338: var3,
                field_1811: var4,
                field_3345: var10,
                field_3346: var11,
                field_3350: var6,
                level: var9,
                field_1002: var7,
                field_3351: var8,
                entity: null
            });
        }
    } else {
        const var12 = var2 >> 29 !== 0;
        let var13: {
            // 855 obf: bootstrap._ful
            method_1151: () => unknown;
        };
        if (var12) {
            var13 = field_5994.field_2318.method_2010(var2 & 65535) as {
                // 855 obf: bootstrap._ful
                method_1151: () => unknown;
            };
        } else {
            var13 = field_5994.field_1583.method_1150(var2 & 65535) as {
                // 855 obf: bootstrap._ful
                method_1151: () => unknown;
            };
        }
        if (var13 !== undefined) {
            field_5994.field_2490.method_3163({
                field_3338: var3,
                field_1811: var4,
                field_3345: 0,
                field_3346: 0,
                field_3350: var6,
                level: var13.method_1151(),
                field_1002: var7,
                field_3351: var8,
                entity: var13,
                slotID: var1
            });
        }
    }
};

// 855 obf: bootstrap.zs._fjb._bdo
ServerProt.field_2560.handler = (arg0: Packet, arg1): void => {
    const var1 = new Array<unknown>(MoveSpeed.field_2500);
    for (let var2 = 0; var2 < MoveSpeed.field_2500; var2++) {
        var1[var2] = arg0.method_705();
    }
    const var3 = arg0.method_686();
    const var4 = arg0.method_677();
    const var5 = field_5994.field_2318.method_2010(var3);
    if (var5 !== undefined && var5 !== null) {
        (var5 as typeof var5 & { method_3038: (arg0: unknown[], arg1: unknown) => void }).method_3038(var1, var4);
    }
};

// 855 obf: bootstrap.zs._fgp._bdo
ServerProt.field_2521.handler = (arg0, arg1): void => {
    field_5994.field_1583.method_2475(method_4820);
    field_5994.field_2318.method_3164(method_4821);
};

// 855 obf: bootstrap.cf.b
method_4820 = (arg0): void => {
    arg0.method_1764();
};

// 855 obf: bootstrap.cf.a
method_4821 = (arg0): void => {
    arg0.method_1764();
};
