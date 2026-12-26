import type { Camera_ } from '../../../game/runetek5/camera/Camera';
import type { DelayedStateChange } from '../../logic/DelayedStateChange';
import type { TransmissionManager } from '../TransmissionManager';
import type { Client } from '../../../../Client';
import type { Packet } from '../../../bytepacking/Packet';
import { MapConstants } from '../../../constants/MapConstants';
import { CameraHelpers } from '../../../game/runetek5/camera/CameraHelpers';
import { OldShake } from '../../../game/runetek5/camera/effects/OldShake';
import { ServerProt } from '../../../game/runetek5/network/protocol/ServerProt';
import { quat4 } from '../../../glMatrix/quat4';

// 854 obf: bootstrap.cao.d
const field_6590 = quat4.create();
// 854 obf: bootstrap.cao.c
const field_6591 = new Float64Array(3);
// 854 obf: bootstrap.cao.a
let field_6592: {
    // 854 obf: bootstrap._coq
    field_2582: {
        method_2388: () =>
            | { method_2288: (arg0: unknown, arg1: unknown, arg2: unknown) => void }
            | { method_2359: (arg0: Float64Array) => void }
            | { method_1239: (arg0: Float64Array) => void };
        method_2381: (arg0: boolean) => void;
        method_2378: (arg0: unknown) => void;
        method_2360: () =>
            | { method_2362: (arg0: Float32Array) => void }
            | {
                  moveTo: (
                      arg0: number,
                      arg1: number,
                      arg2: number,
                      arg3: unknown,
                      arg4: unknown,
                      arg5: boolean,
                      arg6: Float64Array
                  ) => void;
              }
            | {
                  method_54: (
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
                  method_54: (
                      arg0: number,
                      arg1: number,
                      arg2: number,
                      arg3: unknown,
                      arg4: unknown,
                      arg5: boolean,
                      arg6: Float64Array
                  ) => void;
              }
            | { moveTo: (arg0: number, arg1: number, arg2: number, arg3: unknown, arg4: number, arg5: boolean, arg6: Float64Array) => void }
            | { ready: () => unknown }
            | { method_2365: (arg0: unknown, arg1: unknown) => void }
            | { method_2427: (arg0: unknown) => void };
        method_2302: () => { x: number; field_948: number } | { field_948: number; x: number };
        method_2379: (arg0: number, arg1: number) => number;
        method_2380: () => unknown;
        method_2357: () => { method_1239: (arg0: Float64Array) => void } | { method_2359: (arg0: Float64Array) => void };
        method_2382: () => void;
        method_1355: (arg0: boolean) => void;
    };
    // 854 obf: bootstrap._cno
    field_3351: typeof TransmissionManager;
    // 854 obf: bootstrap._bwz
    field_2329: { getGraphicsDefaults: () => { method_2356: () => unknown }; method_2107: () => unknown };
    // 854 obf: bootstrap._cnm
    field_3216: typeof DelayedStateChange;

    // 854 obf: bootstrap._ckq
    method_2311: () => { method_2315: () => unknown };
};

// 854 obf: bootstrap.cao.b
// 854 obf: bootstrap.cao
export class Camera__ {
    private constructor() {}

    // 854 obf: bootstrap.cao._bg
    static method_1(arg0: typeof Client): void {
        field_6592 = arg0 as {
            // 854 obf: bootstrap._coq
            field_2582: {
                method_2388: () => Camera_;
                method_2381: (arg0: boolean) => void;
                method_2378: (arg0: unknown) => void;
                method_2360: () => Camera_;
                method_2302: () => { x: number; field_948: number } | { field_948: number; x: number };
                method_2379: (arg0: number, arg1: number) => number;
                method_2380: () => unknown;
                method_2357: () => Camera_;
                method_2382: () => void;
                method_1355: (arg0: boolean) => void;
            };
            // 854 obf: bootstrap._cno
            field_3351: typeof TransmissionManager;
            // 854 obf: bootstrap._bwz
            field_2329: { getGraphicsDefaults: () => { method_2356: () => unknown }; method_2107: () => unknown };
            // 854 obf: bootstrap._cnm
            field_3216: typeof DelayedStateChange;

            // 854 obf: bootstrap._ckq
            method_2311: () => { method_2315: () => unknown };
        };
    }
}

// 854 obf: bootstrap.vu._fgd._bds
ServerProt.field_2389.handler = (arg0, arg1): void => {
    (
        field_6592.field_2582.method_2388() as (
            | { method_2288: (arg0: unknown, arg1: unknown, arg2: unknown) => void }
            | { method_2359: (arg0: Float64Array) => void }
            | { method_1239: (arg0: Float64Array) => void }
        ) & {
            method_2288: (
                arg0: unknown,
                arg1: unknown,
                arg2: {
                    // 854 obf: bootstrap._coq
                    field_2582: {
                        method_2388: () =>
                            | { method_2288: (arg0: unknown, arg1: unknown, arg2: unknown) => void }
                            | { method_2359: (arg0: Float64Array) => void }
                            | { method_1239: (arg0: Float64Array) => void };
                        method_2381: (arg0: boolean) => void;
                        method_2378: (arg0: unknown) => void;
                        method_2360: () =>
                            | { method_2362: (arg0: Float32Array) => void }
                            | {
                                  moveTo: (
                                      arg0: number,
                                      arg1: number,
                                      arg2: number,
                                      arg3: unknown,
                                      arg4: unknown,
                                      arg5: boolean,
                                      arg6: Float64Array
                                  ) => void;
                              }
                            | {
                                  method_54: (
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
                                  method_54: (
                                      arg0: number,
                                      arg1: number,
                                      arg2: number,
                                      arg3: unknown,
                                      arg4: unknown,
                                      arg5: boolean,
                                      arg6: Float64Array
                                  ) => void;
                              }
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
                            | { ready: () => unknown }
                            | { method_2365: (arg0: unknown, arg1: unknown) => void }
                            | { method_2427: (arg0: unknown) => void };
                        method_2302: () => { x: number; field_948: number } | { field_948: number; x: number };
                        method_2379: (arg0: number, arg1: number) => number;
                        method_2380: () => unknown;
                        method_2357: () => { method_1239: (arg0: Float64Array) => void } | { method_2359: (arg0: Float64Array) => void };
                        method_2382: () => void;
                        method_1355: (arg0: boolean) => void;
                    };
                    // 854 obf: bootstrap._cno
                    field_3351: typeof TransmissionManager;
                    // 854 obf: bootstrap._bwz
                    field_2329: { getGraphicsDefaults: () => { method_2356: () => unknown }; method_2107: () => unknown };
                    // 854 obf: bootstrap._cnm
                    field_3216: typeof DelayedStateChange;

                    // 854 obf: bootstrap._ckq
                    method_2311: () => { method_2315: () => unknown };
                }
            ) => void;
        }
    ).method_2288(arg0, arg1, field_6592);
    field_6592.field_3351.method_3364();
};

// 854 obf: bootstrap.vu._fge._bds
ServerProt.field_2392.handler = (arg0, arg1): void => {
    const var1 = arg0.g1() === 1;
    field_6592.field_2582.method_2381(var1);
};

// 854 obf: bootstrap.vu._fjb._bds
ServerProt.field_2440.handler = (arg0, arg1): void => {
    field_6592.field_2582.method_2378(field_6592.field_2329.getGraphicsDefaults().method_2356());
    field_6592.field_3216.method_3188();
};

// 854 obf: bootstrap.vu._fjd._bds
ServerProt.field_2441.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_112();
    const var2 = arg0.method_201();
    CameraHelpers.method_1940(var2, var1, 0, field_6590);
    (field_6592.field_2582.method_2360() as { method_2362: (arg0: Float32Array<ArrayBuffer>) => void }).method_2362(field_6590);
    field_6592.field_3216.method_3188();
};

// 854 obf: bootstrap.vu._fix._bds
ServerProt.field_2437.handler = (arg0: Packet, arg1) => {
    const var1 = field_6592.field_2582.method_2302();
    const var2 = (arg0.g1() + var1.x) * MapConstants.field_982 + MapConstants.field_982 / 2;
    const var3 = arg0.method_192();
    const var4 = arg0.method_191();
    let var5 = arg0.method_199() << MapConstants.field_983;
    const var6 = (arg0.method_190() + var1.field_948) * MapConstants.field_982 + MapConstants.field_982 / 2;
    const var7 = field_6592.field_2582.method_2379(var2, var6);
    if (var7 === -1) {
        return true;
    }
    var5 += var7;
    const var8 = field_6592.field_2582.method_2380();
    (
        field_6592.field_2582.method_2357() as (
            { method_1239: (arg0: Float64Array) => void } | { method_2359: (arg0: Float64Array) => void }
        ) & {
            method_1239: (arg0: Float64Array<ArrayBuffer>) => void;
        }
    ).method_1239(field_6591);
    if (var8) {
        field_6592.field_2582.method_2381(false);
    }
    (
        field_6592.field_2582.method_2360() as {
            moveTo: (
                arg0: number,
                arg1: number,
                arg2: number,
                arg3: unknown,
                arg4: unknown,
                arg5: boolean,
                arg6: Float64Array<ArrayBuffer>
            ) => void;
        }
    ).moveTo(var2, var6, var5, var4, var3, true, field_6591);
    if (var8) {
        (
            field_6592.field_2582.method_2388() as (
                | { method_2288: (arg0: unknown, arg1: unknown, arg2: unknown) => void }
                | { method_2359: (arg0: Float64Array) => void }
                | { method_1239: (arg0: Float64Array) => void }
            ) & { method_2359: (arg0: Float64Array<ArrayBuffer>) => void }
        ).method_2359(field_6591);
        (
            field_6592.field_2582.method_2360() as {
                method_54: (
                    arg0: number,
                    arg1: number,
                    arg2: number,
                    arg3: unknown,
                    arg4: number,
                    arg5: boolean,
                    arg6: Float64Array<ArrayBuffer>
                ) => void;
            }
        ).method_54(field_6591[0], field_6591[2], field_6591[1], var4, CameraHelpers.field_1878, true, field_6591);
    }
    field_6592.field_3216.method_3188();
};

// 854 obf: bootstrap.vu._fiz._bds
ServerProt.field_2438.handler = (arg0: Packet, arg1) => {
    const var1 = field_6592.field_2582.method_2302();
    const var2 = (arg0.method_191() + var1.field_948) * MapConstants.field_982 + MapConstants.field_982 / 2;
    const var3 = arg0.method_192();
    let var4 = arg0.method_200() << MapConstants.field_983;
    const var5 = arg0.method_190();
    const var6 = (arg0.method_190() + var1.x) * MapConstants.field_982 + MapConstants.field_982 / 2;
    const var7 = field_6592.field_2582.method_2379(var6, var2);
    if (var7 === -1) {
        return true;
    }
    var4 += var7;
    const var8 = field_6592.field_2582.method_2380();
    (
        field_6592.field_2582.method_2357() as (
            { method_1239: (arg0: Float64Array) => void } | { method_2359: (arg0: Float64Array) => void }
        ) & {
            method_2359: (arg0: Float64Array<ArrayBuffer>) => void;
        }
    ).method_2359(field_6591);
    if (var8) {
        field_6592.field_2582.method_2381(false);
    }
    (
        field_6592.field_2582.method_2360() as {
            method_54: (
                arg0: number,
                arg1: number,
                arg2: number,
                arg3: unknown,
                arg4: unknown,
                arg5: boolean,
                arg6: Float64Array<ArrayBuffer>
            ) => void;
        }
    ).method_54(var6, var2, var4, var3, var5, true, field_6591);
    if (var8) {
        (
            field_6592.field_2582.method_2388() as (
                | { method_2288: (arg0: unknown, arg1: unknown, arg2: unknown) => void }
                | { method_2359: (arg0: Float64Array) => void }
                | { method_1239: (arg0: Float64Array) => void }
            ) & { method_1239: (arg0: Float64Array<ArrayBuffer>) => void }
        ).method_1239(field_6591);
        (
            field_6592.field_2582.method_2360() as {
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
        ).moveTo(field_6591[0], field_6591[2], field_6591[1], var3, CameraHelpers.field_1878, true, field_6591);
    }
    field_6592.field_3216.method_3188();
};

// 854 obf: bootstrap.vu._fjx._bds
ServerProt.field_2456.handler = (arg0, arg1) => {
    if (field_6592.field_2329.getGraphicsDefaults().method_2356()) {
        field_6592.field_2582.method_2382();
    } else {
        if (!(field_6592.field_2582.method_2360() as { ready: () => unknown }).ready()) {
            return;
        }
        (field_6592.field_2582.method_2360() as { method_2365: (arg0: unknown, arg1: unknown) => void }).method_2365(
            field_6592.method_2311().method_2315(),
            field_6592.field_2329.method_2107()
        );
    }
    field_6592.field_3216.method_3188();
};

// 854 obf: bootstrap.vu._fja._bds
ServerProt.field_2439.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_191();
    const var2 = arg0.method_191();
    const var3 = arg0.method_199();
    const var4 = arg0.method_191();
    const var5 = arg0.method_192();
    const var6 = {
        field_1066: var5,
        random: var2,
        field_1569: var4,
        field_2928: var1,
        position: var3
    };
    const var7 = new OldShake(var6);
    (field_6592.field_2582.method_2360() as { method_2427: (arg0: unknown) => void }).method_2427(var7);
    field_6592.field_3216.method_3188();
};

// 854 obf: bootstrap.vu._fje._bds
ServerProt.field_2442.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_219();
    field_6592.field_2582.method_1355(var1 !== -1);
    field_6592.field_3216.method_3188();
};
