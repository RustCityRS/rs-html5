import type { Camera } from '../../../game/runetek5/camera/Camera';
import type { DelayedStateChange } from '../../logic/DelayedStateChange';
import type { Client } from '../../../../Client';
import type { Packet } from '../../../bytepacking/Packet';
import { MapConstants } from '../../../constants/MapConstants';
import { CameraHelpers } from '../../../game/runetek5/camera/CameraHelpers';
import { OldShake } from '../../../game/runetek5/camera/effects/OldShake';
import { quat4 } from '../../../glMatrix/quat4';
import { class_139 } from '../../../unidentified/class_139';

// 789 obf: bootstrap.ul.e
const field_6913 = quat4.create();
// 789 obf: bootstrap.ul.d
const field_6914 = new Float64Array(3);
// 789 obf: bootstrap.ul.a
let field_6915: {
    // 789 obf: bootstrap._cnp
    field_1706: {
        method_3045: () =>
            | { method_2020: (arg0: unknown, arg1: unknown, arg2: unknown) => void }
            | { method_3003: (arg0: Float64Array) => void }
            | { method_564: (arg0: Float64Array) => void };
        method_3046: (arg0: boolean) => void;
        method_1787: (arg0: unknown) => void;
        method_2246: () =>
            | { method_2009: (arg0: Float32Array) => void }
            | { moveTo: (arg0: number, arg1: number, arg2: number, arg3: unknown, arg4: number, arg5: boolean, arg6: Float64Array) => void }
            | {
                  method_428: (
                      arg0: number,
                      arg1: number,
                      arg2: number,
                      arg3: unknown,
                      arg4: number,
                      arg5: boolean,
                      arg6: Float64Array
                  ) => void;
              }
            | { ready: () => unknown }
            | { method_3030: (arg0: unknown, arg1: unknown) => void }
            | { method_2983: (arg0: unknown) => void };
        method_2298: () => { x: number; field_118: number } | { field_118: number; x: number };
        method_3056: (arg0: number, arg1: number) => number;
        method_3044: () => unknown;
        method_2242: () => { method_564: (arg0: Float64Array) => void } | { method_3003: (arg0: Float64Array) => void };
        method_3048: () => void;
        method_1050: (arg0: boolean) => void;
    };
    // 789 obf: bootstrap._bxb
    field_1482: { getGraphicsDefaults: () => { method_1783: () => unknown }; method_1492: () => unknown };
    // 789 obf: bootstrap._cmm
    field_3250: typeof DelayedStateChange;

    // 789 obf: bootstrap._ckb
    method_1784: () => { method_1629: () => unknown };
};

// 789 obf: bootstrap.ul.b
// 789 obf: bootstrap.ul
export class Camera__ {
    private constructor() {}

    // 789 obf: bootstrap.ul._bi
    static method_27(arg0: typeof Client): void {
        field_6915 = arg0 as {
            // 789 obf: bootstrap._cnp
            field_1706: {
                method_3045: () => Camera;
                method_3046: (arg0: boolean) => void;
                method_1787: (arg0: unknown) => void;
                method_2246: () => Camera;
                method_2298: () => { x: number; field_118: number } | { field_118: number; x: number };
                method_3056: (arg0: number, arg1: number) => number;
                method_3044: () => unknown;
                method_2242: () => Camera;
                method_3048: () => void;
                method_1050: (arg0: boolean) => void;
            };
            // 789 obf: bootstrap._bxb
            field_1482: { getGraphicsDefaults: () => { method_1783: () => unknown }; method_1492: () => unknown };
            // 789 obf: bootstrap._cmm
            field_3250: typeof DelayedStateChange;

            // 789 obf: bootstrap._ckb
            method_1784: () => { method_1629: () => unknown };
        };
    }
}

