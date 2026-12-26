import type { Camera_ } from '../../../game/runetek5/camera/Camera';
import type { DelayedStateChange } from '../../logic/DelayedStateChange';
import type { Client } from '../../../../Client';
import type { Packet } from '../../../bytepacking/Packet';
import { MapConstants } from '../../../constants/MapConstants';
import { CameraHelpers } from '../../../game/runetek5/camera/CameraHelpers';
import { OldShake } from '../../../game/runetek5/camera/effects/OldShake';
import { quat4 } from '../../../glMatrix/quat4';
import { class_110 } from '../../../unidentified/class_110';

// 783 obf: bootstrap.bao.d
const field_6226 = quat4.create();
// 783 obf: bootstrap.bao.c
const field_6227 = new Float64Array(3);
// 783 obf: bootstrap.bao.a
let field_6228: {
    // 783 obf: bootstrap._cmu
    field_1691: {
        method_1712: () =>
            | { method_1498: (arg0: unknown, arg1: unknown, arg2: unknown) => void }
            | { method_1681: (arg0: Float64Array) => void }
            | { method_742: (arg0: Float64Array) => void };
        method_1705: (arg0: boolean) => void;
        method_1701: (arg0: unknown) => void;
        method_1682: () =>
            | { method_1684: (arg0: Float32Array) => void }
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
                  method_621: (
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
                  method_621: (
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
            | { method_1687: (arg0: unknown, arg1: unknown) => void }
            | { method_1741: (arg0: unknown) => void };
        method_1702: () => { x: number; field_1784: number };
        method_1703: (arg0: number, arg1: number) => number;
        method_1704: () => unknown;
        method_1679: () => { method_742: (arg0: Float64Array) => void } | { method_1681: (arg0: Float64Array) => void };
        method_1706: () => void;
        method_1583: (arg0: boolean) => void;
    };
    // 783 obf: bootstrap._bwm
    field_1693: { getGraphicsDefaults: () => { method_1678: () => unknown }; method_1746: () => unknown };
    // 783 obf: bootstrap._cmp
    field_2236: typeof DelayedStateChange;

    // 783 obf: bootstrap._cjd
    method_1744: () => { method_1748: () => unknown };
};

// 783 obf: bootstrap.bao.b
// 783 obf: bootstrap.bao
export class Camera__ {
    private constructor() {}

    // 783 obf: bootstrap.bao._bg
    static method_1(arg0: typeof Client): void {
        field_6228 = arg0 as {
            // 783 obf: bootstrap._cmu
            field_1691: {
                method_1712: () => Camera_;
                method_1705: (arg0: boolean) => void;
                method_1701: (arg0: unknown) => void;
                method_1682: () => Camera_;
                method_1702: () => { x: number; field_1784: number };
                method_1703: (arg0: number, arg1: number) => number;
                method_1704: () => unknown;
                method_1679: () => Camera_;
                method_1706: () => void;
                method_1583: (arg0: boolean) => void;
            };
            // 783 obf: bootstrap._bwm
            field_1693: { getGraphicsDefaults: () => { method_1678: () => unknown }; method_1746: () => unknown };
            // 783 obf: bootstrap._cmp
            field_2236: typeof DelayedStateChange;

            // 783 obf: bootstrap._cjd
            method_1744: () => { method_1748: () => unknown };
        };
    }
}

// 783 obf: bootstrap.gn._fdk._bdr
class_110.field_2065.method_1925 = (arg0, arg1): void => {
    (
        field_6228.field_1691.method_1712() as (
            | { method_1498: (arg0: unknown, arg1: unknown, arg2: unknown) => void }
            | { method_1681: (arg0: Float64Array) => void }
            | { method_742: (arg0: Float64Array) => void }
        ) & {
            method_1498: (
                arg0: unknown,
                arg1: unknown,
                arg2: {
                    // 783 obf: bootstrap._cmu
                    field_1691: {
                        method_1712: () =>
                            | { method_1498: (arg0: unknown, arg1: unknown, arg2: unknown) => void }
                            | { method_1681: (arg0: Float64Array) => void }
                            | { method_742: (arg0: Float64Array) => void };
                        method_1705: (arg0: boolean) => void;
                        method_1701: (arg0: unknown) => void;
                        method_1682: () =>
                            | { method_1684: (arg0: Float32Array) => void }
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
                                  method_621: (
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
                                  method_621: (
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
                            | { method_1687: (arg0: unknown, arg1: unknown) => void }
                            | { method_1741: (arg0: unknown) => void };
                        method_1702: () => { x: number; field_1784: number };
                        method_1703: (arg0: number, arg1: number) => number;
                        method_1704: () => unknown;
                        method_1679: () => { method_742: (arg0: Float64Array) => void } | { method_1681: (arg0: Float64Array) => void };
                        method_1706: () => void;
                        method_1583: (arg0: boolean) => void;
                    };
                    // 783 obf: bootstrap._bwm
                    field_1693: { getGraphicsDefaults: () => { method_1678: () => unknown }; method_1746: () => unknown };
                    // 783 obf: bootstrap._cmp
                    field_2236: typeof DelayedStateChange;

                    // 783 obf: bootstrap._cjd
                    method_1744: () => { method_1748: () => unknown };
                }
            ) => void;
        }
    ).method_1498(arg0, arg1, field_6228);
};

// 783 obf: bootstrap.gn._fdm._bdr
class_110.field_2068.method_1925 = (arg0, arg1): void => {
    const var1 = arg0.g1() === 1;
    field_6228.field_1691.method_1705(var1);
};

// 783 obf: bootstrap.gn._fgj._bdr
class_110.field_2117.method_1925 = (arg0, arg1): void => {
    field_6228.field_1691.method_1701(field_6228.field_1693.getGraphicsDefaults().method_1678());
    field_6228.field_2236.method_1909();
};

// 783 obf: bootstrap.gn._fgl._bdr
class_110.field_2118.method_1925 = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_508();
    const var2 = arg0.method_509();
    CameraHelpers.method_1675(var2, var1, 0, field_6226);
    (field_6228.field_1691.method_1682() as { method_1684: (arg0: Float32Array<ArrayBuffer>) => void }).method_1684(field_6226);
    field_6228.field_2236.method_1909();
};

// 783 obf: bootstrap.gn._fge._bdr
class_110.field_2114.method_1925 = (arg0: Packet, arg1) => {
    const var1 = field_6228.field_1691.method_1702();
    const var2 = (arg0.method_498() + var1.x) * MapConstants.field_1586 + MapConstants.field_1586 / 2;
    let var3 = arg0.method_171() << MapConstants.field_1587;
    const var4 = arg0.method_499();
    const var5 = (arg0.method_498() + var1.field_1784) * MapConstants.field_1586 + MapConstants.field_1586 / 2;
    const var6 = arg0.method_498();
    const var7 = field_6228.field_1691.method_1703(var2, var5);
    if (var7 === -1) {
        return true;
    }
    var3 += var7;
    const var8 = field_6228.field_1691.method_1704();
    (
        field_6228.field_1691.method_1679() as (
            { method_742: (arg0: Float64Array) => void } | { method_1681: (arg0: Float64Array) => void }
        ) & {
            method_742: (arg0: Float64Array<ArrayBuffer>) => void;
        }
    ).method_742(field_6227);
    if (var8) {
        field_6228.field_1691.method_1705(false);
    }
    (
        field_6228.field_1691.method_1682() as {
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
    ).moveTo(var2, var5, var3, var6, var4, true, field_6227);
    if (var8) {
        (
            field_6228.field_1691.method_1712() as (
                | { method_1498: (arg0: unknown, arg1: unknown, arg2: unknown) => void }
                | { method_1681: (arg0: Float64Array) => void }
                | { method_742: (arg0: Float64Array) => void }
            ) & { method_1681: (arg0: Float64Array<ArrayBuffer>) => void }
        ).method_1681(field_6227);
        (
            field_6228.field_1691.method_1682() as {
                method_621: (
                    arg0: number,
                    arg1: number,
                    arg2: number,
                    arg3: unknown,
                    arg4: number,
                    arg5: boolean,
                    arg6: Float64Array<ArrayBuffer>
                ) => void;
            }
        ).method_621(field_6227[0], field_6227[2], field_6227[1], var6, CameraHelpers.field_1686, true, field_6227);
    }
    field_6228.field_2236.method_1909();
};

// 783 obf: bootstrap.gn._fgg._bdr
class_110.field_2115.method_1925 = (arg0: Packet, arg1) => {
    const var1 = field_6228.field_1691.method_1702();
    const var2 = arg0.method_499();
    const var3 = (arg0.method_498() + var1.x) * MapConstants.field_1586 + MapConstants.field_1586 / 2;
    const var4 = (arg0.method_500() + var1.field_1784) * MapConstants.field_1586 + MapConstants.field_1586 / 2;
    let var5 = arg0.method_509() << MapConstants.field_1587;
    const var6 = arg0.method_500();
    const var7 = field_6228.field_1691.method_1703(var3, var4);
    if (var7 === -1) {
        return true;
    }
    var5 += var7;
    const var8 = field_6228.field_1691.method_1704();
    (
        field_6228.field_1691.method_1679() as (
            { method_742: (arg0: Float64Array) => void } | { method_1681: (arg0: Float64Array) => void }
        ) & {
            method_1681: (arg0: Float64Array<ArrayBuffer>) => void;
        }
    ).method_1681(field_6227);
    if (var8) {
        field_6228.field_1691.method_1705(false);
    }
    (
        field_6228.field_1691.method_1682() as {
            method_621: (
                arg0: number,
                arg1: number,
                arg2: number,
                arg3: unknown,
                arg4: unknown,
                arg5: boolean,
                arg6: Float64Array<ArrayBuffer>
            ) => void;
        }
    ).method_621(var3, var4, var5, var6, var2, true, field_6227);
    if (var8) {
        (
            field_6228.field_1691.method_1712() as (
                | { method_1498: (arg0: unknown, arg1: unknown, arg2: unknown) => void }
                | { method_1681: (arg0: Float64Array) => void }
                | { method_742: (arg0: Float64Array) => void }
            ) & { method_742: (arg0: Float64Array<ArrayBuffer>) => void }
        ).method_742(field_6227);
        (
            field_6228.field_1691.method_1682() as {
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
        ).moveTo(field_6227[0], field_6227[2], field_6227[1], var6, CameraHelpers.field_1686, true, field_6227);
    }
    field_6228.field_2236.method_1909();
};

// 783 obf: bootstrap.gn._fhh._bdr
class_110.field_2133.method_1925 = (arg0, arg1) => {
    if (field_6228.field_1693.getGraphicsDefaults().method_1678()) {
        field_6228.field_1691.method_1706();
    } else {
        if (!(field_6228.field_1691.method_1682() as { ready: () => unknown }).ready()) {
            return;
        }
        (field_6228.field_1691.method_1682() as { method_1687: (arg0: unknown, arg1: unknown) => void }).method_1687(
            field_6228.method_1744().method_1748(),
            field_6228.field_1693.method_1746()
        );
    }
    field_6228.field_2236.method_1909();
};

// 783 obf: bootstrap.gn._fgh._bdr
class_110.field_2116.method_1925 = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_498();
    const var2 = arg0.method_507();
    const var3 = arg0.g1();
    const var4 = arg0.method_500();
    const var5 = arg0.method_500();
    const var6 = {
        field_559: var1,
        random: var5,
        field_1516: var4,
        field_1517: var3,
        position: var2
    };
    const var7 = new OldShake(var6);
    (field_6228.field_1691.method_1682() as { method_1741: (arg0: unknown) => void }).method_1741(var7);
    field_6228.field_2236.method_1909();
};

// 783 obf: bootstrap.gn._fgn._bdr
class_110.field_2119.method_1925 = (arg0, arg1): void => {
    const var1 = arg0.g4();
    field_6228.field_1691.method_1583(var1 !== -1);
    field_6228.field_2236.method_1909();
};
