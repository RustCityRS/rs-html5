import type { Camera } from '../../../game/runetek5/camera/Camera';
import type { SceneManager } from '../../../game/runetek5/scene/SceneManager';
import type { GameStateManager } from '../../GameStateManager';
import type { PositionEntity } from '../../../game/runetek5/camera/position/PositionEntity';
import { MapConstants } from '../../../constants/MapConstants';
import { CameraHelpers } from '../../../game/runetek5/camera/CameraHelpers';
import { CameraMovement } from '../../../game/runetek5/camera/CameraMovement';
import { CameraState } from '../../../game/runetek5/camera/CameraState';
import { LookatMode } from '../../../game/runetek5/camera/LookatMode';
import { PositionMode } from '../../../game/runetek5/camera/PositionMode';
import { Shake } from '../../../game/runetek5/camera/effects/Shake';
import { ShakeMode } from '../../../game/runetek5/camera/effects/ShakeMode';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';
import { quat4 } from '../../../glMatrix/quat4';
import { vec3 } from '../../../glMatrix/vec3';
import { AngleUtils_ } from '../../../math/AngleUtils';
import { IntersectionTests } from '../../../math/IntersectionTests';
import { AngleConversion } from '../../../math/conversion/AngleConversion';
import { class_28 } from '../../../unidentified/class_28';
import { class_31 } from '../../../unidentified/class_31';

// 780 obf: bootstrap.bno.m
let method_4660: (arg0: ClientScriptState, arg1: unknown) => void;
// 780 obf: bootstrap.bno.n
let method_4661: (arg0: ClientScriptState, arg1: unknown) => void;

// 780 obf: bootstrap.bno.b
let field_5902: {
    // 780 obf: bootstrap._cnh
    field_1689: {
        method_2644: () => Camera;
        method_2643: () =>
            | PositionEntity
            | { ready: () => unknown }
            | { method_2329: (arg0: Float32Array, arg1: Float64Array) => void }
            | { moveTo: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean, arg6: Float64Array) => void }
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
            | { method_2400: (arg0: unknown, arg1: unknown) => void }
            | { method_2402: (arg0: unknown, arg1: unknown) => void }
            | {
                  method_2404: (
                      arg0: { method_2301: unknown },
                      arg1: number,
                      arg2: number,
                      arg3: { method_2301: unknown },
                      arg4: number,
                      arg5: number
                  ) => void;
              }
            | { method_2393: () => void }
            | { method_2394: () => void }
            | { method_2396: () => void }
            | { method_2395: () => void }
            | { method_2359: (arg0: number, arg1: number) => void }
            | { method_2390: (arg0: unknown, arg1: unknown) => void }
            | { method_2362: (arg0: number, arg1: number, arg2: number, arg3: number) => void }
            | { method_2360: () => unknown }
            | { method_2361: () => unknown }
            | { method_2391: () => unknown }
            | { method_2392: () => unknown };
        method_2647: (arg0: unknown) => void;
        method_1511: () => unknown;
        method_2659: (arg0: number, arg1: number) => number;
        method_2641: () => unknown;
        method_2645: (arg0: boolean) => void;
        method_2648: () => void;
        method_1319: (arg0: boolean) => void;
        method_2646: () =>
            | { method_2600: (arg0: unknown, arg1: unknown) => void }
            | { method_2601: (arg0: number, arg1: number, arg2: Float64Array, arg3: Float64Array, arg4: number) => void }
            | { method_2602: (arg0: unknown) => unknown }
            | { method_2603: (arg0: number) => unknown; field_3058: number };
        method_2642: () => Camera;
    };

    // 780 obf: bootstrap._cjq
    method_1523: () => unknown;
    // 780 obf: bootstrap._ckk
    sceneManager: typeof SceneManager;
    // 780 obf: bootstrap._bwp
    field_1459: typeof GameStateManager;
    // 780 obf: bootstrap._cku
    field_3094: { method_2631: () => { getCurrentWidth: () => number; getCurrentHeight: () => number } };
};
// 780 obf: bootstrap.bno.e
let field_5903: {
    // 780 obf: bootstrap._bzt
    getGraphicsDefaults: () => { method_3046: () => unknown };
};

// 780 obf: bootstrap.bno.f
// 780 obf: bootstrap.bno
export class Camera_ {
    private constructor() {}

    // 780 obf: bootstrap.bno._bi
    static method_7(
        arg0: {
            // 780 obf: bootstrap._cnh
            field_1689: {
                method_2644: () => Camera;
                method_2643: () =>
                    | PositionEntity
                    | { ready: () => unknown }
                    | { method_2329: (arg0: Float32Array, arg1: Float64Array) => void }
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
                    | { method_2400: (arg0: unknown, arg1: unknown) => void }
                    | { method_2402: (arg0: unknown, arg1: unknown) => void }
                    | {
                          method_2404: (
                              arg0: { method_2301: unknown },
                              arg1: number,
                              arg2: number,
                              arg3: { method_2301: unknown },
                              arg4: number,
                              arg5: number
                          ) => void;
                      }
                    | { method_2393: () => void }
                    | { method_2394: () => void }
                    | { method_2396: () => void }
                    | { method_2395: () => void }
                    | { method_2359: (arg0: number, arg1: number) => void }
                    | { method_2390: (arg0: unknown, arg1: unknown) => void }
                    | { method_2362: (arg0: number, arg1: number, arg2: number, arg3: number) => void }
                    | { method_2360: () => unknown }
                    | { method_2361: () => unknown }
                    | { method_2391: () => unknown }
                    | { method_2392: () => unknown };
                method_2647: (arg0: unknown) => void;
                method_1511: () => unknown;
                method_2659: (arg0: number, arg1: number) => number;
                method_2641: () => unknown;
                method_2645: (arg0: boolean) => void;
                method_2648: () => void;
                method_1319: (arg0: boolean) => void;
                method_2646: () =>
                    | { method_2600: (arg0: unknown, arg1: unknown) => void }
                    | { method_2601: (arg0: number, arg1: number, arg2: Float64Array, arg3: Float64Array, arg4: number) => void }
                    | { method_2602: (arg0: unknown) => unknown }
                    | { method_2603: (arg0: number) => unknown; field_3058: number };
                method_2642: () => Camera;
            };

            // 780 obf: bootstrap._cjq
            method_1523: () => unknown;
            // 780 obf: bootstrap._ckk
            sceneManager: typeof SceneManager;
            // 780 obf: bootstrap._bwp
            field_1459: typeof GameStateManager;
            // 780 obf: bootstrap._cku
            field_3094: { method_2631: () => { getCurrentWidth: () => number; getCurrentHeight: () => number } };
        },
        arg1: {
            // 780 obf: bootstrap._bzt
            getGraphicsDefaults: () => { method_3046: () => unknown };
        }
    ): void {
        field_5902 = arg0;
        field_5903 = arg1;
    }
}
// 780 obf: bootstrap.bno.g
const field_5905 = new Float64Array(3);
// 780 obf: bootstrap.bno.j
const field_5906 = new Float64Array(3);
// 780 obf: bootstrap.bno.i
const field_5907 = new Float64Array(3);
// 780 obf: bootstrap.bno.h
const field_5908 = new Float64Array(3);
// 780 obf: bootstrap.bno.d
const field_5909 = quat4.create();
// 780 obf: bootstrap.bno.c
const field_5910 = [1, 0, 0];
// 780 obf: bootstrap.bno.a
const field_5911 = [0, 1, 0];
// 780 obf: bootstrap.bno.o
const field_5912 = [0, 0, 1];
// 780 obf: bootstrap.bno.k
const field_5913 = 1e3;

