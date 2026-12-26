import type { Camera } from '../../../game/runetek5/camera/Camera';
import type { DelayedStateChange } from '../../logic/DelayedStateChange';
import type { Client } from '../../../../Client';
import type { Packet } from '../../../bytepacking/Packet';
import { MapConstants } from '../../../constants/MapConstants';
import { CameraHelpers } from '../../../game/runetek5/camera/CameraHelpers';
import { OldShake } from '../../../game/runetek5/camera/effects/OldShake';
import { quat4 } from '../../../glMatrix/quat4';
import { class_50 } from '../../../unidentified/class_50';

// 780 obf: bootstrap.tv.e
const field_6115 = quat4.create();
// 780 obf: bootstrap.tv.d
const field_6116 = new Float64Array(3);
// 780 obf: bootstrap.tv.a
let field_6117: {
    // 780 obf: bootstrap._cnh
    field_1689: {
        method_2642: () =>
            | { method_61: (arg0: unknown, arg1: unknown, arg2: unknown) => void }
            | { method_2372: (arg0: Float64Array) => void }
            | { method_1308: (arg0: Float64Array) => void };
        method_2645: (arg0: boolean) => void;
        method_2647: (arg0: unknown) => void;
        method_2643: () =>
            | { method_2330: (arg0: Float32Array) => void }
            | { moveTo: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: unknown, arg5: boolean, arg6: Float64Array) => void }
            | {
                  method_52: (
                      arg0: number,
                      arg1: number,
                      arg2: number,
                      arg3: number,
                      arg4: number,
                      arg5: boolean,
                      arg6: Float64Array
                  ) => void;
              }
            | { moveTo: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean, arg6: Float64Array) => void }
            | { ready: () => unknown }
            | { method_2402: (arg0: unknown, arg1: unknown) => void }
            | { method_2349: (arg0: unknown) => void };
        method_1511: () => { x: number; field_954: number };
        method_2659: (arg0: number, arg1: number) => number;
        method_2641: () => unknown;
        method_2644: () => { method_1308: (arg0: Float64Array) => void } | { method_2372: (arg0: Float64Array) => void };
        method_2648: () => void;
        method_1319: (arg0: boolean) => void;
    };
    // 780 obf: bootstrap._bwp
    field_1459: { getGraphicsDefaults: () => { method_3046: () => unknown }; method_1480: () => unknown };
    // 780 obf: bootstrap._cnc
    field_3142: typeof DelayedStateChange;

    // 780 obf: bootstrap._cjq
    method_1523: () => { method_1481: () => unknown };
};

// 780 obf: bootstrap.tv.b
// 780 obf: bootstrap.tv
export class Camera__ {
    private constructor() {}

    // 780 obf: bootstrap.tv._bi
    static method_7(arg0: typeof Client): void {
        field_6117 = arg0 as {
            // 780 obf: bootstrap._cnh
            field_1689: {
                method_2642: () => Camera;
                method_2645: (arg0: boolean) => void;
                method_2647: (arg0: unknown) => void;
                method_2643: () => Camera;
                method_1511: () => { x: number; field_954: number };
                method_2659: (arg0: number, arg1: number) => number;
                method_2641: () => unknown;
                method_2644: () => Camera;
                method_2648: () => void;
                method_1319: (arg0: boolean) => void;
            };
            // 780 obf: bootstrap._bwp
            field_1459: { getGraphicsDefaults: () => { method_3046: () => unknown }; method_1480: () => unknown };
            // 780 obf: bootstrap._cnc
            field_3142: typeof DelayedStateChange;

            // 780 obf: bootstrap._cjq
            method_1523: () => { method_1481: () => unknown };
        };
    }
}