// 789 obf: bootstrap.ia._ffh._bdk
class_139.field_2537.method_2309 = (arg0, arg1): void => {
    (
        field_6915.field_1706.method_3045() as (
            | { method_2020: (arg0: unknown, arg1: unknown, arg2: unknown) => void }
            | { method_3003: (arg0: Float64Array) => void }
            | { method_564: (arg0: Float64Array) => void }
        ) & {
            method_2020: (
                arg0: unknown,
                arg1: unknown,
                arg2: {
                    // 789 obf: bootstrap._cnp
                    field_1706: {
                        method_3045: () =>
                            | { method_2020: (arg0: unknown, arg1: unknown, arg2: unknown) => void }
                            | { method_3003: (arg0: Float64Array) => void }
                            | { method_564: (arg0: Float64Array) => void };
                        method_3046: (arg0: boolean) => void;
                        method_1787: (arg0: unknown) => void;
                        method_2246: () =>
                            | { method_2009: (arg0: Float32Array) => void }
                            | {
                                  moveTo: (
                                      arg0: number,
                                      arg1: number,
                                      arg2: number,
                                      arg3: unknown,
                                      arg4: number,
                                      arg5: boolean,
                                      arg6: Float64Array
                                  ) => void;
                              }
                            | {
                                  method_428: (
                                      arg0: number,
                                      arg1: number,
                                      arg2: number,
                                      arg3: unknown,
                                      arg4: number,
                                      arg5: boolean,
                                      arg6: Float64Array
                                  ) => void;
                              }
                            | { ready: () => unknown }
                            | { method_3030: (arg0: unknown, arg1: unknown) => void }
                            | { method_2983: (arg0: unknown) => void };
                        method_2298: () => { x: number; field_118: number } | { field_118: number; x: number };
                        method_3056: (arg0: number, arg1: number) => number;
                        method_3044: () => unknown;
                        method_2242: () => { method_564: (arg0: Float64Array) => void } | { method_3003: (arg0: Float64Array) => void };
                        method_3048: () => void;
                        method_1050: (arg0: boolean) => void;
                    };
                    // 789 obf: bootstrap._bxb
                    field_1482: { getGraphicsDefaults: () => { method_1783: () => unknown }; method_1492: () => unknown };
                    // 789 obf: bootstrap._cmm
                    field_3250: typeof DelayedStateChange;

                    // 789 obf: bootstrap._ckb
                    method_1784: () => { method_1629: () => unknown };
                }
            ) => void;
        }
    ).method_2020(arg0, arg1, field_6915);
};

// 789 obf: bootstrap.ia._ffi._bdk
class_139.field_2538.method_2309 = (arg0, arg1): void => {
    const var1 = arg0.g1() === 1;
    field_6915.field_1706.method_3046(var1);
};

// 789 obf: bootstrap.ia._fih._bdk
class_139.field_2586.method_2309 = (arg0, arg1): void => {
    field_6915.field_1706.method_1787(field_6915.field_1482.getGraphicsDefaults().method_1783());
    field_6915.field_3250.method_2089();
};

// 789 obf: bootstrap.ia._fij._bdk
class_139.field_2587.method_2309 = (arg0, arg1): void => {
    const var1 = arg0.method_46();
    const var2 = arg0.method_46();
    CameraHelpers.method_1959(var1, var2, 0, field_6913);
    (field_6915.field_1706.method_2246() as { method_2009: (arg0: Float32Array<ArrayBuffer>) => void }).method_2009(field_6913);
    field_6915.field_3250.method_2089();
};

// 789 obf: bootstrap.ia._fic._bdk
class_139.field_2583.method_2309 = (arg0: Packet, arg1) => {
    const var1 = field_6915.field_1706.method_2298();
    let var2 = arg0.method_46() << MapConstants.field_102;
    const var3 = (arg0.method_323() + var1.x) * MapConstants.field_101 + MapConstants.field_101 / 2;
    const var4 = arg0.method_322();
    const var5 = (arg0.method_323() + var1.field_118) * MapConstants.field_101 + MapConstants.field_101 / 2;
    const var6 = arg0.g1();
    const var7 = field_6915.field_1706.method_3056(var3, var5);
    if (var7 === -1) {
        return true;
    }
    var2 += var7;
    const var8 = field_6915.field_1706.method_3044();
    (
        field_6915.field_1706.method_2242() as (
            { method_564: (arg0: Float64Array) => void } | { method_3003: (arg0: Float64Array) => void }
        ) & {
            method_564: (arg0: Float64Array<ArrayBuffer>) => void;
        }
    ).method_564(field_6914);
    if (var8) {
        field_6915.field_1706.method_3046(false);
    }
    (
        field_6915.field_1706.method_2246() as {
            moveTo: (
                arg0: number,
                arg1: number,
                arg2: number,
                arg3: unknown,
                arg4: number,
                arg5: boolean,
                arg6: Float64Array<ArrayBuffer>
            ) => void;
        }
    ).moveTo(var3, var5, var2, var4, var6, true, field_6914);
    if (var8) {
        (
            field_6915.field_1706.method_3045() as (
                | { method_2020: (arg0: unknown, arg1: unknown, arg2: unknown) => void }
                | { method_3003: (arg0: Float64Array) => void }
                | { method_564: (arg0: Float64Array) => void }
            ) & { method_3003: (arg0: Float64Array<ArrayBuffer>) => void }
        ).method_3003(field_6914);
        (
            field_6915.field_1706.method_2246() as {
                method_428: (
                    arg0: number,
                    arg1: number,
                    arg2: number,
                    arg3: unknown,
                    arg4: number,
                    arg5: boolean,
                    arg6: Float64Array<ArrayBuffer>
                ) => void;
            }
        ).method_428(field_6914[0], field_6914[2], field_6914[1], var4, CameraHelpers.field_2167, true, field_6914);
    }
    field_6915.field_3250.method_2089();
};

