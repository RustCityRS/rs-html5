import type { Camera_ } from '../../../game/runetek5/camera/Camera';
import type { CoordFine } from '../../../game/shared/movement/CoordFine';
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
import { class_35 } from '../../../unidentified/class_35';
import { class_44 } from '../../../unidentified/class_44';

// 854 obf: bootstrap.bzw.n
let method_4733: (arg0: ClientScriptState, arg1: unknown) => void;
// 854 obf: bootstrap.bzw.g
let method_4734: (arg0: ClientScriptState, arg1: unknown) => void;

// 854 obf: bootstrap.bzw.k
let field_5853: {
    // 854 obf: bootstrap._coq
    field_2582: {
        method_2357: () => Camera_;
        method_2360: () =>
            | PositionEntity
            | { ready: () => unknown }
            | { method_2363: (arg0: Float32Array, arg1: Float64Array) => void }
            | { moveTo: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean, arg6: Float64Array) => void }
            | {
                  method_54: (
                      arg0: number,
                      arg1: number,
                      arg2: number,
                      arg3: number,
                      arg4: number,
                      arg5: boolean,
                      arg6: Float64Array
                  ) => void;
              }
            | { method_2364: (arg0: unknown, arg1: unknown) => void }
            | { method_2365: (arg0: unknown, arg1: unknown) => void }
            | {
                  method_2366: (
                      arg0: { method_2281: unknown },
                      arg1: number,
                      arg2: number,
                      arg3: { method_2281: unknown },
                      arg4: number,
                      arg5: number
                  ) => void;
              }
            | { method_2367: () => void }
            | { method_2368: () => void }
            | { method_2369: () => void }
            | { method_2370: () => void }
            | { method_2371: (arg0: number, arg1: number) => void }
            | { method_2372: (arg0: unknown, arg1: unknown) => void }
            | { method_2373: (arg0: number, arg1: number, arg2: number, arg3: number) => void }
            | { method_2374: () => unknown }
            | { method_2375: () => unknown }
            | { method_2376: () => unknown }
            | { method_2377: () => unknown };
        method_2378: (arg0: unknown) => void;
        method_2302: () => unknown;
        method_2379: (arg0: number, arg1: number) => number;
        method_2380: () => unknown;
        method_2381: (arg0: boolean) => void;
        method_2382: () => void;
        method_1355: (arg0: boolean) => void;
        method_2383: () =>
            | { method_2384: (arg0: unknown, arg1: unknown) => void }
            | { method_2385: (arg0: number, arg1: number, arg2: Float64Array, arg3: Float64Array, arg4: number) => void }
            | { method_2386: (arg0: unknown) => unknown }
            | { method_2387: (arg0: number) => unknown; field_2929: number };
        method_2388: () => Camera_;
    };

    // 854 obf: bootstrap._ckq
    method_2311: () => unknown;
    // 854 obf: bootstrap._clo
    sceneManager: typeof SceneManager;
    // 854 obf: bootstrap._bwz
    field_2329: typeof GameStateManager;
    // 854 obf: bootstrap._cpi
    interfaceManager: { method_2430: () => { getCurrentWidth: () => number; getCurrentHeight: () => number } };
};
// 854 obf: bootstrap.bzw.q
let field_5854: {
    // 854 obf: bootstrap._bzz
    getGraphicsDefaults: () => { method_2356: () => unknown };
};

// 854 obf: bootstrap.bzw.e
// 854 obf: bootstrap.bzw
export class Camera {
    private constructor() {}

    // 854 obf: bootstrap.bzw._bg
    static method_1(
        arg0: {
            // 854 obf: bootstrap._coq
            field_2582: {
                method_2357: () => Camera_;
                method_2360: () =>
                    | PositionEntity
                    | { ready: () => unknown }
                    | { method_2363: (arg0: Float32Array, arg1: Float64Array) => void }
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
                          method_54: (
                              arg0: number,
                              arg1: number,
                              arg2: number,
                              arg3: number,
                              arg4: number,
                              arg5: boolean,
                              arg6: Float64Array
                          ) => void;
                      }
                    | { method_2364: (arg0: unknown, arg1: unknown) => void }
                    | { method_2365: (arg0: unknown, arg1: unknown) => void }
                    | {
                          method_2366: (
                              arg0: { method_2281: unknown },
                              arg1: number,
                              arg2: number,
                              arg3: { method_2281: unknown },
                              arg4: number,
                              arg5: number
                          ) => void;
                      }
                    | { method_2367: () => void }
                    | { method_2368: () => void }
                    | { method_2369: () => void }
                    | { method_2370: () => void }
                    | { method_2371: (arg0: number, arg1: number) => void }
                    | { method_2372: (arg0: unknown, arg1: unknown) => void }
                    | { method_2373: (arg0: number, arg1: number, arg2: number, arg3: number) => void }
                    | { method_2374: () => unknown }
                    | { method_2375: () => unknown }
                    | { method_2376: () => unknown }
                    | { method_2377: () => unknown };
                method_2378: (arg0: unknown) => void;
                method_2302: () => unknown;
                method_2379: (arg0: number, arg1: number) => number;
                method_2380: () => unknown;
                method_2381: (arg0: boolean) => void;
                method_2382: () => void;
                method_1355: (arg0: boolean) => void;
                method_2383: () =>
                    | { method_2384: (arg0: unknown, arg1: unknown) => void }
                    | { method_2385: (arg0: number, arg1: number, arg2: Float64Array, arg3: Float64Array, arg4: number) => void }
                    | { method_2386: (arg0: unknown) => unknown }
                    | { method_2387: (arg0: number) => unknown; field_2929: number };
                method_2388: () => Camera_;
            };

            // 854 obf: bootstrap._ckq
            method_2311: () => unknown;
            // 854 obf: bootstrap._clo
            sceneManager: typeof SceneManager;
            // 854 obf: bootstrap._bwz
            field_2329: typeof GameStateManager;
            // 854 obf: bootstrap._cpi
            interfaceManager: { method_2430: () => { getCurrentWidth: () => number; getCurrentHeight: () => number } };
        },
        arg1: {
            // 854 obf: bootstrap._bzz
            getGraphicsDefaults: () => { method_2356: () => unknown };
        }
    ): void {
        field_5853 = arg0;
        field_5854 = arg1;
    }
}
// 854 obf: bootstrap.bzw.h
const field_5856 = new Float64Array(3);
// 854 obf: bootstrap.bzw.m
const field_5857 = new Float64Array(3);
// 854 obf: bootstrap.bzw.j
const field_5858 = new Float64Array(3);
// 854 obf: bootstrap.bzw.i
const field_5859 = new Float64Array(3);
// 854 obf: bootstrap.bzw.d
const field_5860 = quat4.create();
// 854 obf: bootstrap.bzw.c
const field_5861 = [1, 0, 0];
// 854 obf: bootstrap.bzw.a
const field_5862 = [0, 1, 0];
// 854 obf: bootstrap.bzw.r
const field_5863 = [0, 0, 1];
// 854 obf: bootstrap.bzw.o
const field_5864 = 1e3;

// 854 obf: bootstrap.zv._tbj._bcb
ClientScriptOpCode._cam_modeisfollowplayer.execute = (arg0: ClientScriptState): void => {
    arg0.field_2643[arg0.field_2644++] = field_5853.field_2582.method_2357().method_2358() === CameraState.field_2920 ? 1 : 0;
};

