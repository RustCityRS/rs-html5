import type { Camera } from '../../../game/runetek5/camera/Camera';
import type { DelayedStateChange } from '../../logic/DelayedStateChange';
import type { Client } from '../../../../Client';
import type { Packet } from '../../../bytepacking/Packet';
import { MapConstants } from '../../../constants/MapConstants';
import { CameraHelpers } from '../../../game/runetek5/camera/CameraHelpers';
import { OldShake } from '../../../game/runetek5/camera/effects/OldShake';
import { quat4 } from '../../../glMatrix/quat4';
import { class_137 } from '../../../unidentified/class_137';

// 822 obf: bootstrap.bzq.d
const field_6259 = quat4.create();
// 822 obf: bootstrap.bzq.c
const field_6260 = new Float64Array(3);
// 822 obf: bootstrap.bzq.a
let field_6261: {
    // 822 obf: bootstrap._coc
    field_1653: {
        method_3286: () =>
            | { method_1936: (arg0: unknown, arg1: unknown, arg2: unknown) => void }
            | { method_2613: (arg0: Float64Array) => void }
            | { method_698: (arg0: Float64Array) => void };
        method_3287: (arg0: boolean) => void;
        method_1812: (arg0: unknown) => void;
        method_2170: () =>
            | { method_2518: (arg0: Float32Array) => void }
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
                  method_257: (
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
                  method_257: (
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
            | { method_2643: (arg0: unknown, arg1: unknown) => void }
            | { method_2592: (arg0: unknown) => void };
        method_2352: () => { x: number; field_1519: number } | { field_1519: number; x: number };
        method_3297: (arg0: number, arg1: number) => number;
        method_3285: () => unknown;
        method_3019: () => { method_698: (arg0: Float64Array) => void } | { method_2613: (arg0: Float64Array) => void };
        method_3289: () => void;
        method_1030: (arg0: boolean) => void;
    };
    // 822 obf: bootstrap._bwx
    field_1612: { getGraphicsDefaults: () => { method_1808: () => unknown }; method_1681: () => unknown };
    // 822 obf: bootstrap._cmv
    field_3261: typeof DelayedStateChange;

    // 822 obf: bootstrap._cke
    method_1809: () => { method_1608: () => unknown };
};

// 822 obf: bootstrap.bzq.b
// 822 obf: bootstrap.bzq
export class Camera_ {
    private constructor() {}

    // 822 obf: bootstrap.bzq._bg
    static method_1(arg0: typeof Client): void {
        field_6261 = arg0 as {
            // 822 obf: bootstrap._coc
            field_1653: {
                method_3286: () => Camera;
                method_3287: (arg0: boolean) => void;
                method_1812: (arg0: unknown) => void;
                method_2170: () => Camera;
                method_2352: () => { x: number; field_1519: number } | { field_1519: number; x: number };
                method_3297: (arg0: number, arg1: number) => number;
                method_3285: () => unknown;
                method_3019: () => Camera;
                method_3289: () => void;
                method_1030: (arg0: boolean) => void;
            };
            // 822 obf: bootstrap._bwx
            field_1612: { getGraphicsDefaults: () => { method_1808: () => unknown }; method_1681: () => unknown };
            // 822 obf: bootstrap._cmv
            field_3261: typeof DelayedStateChange;

            // 822 obf: bootstrap._cke
            method_1809: () => { method_1608: () => unknown };
        };
    }
}

// 822 obf: bootstrap.tk._fiq._bdy
class_137.field_2181.method_2159 = (arg0, arg1): void => {
    (
        field_6261.field_1653.method_3286() as (
            | { method_1936: (arg0: unknown, arg1: unknown, arg2: unknown) => void }
            | { method_2613: (arg0: Float64Array) => void }
            | { method_698: (arg0: Float64Array) => void }
        ) & {
            method_1936: (
                arg0: unknown,
                arg1: unknown,
                arg2: {
                    // 822 obf: bootstrap._coc
                    field_1653: {
                        method_3286: () =>
                            | { method_1936: (arg0: unknown, arg1: unknown, arg2: unknown) => void }
                            | { method_2613: (arg0: Float64Array) => void }
                            | { method_698: (arg0: Float64Array) => void };
                        method_3287: (arg0: boolean) => void;
                        method_1812: (arg0: unknown) => void;
                        method_2170: () =>
                            | { method_2518: (arg0: Float32Array) => void }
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
                                  method_257: (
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
                                  method_257: (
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
                            | { method_2643: (arg0: unknown, arg1: unknown) => void }
                            | { method_2592: (arg0: unknown) => void };
                        method_2352: () => { x: number; field_1519: number } | { field_1519: number; x: number };
                        method_3297: (arg0: number, arg1: number) => number;
                        method_3285: () => unknown;
                        method_3019: () => { method_698: (arg0: Float64Array) => void } | { method_2613: (arg0: Float64Array) => void };
                        method_3289: () => void;
                        method_1030: (arg0: boolean) => void;
                    };
                    // 822 obf: bootstrap._bwx
                    field_1612: { getGraphicsDefaults: () => { method_1808: () => unknown }; method_1681: () => unknown };
                    // 822 obf: bootstrap._cmv
                    field_3261: typeof DelayedStateChange;

                    // 822 obf: bootstrap._cke
                    method_1809: () => { method_1608: () => unknown };
                }
            ) => void;
        }
    ).method_1936(arg0, arg1, field_6261);
};

// 822 obf: bootstrap.tk._fis._bdy
class_137.field_2182.method_2159 = (arg0, arg1): void => {
    const var1 = arg0.g1() === 1;
    field_6261.field_1653.method_3287(var1);
};

// 822 obf: bootstrap.tk._flp._bdy
class_137.field_2230.method_2159 = (arg0, arg1): void => {
    field_6261.field_1653.method_1812(field_6261.field_1612.getGraphicsDefaults().method_1808());
    field_6261.field_3261.method_3242();
};

// 822 obf: bootstrap.tk._flq._bdy
class_137.field_2231.method_2159 = (arg0, arg1): void => {
    const var1 = arg0.method_116();
    const var2 = arg0.method_116();
    CameraHelpers.method_1937(var1, var2, 0, field_6259);
    (field_6261.field_1653.method_2170() as { method_2518: (arg0: Float32Array<ArrayBuffer>) => void }).method_2518(field_6259);
    field_6261.field_3261.method_3242();
};

// 822 obf: bootstrap.tk._fll._bdy
class_137.field_2227.method_2159 = (arg0: Packet, arg1) => {
    const var1 = field_6261.field_1653.method_2352();
    const var2 = arg0.method_857();
    const var3 = arg0.method_856();
    let var4 = arg0.method_866() << MapConstants.field_1134;
    const var5 = (arg0.method_858() + var1.x) * MapConstants.field_1133 + MapConstants.field_1133 / 2;
    const var6 = (arg0.method_857() + var1.field_1519) * MapConstants.field_1133 + MapConstants.field_1133 / 2;
    const var7 = field_6261.field_1653.method_3297(var5, var6);
    if (var7 === -1) {
        return true;
    }
    var4 += var7;
    const var8 = field_6261.field_1653.method_3285();
    (
        field_6261.field_1653.method_3019() as (
            { method_698: (arg0: Float64Array) => void } | { method_2613: (arg0: Float64Array) => void }
        ) & {
            method_698: (arg0: Float64Array<ArrayBuffer>) => void;
        }
    ).method_698(field_6260);
    if (var8) {
        field_6261.field_1653.method_3287(false);
    }
    (
        field_6261.field_1653.method_2170() as {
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
    ).moveTo(var5, var6, var4, var3, var2, true, field_6260);
    if (var8) {
        (
            field_6261.field_1653.method_3286() as (
                | { method_1936: (arg0: unknown, arg1: unknown, arg2: unknown) => void }
                | { method_2613: (arg0: Float64Array) => void }
                | { method_698: (arg0: Float64Array) => void }
            ) & { method_2613: (arg0: Float64Array<ArrayBuffer>) => void }
        ).method_2613(field_6260);
        (
            field_6261.field_1653.method_2170() as {
                method_257: (
                    arg0: number,
                    arg1: number,
                    arg2: number,
                    arg3: unknown,
                    arg4: number,
                    arg5: boolean,
                    arg6: Float64Array<ArrayBuffer>
                ) => void;
            }
        ).method_257(field_6260[0], field_6260[2], field_6260[1], var3, CameraHelpers.field_1852, true, field_6260);
    }
    field_6261.field_3261.method_3242();
};

// 822 obf: bootstrap.tk._flm._bdy
class_137.field_2228.method_2159 = (arg0: Packet, arg1) => {
    const var1 = field_6261.field_1653.method_2352();
    const var2 = (arg0.method_857() + var1.field_1519) * MapConstants.field_1133 + MapConstants.field_1133 / 2;
    const var3 = (arg0.method_857() + var1.x) * MapConstants.field_1133 + MapConstants.field_1133 / 2;
    let var4 = arg0.method_867() << MapConstants.field_1134;
    const var5 = arg0.method_857();
    const var6 = arg0.method_857();
    const var7 = field_6261.field_1653.method_3297(var3, var2);
    if (var7 === -1) {
        return true;
    }
    var4 += var7;
    const var8 = field_6261.field_1653.method_3285();
    (
        field_6261.field_1653.method_3019() as (
            { method_698: (arg0: Float64Array) => void } | { method_2613: (arg0: Float64Array) => void }
        ) & {
            method_2613: (arg0: Float64Array<ArrayBuffer>) => void;
        }
    ).method_2613(field_6260);
    if (var8) {
        field_6261.field_1653.method_3287(false);
    }
    (
        field_6261.field_1653.method_2170() as {
            method_257: (
                arg0: number,
                arg1: number,
                arg2: number,
                arg3: unknown,
                arg4: unknown,
                arg5: boolean,
                arg6: Float64Array<ArrayBuffer>
            ) => void;
        }
    ).method_257(var3, var2, var4, var6, var5, true, field_6260);
    if (var8) {
        (
            field_6261.field_1653.method_3286() as (
                | { method_1936: (arg0: unknown, arg1: unknown, arg2: unknown) => void }
                | { method_2613: (arg0: Float64Array) => void }
                | { method_698: (arg0: Float64Array) => void }
            ) & { method_698: (arg0: Float64Array<ArrayBuffer>) => void }
        ).method_698(field_6260);
        (
            field_6261.field_1653.method_2170() as {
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
        ).moveTo(field_6260[0], field_6260[2], field_6260[1], var6, CameraHelpers.field_1852, true, field_6260);
    }
    field_6261.field_3261.method_3242();
};

// 822 obf: bootstrap.tk._fmq._bdy
class_137.field_2245.method_2159 = (arg0, arg1) => {
    if (field_6261.field_1612.getGraphicsDefaults().method_1808()) {
        field_6261.field_1653.method_3289();
    } else {
        if (!(field_6261.field_1653.method_2170() as { ready: () => unknown }).ready()) {
            return;
        }
        (field_6261.field_1653.method_2170() as { method_2643: (arg0: unknown, arg1: unknown) => void }).method_2643(
            field_6261.method_1809().method_1608(),
            field_6261.field_1612.method_1681()
        );
    }
    field_6261.field_3261.method_3242();
};

// 822 obf: bootstrap.tk._fln._bdy
class_137.field_2229.method_2159 = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_857();
    const var2 = arg0.method_857();
    const var3 = arg0.method_857();
    const var4 = arg0.method_858();
    const var5 = arg0.method_867();
    const var6 = {
        field_1301: var1,
        random: var3,
        field_1838: var2,
        field_1839: var4,
        position: var5
    };
    const var7 = new OldShake(var6);
    (field_6261.field_1653.method_2170() as { method_2592: (arg0: unknown) => void }).method_2592(var7);
    field_6261.field_3261.method_3242();
};

// 822 obf: bootstrap.tk._fls._bdy
class_137.field_2232.method_2159 = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_883();
    field_6261.field_1653.method_1030(var1 !== -1);
    field_6261.field_3261.method_3242();
};