// 780 obf: bootstrap.bfm._rwt._bce
ClientScriptOpCode._cam_modeisfollowplayer.execute = (arg0: ClientScriptState): void => {
    arg0.field_1998[arg0.field_1999++] = field_5902.field_1689.method_2644().method_2339() === CameraState.field_2920 ? 1 : 0;
};

// 780 obf: bootstrap.bfm._qsv._bce
ClientScriptOpCode._cam_forceangle.execute = (arg0: ClientScriptState) => {
    if (!field_5902.method_1523()) {
        return true;
    }
    const var1 = field_5902.field_1689.method_2643();
    if (!(var1 as typeof var1 & { ready: () => unknown }).ready()) {
        return true;
    }
    arg0.field_1999 -= 2;
    let var2 = arg0.field_1998[arg0.field_1999 + 1];
    let var3 = arg0.field_1998[arg0.field_1999];
    if ((var1 as typeof var1 & { method_2324: () => unknown }).method_2324()) {
        var3 = Math.min(CameraHelpers.field_2860, Math.max(CameraHelpers.field_2859, var3));
        var2 %= AngleUtils_.field_1456;
        if (var2 < 0) {
            var2 += AngleUtils_.field_1456;
        }
    }
    CameraHelpers.method_2263(var3, var2, 0, field_5909);
    (var1 as typeof var1 & { method_2330: (arg0: Float32Array<ArrayBuffer>, arg1: number, arg2: number) => void }).method_2330(
        field_5909,
        var3,
        var2
    );
};

// 780 obf: bootstrap.bfm._qtc._bce
ClientScriptOpCode._cam_setfollowheight.execute = (arg0: ClientScriptState): void => {
    --arg0.field_1999;
};

// 780 obf: bootstrap.bfm._rwc._bce
ClientScriptOpCode._cam_getfollowheight.execute = (arg0: ClientScriptState): void => {
    arg0.field_1998[arg0.field_1999++] = 0;
};

// 780 obf: bootstrap.bfm._rvz._bce
ClientScriptOpCode._cam_getangle_xa.execute = (arg0: ClientScriptState) => {
    if (!field_5902.method_1523() || !(field_5902.field_1689.method_2643() as { ready: () => unknown }).ready()) {
        return true;
    }
    (
        field_5902.field_1689.method_2643() as { method_2329: (arg0: Float32Array<ArrayBuffer>, arg1: Float64Array<ArrayBuffer>) => void }
    ).method_2329(field_5909, field_5905);
    arg0.field_1998[arg0.field_1999++] = field_5905[0];
};

// 780 obf: bootstrap.bfm._rwa._bce
ClientScriptOpCode._cam_getangle_ya.execute = (arg0: ClientScriptState) => {
    if (!field_5902.method_1523() || !(field_5902.field_1689.method_2643() as { ready: () => unknown }).ready()) {
        return true;
    }
    (
        field_5902.field_1689.method_2643() as { method_2329: (arg0: Float32Array<ArrayBuffer>, arg1: Float64Array<ArrayBuffer>) => void }
    ).method_2329(field_5909, field_5905);
    arg0.field_1998[arg0.field_1999++] = field_5905[1];
};

// 780 obf: bootstrap.bfm._qst._bce
ClientScriptOpCode._cam_reset.execute = (arg0?: ClientScriptState): void => {
    field_5902.field_1689.method_2647(field_5903.getGraphicsDefaults().method_3046());
};

// 780 obf: bootstrap.bfm._rwr._bce
ClientScriptOpCode._cam2_legacycam_ready.execute = (arg0: ClientScriptState): void => {
    arg0.field_1998[arg0.field_1999++] = (field_5902.field_1689.method_2643() as { ready: () => unknown }).ready() ? 1 : 0;
};