// 854 obf: bootstrap.zv._rvs._bcb
ClientScriptOpCode._cam_forceangle.execute = (arg0: ClientScriptState) => {
    if (!field_5853.method_2311()) {
        return true;
    }
    const var1 = field_5853.field_2582.method_2360();
    if (!(var1 as typeof var1 & { ready: () => unknown }).ready()) {
        return true;
    }
    arg0.field_2644 -= 2;
    let var2 = arg0.field_2643[arg0.field_2644 + 1];
    let var3 = arg0.field_2643[arg0.field_2644];
    if ((var1 as typeof var1 & { method_2361: () => unknown }).method_2361()) {
        var3 = Math.min(CameraHelpers.field_1870, Math.max(CameraHelpers.field_1869, var3));
        var2 %= AngleUtils_.field_1844;
        if (var2 < 0) {
            var2 += AngleUtils_.field_1844;
        }
    }
    CameraHelpers.method_1940(var3, var2, 0, field_5860);
    (var1 as typeof var1 & { method_2362: (arg0: Float32Array<ArrayBuffer>, arg1: number, arg2: number) => void }).method_2362(
        field_5860,
        var3,
        var2
    );
};

// 854 obf: bootstrap.zv._rwa._bcb
ClientScriptOpCode._cam_setfollowheight.execute = (arg0: ClientScriptState): void => {
    --arg0.field_2644;
};

// 854 obf: bootstrap.zv._tap._bcb
ClientScriptOpCode._cam_getfollowheight.execute = (arg0: ClientScriptState): void => {
    arg0.field_2643[arg0.field_2644++] = 0;
};

// 854 obf: bootstrap.zv._taj._bcb
ClientScriptOpCode._cam_getangle_xa.execute = (arg0: ClientScriptState) => {
    if (!field_5853.method_2311() || !(field_5853.field_2582.method_2360() as { ready: () => unknown }).ready()) {
        return true;
    }
    (
        field_5853.field_2582.method_2360() as { method_2363: (arg0: Float32Array<ArrayBuffer>, arg1: Float64Array<ArrayBuffer>) => void }
    ).method_2363(field_5860, field_5856);
    arg0.field_2643[arg0.field_2644++] = field_5856[0];
};

// 854 obf: bootstrap.zv._tal._bcb
ClientScriptOpCode._cam_getangle_ya.execute = (arg0: ClientScriptState) => {
    if (!field_5853.method_2311() || !(field_5853.field_2582.method_2360() as { ready: () => unknown }).ready()) {
        return true;
    }
    (
        field_5853.field_2582.method_2360() as { method_2363: (arg0: Float32Array<ArrayBuffer>, arg1: Float64Array<ArrayBuffer>) => void }
    ).method_2363(field_5860, field_5856);
    arg0.field_2643[arg0.field_2644++] = field_5856[1];
};

// 854 obf: bootstrap.zv._rvq._bcb
ClientScriptOpCode._cam_reset.execute = (arg0?: ClientScriptState): void => {
    field_5853.field_2582.method_2378(field_5854.getGraphicsDefaults().method_2356());
};

// 854 obf: bootstrap.zv._tbh._bcb
ClientScriptOpCode._cam2_legacycam_ready.execute = (arg0: ClientScriptState): void => {
    arg0.field_2643[arg0.field_2644++] = (field_5853.field_2582.method_2360() as { ready: () => unknown }).ready() ? 1 : 0;
};

