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

// 831 obf: bootstrap.bwi.d
const field_6023 = quat4.create();
// 831 obf: bootstrap.bwi.c
const field_6024 = new Float64Array(3);
// 831 obf: bootstrap.bwi.a
let field_6025: {
    // 831 obf: bootstrap._coy
    field_2255: {
        method_2731: () =>
            | { method_2391: (arg0: unknown, arg1: unknown, arg2: unknown) => void }
            | { method_2732: (arg0: Float64Array) => void }
            | { method_1278: (arg0: Float64Array) => void };
        method_2733: (arg0: boolean) => void;
        method_1813: (arg0: unknown) => void;
        method_2734: () =>
            | { method_2735: (arg0: Float32Array) => void }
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
                  method_381: (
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
                  method_381: (
                      arg0: number,
                      arg1: number,
                      arg2: number,
                      arg3: number,
                      arg4: unknown,
                      arg5: boolean,
                      arg6: Float64Array
                  ) => void;
              }
            | { moveTo: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean, arg6: Float64Array) => void }
            | { ready: () => unknown }
            | { method_2736: (arg0: unknown, arg1: unknown) => void }
            | { method_2737: (arg0: unknown) => void };
        method_1897: () => { field_1989: number; x: number } | { x: number; field_1989: number };
        method_2738: (arg0: number, arg1: number) => number;
        method_2739: () => unknown;
        method_2740: () => { method_1278: (arg0: Float64Array) => void } | { method_2732: (arg0: Float64Array) => void };
        method_2741: () => void;
        method_1424: (arg0: boolean) => void;
    };
    // 831 obf: bootstrap._cnt
    field_2485: typeof TransmissionManager;
    // 831 obf: bootstrap._bxs
    field_2119: { getGraphicsDefaults: () => { method_1809: () => unknown }; method_1607: () => unknown };
    // 831 obf: bootstrap._cnq
    field_287: typeof DelayedStateChange;

    // 831 obf: bootstrap._clb
    method_1810: () => { method_1690: () => unknown };
};

// 831 obf: bootstrap.bwi.b
// 831 obf: bootstrap.bwi
export class Camera {
    private constructor() {}

    // 831 obf: bootstrap.bwi._bg
    static method_21(arg0: typeof Client): void {
        field_6025 = arg0 as {
            // 831 obf: bootstrap._coy
            field_2255: {
                method_2731: () => Camera_;
                method_2733: (arg0: boolean) => void;
                method_1813: (arg0: unknown) => void;
                method_2734: () => Camera_;
                method_1897: () => { field_1989: number; x: number } | { x: number; field_1989: number };
                method_2738: (arg0: number, arg1: number) => number;
                method_2739: () => unknown;
                method_2740: () => Camera_;
                method_2741: () => void;
                method_1424: (arg0: boolean) => void;
            };
            // 831 obf: bootstrap._cnt
            field_2485: typeof TransmissionManager;
            // 831 obf: bootstrap._bxs
            field_2119: { getGraphicsDefaults: () => { method_1809: () => unknown }; method_1607: () => unknown };
            // 831 obf: bootstrap._cnq
            field_287: typeof DelayedStateChange;

            // 831 obf: bootstrap._clb
            method_1810: () => { method_1690: () => unknown };
        };
    }
}