// 780 obf: bootstrap.bfm._qsp._bce
ClientScriptOpCode._cam_moveto.execute = (arg0: ClientScriptState) => {
    if (!field_5902.method_1523() || !(field_5902.field_1689.method_2643() as { ready: () => unknown }).ready()) {
        return true;
    }
    arg0.field_1999 -= 4;
    const var1 = arg0.field_1998[arg0.field_1999];
    let var2 = arg0.field_1998[arg0.field_1999 + 1] << MapConstants.field_938;
    const var3 = arg0.field_1998[arg0.field_1999 + 2];
    const var4 = arg0.field_1998[arg0.field_1999 + 3];
    const var5 = field_5902.field_1689.method_1511();
    const var6 = ((var1 >> 14) & 16383) * MapConstants.field_937 + MapConstants.field_937 / 2;
    const var7 = (var1 & 16383) * MapConstants.field_937 + MapConstants.field_937 / 2;
    const var8 = field_5902.field_1689.method_2659(var6, var7);
    if (var8 === -1) {
        arg0.field_1999 += 4;
        return true;
    }
    var2 += var8;
    const var9 = field_5902.field_1689.method_2641();
    field_5902.field_1689.method_2644().method_1308(field_5905);
    if (var9) {
        field_5902.field_1689.method_2645(false);
    }
    (
        field_5902.field_1689.method_2643() as {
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
    ).moveTo(var6, var7, var2, var3, var4, true, field_5905);
    if (var9) {
        field_5902.field_1689.method_2644().method_2372(field_5905);
        (
            field_5902.field_1689.method_2643() as {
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
        ).method_52(field_5905[0], field_5905[2], field_5905[1], var3, CameraHelpers.field_2868, true, field_5905);
    }
};

// 780 obf: bootstrap.bfm._qsq._bce
ClientScriptOpCode._cam_lookat.execute = (arg0: ClientScriptState) => {
    if (!field_5902.method_1523() || !(field_5902.field_1689.method_2643() as { ready: () => unknown }).ready()) {
        return true;
    }
    arg0.field_1999 -= 4;
    const var1 = arg0.field_1998[arg0.field_1999];
    let var2 = arg0.field_1998[arg0.field_1999 + 1] << MapConstants.field_938;
    const var3 = arg0.field_1998[arg0.field_1999 + 2];
    const var4 = arg0.field_1998[arg0.field_1999 + 3];
    const var5 = field_5902.field_1689.method_1511();
    const var6 = ((var1 >> 14) & 16383) * MapConstants.field_937 + MapConstants.field_937 / 2;
    const var7 = (var1 & 16383) * MapConstants.field_937 + MapConstants.field_937 / 2;
    const var8 = field_5902.field_1689.method_2659(var6, var7);
    if (var8 === -1) {
        arg0.field_1999 += 4;
        return true;
    }
    var2 += var8;
    const var9 = field_5902.field_1689.method_2641();
    field_5902.field_1689.method_2644().method_2372(field_5905);
    if (var9) {
        field_5902.field_1689.method_2645(false);
    }
    (
        field_5902.field_1689.method_2643() as {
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
    ).method_52(var6, var7, var2, var3, var4, true, field_5905);
    if (var9) {
        field_5902.field_1689.method_2644().method_1308(field_5905);
        (
            field_5902.field_1689.method_2643() as {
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
        ).moveTo(field_5905[0], field_5905[2], field_5905[1], var3, CameraHelpers.field_2868, true, field_5905);
    }
};

// 780 obf: bootstrap.bfm._qte._bce
ClientScriptOpCode._cam_followcoord.execute = (arg0: ClientScriptState) => {
    if (!field_5902.method_1523() || !(field_5902.field_1689.method_2643() as { ready: () => unknown }).ready()) {
        return true;
    }
    const var1 = arg0.field_1998[--arg0.field_1999];
    const var2 = ((var1 >> 14) & 16383) * MapConstants.field_937 + MapConstants.field_937 / 2;
    const var3 = (var1 & 16383) * MapConstants.field_937 + MapConstants.field_937 / 2;
    const var4 = field_5902.field_1689.method_2659(var2, var3);
    if (var4 === -1) {
        arg0.field_1999++;
        return true;
    }
    const var5 = CameraHelpers.method_2265(var2, var3, var4, field_5902.sceneManager.method_1518());
    if (field_5903.getGraphicsDefaults().method_3046()) {
        field_5902.field_1689.method_2645(false);
    }
    (field_5902.field_1689.method_2643() as { method_2400: (arg0: unknown, arg1: unknown) => void }).method_2400(
        var5,
        field_5902.field_1459.method_1480()
    );
};

// 780 obf: bootstrap.bfm._rhr._bce
ClientScriptOpCode._movecoord.execute = (arg0: ClientScriptState): void => {
    arg0.field_1999 -= 4;
    let var1 = arg0.field_1998[arg0.field_1999];
    const var2 = arg0.field_1998[arg0.field_1999 + 1];
    const var3 = arg0.field_1998[arg0.field_1999 + 2];
    const var4 = arg0.field_1998[arg0.field_1999 + 3];
    var1 += var2 << 14;
    var1 += var3 << 28;
    var1 += var4;
    arg0.field_1998[arg0.field_1999++] = var1;
};

// 780 obf: bootstrap.bfm._qtf._bce
ClientScriptOpCode._cam_smoothreset.execute = (arg0?: ClientScriptState) => {
    if (field_5903.getGraphicsDefaults().method_3046()) {
        field_5902.field_1689.method_2648();
    } else {
        if (!field_5902.method_1523() || !(field_5902.field_1689.method_2643() as { ready: () => unknown }).ready()) {
            return true;
        }
        const var1 = field_5902.method_1523();
        if (var1 !== undefined) {
            (field_5902.field_1689.method_2643() as { method_2402: (arg0: unknown, arg1: unknown) => void }).method_2402(
                (var1 as typeof var1 & { method_1481: () => unknown }).method_1481(),
                field_5902.field_1459.method_1480()
            );
        }
    }
};

// 780 obf: bootstrap.bfm._qtg._bce
ClientScriptOpCode._cam_removeroof.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_1998[--arg0.field_1999];
    field_5902.field_1689.method_1319(var1 !== -1);
};

// 780 obf: bootstrap.bfm._qru._bce
ClientScriptOpCode._spline_new.execute = (arg0: ClientScriptState): void => {
    arg0.field_1999 -= 2;
    const var1 = arg0.field_1998[arg0.field_1999];
    const var2 = arg0.field_1998[arg0.field_1999 + 1];
    (
        field_5902.field_1689.method_2646() as (
            | { method_2600: (arg0: unknown, arg1: unknown) => void }
            | { method_2601: (arg0: number, arg1: number, arg2: Float64Array, arg3: Float64Array, arg4: number) => void }
            | { method_2602: (arg0: unknown) => unknown }
            | { method_2603: (arg0: number) => unknown; field_3058: number }
        ) & { method_2600: (arg0: number, arg1: number) => void }
    ).method_2600(var1, var2);
};

// 780 obf: bootstrap.bfm._qrv._bce
ClientScriptOpCode._spline_addpoint.execute = (arg0: ClientScriptState): void => {
    arg0.field_1999 -= 7;
    const var1 = arg0.field_1998[arg0.field_1999];
    const var2 = arg0.field_1998[arg0.field_1999 + 1];
    const var3 = arg0.field_1998[arg0.field_1999 + 2];
    const var4 = arg0.field_1998[arg0.field_1999 + 3];
    const var5 = arg0.field_1998[arg0.field_1999 + 4];
    const var6 = arg0.field_1998[arg0.field_1999 + 5];
    const var7 = AngleConversion.method_1821(arg0.field_1998[arg0.field_1999 + 6]);
    field_5905[0] = ((var3 >> 14) & (16383 + 0.5)) * MapConstants.field_937;
    field_5905[1] = var4 << MapConstants.field_938;
    field_5905[2] = (var3 & (16383 + 0.5)) * MapConstants.field_937;
    field_5906[0] = ((var5 >> 14) & (16383 + 0.5)) * MapConstants.field_937;
    field_5906[1] = var6 << MapConstants.field_938;
    field_5906[2] = (var5 & (16383 + 0.5)) * MapConstants.field_937;
    (
        field_5902.field_1689.method_2646() as (
            | { method_2600: (arg0: unknown, arg1: unknown) => void }
            | { method_2601: (arg0: number, arg1: number, arg2: Float64Array, arg3: Float64Array, arg4: number) => void }
            | { method_2602: (arg0: unknown) => unknown }
            | { method_2603: (arg0: number) => unknown; field_3058: number }
        ) & {
            method_2601: (
                arg0: number,
                arg1: number,
                arg2: Float64Array<ArrayBuffer>,
                arg3: Float64Array<ArrayBuffer>,
                arg4: number
            ) => void;
        }
    ).method_2601(var1, var2, field_5905, field_5906, var7);
};

// 780 obf: bootstrap.bfm._rvl._bce
ClientScriptOpCode._spline_length.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_1998[--arg0.field_1999];
    const var2 = (
        field_5902.field_1689.method_2646() as (
            | { method_2600: (arg0: unknown, arg1: unknown) => void }
            | { method_2601: (arg0: number, arg1: number, arg2: Float64Array, arg3: Float64Array, arg4: number) => void }
            | { method_2602: (arg0: unknown) => unknown }
            | { method_2603: (arg0: number) => unknown; field_3058: number }
        ) & { method_2602: (arg0: number) => number }
    ).method_2602(var1);
    arg0.field_1998[arg0.field_1999++] = var2;
};

// 780 obf: bootstrap.bfm._qsr._bce
ClientScriptOpCode._cam_movealong.execute = (arg0: ClientScriptState) => {
    if (!field_5902.method_1523() || !(field_5902.field_1689.method_2643() as { ready: () => unknown }).ready()) {
        return true;
    }
    arg0.field_1999 -= 6;
    const var1 = field_5902.field_1689.method_2646();
    const var2 = arg0.field_1998[arg0.field_1999];
    let var3 = (var1 as typeof var1 & { method_2603: (arg0: number) => unknown }).method_2603(var2);
    if (var3 === undefined) {
        throw new Error('1471 ');
    }
    const var4 = arg0.field_1998[arg0.field_1999 + 1];
    var3 = (var3 as typeof var3 & { method_2301: (arg0: number, arg1: number) => unknown }).method_2301(var4, var4 + 1);
    const var5 = arg0.field_1998[arg0.field_1999 + 2];
    const var6 = arg0.field_1998[arg0.field_1999 + 3];
    const var7 = var5 / (var1 as typeof var1 & { field_3058: number }).field_3058;
    const var8 = var6 / (var1 as typeof var1 & { field_3058: number }).field_3058;
    const var9 = arg0.field_1998[arg0.field_1999 + 4];
    let var10 = (var1 as typeof var1 & { method_2603: (arg0: number) => unknown }).method_2603(var9);
    if (var10 === undefined) {
        throw new Error('1472 ');
    }
    const var11 = arg0.field_1998[arg0.field_1999 + 5];
    var10 = (var10 as typeof var10 & { method_2301: (arg0: number, arg1: number) => unknown }).method_2301(var11, var11 + 1);
    const var12 = var5 / (var1 as typeof var1 & { field_3058: number }).field_3058;
    const var13 = var6 / (var1 as typeof var1 & { field_3058: number }).field_3058;
    if (field_5903.getGraphicsDefaults().method_3046()) {
        field_5902.field_1689.method_2645(false);
    }
    (
        field_5902.field_1689.method_2643() as {
            method_2404: (arg0: unknown, arg1: number, arg2: number, arg3: unknown, arg4: number, arg5: number) => void;
        }
    ).method_2404(var3, var7, var8, var10, var12, var13);
};

// 780 obf: bootstrap.bfm._qsx._bce
ClientScriptOpCode._cam_inc_x.execute = (arg0?: ClientScriptState) => {
    if (!field_5902.method_1523() || !(field_5902.field_1689.method_2643() as { ready: () => unknown }).ready()) {
        return true;
    }
    (field_5902.field_1689.method_2643() as { method_2393: () => void }).method_2393();
};

// 780 obf: bootstrap.bfm._qsy._bce
ClientScriptOpCode._cam_dec_x.execute = (arg0?: ClientScriptState) => {
    if (!field_5902.method_1523() || !(field_5902.field_1689.method_2643() as { ready: () => unknown }).ready()) {
        return true;
    }
    (field_5902.field_1689.method_2643() as { method_2394: () => void }).method_2394();
};

// 780 obf: bootstrap.bfm._qta._bce
ClientScriptOpCode._cam_inc_y.execute = (arg0?: ClientScriptState) => {
    if (!field_5902.method_1523() || !(field_5902.field_1689.method_2643() as { ready: () => unknown }).ready()) {
        return true;
    }
    (field_5902.field_1689.method_2643() as { method_2396: () => void }).method_2396();
};

// 780 obf: bootstrap.bfm._qtb._bce
ClientScriptOpCode._cam_dec_y.execute = (arg0?: ClientScriptState) => {
    if (!field_5902.method_1523() || !(field_5902.field_1689.method_2643() as { ready: () => unknown }).ready()) {
        return true;
    }
    (field_5902.field_1689.method_2643() as { method_2395: () => void }).method_2395();
};

// 780 obf: bootstrap.bfm._qye._bce
ClientScriptOpCode._viewport_setfov.execute = (arg0: ClientScriptState): void => {
    arg0.field_1999 -= 2;
    let var1 = arg0.field_1998[arg0.field_1999];
    let var2 = arg0.field_1998[arg0.field_1999 + 1];
    var1 = (CameraHelpers.field_2865 * 256) / var1;
    var2 = (CameraHelpers.field_2865 * 256) / var2;
    (field_5902.field_1689.method_2643() as { method_2359: (arg0: number, arg1: number) => void }).method_2359(var1, var2);
    field_5902.field_1689.method_2642().method_2359(var1, var2);
};

// 780 obf: bootstrap.bfm._qyg._bce
ClientScriptOpCode._viewport_setzoom.execute = (arg0: ClientScriptState): void => {
    arg0.field_1999 -= 2;
    (field_5902.field_1689.method_2643() as { method_2390: (arg0: number, arg1: number) => void }).method_2390(
        arg0.field_1998[arg0.field_1999],
        arg0.field_1998[arg0.field_1999 + 1]
    );
};

// 780 obf: bootstrap.bfm._qyi._bce
ClientScriptOpCode._viewport_clampfov.execute = (arg0: ClientScriptState): void => {
    arg0.field_1999 -= 4;
    let var1 = arg0.field_1998[arg0.field_1999];
    if (var1 <= 0) {
        var1 = 0;
    } else {
        var1 = (CameraHelpers.field_2865 * 256) / var1;
    }
    let var2 = arg0.field_1998[arg0.field_1999 + 1];
    if (var2 <= 0) {
        var2 = 0;
    } else {
        var2 = (CameraHelpers.field_2865 * 256) / var2;
    }
    let var3 = arg0.field_1998[arg0.field_1999 + 2];
    if (var3 <= 0) {
        var3 = 0;
    } else {
        var3 = (CameraHelpers.field_2866 * 256 * CameraHelpers.field_2864) / var3;
    }
    let var4 = arg0.field_1998[arg0.field_1999 + 3];
    if (var4 <= 0) {
        var4 = 0;
    } else {
        var4 = (CameraHelpers.field_2866 * 256 * CameraHelpers.field_2864) / var4;
    }
    (field_5902.field_1689.method_2643() as { method_2362: (arg0: number, arg1: number, arg2: number, arg3: number) => void }).method_2362(
        var1,
        var2,
        var3,
        var4
    );
    field_5902.field_1689.method_2642().method_2362(var1, var2, var3, var4);
};

// 780 obf: bootstrap.bfm._sal._bce
ClientScriptOpCode._viewport_geteffectivesize.execute = (arg0: ClientScriptState): void => {
    const var1 = field_5902.field_3094.method_2631();
    if (var1 !== undefined) {
        arg0.field_1998[arg0.field_1999++] = var1.getCurrentWidth();
        arg0.field_1998[arg0.field_1999++] = var1.getCurrentHeight();
    } else {
        arg0.field_1998[arg0.field_1999++] = -1;
        arg0.field_1998[arg0.field_1999++] = -1;
    }
};

// 780 obf: bootstrap.bfm._sao._bce
ClientScriptOpCode._viewport_getfov.execute = (arg0: ClientScriptState): void => {
    arg0.field_1998[arg0.field_1999++] = (field_5902.field_1689.method_2643() as { method_2360: () => number }).method_2360();
    arg0.field_1998[arg0.field_1999++] = (field_5902.field_1689.method_2643() as { method_2361: () => number }).method_2361();
};

// 780 obf: bootstrap.bfm._sam._bce
ClientScriptOpCode._viewport_getzoom.execute = (arg0: ClientScriptState): void => {
    arg0.field_1998[arg0.field_1999++] = (field_5902.field_1689.method_2643() as { method_2391: () => number }).method_2391();
    arg0.field_1998[arg0.field_1999++] = (field_5902.field_1689.method_2643() as { method_2392: () => number }).method_2392();
};

// 780 obf: bootstrap.bfm._rwq._bce
ClientScriptOpCode._cam2_isenabled.execute = (arg0: ClientScriptState): void => {
    arg0.field_1998[arg0.field_1999++] = field_5902.field_1689.method_2644().method_2339() === CameraState.field_2925 ? 1 : 0;
};

// 780 obf: bootstrap.bfm._quz._bce
ClientScriptOpCode._cam2_enable.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_1998[--arg0.field_1999] === 1;
    field_5902.field_1689.method_2645(var1);
};

// 780 obf: bootstrap.bfm._qth._bce
ClientScriptOpCode._cam2_setlookatmode.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_1998[--arg0.field_1999];
    field_5902.field_1689.method_2642().method_2345(var1, false);
};