// 854 obf: bootstrap.zv._rvm._bcb
ClientScriptOpCode._cam_moveto.execute = (arg0: ClientScriptState) => {
    if (!field_5853.method_2311() || !(field_5853.field_2582.method_2360() as { ready: () => unknown }).ready()) {
        return true;
    }
    arg0.field_2644 -= 4;
    const var1 = arg0.field_2643[arg0.field_2644];
    let var2 = arg0.field_2643[arg0.field_2644 + 1] << MapConstants.field_983;
    const var3 = arg0.field_2643[arg0.field_2644 + 2];
    const var4 = arg0.field_2643[arg0.field_2644 + 3];
    const var5 = field_5853.field_2582.method_2302();
    const var6 = ((var1 >> 14) & 16383) * MapConstants.field_982 + MapConstants.field_982 / 2;
    const var7 = (var1 & 16383) * MapConstants.field_982 + MapConstants.field_982 / 2;
    const var8 = field_5853.field_2582.method_2379(var6, var7);
    if (var8 === -1) {
        arg0.field_2644 += 4;
        return true;
    }
    var2 += var8;
    const var9 = field_5853.field_2582.method_2380();
    field_5853.field_2582.method_2357().method_1239(field_5856);
    if (var9) {
        field_5853.field_2582.method_2381(false);
    }
    (
        field_5853.field_2582.method_2360() as {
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
    ).moveTo(var6, var7, var2, var3, var4, true, field_5856);
    if (var9) {
        field_5853.field_2582.method_2357().method_2359(field_5856);
        (
            field_5853.field_2582.method_2360() as {
                method_54: (
                    arg0: number,
                    arg1: number,
                    arg2: number,
                    arg3: number,
                    arg4: number,
                    arg5: boolean,
                    arg6: Float64Array<ArrayBuffer>
                ) => void;
            }
        ).method_54(field_5856[0], field_5856[2], field_5856[1], var3, CameraHelpers.field_1878, true, field_5856);
    }
};

// 854 obf: bootstrap.zv._rvo._bcb
ClientScriptOpCode._cam_lookat.execute = (arg0: ClientScriptState) => {
    if (!field_5853.method_2311() || !(field_5853.field_2582.method_2360() as { ready: () => unknown }).ready()) {
        return true;
    }
    arg0.field_2644 -= 4;
    const var1 = arg0.field_2643[arg0.field_2644];
    let var2 = arg0.field_2643[arg0.field_2644 + 1] << MapConstants.field_983;
    const var3 = arg0.field_2643[arg0.field_2644 + 2];
    const var4 = arg0.field_2643[arg0.field_2644 + 3];
    const var5 = field_5853.field_2582.method_2302();
    const var6 = ((var1 >> 14) & 16383) * MapConstants.field_982 + MapConstants.field_982 / 2;
    const var7 = (var1 & 16383) * MapConstants.field_982 + MapConstants.field_982 / 2;
    const var8 = field_5853.field_2582.method_2379(var6, var7);
    if (var8 === -1) {
        arg0.field_2644 += 4;
        return true;
    }
    var2 += var8;
    const var9 = field_5853.field_2582.method_2380();
    field_5853.field_2582.method_2357().method_2359(field_5856);
    if (var9) {
        field_5853.field_2582.method_2381(false);
    }
    (
        field_5853.field_2582.method_2360() as {
            method_54: (
                arg0: number,
                arg1: number,
                arg2: number,
                arg3: number,
                arg4: number,
                arg5: boolean,
                arg6: Float64Array<ArrayBuffer>
            ) => void;
        }
    ).method_54(var6, var7, var2, var3, var4, true, field_5856);
    if (var9) {
        field_5853.field_2582.method_2357().method_1239(field_5856);
        (
            field_5853.field_2582.method_2360() as {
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
        ).moveTo(field_5856[0], field_5856[2], field_5856[1], var3, CameraHelpers.field_1878, true, field_5856);
    }
};

// 854 obf: bootstrap.zv._rwb._bcb
ClientScriptOpCode._cam_followcoord.execute = (arg0: ClientScriptState) => {
    if (!field_5853.method_2311() || !(field_5853.field_2582.method_2360() as { ready: () => unknown }).ready()) {
        return true;
    }
    const var1 = arg0.field_2643[--arg0.field_2644];
    const var2 = ((var1 >> 14) & 16383) * MapConstants.field_982 + MapConstants.field_982 / 2;
    const var3 = (var1 & 16383) * MapConstants.field_982 + MapConstants.field_982 / 2;
    const var4 = field_5853.field_2582.method_2379(var2, var3);
    if (var4 === -1) {
        arg0.field_2644++;
        return true;
    }
    const var5 = CameraHelpers.method_1942(var2, var3, var4, field_5853.sceneManager.method_2308());
    if (field_5854.getGraphicsDefaults().method_2356()) {
        field_5853.field_2582.method_2381(false);
    }
    (field_5853.field_2582.method_2360() as { method_2364: (arg0: unknown, arg1: unknown) => void }).method_2364(
        var5,
        field_5853.field_2329.method_2107()
    );
};

// 854 obf: bootstrap.zv._sky._bcb
ClientScriptOpCode._movecoord.execute = (arg0: ClientScriptState): void => {
    arg0.field_2644 -= 4;
    let var1 = arg0.field_2643[arg0.field_2644];
    const var2 = arg0.field_2643[arg0.field_2644 + 1];
    const var3 = arg0.field_2643[arg0.field_2644 + 2];
    const var4 = arg0.field_2643[arg0.field_2644 + 3];
    var1 += var2 << 14;
    var1 += var3 << 28;
    var1 += var4;
    arg0.field_2643[arg0.field_2644++] = var1;
};

// 854 obf: bootstrap.zv._rwc._bcb
ClientScriptOpCode._cam_smoothreset.execute = (arg0?: ClientScriptState) => {
    if (field_5854.getGraphicsDefaults().method_2356()) {
        field_5853.field_2582.method_2382();
    } else {
        if (!field_5853.method_2311() || !(field_5853.field_2582.method_2360() as { ready: () => unknown }).ready()) {
            return true;
        }
        const var1 = field_5853.method_2311();
        if (var1 !== undefined) {
            (field_5853.field_2582.method_2360() as { method_2365: (arg0: unknown, arg1: unknown) => void }).method_2365(
                (var1 as typeof var1 & { method_2315: () => unknown }).method_2315(),
                field_5853.field_2329.method_2107()
            );
        }
    }
};

// 854 obf: bootstrap.zv._rwe._bcb
ClientScriptOpCode._cam_removeroof.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2643[--arg0.field_2644];
    field_5853.field_2582.method_1355(var1 !== -1);
};

// 854 obf: bootstrap.zv._rus._bcb
ClientScriptOpCode._spline_new.execute = (arg0: ClientScriptState): void => {
    arg0.field_2644 -= 2;
    const var1 = arg0.field_2643[arg0.field_2644];
    const var2 = arg0.field_2643[arg0.field_2644 + 1];
    (
        field_5853.field_2582.method_2383() as (
            | { method_2384: (arg0: unknown, arg1: unknown) => void }
            | { method_2385: (arg0: number, arg1: number, arg2: Float64Array, arg3: Float64Array, arg4: number) => void }
            | { method_2386: (arg0: unknown) => unknown }
            | { method_2387: (arg0: number) => unknown; field_2929: number }
        ) & { method_2384: (arg0: number, arg1: number) => void }
    ).method_2384(var1, var2);
};

// 854 obf: bootstrap.zv._rut._bcb
ClientScriptOpCode._spline_addpoint.execute = (arg0: ClientScriptState): void => {
    arg0.field_2644 -= 7;
    const var1 = arg0.field_2643[arg0.field_2644];
    const var2 = arg0.field_2643[arg0.field_2644 + 1];
    const var3 = arg0.field_2643[arg0.field_2644 + 2];
    const var4 = arg0.field_2643[arg0.field_2644 + 3];
    const var5 = arg0.field_2643[arg0.field_2644 + 4];
    const var6 = arg0.field_2643[arg0.field_2644 + 5];
    const var7 = AngleConversion.method_1848(arg0.field_2643[arg0.field_2644 + 6]);
    field_5856[0] = ((var3 >> 14) & (16383 + 0.5)) * MapConstants.field_982;
    field_5856[1] = var4 << MapConstants.field_983;
    field_5856[2] = (var3 & (16383 + 0.5)) * MapConstants.field_982;
    field_5857[0] = ((var5 >> 14) & (16383 + 0.5)) * MapConstants.field_982;
    field_5857[1] = var6 << MapConstants.field_983;
    field_5857[2] = (var5 & (16383 + 0.5)) * MapConstants.field_982;
    (
        field_5853.field_2582.method_2383() as (
            | { method_2384: (arg0: unknown, arg1: unknown) => void }
            | { method_2385: (arg0: number, arg1: number, arg2: Float64Array, arg3: Float64Array, arg4: number) => void }
            | { method_2386: (arg0: unknown) => unknown }
            | { method_2387: (arg0: number) => unknown; field_2929: number }
        ) & {
            method_2385: (
                arg0: number,
                arg1: number,
                arg2: Float64Array<ArrayBuffer>,
                arg3: Float64Array<ArrayBuffer>,
                arg4: number
            ) => void;
        }
    ).method_2385(var1, var2, field_5856, field_5857, var7);
};

// 854 obf: bootstrap.zv._szs._bcb
ClientScriptOpCode._spline_length.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2643[--arg0.field_2644];
    const var2 = (
        field_5853.field_2582.method_2383() as (
            | { method_2384: (arg0: unknown, arg1: unknown) => void }
            | { method_2385: (arg0: number, arg1: number, arg2: Float64Array, arg3: Float64Array, arg4: number) => void }
            | { method_2386: (arg0: unknown) => unknown }
            | { method_2387: (arg0: number) => unknown; field_2929: number }
        ) & { method_2386: (arg0: number) => number }
    ).method_2386(var1);
    arg0.field_2643[arg0.field_2644++] = var2;
};

// 854 obf: bootstrap.zv._rvp._bcb
ClientScriptOpCode._cam_movealong.execute = (arg0: ClientScriptState) => {
    if (!field_5853.method_2311() || !(field_5853.field_2582.method_2360() as { ready: () => unknown }).ready()) {
        return true;
    }
    arg0.field_2644 -= 6;
    const var1 = field_5853.field_2582.method_2383();
    const var2 = arg0.field_2643[arg0.field_2644];
    let var3 = (var1 as typeof var1 & { method_2387: (arg0: number) => unknown }).method_2387(var2);
    if (var3 === undefined) {
        throw new Error('1893 ');
    }
    const var4 = arg0.field_2643[arg0.field_2644 + 1];
    var3 = (var3 as typeof var3 & { method_2281: (arg0: number, arg1: number) => unknown }).method_2281(var4, var4 + 1);
    const var5 = arg0.field_2643[arg0.field_2644 + 2];
    const var6 = arg0.field_2643[arg0.field_2644 + 3];
    const var7 = var5 / (var1 as typeof var1 & { field_2929: number }).field_2929;
    const var8 = var6 / (var1 as typeof var1 & { field_2929: number }).field_2929;
    const var9 = arg0.field_2643[arg0.field_2644 + 4];
    let var10 = (var1 as typeof var1 & { method_2387: (arg0: number) => unknown }).method_2387(var9);
    if (var10 === undefined) {
        throw new Error('1894 ');
    }
    const var11 = arg0.field_2643[arg0.field_2644 + 5];
    var10 = (var10 as typeof var10 & { method_2281: (arg0: number, arg1: number) => unknown }).method_2281(var11, var11 + 1);
    const var12 = var5 / (var1 as typeof var1 & { field_2929: number }).field_2929;
    const var13 = var6 / (var1 as typeof var1 & { field_2929: number }).field_2929;
    if (field_5854.getGraphicsDefaults().method_2356()) {
        field_5853.field_2582.method_2381(false);
    }
    (
        field_5853.field_2582.method_2360() as {
            method_2366: (arg0: unknown, arg1: number, arg2: number, arg3: unknown, arg4: number, arg5: number) => void;
        }
    ).method_2366(var3, var7, var8, var10, var12, var13);
};

