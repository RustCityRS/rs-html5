import type { NPCEntity } from '../client/scene/entities/NPCEntity';
import type { PlayerEntity } from '../client/scene/entities/PlayerEntity';
import type { MainLogicManager } from '../client/logic/MainLogicManager';
import type { Packet } from '../bytepacking/Packet';
import { MapConstants } from '../constants/MapConstants';
import { LocShape } from '../game/runetek5/config/loctype/LocShape';
import { MoveSpeed } from '../game/runetek5/movement/MoveSpeed';
import { ServerProt } from '../game/runetek5/network/protocol/ServerProt';
import { CoordFine } from '../game/shared/movement/CoordFine';
import { class_51 } from './class_51';

// 854 obf: bootstrap.nh.c
let method_5275: (arg0: {
    // 854 obf: bootstrap._meb
    method_1652: () => void;
}) => void;
// 854 obf: bootstrap.nh.a
let method_5276: (arg0: {
    // 854 obf: bootstrap._meb
    method_1652: () => void;
}) => void;

// 854 obf: bootstrap.nh.b
let field_6776: {
    // 854 obf: bootstrap._crk
    field_2812: { addRequest: (arg0: unknown) => void };
    // 854 obf: bootstrap._coq
    field_2582: typeof MainLogicManager;
    // 854 obf: bootstrap._coa
    field_2813: {
        add: (arg0: {
            field_2814: unknown;
            field_574: unknown;
            field_555: unknown;
            field_2815: unknown;
            field_2816: unknown;
            field_2817: boolean;
            field_2818: number;
            field_2819: number;
            field_2820: number;
            field_2821: number;
            field_2822: number;
            field_2823: number;
            field_2824: number;
            field_2825: number;
            field_51: number;
        }) => void;
    };
    // 854 obf: bootstrap._clo
    sceneManager: { method_2308: () => { method_1491: () => { method_1492: unknown } } };
    // 854 obf: bootstrap._cod
    field_2826: {
        method_2310: (arg0: number, arg1: number) => void;
        add: (arg0: {
            field_2814: number;
            field_1655: unknown;
            field_2821: number;
            field_2822: number;
            field_2827: unknown;
            level: number;
            field_51: number;
            field_2828: boolean;
            entity: null;
        }) => void;
        method_3966: (arg0: {
            field_2814: number;
            field_1655: unknown;
            field_2821: number;
            field_2822: number;
            field_2827: unknown;
            level: unknown;
            field_51: number;
            field_2828: boolean;
            entity: { method_1446: unknown };
            slotID: unknown;
        }) => void;
    };
    // 854 obf: bootstrap._oi
    field_2341: {
        method_2314: (arg0: number) => NPCEntity | undefined;
        method_2110: (arg0: (arg0: { method_1652: () => unknown }) => void) => void;
    };
    // 854 obf: bootstrap._cns
    field_2342: {
        method_2315: (arg0: number) => PlayerEntity | undefined;
        method_2120: (arg0: (arg0: { method_1652: () => unknown }) => void) => void;
    };
};

// 854 obf: bootstrap.nh.e
// 854 obf: bootstrap.nh
export class class_99 {
    private constructor() {}

    // 854 obf: bootstrap.nh._bg
    static method_1(arg0: {
        // 854 obf: bootstrap._crk
        field_2812: { addRequest: (arg0: unknown) => void };
        // 854 obf: bootstrap._coq
        field_2582: typeof MainLogicManager;
        // 854 obf: bootstrap._coa
        field_2813: {
            add: (arg0: {
                field_2814: unknown;
                field_574: unknown;
                field_555: unknown;
                field_2815: unknown;
                field_2816: unknown;
                field_2817: boolean;
                field_2818: number;
                field_2819: number;
                field_2820: number;
                field_2821: number;
                field_2822: number;
                field_2823: number;
                field_2824: number;
                field_2825: number;
                field_51: number;
            }) => void;
        };
        // 854 obf: bootstrap._clo
        sceneManager: { method_2308: () => { method_1491: () => { method_1492: unknown } } };
        // 854 obf: bootstrap._cod
        field_2826: {
            method_2310: (arg0: number, arg1: number) => void;
            add: (arg0: {
                field_2814: number;
                field_1655: unknown;
                field_2821: number;
                field_2822: number;
                field_2827: unknown;
                level: number;
                field_51: number;
                field_2828: boolean;
                entity: null;
            }) => void;
            method_3966: (arg0: {
                field_2814: number;
                field_1655: unknown;
                field_2821: number;
                field_2822: number;
                field_2827: unknown;
                level: unknown;
                field_51: number;
                field_2828: boolean;
                entity: { method_1446: unknown };
                slotID: unknown;
            }) => void;
        };
        // 854 obf: bootstrap._oi
        field_2341: {
            method_2314: (arg0: number) => NPCEntity | undefined;
            method_2110: (arg0: (arg0: { method_1652: () => unknown }) => void) => void;
        };
        // 854 obf: bootstrap._cns
        field_2342: {
            method_2315: (arg0: number) => PlayerEntity | undefined;
            method_2120: (arg0: (arg0: { method_1652: () => unknown }) => void) => void;
        };
    }): void {
        field_6776 = arg0;
    }

    // 854 obf: bootstrap.nh.d
    static readonly #field_6778 = CoordFine();
}