// 780 obf: bootstrap.blh._fdi._beb
class_50.field_1534.method_1526 = (arg0, arg1): void => {
    (
        field_6117.field_1689.method_2642() as (
            | { method_61: (arg0: unknown, arg1: unknown, arg2: unknown) => void }
            | { method_2372: (arg0: Float64Array) => void }
            | { method_1308: (arg0: Float64Array) => void }
        ) & {
            method_61: (
                arg0: unknown,
                arg1: unknown,
                arg2: {
                    // 780 obf: bootstrap._cnh
                    field_1689: {
                        method_2642: () =>
                            | { method_61: (arg0: unknown, arg1: unknown, arg2: unknown) => void }
                            | { method_2372: (arg0: Float64Array) => void }
                            | { method_1308: (arg0: Float64Array) => void };
                        method_2645: (arg0: boolean) => void;
                        method_2647: (arg0: unknown) => void;
                        method_2643: () =>
                            | { method_2330: (arg0: Float32Array) => void }
                            | {
                                  moveTo: (
                                      arg0: number,
                                      arg1: number,
                                      arg2: number,
                                      arg3: number,
                                      arg4: unknown,
                                      arg5: boolean,
                                      arg6: Float64Array
                                  ) => void;
                              }
                            | {
                                  method_52: (
                                      arg0: number,
                                      arg1: number,
                                      arg2: number,
                                      arg3: number,
                                      arg4: number,
                                      arg5: boolean,
                                      arg6: Float64Array
                                  ) => void;
                              }
                            | {
                                  moveTo: (
                                      arg0: number,
                                      arg1: number,
                                      arg2: number,
                                      arg3: number,
                                      arg4: number,
                                      arg5: boolean,
                                      arg6: Float64Array
                                  ) => void;
                              }
                            | { ready: () => unknown }
                            | { method_2402: (arg0: unknown, arg1: unknown) => void }
                            | { method_2349: (arg0: unknown) => void };
                        method_1511: () => { x: number; field_954: number };
                        method_2659: (arg0: number, arg1: number) => number;
                        method_2641: () => unknown;
                        method_2644: () => { method_1308: (arg0: Float64Array) => void } | { method_2372: (arg0: Float64Array) => void };
                        method_2648: () => void;
                        method_1319: (arg0: boolean) => void;
                    };
                    // 780 obf: bootstrap._bwp
                    field_1459: { getGraphicsDefaults: () => { method_3046: () => unknown }; method_1480: () => unknown };
                    // 780 obf: bootstrap._cnc
                    field_3142: typeof DelayedStateChange;

                    // 780 obf: bootstrap._cjq
                    method_1523: () => { method_1481: () => unknown };
                }
            ) => void;
        }
    ).method_61(arg0, arg1, field_6117);
};

// 780 obf: bootstrap.blh._fdj._beb
class_50.field_1536.method_1526 = (arg0, arg1): void => {
    const var1 = arg0.g1() === 1;
    field_6117.field_1689.method_2645(var1);
};

// 780 obf: bootstrap.blh._fge._beb
class_50.field_1584.method_1526 = (arg0, arg1): void => {
    field_6117.field_1689.method_2647(field_6117.field_1459.getGraphicsDefaults().method_3046());
    field_6117.field_3142.method_3234();
};

// 780 obf: bootstrap.blh._fgf._beb
class_50.field_1585.method_1526 = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_340();
    const var2 = arg0.method_341();
    CameraHelpers.method_2263(var2, var1, 0, field_6115);
    (field_6117.field_1689.method_2643() as { method_2330: (arg0: Float32Array<ArrayBuffer>) => void }).method_2330(field_6115);
    field_6117.field_3142.method_3234();
};

// 780 obf: bootstrap.blh._ffz._beb
class_50.field_1581.method_1526 = (arg0: Packet, arg1) => {
    const var1 = field_6117.field_1689.method_1511();
    const var2 = arg0.g1();
    let var3 = arg0.method_69() << MapConstants.field_938;
    const var4 = (arg0.method_331() + var1.x) * MapConstants.field_937 + MapConstants.field_937 / 2;
    const var5 = arg0.method_331();
    const var6 = (arg0.method_332() + var1.field_954) * MapConstants.field_937 + MapConstants.field_937 / 2;
    const var7 = field_6117.field_1689.method_2659(var4, var6);
    if (var7 === -1) {
        return true;
    }
    var3 += var7;
    const var8 = field_6117.field_1689.method_2641();
    (
        field_6117.field_1689.method_2644() as (
            { method_1308: (arg0: Float64Array) => void } | { method_2372: (arg0: Float64Array) => void }
        ) & {
            method_1308: (arg0: Float64Array<ArrayBuffer>) => void;
        }
    ).method_1308(field_6116);
    if (var8) {
        field_6117.field_1689.method_2645(false);
    }
    (
        field_6117.field_1689.method_2643() as {
            moveTo: (
                arg0: number,
                arg1: number,
                arg2: number,
                arg3: number,
                arg4: unknown,
                arg5: boolean,
                arg6: Float64Array<ArrayBuffer>
            ) => void;
        }
    ).moveTo(var4, var6, var3, var2, var5, true, field_6116);
    if (var8) {
        (
            field_6117.field_1689.method_2642() as (
                | { method_61: (arg0: unknown, arg1: unknown, arg2: unknown) => void }
                | { method_2372: (arg0: Float64Array) => void }
                | { method_1308: (arg0: Float64Array) => void }
            ) & { method_2372: (arg0: Float64Array<ArrayBuffer>) => void }
        ).method_2372(field_6116);
        (
            field_6117.field_1689.method_2643() as {
                method_52: (
                    arg0: number,
                    arg1: number,
                    arg2: number,
                    arg3: number,
                    arg4: number,
                    arg5: boolean,
                    arg6: Float64Array<ArrayBuffer>
                ) => void;
            }
        ).method_52(field_6116[0], field_6116[2], field_6116[1], var2, CameraHelpers.field_2868, true, field_6116);
    }
    field_6117.field_3142.method_3234();
};