// 854 obf: bootstrap.zv._rvu._bcb
ClientScriptOpCode._cam_inc_x.execute = (arg0?: ClientScriptState) => {
    if (!field_5853.method_2311() || !(field_5853.field_2582.method_2360() as { ready: () => unknown }).ready()) {
        return true;
    }
    (field_5853.field_2582.method_2360() as { method_2367: () => void }).method_2367();
};

// 854 obf: bootstrap.zv._rvw._bcb
ClientScriptOpCode._cam_dec_x.execute = (arg0?: ClientScriptState) => {
    if (!field_5853.method_2311() || !(field_5853.field_2582.method_2360() as { ready: () => unknown }).ready()) {
        return true;
    }
    (field_5853.field_2582.method_2360() as { method_2368: () => void }).method_2368();
};

// 854 obf: bootstrap.zv._rvy._bcb
ClientScriptOpCode._cam_inc_y.execute = (arg0?: ClientScriptState) => {
    if (!field_5853.method_2311() || !(field_5853.field_2582.method_2360() as { ready: () => unknown }).ready()) {
        return true;
    }
    (field_5853.field_2582.method_2360() as { method_2369: () => void }).method_2369();
};

// 854 obf: bootstrap.zv._rvz._bcb
ClientScriptOpCode._cam_dec_y.execute = (arg0?: ClientScriptState) => {
    if (!field_5853.method_2311() || !(field_5853.field_2582.method_2360() as { ready: () => unknown }).ready()) {
        return true;
    }
    (field_5853.field_2582.method_2360() as { method_2370: () => void }).method_2370();
};

// 854 obf: bootstrap.zv._sbx._bcb
ClientScriptOpCode._viewport_setfov.execute = (arg0: ClientScriptState): void => {
    arg0.field_2644 -= 2;
    let var1 = arg0.field_2643[arg0.field_2644];
    let var2 = arg0.field_2643[arg0.field_2644 + 1];
    var1 = (CameraHelpers.field_1875 * 256) / var1;
    var2 = (CameraHelpers.field_1875 * 256) / var2;
    (field_5853.field_2582.method_2360() as { method_2371: (arg0: number, arg1: number) => void }).method_2371(var1, var2);
    field_5853.field_2582.method_2388().method_2371(var1, var2);
};

// 854 obf: bootstrap.zv._sby._bcb
ClientScriptOpCode._viewport_setzoom.execute = (arg0: ClientScriptState): void => {
    arg0.field_2644 -= 2;
    (field_5853.field_2582.method_2360() as { method_2372: (arg0: number, arg1: number) => void }).method_2372(
        arg0.field_2643[arg0.field_2644],
        arg0.field_2643[arg0.field_2644 + 1]
    );
};

// 854 obf: bootstrap.zv._sbz._bcb
ClientScriptOpCode._viewport_clampfov.execute = (arg0: ClientScriptState): void => {
    arg0.field_2644 -= 4;
    let var1 = arg0.field_2643[arg0.field_2644];
    if (var1 <= 0) {
        var1 = 0;
    } else {
        var1 = (CameraHelpers.field_1875 * 256) / var1;
    }
    let var2 = arg0.field_2643[arg0.field_2644 + 1];
    if (var2 <= 0) {
        var2 = 0;
    } else {
        var2 = (CameraHelpers.field_1875 * 256) / var2;
    }
    let var3 = arg0.field_2643[arg0.field_2644 + 2];
    if (var3 <= 0) {
        var3 = 0;
    } else {
        var3 = (CameraHelpers.field_1876 * 256 * CameraHelpers.field_1874) / var3;
    }
    let var4 = arg0.field_2643[arg0.field_2644 + 3];
    if (var4 <= 0) {
        var4 = 0;
    } else {
        var4 = (CameraHelpers.field_1876 * 256 * CameraHelpers.field_1874) / var4;
    }
    (field_5853.field_2582.method_2360() as { method_2373: (arg0: number, arg1: number, arg2: number, arg3: number) => void }).method_2373(
        var1,
        var2,
        var3,
        var4
    );
    field_5853.field_2582.method_2388().method_2373(var1, var2, var3, var4);
};

// 854 obf: bootstrap.zv._tex._bcb
ClientScriptOpCode._viewport_geteffectivesize.execute = (arg0: ClientScriptState): void => {
    const var1 = field_5853.interfaceManager.method_2430();
    if (var1 !== undefined) {
        arg0.field_2643[arg0.field_2644++] = var1.getCurrentWidth();
        arg0.field_2643[arg0.field_2644++] = var1.getCurrentHeight();
    } else {
        arg0.field_2643[arg0.field_2644++] = -1;
        arg0.field_2643[arg0.field_2644++] = -1;
    }
};

// 854 obf: bootstrap.zv._tfb._bcb
ClientScriptOpCode._viewport_getfov.execute = (arg0: ClientScriptState): void => {
    arg0.field_2643[arg0.field_2644++] = (field_5853.field_2582.method_2360() as { method_2374: () => number }).method_2374();
    arg0.field_2643[arg0.field_2644++] = (field_5853.field_2582.method_2360() as { method_2375: () => number }).method_2375();
};

// 854 obf: bootstrap.zv._tez._bcb
ClientScriptOpCode._viewport_getzoom.execute = (arg0: ClientScriptState): void => {
    arg0.field_2643[arg0.field_2644++] = (field_5853.field_2582.method_2360() as { method_2376: () => number }).method_2376();
    arg0.field_2643[arg0.field_2644++] = (field_5853.field_2582.method_2360() as { method_2377: () => number }).method_2377();
};

// 854 obf: bootstrap.zv._tbf._bcb
ClientScriptOpCode._cam2_isenabled.execute = (arg0: ClientScriptState): void => {
    arg0.field_2643[arg0.field_2644++] = field_5853.field_2582.method_2357().method_2358() === CameraState.field_2925 ? 1 : 0;
};

// 854 obf: bootstrap.zv._ryg._bcb
ClientScriptOpCode._cam2_enable.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2643[--arg0.field_2644] === 1;
    field_5853.field_2582.method_2381(var1);
};

// 854 obf: bootstrap.zv._rwg._bcb
ClientScriptOpCode._cam2_setlookatmode.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2643[--arg0.field_2644];
    field_5853.field_2582.method_2388().method_2389(var1, false);
};

// 854 obf: bootstrap.zv._rwi._bcb
ClientScriptOpCode._cam2_setpositionmode.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2643[--arg0.field_2644];
    field_5853.field_2582.method_2388().method_2390(var1, false);
};

// 854 obf: bootstrap.zv._rwk._bcb
ClientScriptOpCode._cam2_setlookatacceleration.execute = (arg0: ClientScriptState): void => {
    arg0.field_2644 -= 2;
    let var1 = arg0.field_2643[arg0.field_2644];
    const var2 = arg0.field_2643[arg0.field_2644 + 1];
    if (var1 === -1) {
        var1 = CameraMovement.field_1909;
    }
    field_5856[0] = var1;
    field_5856[1] = var1;
    field_5856[2] = var1;
    field_5853.field_2582.method_2388().method_2391(field_5856);
    field_5853.field_2582.method_2388().method_2392(var2 / field_5864);
};