// 780 obf: bootstrap.bfm._qtj._bce
ClientScriptOpCode._cam2_setpositionmode.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_1998[--arg0.field_1999];
    field_5902.field_1689.method_2642().method_2347(var1, false);
};

// 780 obf: bootstrap.bfm._qtk._bce
ClientScriptOpCode._cam2_setlookatacceleration.execute = (arg0: ClientScriptState): void => {
    arg0.field_1999 -= 2;
    let var1 = arg0.field_1998[arg0.field_1999];
    const var2 = arg0.field_1998[arg0.field_1999 + 1];
    if (var1 === -1) {
        var1 = CameraMovement.field_2876;
    }
    field_5905[0] = var1;
    field_5905[1] = var1;
    field_5905[2] = var1;
    field_5902.field_1689.method_2642().method_2377(field_5905);
    field_5902.field_1689.method_2642().method_2375(var2 / field_5913);
};

// 780 obf: bootstrap.bfm._qtm._bce
ClientScriptOpCode._cam2_setpositionacceleration.execute = (arg0: ClientScriptState): void => {
    arg0.field_1999 -= 2;
    let var1 = arg0.field_1998[arg0.field_1999];
    const var2 = arg0.field_1998[arg0.field_1999 + 1];
    if (var1 === -1) {
        var1 = CameraMovement.field_2876;
    }
    field_5905[0] = var1;
    field_5905[1] = var1;
    field_5905[2] = var1;
    field_5902.field_1689.method_2642().method_2378(field_5905);
    field_5902.field_1689.method_2642().method_2376(var2 / field_5913);
};