// 831 obf: bootstrap.cbl._fjf._bel
ServerProt.field_104.handler = (arg0, arg1): void => {
    (
        field_6025.field_2255.method_2731() as (
            | { method_2391: (arg0: unknown, arg1: unknown, arg2: unknown) => void }
            | { method_2732: (arg0: Float64Array) => void }
            | { method_1278: (arg0: Float64Array) => void }
        ) & {
            method_2391: (
                arg0: unknown,
                arg1: unknown,
                arg2: {
                    // 831 obf: bootstrap._coy
                    field_2255: {
                        method_2731: () =>
                            | { method_2391: (arg0: unknown, arg1: unknown, arg2: unknown) => void }
                            | { method_2732: (arg0: Float64Array) => void }
                            | { method_1278: (arg0: Float64Array) => void };
                        method_2733: (arg0: boolean) => void;
                        method_1813: (arg0: unknown) => void;
                        method_2734: () =>
                            | { method_2735: (arg0: Float32Array) => void }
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
                                  method_381: (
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
                                  method_381: (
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
                            | { method_2736: (arg0: unknown, arg1: unknown) => void }
                            | { method_2737: (arg0: unknown) => void };
                        method_1897: () => { field_1989: number; x: number } | { x: number; field_1989: number };
                        method_2738: (arg0: number, arg1: number) => number;
                        method_2739: () => unknown;
                        method_2740: () => { method_1278: (arg0: Float64Array) => void } | { method_2732: (arg0: Float64Array) => void };
                        method_2741: () => void;
                        method_1424: (arg0: boolean) => void;
                    };
                    // 831 obf: bootstrap._cnt
                    field_2485: typeof TransmissionManager;
                    // 831 obf: bootstrap._bxs
                    field_2119: { getGraphicsDefaults: () => { method_1809: () => unknown }; method_1607: () => unknown };
                    // 831 obf: bootstrap._cnq
                    field_287: typeof DelayedStateChange;

                    // 831 obf: bootstrap._clb
                    method_1810: () => { method_1690: () => unknown };
                }
            ) => void;
        }
    ).method_2391(arg0, arg1, field_6025);
    field_6025.field_2485.method_2742();
};

// 831 obf: bootstrap.cbl._fjh._bel
ServerProt.field_107.handler = (arg0, arg1): void => {
    const var1 = arg0.g1() === 1;
    field_6025.field_2255.method_2733(var1);
};

// 831 obf: bootstrap.cbl._fmg._bel
ServerProt.field_157.handler = (arg0, arg1): void => {
    field_6025.field_2255.method_1813(field_6025.field_2119.getGraphicsDefaults().method_1809());
    field_6025.field_287.method_42();
};

// 831 obf: bootstrap.cbl._fmi._bel
ServerProt.field_158.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_266();
    const var2 = arg0.method_267();
    CameraHelpers.method_2728(var2, var1, 0, field_6023);
    (field_6025.field_2255.method_2734() as { method_2735: (arg0: Float32Array<ArrayBuffer>) => void }).method_2735(field_6023);
    field_6025.field_287.method_42();
};

// 831 obf: bootstrap.cbl._fma._bel
ServerProt.field_154.handler = (arg0: Packet, arg1) => {
    const var1 = field_6025.field_2255.method_1897();
    const var2 = (arg0.method_257() + var1.field_1989) * MapConstants.field_912 + MapConstants.field_912 / 2;
    const var3 = (arg0.method_259() + var1.x) * MapConstants.field_912 + MapConstants.field_912 / 2;
    let var4 = arg0.method_266() << MapConstants.field_913;
    const var5 = arg0.method_257();
    const var6 = arg0.method_259();
    const var7 = field_6025.field_2255.method_2738(var3, var2);
    if (var7 === -1) {
        return true;
    }
    var4 += var7;
    const var8 = field_6025.field_2255.method_2739();
    (
        field_6025.field_2255.method_2740() as (
            { method_1278: (arg0: Float64Array) => void } | { method_2732: (arg0: Float64Array) => void }
        ) & {
            method_1278: (arg0: Float64Array<ArrayBuffer>) => void;
        }
    ).method_1278(field_6024);
    if (var8) {
        field_6025.field_2255.method_2733(false);
    }
    (
        field_6025.field_2255.method_2734() as {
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
    ).moveTo(var3, var2, var4, var6, var5, true, field_6024);
    if (var8) {
        (
            field_6025.field_2255.method_2731() as (
                | { method_2391: (arg0: unknown, arg1: unknown, arg2: unknown) => void }
                | { method_2732: (arg0: Float64Array) => void }
                | { method_1278: (arg0: Float64Array) => void }
            ) & { method_2732: (arg0: Float64Array<ArrayBuffer>) => void }
        ).method_2732(field_6024);
        (
            field_6025.field_2255.method_2734() as {
                method_381: (
                    arg0: number,
                    arg1: number,
                    arg2: number,
                    arg3: unknown,
                    arg4: number,
                    arg5: boolean,
                    arg6: Float64Array<ArrayBuffer>
                ) => void;
            }
        ).method_381(field_6024[0], field_6024[2], field_6024[1], var6, CameraHelpers.field_3191, true, field_6024);
    }
    field_6025.field_287.method_42();
};

// 831 obf: bootstrap.cbl._fmc._bel
ServerProt.field_155.handler = (arg0: Packet, arg1) => {
    const var1 = field_6025.field_2255.method_1897();
    const var2 = arg0.g1();
    const var3 = (arg0.g1() + var1.x) * MapConstants.field_912 + MapConstants.field_912 / 2;
    const var4 = (arg0.method_257() + var1.field_1989) * MapConstants.field_912 + MapConstants.field_912 / 2;
    const var5 = arg0.method_259();
    let var6 = arg0.method_226() << MapConstants.field_913;
    const var7 = field_6025.field_2255.method_2738(var3, var4);
    if (var7 === -1) {
        return true;
    }
    var6 += var7;
    const var8 = field_6025.field_2255.method_2739();
    (
        field_6025.field_2255.method_2740() as (
            { method_1278: (arg0: Float64Array) => void } | { method_2732: (arg0: Float64Array) => void }
        ) & {
            method_2732: (arg0: Float64Array<ArrayBuffer>) => void;
        }
    ).method_2732(field_6024);
    if (var8) {
        field_6025.field_2255.method_2733(false);
    }
    (
        field_6025.field_2255.method_2734() as {
            method_381: (
                arg0: number,
                arg1: number,
                arg2: number,
                arg3: number,
                arg4: unknown,
                arg5: boolean,
                arg6: Float64Array<ArrayBuffer>
            ) => void;
        }
    ).method_381(var3, var4, var6, var2, var5, true, field_6024);
    if (var8) {
        (
            field_6025.field_2255.method_2731() as (
                | { method_2391: (arg0: unknown, arg1: unknown, arg2: unknown) => void }
                | { method_2732: (arg0: Float64Array) => void }
                | { method_1278: (arg0: Float64Array) => void }
            ) & { method_1278: (arg0: Float64Array<ArrayBuffer>) => void }
        ).method_1278(field_6024);
        (
            field_6025.field_2255.method_2734() as {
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
        ).moveTo(field_6024[0], field_6024[2], field_6024[1], var2, CameraHelpers.field_3191, true, field_6024);
    }
    field_6025.field_287.method_42();
};

// 831 obf: bootstrap.cbl._fnh._bel
ServerProt.field_173.handler = (arg0, arg1) => {
    if (field_6025.field_2119.getGraphicsDefaults().method_1809()) {
        field_6025.field_2255.method_2741();
    } else {
        if (!(field_6025.field_2255.method_2734() as { ready: () => unknown }).ready()) {
            return;
        }
        (field_6025.field_2255.method_2734() as { method_2736: (arg0: unknown, arg1: unknown) => void }).method_2736(
            field_6025.method_1810().method_1690(),
            field_6025.field_2119.method_1607()
        );
    }
    field_6025.field_287.method_42();
};

// 831 obf: bootstrap.cbl._fme._bel
ServerProt.field_156.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.g1();
    const var2 = arg0.method_268();
    const var3 = arg0.method_258();
    const var4 = arg0.method_259();
    const var5 = arg0.method_258();
    const var6 = {
        field_371: var3,
        random: var4,
        field_3024: var5,
        field_3025: var1,
        position: var2
    };
    const var7 = new OldShake(var6);
    (field_6025.field_2255.method_2734() as { method_2737: (arg0: unknown) => void }).method_2737(var7);
    field_6025.field_287.method_42();
};

// 831 obf: bootstrap.cbl._fmj._bel
ServerProt.field_159.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_285();
    field_6025.field_2255.method_1424(var1 !== -1);
    field_6025.field_287.method_42();
};