// 854 obf: bootstrap.zv._rwl._bcb
ClientScriptOpCode._cam2_setpositionacceleration.execute = (arg0: ClientScriptState): void => {
    arg0.field_2644 -= 2;
    let var1 = arg0.field_2643[arg0.field_2644];
    const var2 = arg0.field_2643[arg0.field_2644 + 1];
    if (var1 === -1) {
        var1 = CameraMovement.field_1909;
    }
    field_5856[0] = var1;
    field_5856[1] = var1;
    field_5856[2] = var1;
    field_5853.field_2582.method_2388().method_2393(field_5856);
    field_5853.field_2582.method_2388().method_2394(var2 / field_5864);
};

// 854 obf: bootstrap.zv._rwn._bcb
ClientScriptOpCode._cam2_setlookatmaxspeed.execute = (arg0: ClientScriptState): void => {
    arg0.field_2644 -= 2;
    const var1 = arg0.field_2643[arg0.field_2644];
    field_5856[0] = var1;
    field_5856[1] = var1;
    field_5856[2] = var1;
    field_5853.field_2582.method_2388().method_2395(field_5856);
};

// 854 obf: bootstrap.zv._rwo._bcb
ClientScriptOpCode._cam2_setpositionmaxspeed.execute = (arg0: ClientScriptState): void => {
    arg0.field_2644 -= 2;
    const var1 = arg0.field_2643[arg0.field_2644];
    field_5856[0] = var1;
    field_5856[1] = var1;
    field_5856[2] = var1;
    field_5853.field_2582.method_2388().method_2396(field_5856);
};

// 854 obf: bootstrap.zv._rwt._bcb
ClientScriptOpCode._cam2_setlookatpoint_point.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2645[--arg0.field_2646];
    if (field_5853.field_2582.method_2388().method_2397() === LookatMode.field_2905) {
        field_5853.field_2582.method_2388().method_2398(var1);
    }
};

// 854 obf: bootstrap.zv._rws._bcb
ClientScriptOpCode._cam2_setfieldofview.execute = (arg0: ClientScriptState): void => {
    arg0.field_2644 -= 2;
    let var1 = 2 * arg0.field_2643[arg0.field_2644];
    let var2 = 2 * arg0.field_2643[arg0.field_2644 + 1];
    var1 = AngleConversion.method_1848(var1);
    var2 = AngleConversion.method_1848(var2);
    if (var1 < 0) {
        var1 += 2 * Math.PI;
    }
    if (var2 < 0) {
        var2 += 2 * Math.PI;
    }
    field_5853.field_2582.method_2388().method_2399(var2, var1);
};

// 854 obf: bootstrap.zv._rwv._bcb
ClientScriptOpCode._cam2_setpositionpoint_point.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2645[--arg0.field_2646];
    if (field_5853.field_2582.method_2388().method_2400() === PositionMode.field_2905) {
        field_5853.field_2582.method_2388().method_2401(var1);
    }
};

// 854 obf: bootstrap.zv._rwx._bcb
ClientScriptOpCode._cam2_getpositionpoint_point.execute = (arg0: ClientScriptState<string | CoordFine>): void => {
    if (field_5853.field_2582.method_2388().method_2400() === PositionMode.field_2905) {
        arg0.field_2645[arg0.field_2646++] = field_5853.field_2582.method_2388().method_2402();
    }
};

// 854 obf: bootstrap.zv._rxh._bcb
ClientScriptOpCode._cam2_setlookatspline_spline.execute = (arg0?: ClientScriptState): void => {
    if (field_5853.field_2582.method_2388().method_2397() === LookatMode.field_2907) {
    }
};

// 854 obf: bootstrap.zv._rxf._bcb
ClientScriptOpCode._cam2_setpositionspline_spline.execute = (arg0?: ClientScriptState): void => {
    if (field_5853.field_2582.method_2388().method_2400() === PositionMode.field_2907) {
    }
};

// 854 obf: bootstrap.zv._taz._bcb
ClientScriptOpCode._cam2_getpositionentity_lookatangleoffsets.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2643[--arg0.field_2644];
    if (field_5853.field_2582.method_2388().method_2397() === LookatMode.field_2906 && field_5853.field_2582.method_2388().method_2400() === PositionMode.field_2906) {
        const var2 = field_5856;
        field_5853.field_2582.method_2388().method_2403(var2);
        const var3 = (vec3.set as ((arg0: typeof var2, arg1: typeof field_5857) => unknown[]) & typeof vec3.set)(var2, field_5857);
        (var3[1] as number) += var1;
        const var4 = field_5858;
        field_5853.field_2582.method_2388().method_2359(var4);
        const var5 = field_5859;
        (vec3.method_23 as ((arg0: typeof var4, arg1: typeof var3, arg2: typeof var5) => number[]) & typeof vec3.method_23)(
            var4,
            var3,
            var5
        );
        (vec3.normalize as ((arg0: typeof var5) => number[]) & typeof vec3.normalize)(var5);
        field_5853.field_2582.method_2388().method_2404(field_5857);
        const var6 = (vec3.length as ((arg0: typeof field_5857) => unknown) & typeof vec3.length)(field_5857);
        const var7 = (
            IntersectionTests.method_947 as ((
                arg0: typeof var4,
                arg1: typeof var5,
                arg2: typeof var2,
                arg3: typeof var6
            ) => Float32Array<ArrayBufferLike>[] | undefined) &
                typeof IntersectionTests.method_947
        )(var4, var5, var2, var6);
        let var8: ReturnType<NonNullable<typeof vec3.set>> | undefined = undefined;
        if (var7 === undefined) {
            throw new Error('1895 ');
        } else if ((var7 as typeof var7 & { field_947: unknown }).field_947 === undefined) {
            var8 = (vec3.set as ((arg0: unknown[], arg1: typeof field_5859) => unknown[]) & typeof vec3.set)(
                (var7 as typeof var7 & { field_946: unknown[] }).field_946,
                field_5859
            );
        } else if (vec3.length((vec3.method_23 as ((arg0: typeof var4, arg1: number[], arg2: typeof field_5859) => number[]) & typeof vec3.method_23)(var4, (var7 as typeof var7 & { field_946: number[] }).field_946, field_5859)) < vec3.length((vec3.method_23 as ((arg0: typeof var4, arg1: number[], arg2: typeof field_5859) => number[]) & typeof vec3.method_23)(var4, (var7 as typeof var7 & { field_947: number[] }).field_947, field_5859))) {
            var8 = (vec3.set as ((arg0: unknown[], arg1: typeof field_5859) => unknown[]) & typeof vec3.set)(
                (var7 as typeof var7 & { field_947: unknown[] }).field_947,
                field_5859
            );
        } else {
            var8 = (vec3.set as ((arg0: unknown[], arg1: typeof field_5859) => unknown[]) & typeof vec3.set)(
                (var7 as typeof var7 & { field_946: unknown[] }).field_946,
                field_5859
            );
        }

        const var9 = Math.atan2(var2[0] - (var8[0] as number), var2[2] - (var8[2] as number));
        arg0.field_2643[arg0.field_2644++] = 0;
        arg0.field_2643[arg0.field_2644++] = AngleConversion.method_1850(-var9);
    } else {
        throw new Error('1896 ');
    }
};