// 780 obf: bootstrap.bfm._qtn._bce
ClientScriptOpCode._cam2_setlookatmaxspeed.execute = (arg0: ClientScriptState): void => {
    arg0.field_1999 -= 2;
    const var1 = arg0.field_1998[arg0.field_1999];
    field_5905[0] = var1;
    field_5905[1] = var1;
    field_5905[2] = var1;
    field_5902.field_1689.method_2642().method_2379(field_5905);
};

// 780 obf: bootstrap.bfm._qto._bce
ClientScriptOpCode._cam2_setpositionmaxspeed.execute = (arg0: ClientScriptState): void => {
    arg0.field_1999 -= 2;
    const var1 = arg0.field_1998[arg0.field_1999];
    field_5905[0] = var1;
    field_5905[1] = var1;
    field_5905[2] = var1;
    field_5902.field_1689.method_2642().method_2380(field_5905);
};

// 780 obf: bootstrap.bfm._qtr._bce
ClientScriptOpCode._cam2_setlookatpoint_point.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2000[--arg0.field_2001];
    if (field_5902.field_1689.method_2642().method_2344() === LookatMode.field_2926) {
        field_5902.field_1689.method_2642().method_2384(var1);
    }
};

// 780 obf: bootstrap.bfm._qtq._bce
ClientScriptOpCode._cam2_setfieldofview.execute = (arg0: ClientScriptState): void => {
    arg0.field_1999 -= 2;
    let var1 = 2 * arg0.field_1998[arg0.field_1999];
    let var2 = 2 * arg0.field_1998[arg0.field_1999 + 1];
    var1 = AngleConversion.method_1821(var1);
    var2 = AngleConversion.method_1821(var2);
    if (var1 < 0) {
        var1 += 2 * Math.PI;
    }
    if (var2 < 0) {
        var2 += 2 * Math.PI;
    }
    field_5902.field_1689.method_2642().method_2364(var2, var1);
};

// 780 obf: bootstrap.bfm._qtt._bce
ClientScriptOpCode._cam2_setpositionpoint_point.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2000[--arg0.field_2001];
    if (field_5902.field_1689.method_2642().method_2346() === PositionMode.field_2926) {
        field_5902.field_1689.method_2642().method_2385(var1);
    }
};

// 780 obf: bootstrap.bfm._que._bce
ClientScriptOpCode._cam2_setlookatspline_spline.execute = (arg0?: ClientScriptState): void => {
    if (field_5902.field_1689.method_2642().method_2344() === LookatMode.field_2927) {
    }
};

// 780 obf: bootstrap.bfm._qud._bce
ClientScriptOpCode._cam2_setpositionspline_spline.execute = (arg0?: ClientScriptState): void => {
    if (field_5902.field_1689.method_2642().method_2346() === PositionMode.field_2927) {
    }
};