// 854 obf: bootstrap.vu._fjt._bds
ServerProt.field_2453.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_191();
    const var2 = arg0.method_218();
    const var3 = arg0.g4();
    const var4 = arg0.g1();
    const var5 = (var2 >> 28) & 3;
    const var6 = (var2 >> 14) & 16383;
    const var7 = var2 & 16383;
    const var8 = var1 & 3;
    const var9 = var1 >> 2;
    const var10 = LocShape.getLayer(var9);
    const var11 = new class_51({
        field_1748: var6,
        field_1749: var7,
        level: var5,
        angle: var8,
        field_1580: var9,
        field_2809: var10,
        seq: var3,
        field_2810: var4
    });
    field_6776.field_2812.addRequest(var11);
};

// 854 obf: bootstrap.vu._fjv._bds
ServerProt.field_2455.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_200();
    const var2 = arg0.method_112();
    let var3 = arg0.method_190();
    if (var3 === 255) {
        var3 = -1;
    }
    let var4 = arg0.method_192() * 4;
    const var5 = arg0.method_201();
    const var6 = arg0.method_191();
    const var7 = arg0.method_204();
    let var8 = arg0.method_199();
    const var9 = arg0.method_201();
    let var10 = arg0.method_192();
    let var11 = arg0.method_193();
    const var12 = arg0.method_163();
    const var13 = arg0.method_199();
    let var14 = arg0.method_113();
    const var15 = (var6 & 1) !== 0;
    const var16 = (var6 & 2) !== 0;
    const var17 = var16 ? var6 >> 2 : -1;
    if (!var16) {
        var10 *= 4;
    }
    const var18 = field_6776.field_2582.method_2302();
    let var19 = var13 - var18.x * 2;
    let var20 = var9 - var18.field_948 * 2;
    var14 += var13;
    var11 += var9;
    var19 = (var19 * MapConstants.field_982) / 2;
    var20 = (var20 * MapConstants.field_982) / 2;
    var14 = (var14 * MapConstants.field_982) / 2;
    var11 = (var11 * MapConstants.field_982) / 2;
    var10 *= 4;
    var4 *= 4;
    var8 *= 4;
    field_6776.field_2813.add({
        field_2814: var5,
        field_574: var2,
        field_555: var1,
        field_2815: var7,
        field_2816: var12,
        field_2817: var15,
        field_2818: var10,
        field_2819: var4,
        field_2820: var17,
        field_2821: var19,
        field_2822: var20,
        field_2823: var14,
        field_2824: var11,
        field_2825: var8,
        field_51: var3
    });
};

// 854 obf: bootstrap.vu._fju._bds
ServerProt.field_2454.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.g1();
    const var2 = arg0.g4();
    const var3 = arg0.method_191();
    let var4 = arg0.method_112();
    if (var4 === 65535) {
        var4 = -1;
    }
    const var5 = arg0.method_201();
    let var6 = arg0.method_112();
    const var7 = ((var1 & 7) * Math.PI) / 4;
    const var8 = ((var1 >> 7) & 1) === 1;
    if (var2 >> 30 !== 0) {
        const var9 = (var2 >> 28) & 3;
        const var10 = ((var2 >> 14) & 16383) * MapConstants.field_982 + MapConstants.field_997;
        const var11 = (var2 & 16383) * MapConstants.field_982 + MapConstants.field_997;
        var6 += (
            field_6776.sceneManager.method_2308().method_1491().method_1492 as (
                arg0: number,
                arg1: number,
                arg2: number,
                arg3: boolean
            ) => number
        )(var9, var10, var11, true);
        if (var4 === -1) {
            field_6776.field_2826.method_2310(var10, var11);
        } else {
            field_6776.field_2826.add({
                field_2814: var4,
                field_1655: var5,
                field_2821: var10,
                field_2822: var11,
                field_2827: var6,
                level: var9,
                field_51: var7,
                field_2828: var8,
                entity: null
            });
        }
    } else {
        const var12 = var2 >> 29 !== 0;
        let var13: {
            // 854 obf: bootstrap._fuk
            method_1446: () => unknown;
        };
        if (var12) {
            var13 = field_6776.field_2341.method_2314(var2 & 65535) as {
                // 854 obf: bootstrap._fuk
                method_1446: () => unknown;
            };
        } else {
            var13 = field_6776.field_2342.method_2315(var2 & 65535) as {
                // 854 obf: bootstrap._fuk
                method_1446: () => unknown;
            };
        }
        if (var13 !== undefined) {
            field_6776.field_2826.method_3966({
                field_2814: var4,
                field_1655: var5,
                field_2821: 0,
                field_2822: 0,
                field_2827: var6,
                level: var13.method_1446(),
                field_51: var7,
                field_2828: var8,
                entity: var13,
                slotID: var3
            });
        }
    }
};

// 854 obf: bootstrap.vu._fjs._bds
ServerProt.field_2452.handler = (arg0: Packet, arg1): void => {
    const var1 = new Array<unknown>(MoveSpeed.field_2207);
    for (let var2 = 0; var2 < MoveSpeed.field_2207; var2++) {
        var1[var2] = arg0.method_218();
    }
    const var3 = arg0.method_199();
    const var4 = arg0.method_191();
    const var5 = field_6776.field_2341.method_2314(var3);
    if (var5 !== undefined && var5 !== null) {
        (var5 as typeof var5 & { method_3862: (arg0: unknown[], arg1: unknown) => void }).method_3862(var1, var4);
    }
};

// 854 obf: bootstrap.vu._fhj._bds
ServerProt.field_2412.handler = (arg0, arg1): void => {
    field_6776.field_2342.method_2120(method_5275);
    field_6776.field_2341.method_2110(method_5276);
};

// 854 obf: bootstrap.nh.c
method_5275 = (arg0): void => {
    arg0.method_1652();
};

// 854 obf: bootstrap.nh.a
method_5276 = (arg0): void => {
    arg0.method_1652();
};