// 854 obf: bootstrap.zv._tba._bcb
ClientScriptOpCode._cam2_getpositionentity_lookatangle.execute = (arg0: ClientScriptState): void => {
    if (field_5853.field_2582.method_2388().method_2397() === LookatMode.field_2906 && field_5853.field_2582.method_2388().method_2400() === PositionMode.field_2906) {
        const var1 = field_5856;
        field_5853.field_2582.method_2388().method_2403(var1);
        const var2 = field_5857;
        field_5853.field_2582.method_2388().method_2405(field_5857);
        (vec3.method_23 as ((arg0: typeof var1, arg1: typeof var2, arg2: typeof field_5858) => number[]) & typeof vec3.method_23)(
            var1,
            var2,
            field_5858
        );
        const var3 = Math.atan2(field_5858[0], field_5858[2]);
        arg0.field_2643[arg0.field_2644++] = AngleConversion.method_1850(-var3);
    } else {
        throw new Error('1897 ');
    }
};

// 854 obf: bootstrap.zv._tbb._bcb
ClientScriptOpCode._cam2_getpositionentity_lookatdistance.execute = (arg0: ClientScriptState): void => {
    if (field_5853.field_2582.method_2388().method_2397() === LookatMode.field_2906 && field_5853.field_2582.method_2388().method_2400() === PositionMode.field_2906) {
        const var1 = field_5856;
        field_5853.field_2582.method_2388().method_2403(field_5856);
        const var2 = field_5857;
        field_5853.field_2582.method_2388().method_2405(field_5857);
        (vec3.method_23 as ((arg0: typeof var1, arg1: typeof var2, arg2: typeof field_5858) => number[]) & typeof vec3.method_23)(
            var1,
            var2,
            field_5858
        );
        arg0.field_2643[arg0.field_2644++] = (vec3.length as ((arg0: typeof field_5858) => number) & typeof vec3.length)(field_5858);
    } else {
        throw new Error('1898 ');
    }
};

// 854 obf: bootstrap.zv._tav._bcb
ClientScriptOpCode._cam2_getpositionentity_angleoffsets.execute = (arg0: ClientScriptState): void => {
    if (field_5853.field_2582.method_2388().method_2400() === PositionMode.field_2906) {
        field_5853.field_2582.method_2388().method_2363(field_5860);
        quat4.method_40(field_5860, field_5863, field_5856);
        const var1 = Math.PI / 2 - Math.acos(field_5856[1]);
        const var2 = Math.atan2(field_5856[0], field_5856[2]);
        const var3 = AngleConversion.method_1850(var1);
        const var4 = AngleConversion.method_1850(var2);
        arg0.field_2643[arg0.field_2644++] = var3;
        arg0.field_2643[arg0.field_2644++] = var4;
    } else {
        throw new Error('1899 ');
    }
};

// 854 obf: bootstrap.zv._rxb._bcb
ClientScriptOpCode._cam2_setpositionentity_player.execute = (arg0: ClientScriptState): void => {
    if (field_5853.field_2582.method_2388().method_2400() !== PositionMode.field_2906) {
        throw new Error('1900 ');
    }
    const var1 = field_5853.method_2311();
    if (var1 !== undefined && (var1 as typeof var1 & { method_2315: () => unknown }).method_2315() !== undefined) {
        method_4733(arg0, (var1 as typeof var1 & { method_2315: () => unknown }).method_2315());
    }
};

// 854 obf: bootstrap.zv._rxd._bcb
ClientScriptOpCode._cam2_setpositionentity_npc.execute = (
    arg0: ClientScriptState & {
        // 854 obf: bootstrap._sv
        field_2930: unknown;
    }
): void => {
    if (field_5853.field_2582.method_2388().method_2400() !== PositionMode.field_2906) {
        throw new Error('1901 ');
    }
    method_4733(arg0, arg0.field_2930);
};

// 854 obf: bootstrap.bzw.n
method_4733 = (arg0: ClientScriptState, arg1: unknown): void => {
    arg0.field_2644 -= 7;
    const var1 = arg0.field_2643[arg0.field_2644];
    const var2 = arg0.field_2643[arg0.field_2644 + 1];
    const var3 = arg0.field_2643[arg0.field_2644 + 2];
    const var4 = arg0.field_2643[arg0.field_2644 + 3];
    const var5 = arg0.field_2643[arg0.field_2644 + 4];
    const var6 = arg0.field_2643[arg0.field_2644 + 5] === 1;
    const var7 = arg0.field_2643[arg0.field_2644 + 6];
    field_5853.field_2582.method_2388().method_2406(arg1, var1, var2, var3, var4, var5, var6, var7);
};

// 854 obf: bootstrap.zv._rwy._bcb
ClientScriptOpCode._cam2_setlookatentity_player.execute = (arg0: ClientScriptState): void => {
    if (field_5853.field_2582.method_2388().method_2400() !== PositionMode.field_2906) {
        throw new Error('1902 ');
    }
    const var1 = field_5853.method_2311();
    if (var1 !== undefined && (var1 as typeof var1 & { method_2315: () => unknown }).method_2315() !== undefined) {
        method_4734(arg0, (var1 as typeof var1 & { method_2315: () => unknown }).method_2315());
    }
};

// 854 obf: bootstrap.zv._rxa._bcb
ClientScriptOpCode._cam2_setlookatentity_npc.execute = (
    arg0: ClientScriptState & {
        // 854 obf: bootstrap._sv
        field_2930: unknown;
    }
): void => {
    if (field_5853.field_2582.method_2388().method_2400() !== PositionMode.field_2906) {
        throw new Error('1903 ');
    }
    method_4734(arg0, arg0.field_2930);
};

// 854 obf: bootstrap.bzw.g
method_4734 = (arg0: ClientScriptState, arg1: unknown): void => {
    arg0.field_2644 -= 4;
    const var1 = arg0.field_2643[arg0.field_2644];
    const var2 = arg0.field_2643[arg0.field_2644 + 1];
    const var3 = arg0.field_2643[arg0.field_2644 + 2];
    const var4 = arg0.field_2643[arg0.field_2644 + 3] === 1;
    field_5853.field_2582.method_2388().method_2407(arg1, var1, var2, var3, var4);
};

// 854 obf: bootstrap.zv._rxx._bcb
ClientScriptOpCode._cam2_setlinearmovementmode.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2643[--arg0.field_2644];
    if (CameraMovement.method_1994(var1)) {
        field_5853.field_2582.method_2388().method_2408(var1);
    }
};

// 854 obf: bootstrap.zv._rya._bcb
ClientScriptOpCode._cam2_setlookatangularinterpolation.execute = (arg0: ClientScriptState): void => {
    field_5853.field_2582.method_2388().method_2392(arg0.field_2643[--arg0.field_2644] / 1e3);
};

// 854 obf: bootstrap.zv._ryb._bcb
ClientScriptOpCode._cam2_setpositionangularinterpolation.execute = (arg0: ClientScriptState): void => {
    field_5853.field_2582.method_2388().method_2394(arg0.field_2643[--arg0.field_2644] / 1e3);
};

// 854 obf: bootstrap.zv._rxy._bcb
ClientScriptOpCode._cam2_setspringproperties.execute = (arg0: ClientScriptState): void => {
    arg0.field_2644 -= 4;
    const var1 = arg0.field_2643[arg0.field_2644];
    const var2 = arg0.field_2643[arg0.field_2644 + 1];
    const var3 = arg0.field_2643[arg0.field_2644 + 2];
    const var4 = arg0.field_2643[arg0.field_2644 + 3] / 1e3;
    field_5853.field_2582.method_2388().method_2409([var1, var2, var3], var4);
};