// 780 obf: bootstrap.bfm._rwl._bce
ClientScriptOpCode._cam2_getpositionentity_lookatangleoffsets.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_1998[--arg0.field_1999];
    if (field_5902.field_1689.method_2642().method_2344() === LookatMode.field_2321 && field_5902.field_1689.method_2642().method_2346() === PositionMode.field_2321) {
        const var2 = field_5905;
        field_5902.field_1689.method_2642().method_2369(var2);
        const var3 = (vec3.set as ((arg0: typeof var2, arg1: typeof field_5906) => unknown[]) & typeof vec3.set)(var2, field_5906);
        (var3[1] as number) += var1;
        const var4 = field_5907;
        field_5902.field_1689.method_2642().method_2372(var4);
        const var5 = field_5908;
        (vec3.method_23 as ((arg0: typeof var4, arg1: typeof var3, arg2: typeof var5) => number[]) & typeof vec3.method_23)(
            var4,
            var3,
            var5
        );
        (vec3.normalize as ((arg0: typeof var5) => number[]) & typeof vec3.normalize)(var5);
        field_5902.field_1689.method_2642().method_2371(field_5906);
        const var6 = (vec3.length as ((arg0: typeof field_5906) => unknown) & typeof vec3.length)(field_5906);
        const var7 = (
            IntersectionTests.method_3212 as ((
                arg0: typeof var4,
                arg1: typeof var5,
                arg2: typeof var2,
                arg3: typeof var6
            ) => Float32Array<ArrayBufferLike>[] | undefined) &
                typeof IntersectionTests.method_3212
        )(var4, var5, var2, var6);
        let var8: ReturnType<NonNullable<typeof vec3.set>> | undefined = undefined;
        if (var7 === undefined) {
            throw new Error('1473 ');
        } else if ((var7 as typeof var7 & { field_3539: unknown }).field_3539 === undefined) {
            var8 = (vec3.set as ((arg0: unknown[], arg1: typeof field_5908) => unknown[]) & typeof vec3.set)(
                (var7 as typeof var7 & { field_3538: unknown[] }).field_3538,
                field_5908
            );
        } else if (vec3.length((vec3.method_23 as ((arg0: typeof var4, arg1: number[], arg2: typeof field_5908) => number[]) & typeof vec3.method_23)(var4, (var7 as typeof var7 & { field_3538: number[] }).field_3538, field_5908)) < vec3.length((vec3.method_23 as ((arg0: typeof var4, arg1: number[], arg2: typeof field_5908) => number[]) & typeof vec3.method_23)(var4, (var7 as typeof var7 & { field_3539: number[] }).field_3539, field_5908))) {
            var8 = (vec3.set as ((arg0: unknown[], arg1: typeof field_5908) => unknown[]) & typeof vec3.set)(
                (var7 as typeof var7 & { field_3539: unknown[] }).field_3539,
                field_5908
            );
        } else {
            var8 = (vec3.set as ((arg0: unknown[], arg1: typeof field_5908) => unknown[]) & typeof vec3.set)(
                (var7 as typeof var7 & { field_3538: unknown[] }).field_3538,
                field_5908
            );
        }

        const var9 = Math.atan2(var2[0] - (var8[0] as number), var2[2] - (var8[2] as number));
        arg0.field_1998[arg0.field_1999++] = 0;
        arg0.field_1998[arg0.field_1999++] = AngleConversion.method_1823(-var9);
    } else {
        throw new Error('1474 ');
    }
};

// 780 obf: bootstrap.bfm._rwm._bce
ClientScriptOpCode._cam2_getpositionentity_lookatangle.execute = (arg0: ClientScriptState): void => {
    if (field_5902.field_1689.method_2642().method_2344() === LookatMode.field_2321 && field_5902.field_1689.method_2642().method_2346() === PositionMode.field_2321) {
        const var1 = field_5905;
        field_5902.field_1689.method_2642().method_2369(var1);
        const var2 = field_5906;
        field_5902.field_1689.method_2642().method_2373(field_5906);
        (vec3.method_23 as ((arg0: typeof var1, arg1: typeof var2, arg2: typeof field_5907) => number[]) & typeof vec3.method_23)(
            var1,
            var2,
            field_5907
        );
        const var3 = Math.atan2(field_5907[0], field_5907[2]);
        arg0.field_1998[arg0.field_1999++] = AngleConversion.method_1823(-var3);
    } else {
        throw new Error('1475 ');
    }
};

// 780 obf: bootstrap.bfm._rwo._bce
ClientScriptOpCode._cam2_getpositionentity_lookatdistance.execute = (arg0: ClientScriptState): void => {
    if (field_5902.field_1689.method_2642().method_2344() === LookatMode.field_2321 && field_5902.field_1689.method_2642().method_2346() === PositionMode.field_2321) {
        const var1 = field_5905;
        field_5902.field_1689.method_2642().method_2369(field_5905);
        const var2 = field_5906;
        field_5902.field_1689.method_2642().method_2373(field_5906);
        (vec3.method_23 as ((arg0: typeof var1, arg1: typeof var2, arg2: typeof field_5907) => number[]) & typeof vec3.method_23)(
            var1,
            var2,
            field_5907
        );
        arg0.field_1998[arg0.field_1999++] = (vec3.length as ((arg0: typeof field_5907) => number) & typeof vec3.length)(field_5907);
    } else {
        throw new Error('1476 ');
    }
};

// 780 obf: bootstrap.bfm._rwj._bce
ClientScriptOpCode._cam2_getpositionentity_angleoffsets.execute = (arg0: ClientScriptState): void => {
    if (field_5902.field_1689.method_2642().method_2346() === PositionMode.field_2321) {
        field_5902.field_1689.method_2642().method_2329(field_5909);
        quat4.method_38(field_5909, field_5912, field_5905);
        const var1 = Math.PI / 2 - Math.acos(field_5905[1]);
        const var2 = Math.atan2(field_5905[0], field_5905[2]);
        const var3 = AngleConversion.method_1823(var1);
        const var4 = AngleConversion.method_1823(var2);
        arg0.field_1998[arg0.field_1999++] = var3;
        arg0.field_1998[arg0.field_1999++] = var4;
    } else {
        throw new Error('1477 ');
    }
};

// 780 obf: bootstrap.bfm._qtz._bce
ClientScriptOpCode.field_1905.execute = (arg0: ClientScriptState): void => {
    if (field_5902.field_1689.method_2642().method_2346() !== PositionMode.field_2321) {
        throw new Error('1478 ');
    }
    const var1 = field_5902.method_1523();
    if (var1 !== undefined) {
        method_4660(arg0, (var1 as typeof var1 & { method_1481: () => unknown }).method_1481());
    } else {
        throw new Error('1479 ');
    }
};

// 780 obf: bootstrap.bfm._qua._bce
ClientScriptOpCode._cam2_setpositionentity_npc.execute = (
    arg0: ClientScriptState & {
        // 780 obf: bootstrap._sk
        field_3540: unknown;
    }
): void => {
    if (field_5902.field_1689.method_2642().method_2346() !== PositionMode.field_2321) {
        throw new Error('1480 ');
    }
    method_4660(arg0, arg0.field_3540);
};

