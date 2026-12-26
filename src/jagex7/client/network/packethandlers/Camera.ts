import type { Camera } from '../../../game/runetek5/camera/Camera';
import type { DelayedStateChange } from '../../logic/DelayedStateChange';
import type { TransmissionManager } from '../TransmissionManager';
import type { Client } from '../../../../Client';
import type { Packet } from '../../../bytepacking/Packet';
import { MapConstants } from '../../../constants/MapConstants';
import { CameraHelpers } from '../../../game/runetek5/camera/CameraHelpers';
import { OldShake } from '../../../game/runetek5/camera/effects/OldShake';
import { ServerProt } from '../../../game/runetek5/network/protocol/ServerProt';
import { quat4 } from '../../../glMatrix/quat4';

// 855 obf: bootstrap.hl.d
const field_6252 = quat4.create();
// 855 obf: bootstrap.hl.c
const field_6253 = new Float64Array(3);
// 855 obf: bootstrap.hl.a
let field_6254: {
    // 855 obf: bootstrap._cnr
    field_2774: {
        method_2392: () =>
            | { method_2009: (arg0: unknown, arg1: unknown, arg2: unknown) => void }
            | { method_2335: (arg0: Float64Array) => void }
            | { method_1513: (arg0: Float64Array) => void };
        method_2395: (arg0: boolean) => void;
        method_2397: (arg0: unknown) => void;
        method_2393: () =>
            | { method_2209: (arg0: Float32Array) => void }
            | { moveTo: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: unknown, arg5: boolean, arg6: Float64Array) => void }
            | {
                  method_349: (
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
                  method_349: (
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
            | { method_2366: (arg0: unknown, arg1: unknown) => void }
            | { method_2314: (arg0: unknown) => void };
        method_2400: () => { field_1636: number; x: number } | { x: number; field_1636: number };
        method_2411: (arg0: number, arg1: number) => number;
        method_2391: () => unknown;
        method_2394: () => { method_1513: (arg0: Float64Array) => void } | { method_2335: (arg0: Float64Array) => void };
        method_2398: () => void;
        method_1641: (arg0: boolean) => void;
    };
    // 855 obf: bootstrap._cmt
    field_2489: typeof TransmissionManager;
    // 855 obf: bootstrap._bwq
    field_1322: { getGraphicsDefaults: () => { method_3046: () => unknown }; method_2287: () => unknown };
    // 855 obf: bootstrap._cmp
    field_1581: typeof DelayedStateChange;

    // 855 obf: bootstrap._cka
    method_1149: () => { method_1150: () => unknown };
};

// 855 obf: bootstrap.hl.b
// 855 obf: bootstrap.hl
export class Camera_ {
    private constructor() {}

    // 855 obf: bootstrap.hl._bg
    static method_1(arg0: typeof Client): void {
        field_6254 = arg0 as {
            // 855 obf: bootstrap._cnr
            field_2774: {
                method_2392: () => Camera;
                method_2395: (arg0: boolean) => void;
                method_2397: (arg0: unknown) => void;
                method_2393: () => Camera;
                method_2400: () => { field_1636: number; x: number } | { x: number; field_1636: number };
                method_2411: (arg0: number, arg1: number) => number;
                method_2391: () => unknown;
                method_2394: () => Camera;
                method_2398: () => void;
                method_1641: (arg0: boolean) => void;
            };
            // 855 obf: bootstrap._cmt
            field_2489: typeof TransmissionManager;
            // 855 obf: bootstrap._bwq
            field_1322: { getGraphicsDefaults: () => { method_3046: () => unknown }; method_2287: () => unknown };
            // 855 obf: bootstrap._cmp
            field_1581: typeof DelayedStateChange;

            // 855 obf: bootstrap._cka
            method_1149: () => { method_1150: () => unknown };
        };
    }
}

// 855 obf: bootstrap.zs._ffl._bdo
ServerProt.field_2501.handler = (arg0, arg1): void => {
    (
        field_6254.field_2774.method_2392() as (
            | { method_2009: (arg0: unknown, arg1: unknown, arg2: unknown) => void }
            | { method_2335: (arg0: Float64Array) => void }
            | { method_1513: (arg0: Float64Array) => void }
        ) & {
            method_2009: (
                arg0: unknown,
                arg1: unknown,
                arg2: {
                    // 855 obf: bootstrap._cnr
                    field_2774: {
                        method_2392: () =>
                            | { method_2009: (arg0: unknown, arg1: unknown, arg2: unknown) => void }
                            | { method_2335: (arg0: Float64Array) => void }
                            | { method_1513: (arg0: Float64Array) => void };
                        method_2395: (arg0: boolean) => void;
                        method_2397: (arg0: unknown) => void;
                        method_2393: () =>
                            | { method_2209: (arg0: Float32Array) => void }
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
                                  method_349: (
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
                                  method_349: (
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
                            | { method_2366: (arg0: unknown, arg1: unknown) => void }
                            | { method_2314: (arg0: unknown) => void };
                        method_2400: () => { field_1636: number; x: number } | { x: number; field_1636: number };
                        method_2411: (arg0: number, arg1: number) => number;
                        method_2391: () => unknown;
                        method_2394: () => { method_1513: (arg0: Float64Array) => void } | { method_2335: (arg0: Float64Array) => void };
                        method_2398: () => void;
                        method_1641: (arg0: boolean) => void;
                    };
                    // 855 obf: bootstrap._cmt
                    field_2489: typeof TransmissionManager;
                    // 855 obf: bootstrap._bwq
                    field_1322: { getGraphicsDefaults: () => { method_3046: () => unknown }; method_2287: () => unknown };
                    // 855 obf: bootstrap._cmp
                    field_1581: typeof DelayedStateChange;

                    // 855 obf: bootstrap._cka
                    method_1149: () => { method_1150: () => unknown };
                }
            ) => void;
        }
    ).method_2009(arg0, arg1, field_6254);
    field_6254.field_2489.method_3297();
};

// 855 obf: bootstrap.zs._ffn._bdo
ServerProt.field_2502.handler = (arg0, arg1): void => {
    const var1 = arg0.g1() === 1;
    field_6254.field_2774.method_2395(var1);
};

// 855 obf: bootstrap.zs._fik._bdo
ServerProt.field_2549.handler = (arg0, arg1): void => {
    field_6254.field_2774.method_2397(field_6254.field_1322.getGraphicsDefaults().method_3046());
    field_6254.field_1581.method_3349();
};

// 855 obf: bootstrap.zs._fil._bdo
ServerProt.field_2550.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_686();
    const var2 = arg0.method_687();
    CameraHelpers.method_2200(var2, var1, 0, field_6252);
    (field_6254.field_2774.method_2393() as { method_2209: (arg0: Float32Array<ArrayBuffer>) => void }).method_2209(field_6252);
    field_6254.field_1581.method_3349();
};

// 855 obf: bootstrap.zs._fif._bdo
ServerProt.field_2546.handler = (arg0: Packet, arg1) => {
    const var1 = field_6254.field_2774.method_2400();
    const var2 = arg0.method_677();
    let var3 = arg0.method_686() << MapConstants.field_1419;
    const var4 = (arg0.method_678() + var1.field_1636) * MapConstants.field_1418 + MapConstants.field_1418 / 2;
    const var5 = arg0.g1();
    const var6 = (arg0.method_679() + var1.x) * MapConstants.field_1418 + MapConstants.field_1418 / 2;
    const var7 = field_6254.field_2774.method_2411(var6, var4);
    if (var7 === -1) {
        return true;
    }
    var3 += var7;
    const var8 = field_6254.field_2774.method_2391();
    (
        field_6254.field_2774.method_2394() as (
            { method_1513: (arg0: Float64Array) => void } | { method_2335: (arg0: Float64Array) => void }
        ) & {
            method_1513: (arg0: Float64Array<ArrayBuffer>) => void;
        }
    ).method_1513(field_6253);
    if (var8) {
        field_6254.field_2774.method_2395(false);
    }
    (
        field_6254.field_2774.method_2393() as {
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
    ).moveTo(var6, var4, var3, var5, var2, true, field_6253);
    if (var8) {
        (
            field_6254.field_2774.method_2392() as (
                | { method_2009: (arg0: unknown, arg1: unknown, arg2: unknown) => void }
                | { method_2335: (arg0: Float64Array) => void }
                | { method_1513: (arg0: Float64Array) => void }
            ) & { method_2335: (arg0: Float64Array<ArrayBuffer>) => void }
        ).method_2335(field_6253);
        (
            field_6254.field_2774.method_2393() as {
                method_349: (
                    arg0: number,
                    arg1: number,
                    arg2: number,
                    arg3: number,
                    arg4: number,
                    arg5: boolean,
                    arg6: Float64Array<ArrayBuffer>
                ) => void;
            }
        ).method_349(field_6253[0], field_6253[2], field_6253[1], var5, CameraHelpers.field_2430, true, field_6253);
    }
    field_6254.field_1581.method_3349();
};

// 855 obf: bootstrap.zs._fig._bdo
ServerProt.field_2547.handler = (arg0: Packet, arg1) => {
    const var1 = field_6254.field_2774.method_2400();
    const var2 = arg0.method_679();
    const var3 = arg0.method_677();
    const var4 = (arg0.method_678() + var1.x) * MapConstants.field_1418 + MapConstants.field_1418 / 2;
    const var5 = (arg0.g1() + var1.field_1636) * MapConstants.field_1418 + MapConstants.field_1418 / 2;
    let var6 = arg0.method_687() << MapConstants.field_1419;
    const var7 = field_6254.field_2774.method_2411(var4, var5);
    if (var7 === -1) {
        return true;
    }
    var6 += var7;
    const var8 = field_6254.field_2774.method_2391();
    (
        field_6254.field_2774.method_2394() as (
            { method_1513: (arg0: Float64Array) => void } | { method_2335: (arg0: Float64Array) => void }
        ) & {
            method_2335: (arg0: Float64Array<ArrayBuffer>) => void;
        }
    ).method_2335(field_6253);
    if (var8) {
        field_6254.field_2774.method_2395(false);
    }
    (
        field_6254.field_2774.method_2393() as {
            method_349: (
                arg0: number,
                arg1: number,
                arg2: number,
                arg3: unknown,
                arg4: unknown,
                arg5: boolean,
                arg6: Float64Array<ArrayBuffer>
            ) => void;
        }
    ).method_349(var4, var5, var6, var3, var2, true, field_6253);
    if (var8) {
        (
            field_6254.field_2774.method_2392() as (
                | { method_2009: (arg0: unknown, arg1: unknown, arg2: unknown) => void }
                | { method_2335: (arg0: Float64Array) => void }
                | { method_1513: (arg0: Float64Array) => void }
            ) & { method_1513: (arg0: Float64Array<ArrayBuffer>) => void }
        ).method_1513(field_6253);
        (
            field_6254.field_2774.method_2393() as {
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
        ).moveTo(field_6253[0], field_6253[2], field_6253[1], var3, CameraHelpers.field_2430, true, field_6253);
    }
    field_6254.field_1581.method_3349();
};

// 855 obf: bootstrap.zs._fji._bdo
ServerProt.field_2564.handler = (arg0, arg1) => {
    if (field_6254.field_1322.getGraphicsDefaults().method_3046()) {
        field_6254.field_2774.method_2398();
    } else {
        if (!(field_6254.field_2774.method_2393() as { ready: () => unknown }).ready()) {
            return;
        }
        (field_6254.field_2774.method_2393() as { method_2366: (arg0: unknown, arg1: unknown) => void }).method_2366(
            field_6254.method_1149().method_1150(),
            field_6254.field_1322.method_2287()
        );
    }
    field_6254.field_1581.method_3349();
};

// 855 obf: bootstrap.zs._fii._bdo
ServerProt.field_2548.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_678();
    const var2 = arg0.method_677();
    const var3 = arg0.method_679();
    const var4 = arg0.g1();
    const var5 = arg0.method_686();
    const var6 = {
        field_598: var3,
        random: var2,
        field_599: var4,
        field_600: var1,
        position: var5
    };
    const var7 = new OldShake(var6);
    (field_6254.field_2774.method_2393() as { method_2314: (arg0: unknown) => void }).method_2314(var7);
    field_6254.field_1581.method_3349();
};

// 855 obf: bootstrap.zs._fim._bdo
ServerProt.field_2551.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_704();
    field_6254.field_2774.method_1641(var1 !== -1);
    field_6254.field_1581.method_3349();
};