// 780 obf: bootstrap.blh._fgb._beb
class_50.field_1582.method_1526 = (arg0: Packet, arg1) => {
    const var1 = field_6117.field_1689.method_1511();
    const var2 = arg0.g1();
    const var3 = (arg0.method_331() + var1.x) * MapConstants.field_937 + MapConstants.field_937 / 2;
    const var4 = (arg0.g1() + var1.field_954) * MapConstants.field_937 + MapConstants.field_937 / 2;
    let var5 = arg0.method_340() << MapConstants.field_938;
    const var6 = arg0.g1();
    const var7 = field_6117.field_1689.method_2659(var3, var4);
    if (var7 === -1) {
        return true;
    }
    var5 += var7;
    const var8 = field_6117.field_1689.method_2641();
    (
        field_6117.field_1689.method_2644() as (
            { method_1308: (arg0: Float64Array) => void } | { method_2372: (arg0: Float64Array) => void }
        ) & {
            method_2372: (arg0: Float64Array<ArrayBuffer>) => void;
        }
    ).method_2372(field_6116);
    if (var8) {
        field_6117.field_1689.method_2645(false);
    }
    (
        field_6117.field_1689.method_2643() as {
            method_52: (
                arg0: number,
                arg1: number,
                arg2: number,
                arg3: number,
                arg4: number,
                arg5: boolean,
                arg6: Float64Array<ArrayBuffer>
            ) => void;
        }
    ).method_52(var3, var4, var5, var6, var2, true, field_6116);
    if (var8) {
        (
            field_6117.field_1689.method_2642() as (
                | { method_61: (arg0: unknown, arg1: unknown, arg2: unknown) => void }
                | { method_2372: (arg0: Float64Array) => void }
                | { method_1308: (arg0: Float64Array) => void }
            ) & { method_1308: (arg0: Float64Array<ArrayBuffer>) => void }
        ).method_1308(field_6116);
        (
            field_6117.field_1689.method_2643() as {
                moveTo: (
                    arg0: number,
                    arg1: number,
                    arg2: number,
                    arg3: number,
                    arg4: number,
                    arg5: boolean,
                    arg6: Float64Array<ArrayBuffer>
                ) => void;
            }
        ).moveTo(field_6116[0], field_6116[2], field_6116[1], var6, CameraHelpers.field_2868, true, field_6116);
    }
    field_6117.field_3142.method_3234();
};

// 780 obf: bootstrap.blh._fhb._beb
class_50.field_1600.method_1526 = (arg0, arg1) => {
    if (field_6117.field_1459.getGraphicsDefaults().method_3046()) {
        field_6117.field_1689.method_2648();
    } else {
        if (!(field_6117.field_1689.method_2643() as { ready: () => unknown }).ready()) {
            return;
        }
        (field_6117.field_1689.method_2643() as { method_2402: (arg0: unknown, arg1: unknown) => void }).method_2402(
            field_6117.method_1523().method_1481(),
            field_6117.field_1459.method_1480()
        );
    }
    field_6117.field_3142.method_3234();
};

// 780 obf: bootstrap.blh._fgd._beb
class_50.field_1583.method_1526 = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_333();
    const var2 = arg0.method_333();
    const var3 = arg0.method_333();
    const var4 = arg0.method_333();
    const var5 = arg0.method_340();
    const var6 = {
        field_559: var3,
        random: var2,
        field_2918: var1,
        field_2919: var4,
        position: var5
    };
    const var7 = new OldShake(var6);
    (field_6117.field_1689.method_2643() as { method_2349: (arg0: unknown) => void }).method_2349(var7);
    field_6117.field_3142.method_3234();
};

// 780 obf: bootstrap.blh._fgh._beb
class_50.field_1586.method_1526 = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_358();
    field_6117.field_1689.method_1319(var1 !== -1);
    field_6117.field_3142.method_3234();
};