// 780 obf: bootstrap.bno.m
method_4660 = (arg0: ClientScriptState, arg1: unknown): void => {
    arg0.field_1999 -= 7;
    const var1 = arg0.field_1998[arg0.field_1999];
    const var2 = arg0.field_1998[arg0.field_1999 + 1];
    const var3 = arg0.field_1998[arg0.field_1999 + 2];
    const var4 = arg0.field_1998[arg0.field_1999 + 3];
    const var5 = arg0.field_1998[arg0.field_1999 + 4];
    const var6 = arg0.field_1998[arg0.field_1999 + 5] === 1;
    const var7 = arg0.field_1998[arg0.field_1999 + 6];
    field_5902.field_1689.method_2642().method_2332(arg1, var1, var2, var3, var4, var5, var6, var7);
};

// 780 obf: bootstrap.bfm._qtv._bce
ClientScriptOpCode.field_1904.execute = (arg0: ClientScriptState): void => {
    if (field_5902.field_1689.method_2642().method_2346() !== PositionMode.field_2321) {
        throw new Error('1481 ');
    }
    const var1 = field_5902.method_1523();
    if (var1 !== undefined) {
        method_4661(arg0, (var1 as typeof var1 & { method_1481: () => unknown }).method_1481());
    } else {
        throw new Error('1482 ');
    }
};

// 780 obf: bootstrap.bfm._qtx._bce
ClientScriptOpCode._cam2_setlookatentity_npc.execute = (
    arg0: ClientScriptState & {
        // 780 obf: bootstrap._sk
        field_3540: unknown;
    }
): void => {
    if (field_5902.field_1689.method_2642().method_2346() !== PositionMode.field_2321) {
        throw new Error('1483 ');
    }
    method_4661(arg0, arg0.field_3540);
};

// 780 obf: bootstrap.bno.n
method_4661 = (arg0: ClientScriptState, arg1: unknown): void => {
    arg0.field_1999 -= 4;
    const var1 = arg0.field_1998[arg0.field_1999];
    const var2 = arg0.field_1998[arg0.field_1999 + 1];
    const var3 = arg0.field_1998[arg0.field_1999 + 2];
    const var4 = arg0.field_1998[arg0.field_1999 + 3] === 1;
    field_5902.field_1689.method_2642().method_2316(arg1, var1, var2, var3, var4);
};

// 780 obf: bootstrap.bfm._qur._bce
ClientScriptOpCode._cam2_setlinearmovementmode.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_1998[--arg0.field_1999];
    if (CameraMovement.method_2280(var1)) {
        field_5902.field_1689.method_2642().method_2355(var1);
    }
};

// 780 obf: bootstrap.bfm._quu._bce
ClientScriptOpCode._cam2_setlookatangularinterpolation.execute = (arg0: ClientScriptState): void => {
    field_5902.field_1689.method_2642().method_2375(arg0.field_1998[--arg0.field_1999] / 1e3);
};

// 780 obf: bootstrap.bfm._quv._bce
ClientScriptOpCode._cam2_setpositionangularinterpolation.execute = (arg0: ClientScriptState): void => {
    field_5902.field_1689.method_2642().method_2376(arg0.field_1998[--arg0.field_1999] / 1e3);
};

// 780 obf: bootstrap.bfm._qus._bce
ClientScriptOpCode._cam2_setspringproperties.execute = (arg0: ClientScriptState): void => {
    arg0.field_1999 -= 4;
    const var1 = arg0.field_1998[arg0.field_1999];
    const var2 = arg0.field_1998[arg0.field_1999 + 1];
    const var3 = arg0.field_1998[arg0.field_1999 + 2];
    const var4 = arg0.field_1998[arg0.field_1999 + 3] / 1e3;
    field_5902.field_1689.method_2642().method_2381([var1, var2, var3], var4);
};

// 780 obf: bootstrap.bfm._qux._bce
ClientScriptOpCode._cam2_setlookatspringproperties.execute = (arg0: ClientScriptState): void => {
    arg0.field_1999 -= 4;
    const var1 = arg0.field_1998[arg0.field_1999];
    const var2 = arg0.field_1998[arg0.field_1999 + 1];
    const var3 = arg0.field_1998[arg0.field_1999 + 2];
    const var4 = arg0.field_1998[arg0.field_1999 + 3] / 1e3;
    field_5902.field_1689.method_2642().method_2382([var1, var2, var3], var4);
};

// 780 obf: bootstrap.bfm._quy._bce
ClientScriptOpCode._cam2_setpositionspringproperties.execute = (arg0: ClientScriptState): void => {
    arg0.field_1999 -= 4;
    const var1 = arg0.field_1998[arg0.field_1999];
    const var2 = arg0.field_1998[arg0.field_1999 + 1];
    const var3 = arg0.field_1998[arg0.field_1999 + 2];
    const var4 = arg0.field_1998[arg0.field_1999 + 3] / 1e3;
    field_5902.field_1689.method_2642().method_2383([var1, var2, var3], var4);
};

// 780 obf: bootstrap.bfm._quj._bce
ClientScriptOpCode._cam2_setlookatacceleration_axis.execute = (arg0: ClientScriptState): void => {
    arg0.field_1999 -= 4;
    const var1 = arg0.field_1998[arg0.field_1999];
    const var2 = arg0.field_1998[arg0.field_1999 + 1];
    const var3 = arg0.field_1998[arg0.field_1999 + 2];
    const var4 = arg0.field_1998[arg0.field_1999 + 3];
    const var5 = [
        var1 === -1 ? CameraMovement.field_2876 : var1,
        var2 === -1 ? CameraMovement.field_2876 : var2,
        var3 === -1 ? CameraMovement.field_2876 : var3
    ];
    field_5902.field_1689.method_2642().method_2377(var5);
    field_5902.field_1689.method_2642().method_2375(var4 / 1e3);
};

// 780 obf: bootstrap.bfm._quk._bce
ClientScriptOpCode._cam2_setpositionacceleration_axis.execute = (arg0: ClientScriptState): void => {
    arg0.field_1999 -= 4;
    const var1 = arg0.field_1998[arg0.field_1999];
    const var2 = arg0.field_1998[arg0.field_1999 + 1];
    const var3 = arg0.field_1998[arg0.field_1999 + 2];
    const var4 = arg0.field_1998[arg0.field_1999 + 3];
    const var5 = [
        var1 === -1 ? CameraMovement.field_2876 : var1,
        var2 === -1 ? CameraMovement.field_2876 : var2,
        var3 === -1 ? CameraMovement.field_2876 : var3
    ];
    field_5902.field_1689.method_2642().method_2378(var5);
    field_5902.field_1689.method_2642().method_2376(var4 / 1e3);
};

// 780 obf: bootstrap.bfm._qum._bce
ClientScriptOpCode._cam2_setlookatmaxspeed_axis.execute = (arg0: ClientScriptState): void => {
    arg0.field_1999 -= 4;
    const var1 = arg0.field_1998[arg0.field_1999];
    const var2 = arg0.field_1998[arg0.field_1999 + 1];
    const var3 = arg0.field_1998[arg0.field_1999 + 2];
    field_5902.field_1689.method_2642().method_2379([var1, var2, var3]);
};