// 789 obf: bootstrap.ia._fid._bdk
class_139.field_2584.method_2309 = (arg0: Packet, arg1) => {
    const var1 = field_6915.field_1706.method_2298();
    let var2 = arg0.method_330() << MapConstants.field_102;
    const var3 = (arg0.g1() + var1.field_118) * MapConstants.field_101 + MapConstants.field_101 / 2;
    const var4 = (arg0.method_321() + var1.x) * MapConstants.field_101 + MapConstants.field_101 / 2;
    const var5 = arg0.method_323();
    const var6 = arg0.g1();
    const var7 = field_6915.field_1706.method_3056(var4, var3);
    if (var7 === -1) {
        return true;
    }
    var2 += var7;
    const var8 = field_6915.field_1706.method_3044();
    (
        field_6915.field_1706.method_2242() as (
            { method_564: (arg0: Float64Array) => void } | { method_3003: (arg0: Float64Array) => void }
        ) & {
            method_3003: (arg0: Float64Array<ArrayBuffer>) => void;
        }
    ).method_3003(field_6914);
    if (var8) {
        field_6915.field_1706.method_3046(false);
    }
    (
        field_6915.field_1706.method_2246() as {
            method_428: (
                arg0: number,
                arg1: number,
                arg2: number,
                arg3: unknown,
                arg4: number,
                arg5: boolean,
                arg6: Float64Array<ArrayBuffer>
            ) => void;
        }
    ).method_428(var4, var3, var2, var5, var6, true, field_6914);
    if (var8) {
        (
            field_6915.field_1706.method_3045() as (
                | { method_2020: (arg0: unknown, arg1: unknown, arg2: unknown) => void }
                | { method_3003: (arg0: Float64Array) => void }
                | { method_564: (arg0: Float64Array) => void }
            ) & { method_564: (arg0: Float64Array<ArrayBuffer>) => void }
        ).method_564(field_6914);
        (
            field_6915.field_1706.method_2246() as {
                moveTo: (
                    arg0: number,
                    arg1: number,
                    arg2: number,
                    arg3: unknown,
                    arg4: number,
                    arg5: boolean,
                    arg6: Float64Array<ArrayBuffer>
                ) => void;
            }
        ).moveTo(field_6914[0], field_6914[2], field_6914[1], var5, CameraHelpers.field_2167, true, field_6914);
    }
    field_6915.field_3250.method_2089();
};

// 789 obf: bootstrap.ia._fjg._bdk
class_139.field_2601.method_2309 = (arg0, arg1) => {
    if (field_6915.field_1482.getGraphicsDefaults().method_1783()) {
        field_6915.field_1706.method_3048();
    } else {
        if (!(field_6915.field_1706.method_2246() as { ready: () => unknown }).ready()) {
            return;
        }
        (field_6915.field_1706.method_2246() as { method_3030: (arg0: unknown, arg1: unknown) => void }).method_3030(
            field_6915.method_1784().method_1629(),
            field_6915.field_1482.method_1492()
        );
    }
    field_6915.field_3250.method_2089();
};

// 789 obf: bootstrap.ia._fif._bdk
class_139.field_2585.method_2309 = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_321();
    const var2 = arg0.method_321();
    const var3 = arg0.method_322();
    const var4 = arg0.method_330();
    const var5 = arg0.method_321();
    const var6 = {
        field_1177: var3,
        random: var5,
        field_3341: var1,
        field_3342: var2,
        position: var4
    };
    const var7 = new OldShake(var6);
    (field_6915.field_1706.method_2246() as { method_2983: (arg0: unknown) => void }).method_2983(var7);
    field_6915.field_3250.method_2089();
};

// 789 obf: bootstrap.ia._fil._bdk
class_139.field_2588.method_2309 = (arg0, arg1): void => {
    const var1 = arg0.g4();
    field_6915.field_1706.method_1050(var1 !== -1);
    field_6915.field_3250.method_2089();
};