// 854 obf: bootstrap.zv._ryc._bcb
ClientScriptOpCode._cam2_setlookatspringproperties.execute = (arg0: ClientScriptState): void => {
    arg0.field_2644 -= 4;
    const var1 = arg0.field_2643[arg0.field_2644];
    const var2 = arg0.field_2643[arg0.field_2644 + 1];
    const var3 = arg0.field_2643[arg0.field_2644 + 2];
    const var4 = arg0.field_2643[arg0.field_2644 + 3] / 1e3;
    field_5853.field_2582.method_2388().method_2410([var1, var2, var3], var4);
};

// 854 obf: bootstrap.zv._rye._bcb
ClientScriptOpCode._cam2_setpositionspringproperties.execute = (arg0: ClientScriptState): void => {
    arg0.field_2644 -= 4;
    const var1 = arg0.field_2643[arg0.field_2644];
    const var2 = arg0.field_2643[arg0.field_2644 + 1];
    const var3 = arg0.field_2643[arg0.field_2644 + 2];
    const var4 = arg0.field_2643[arg0.field_2644 + 3] / 1e3;
    field_5853.field_2582.method_2388().method_2411([var1, var2, var3], var4);
};

// 854 obf: bootstrap.zv._rxm._bcb
ClientScriptOpCode._cam2_setlookatacceleration_axis.execute = (arg0: ClientScriptState): void => {
    arg0.field_2644 -= 4;
    const var1 = arg0.field_2643[arg0.field_2644];
    const var2 = arg0.field_2643[arg0.field_2644 + 1];
    const var3 = arg0.field_2643[arg0.field_2644 + 2];
    const var4 = arg0.field_2643[arg0.field_2644 + 3];
    const var5 = [
        var1 === -1 ? CameraMovement.field_1909 : var1,
        var2 === -1 ? CameraMovement.field_1909 : var2,
        var3 === -1 ? CameraMovement.field_1909 : var3
    ];
    field_5853.field_2582.method_2388().method_2391(var5);
    field_5853.field_2582.method_2388().method_2392(var4 / 1e3);
};

// 854 obf: bootstrap.zv._rxn._bcb
ClientScriptOpCode._cam2_setpositionacceleration_axis.execute = (arg0: ClientScriptState): void => {
    arg0.field_2644 -= 4;
    const var1 = arg0.field_2643[arg0.field_2644];
    const var2 = arg0.field_2643[arg0.field_2644 + 1];
    const var3 = arg0.field_2643[arg0.field_2644 + 2];
    const var4 = arg0.field_2643[arg0.field_2644 + 3];
    const var5 = [
        var1 === -1 ? CameraMovement.field_1909 : var1,
        var2 === -1 ? CameraMovement.field_1909 : var2,
        var3 === -1 ? CameraMovement.field_1909 : var3
    ];
    field_5853.field_2582.method_2388().method_2393(var5);
    field_5853.field_2582.method_2388().method_2394(var4 / 1e3);
};

// 854 obf: bootstrap.zv._rxo._bcb
ClientScriptOpCode._cam2_setlookatmaxspeed_axis.execute = (arg0: ClientScriptState): void => {
    arg0.field_2644 -= 4;
    const var1 = arg0.field_2643[arg0.field_2644];
    const var2 = arg0.field_2643[arg0.field_2644 + 1];
    const var3 = arg0.field_2643[arg0.field_2644 + 2];
    field_5853.field_2582.method_2388().method_2395([var1, var2, var3]);
};

// 854 obf: bootstrap.zv._rxq._bcb
ClientScriptOpCode._cam2_setpositionmaxspeed_axis.execute = (arg0: ClientScriptState): void => {
    arg0.field_2644 -= 4;
    const var1 = arg0.field_2643[arg0.field_2644];
    const var2 = arg0.field_2643[arg0.field_2644 + 1];
    const var3 = arg0.field_2643[arg0.field_2644 + 2];
    field_5853.field_2582.method_2388().method_2396([var1, var2, var3]);
};

// 854 obf: bootstrap.zv._tar._bcb
ClientScriptOpCode._cam2_getcontrolmode.execute = (arg0: ClientScriptState): void => {
    arg0.field_2643[arg0.field_2644++] = field_5853.field_2582.method_2388().method_2412() ? 1 : 0;
};

// 854 obf: bootstrap.zv._tat._bcb
ClientScriptOpCode._cam2_getlookatmode.execute = (arg0: ClientScriptState): void => {
    arg0.field_2643[arg0.field_2644++] = field_5853.field_2582.method_2388().method_2397();
};

// 854 obf: bootstrap.zv._tau._bcb
ClientScriptOpCode._cam2_getpositionmode.execute = (arg0: ClientScriptState): void => {
    arg0.field_2643[arg0.field_2644++] = field_5853.field_2582.method_2388().method_2400();
};

// 854 obf: bootstrap.zv._rxs._bcb
ClientScriptOpCode._cam2_setcollisionmode.execute = (arg0: ClientScriptState): void => {
    arg0.field_2644 -= 2;
    const var1 = arg0.field_2643[arg0.field_2644] == 1;
    const var2 = arg0.field_2643[arg0.field_2644 + 1] == 1;
    field_5853.field_2582.method_2388().method_2413(var1, var2);
};

// 854 obf: bootstrap.zv._rxt._bcb
ClientScriptOpCode._cam2_setpositionpointcollision.execute = (arg0: ClientScriptState): void => {
    if (field_5853.field_2582.method_2388().method_2400() === PositionMode.field_2905) {
        (field_5853.field_2582.method_2388() as { method_2414: () => { method_2415: (arg0: boolean) => void } })
            .method_2414()
            .method_2415(arg0.field_2643[--arg0.field_2644] === 1);
    }
};

// 854 obf: bootstrap.zv._rxe._bcb
ClientScriptOpCode._cam2_setfieldofviewscreen.execute = (arg0: ClientScriptState): void => {
    arg0.field_2644 -= 3;
    const var1 = arg0.field_2643[arg0.field_2644];
    const var2 = arg0.field_2643[arg0.field_2644 + 1];
    const var3 = arg0.field_2643[arg0.field_2644 + 2];
    const var4 = 4 * Math.atan(var1 / 2 / var3);
    const var5 = 4 * Math.atan(var2 / 2 / var3);
    field_5853.field_2582.method_2388().method_2399(var5, var4);
};

// 854 obf: bootstrap.zv._rxw._bcb
ClientScriptOpCode._cam2_settraildistance.execute = (arg0: ClientScriptState): void => {
    arg0.field_2644 -= 2;
    const var1 = arg0.field_2643[arg0.field_2644];
    const var2 = arg0.field_2643[arg0.field_2644 + 1] / 1e3;
    field_5853.field_2582.method_2388().method_2416(var1, var2);
};

// 854 obf: bootstrap.zv._rwq._bcb
ClientScriptOpCode._cam2_setdepthplanes.execute = (arg0: ClientScriptState): void => {
    arg0.field_2644 -= 2;
    const var1 = arg0.field_2643[arg0.field_2644];
    field_5853.field_2582.method_2388().method_1241(var1);
};

// 854 obf: bootstrap.zv._ryh._bcb
ClientScriptOpCode._cam2_setsnapdistances.execute = (arg0: ClientScriptState): void => {
    arg0.field_2644 -= 3;
    field_5853.field_2582
        .method_2388()
        .method_2417(arg0.field_2643[arg0.field_2644], arg0.field_2643[arg0.field_2644 + 1], arg0.field_2643[arg0.field_2644 + 2]);
};