// 780 obf: bootstrap.bfm._qun._bce
ClientScriptOpCode._cam2_setpositionmaxspeed_axis.execute = (arg0: ClientScriptState): void => {
    arg0.field_1999 -= 4;
    const var1 = arg0.field_1998[arg0.field_1999];
    const var2 = arg0.field_1998[arg0.field_1999 + 1];
    const var3 = arg0.field_1998[arg0.field_1999 + 2];
    field_5902.field_1689.method_2642().method_2380([var1, var2, var3]);
};

// 780 obf: bootstrap.bfm._rwe._bce
ClientScriptOpCode._cam2_getcontrolmode.execute = (arg0: ClientScriptState): void => {
    arg0.field_1998[arg0.field_1999++] = field_5902.field_1689.method_2642().method_2341() ? 1 : 0;
};

// 780 obf: bootstrap.bfm._rwf._bce
ClientScriptOpCode._cam2_getlookatmode.execute = (arg0: ClientScriptState): void => {
    arg0.field_1998[arg0.field_1999++] = field_5902.field_1689.method_2642().method_2344();
};

// 780 obf: bootstrap.bfm._rwh._bce
ClientScriptOpCode._cam2_getpositionmode.execute = (arg0: ClientScriptState): void => {
    arg0.field_1998[arg0.field_1999++] = field_5902.field_1689.method_2642().method_2346();
};

// 780 obf: bootstrap.bfm._quo._bce
ClientScriptOpCode._cam2_setcollisionmode.execute = (arg0: ClientScriptState): void => {
    arg0.field_1999 -= 2;
    const var1 = arg0.field_1998[arg0.field_1999] == 1;
    const var2 = arg0.field_1998[arg0.field_1999 + 1] == 1;
    field_5902.field_1689.method_2642().method_2353(var1, var2);
};

// 780 obf: bootstrap.bfm._qub._bce
ClientScriptOpCode._cam2_setfieldofviewscreen.execute = (arg0: ClientScriptState): void => {
    arg0.field_1999 -= 3;
    const var1 = arg0.field_1998[arg0.field_1999];
    const var2 = arg0.field_1998[arg0.field_1999 + 1];
    const var3 = arg0.field_1998[arg0.field_1999 + 2];
    const var4 = 4 * Math.atan(var1 / 2 / var3);
    const var5 = 4 * Math.atan(var2 / 2 / var3);
    field_5902.field_1689.method_2642().method_2364(var5, var4);
};

// 780 obf: bootstrap.bfm._quq._bce
ClientScriptOpCode._cam2_settraildistance.execute = (arg0: ClientScriptState): void => {
    arg0.field_1999 -= 2;
    const var1 = arg0.field_1998[arg0.field_1999];
    const var2 = arg0.field_1998[arg0.field_1999 + 1] / 1e3;
    field_5902.field_1689.method_2642().method_2356(var1, var2);
};

// 780 obf: bootstrap.bfm._qtp._bce
ClientScriptOpCode._cam2_setdepthplanes.execute = (arg0: ClientScriptState): void => {
    arg0.field_1999 -= 2;
    const var1 = arg0.field_1998[arg0.field_1999];
    field_5902.field_1689.method_2642().method_2366(var1);
};

// 780 obf: bootstrap.bfm._qvb._bce
ClientScriptOpCode._cam2_setsnapdistances.execute = (arg0: ClientScriptState): void => {
    arg0.field_1999 -= 3;
    field_5902.field_1689
        .method_2642()
        .method_2357(arg0.field_1998[arg0.field_1999], arg0.field_1998[arg0.field_1999 + 1], arg0.field_1998[arg0.field_1999 + 2]);
};

// 780 obf: bootstrap.bfm._qvd._bce
ClientScriptOpCode._cam2_resetsnapdistances.execute = (arg0?: ClientScriptState): void => {
    field_5902.field_1689.method_2642().method_2358();
};

// 780 obf: bootstrap.bfm._rwk._bce
ClientScriptOpCode.field_1981.execute = (arg0: ClientScriptState): void => {
    arg0.field_1999 -= 3;
    const var1 = field_5902.field_1689.method_2642();
    const var2 = arg0.field_1998[arg0.field_1999];
    let var3 = arg0.field_1998[arg0.field_1999 + 1];
    const var4 = arg0.field_1998[arg0.field_1999 + 2];
    if (var2 === ShakeMode.field_2909 || var2 === ShakeMode.field_2910 || var2 === ShakeMode.field_2911) {
        var3 = AngleConversion.method_1821(var3);
        if (var3 < 0) {
            var3 += 2 * Math.PI;
        }
    }
    const var5 = var1.method_2352();
    const var6 = (
        Shake as ((arg0: { field_47: unknown; field_559: number; field_2918: number; field_2919: number }) => Shake) & typeof Shake
    )({
        field_47: var5,
        field_559: var2,
        field_2918: var3,
        field_2919: var4
    });
    (var1 as typeof var1 & { method_2349: (arg0: unknown) => void }).method_2349(var6);
    arg0.field_1998[arg0.field_1999++] = var5;
};

// 780 obf: bootstrap.bfm._rwp._bce
ClientScriptOpCode._cam2_addeffect_ztilt.execute = (arg0: ClientScriptState): void => {
    arg0.field_1999--;
    const var1 = field_5902.field_1689.method_2642();
    const var2 = AngleConversion.method_1821(arg0.field_1998[arg0.field_1999]);
    const var3 = var1.method_2352();
    const var4 = (class_31 as ((arg0: { field_47: unknown; field_48: number }) => class_31) & typeof class_31)({
        field_47: var3,
        field_48: var2
    });
    (var1 as typeof var1 & { method_2349: (arg0: unknown) => void }).method_2349(var4);
    arg0.field_1998[arg0.field_1999++] = var3;
};

// 780 obf: bootstrap.bfm._qup._bce
ClientScriptOpCode._cam2_updateeffect_ztilt.execute = (arg0: ClientScriptState): void => {
    arg0.field_1999 -= 2;
    const var1 = field_5902.field_1689.method_2642();
    const var2 = arg0.field_1998[arg0.field_1999];
    const var3 = AngleConversion.method_1821(arg0.field_1998[arg0.field_1999 + 1]);
    const var4 = var1.method_703(var2);
    if (var4 === undefined) {
        throw new Error('1484 ');
    }
    if ((var4 as typeof var4 & { method_57: () => number }).method_57() !== class_28.field_41) {
        throw new Error('1485 ');
    }
    (var4 as typeof var4 & { method_59: (arg0: number) => void }).method_59(var3);
};

// 780 obf: bootstrap.bfm._quf._bce
ClientScriptOpCode._cam2_removeeffect.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_1998[--arg0.field_1999];
    field_5902.field_1689.method_2642().method_2350(var1);
};

// 780 obf: bootstrap.bfm._quh._bce
ClientScriptOpCode._cam2_removealleffects.execute = (arg0?: ClientScriptState): void => {
    field_5902.field_1689.method_2642().method_2351();
};