// 854 obf: bootstrap.zv._ryj._bcb
ClientScriptOpCode._cam2_resetsnapdistances.execute = (arg0?: ClientScriptState): void => {
    field_5853.field_2582.method_2388().method_2418();
};

// 854 obf: bootstrap.zv._ryn._bcb
ClientScriptOpCode._cam2_setlookatorientation_vector.execute = (arg0: ClientScriptState): void => {
    arg0.field_2644 -= 3;
    if (field_5853.field_2582.method_2388().method_2397() !== LookatMode.field_2910) {
        throw new Error('1904 ');
    }
    (field_5853.field_2582.method_2388() as { method_2419: () => { method_2420: (arg0: number, arg1: number, arg2: number) => void } })
        .method_2419()
        .method_2420(arg0.field_2643[arg0.field_2644], arg0.field_2643[arg0.field_2644 + 1], arg0.field_2643[arg0.field_2644 + 2]);
};

// 854 obf: bootstrap.zv._ryq._bcb
ClientScriptOpCode._cam2_setlookatorientation_yrotation.execute = (arg0: ClientScriptState): void => {
    if (field_5853.field_2582.method_2388().method_2397() !== LookatMode.field_2910) {
        throw new Error('1905 ');
    }
    (field_5853.field_2582.method_2388() as { method_2419: () => { method_2421: (arg0: number) => void } })
        .method_2419()
        .method_2421(arg0.field_2643[--arg0.field_2644]);
};

// 854 obf: bootstrap.zv._ryo._bcb
ClientScriptOpCode._cam2_setlookatorientation_xrotation.execute = (arg0: ClientScriptState): void => {
    if (field_5853.field_2582.method_2388().method_2397() !== LookatMode.field_2910) {
        throw new Error('1906 ');
    }
    (field_5853.field_2582.method_2388() as { method_2419: () => { method_2422: (arg0: number) => void } })
        .method_2419()
        .method_2422(arg0.field_2643[--arg0.field_2644]);
};

// 854 obf: bootstrap.zv._rys._bcb
ClientScriptOpCode._cam2_setlookatorientation_xmovement.execute = (arg0: ClientScriptState): void => {
    if (field_5853.field_2582.method_2388().method_2397() !== LookatMode.field_2910 || field_5853.field_2582.method_2388().method_2400() !== PositionMode.field_2905) {
        throw new Error('1907 ');
    }
    (field_5853.field_2582.method_2388() as { method_2419: () => { method_2423: (arg0: number) => void } })
        .method_2419()
        .method_2423(arg0.field_2643[--arg0.field_2644]);
};

// 854 obf: bootstrap.zv._ryu._bcb
ClientScriptOpCode._cam2_setlookatorientation_zmovement.execute = (arg0: ClientScriptState): void => {
    if (field_5853.field_2582.method_2388().method_2397() !== LookatMode.field_2910 || field_5853.field_2582.method_2388().method_2400() !== PositionMode.field_2905) {
        throw new Error('1908 ');
    }
    (field_5853.field_2582.method_2388() as { method_2419: () => { method_2424: (arg0: number) => void } })
        .method_2419()
        .method_2424(arg0.field_2643[--arg0.field_2644]);
};

// 854 obf: bootstrap.zv._ryw._bcb
ClientScriptOpCode._cam2_setlookatorientation_maxdistanceclamping.execute = (
    arg0: ClientScriptState & {
        // 854 obf: bootstrap._whs
        field_2645: { field_1468: unknown }[];
        // 854 obf: bootstrap._whq
        field_2643: unknown[];
    }
): void => {
    arg0.field_2644 -= 6;
    const var1 = arg0.field_2645[--arg0.field_2646];
    if (field_5853.field_2582.method_2388().method_2397() !== LookatMode.field_2910) {
        throw new Error('1909 ');
    }
    (
        field_5853.field_2582.method_2388() as {
            method_2419: () => {
                method_2425: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number, arg6: number) => void;
            };
        }
    )
        .method_2419()
        .method_2425(
            var1.field_1468,
            arg0.field_2643[arg0.field_2644],
            arg0.field_2643[arg0.field_2644 + 1],
            arg0.field_2643[arg0.field_2644 + 2],
            arg0.field_2643[arg0.field_2644 + 3],
            arg0.field_2643[arg0.field_2644 + 4],
            arg0.field_2643[arg0.field_2644 + 5]
        );
};

// 854 obf: bootstrap.zv._tax._bcb
ClientScriptOpCode._cam2_addeffect_shake.execute = (arg0: ClientScriptState): void => {
    arg0.field_2644 -= 3;
    const var1 = field_5853.field_2582.method_2388();
    const var2 = arg0.field_2643[arg0.field_2644];
    let var3 = arg0.field_2643[arg0.field_2644 + 1];
    const var4 = arg0.field_2643[arg0.field_2644 + 2] / 1e3;
    if (var2 === ShakeMode.field_2915 || var2 === ShakeMode.field_2916 || var2 === ShakeMode.field_2917) {
        var3 = AngleConversion.method_1848(var3);
        if (var3 < 0) {
            var3 += 2 * Math.PI;
        }
    }
    const var5 = var1.method_2426();
    const var6 = Shake({
        field_2926: var5,
        field_1066: var2,
        field_1569: var3,
        field_2928: var4
    });
    (var1 as typeof var1 & { method_2427: (arg0: unknown) => void }).method_2427(var6);
    arg0.field_2643[arg0.field_2644++] = var5;
};

// 854 obf: bootstrap.zv._tbd._bcb
ClientScriptOpCode._cam2_addeffect_ztilt.execute = (arg0: ClientScriptState): void => {
    arg0.field_2644--;
    const var1 = field_5853.field_2582.method_2388();
    const var2 = AngleConversion.method_1848(arg0.field_2643[arg0.field_2644]);
    const var3 = var1.method_2426();
    const var4 = class_44({
        field_2926: var3,
        field_2927: var2
    });
    (var1 as typeof var1 & { method_2427: (arg0: unknown) => void }).method_2427(var4);
    arg0.field_2643[arg0.field_2644++] = var3;
};

// 854 obf: bootstrap.zv._rxu._bcb
ClientScriptOpCode._cam2_updateeffect_ztilt.execute = (arg0: ClientScriptState): void => {
    arg0.field_2644 -= 2;
    const var1 = field_5853.field_2582.method_2388();
    const var2 = arg0.field_2643[arg0.field_2644];
    const var3 = AngleConversion.method_1848(arg0.field_2643[arg0.field_2644 + 1]);
    const var4 = var1.method_608(var2);
    if (var4 === undefined) {
        throw new Error('1910 ');
    }
    if ((var4 as typeof var4 & { method_2353: () => number }).method_2353() !== class_35.field_2726) {
        throw new Error('1911 ');
    }
    (var4 as typeof var4 & { method_2355: (arg0: number) => void }).method_2355(var3);
};

// 854 obf: bootstrap.zv._rxi._bcb
ClientScriptOpCode._cam2_removeeffect.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2643[--arg0.field_2644];
    field_5853.field_2582.method_2388().method_2428(var1);
};

// 854 obf: bootstrap.zv._rxk._bcb
ClientScriptOpCode._cam2_removealleffects.execute = (arg0?: ClientScriptState): void => {
    field_5853.field_2582.method_2388().method_2429();
};
