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
import { class_169 } from '../../../unidentified/class_169';
import { class_152 } from '../../../unidentified/class_152';

// 789 obf: bootstrap.po.m
let method_5145: (arg0: ClientScriptState, arg1: unknown) => void;
// 789 obf: bootstrap.po.a
let method_5146: (arg0: ClientScriptState, arg1: unknown) => void;

// 789 obf: bootstrap.po.n
let field_6493: {
    // 789 obf: bootstrap._cnp
    field_1706: {
        method_2242: () => Camera;
        method_2246: () =>
            | PositionEntity
            | { ready: () => unknown }
            | { method_2008: (arg0: Float32Array, arg1: Float64Array) => void }
            | { moveTo: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean, arg6: Float64Array) => void }
            | {
                  method_428: (
                      arg0: number,
                      arg1: number,
                      arg2: number,
                      arg3: number,
                      arg4: number,
                      arg5: boolean,
                      arg6: Float64Array
                  ) => void;
              }
            | { method_3029: (arg0: unknown, arg1: unknown) => void }
            | { method_3030: (arg0: unknown, arg1: unknown) => void }
            | {
                  method_3032: (
                      arg0: { method_2944: unknown },
                      arg1: number,
                      arg2: number,
                      arg3: { method_2944: unknown },
                      arg4: number,
                      arg5: number
                  ) => void;
              }
            | { method_3023: () => void }
            | { method_3024: () => void }
            | { method_3026: () => void }
            | { method_3025: () => void }
            | { method_2993: (arg0: number, arg1: number) => void }
            | { method_3020: (arg0: unknown, arg1: unknown) => void }
            | { method_2996: (arg0: number, arg1: number, arg2: number, arg3: number) => void }
            | { method_2994: () => unknown }
            | { method_2995: () => unknown }
            | { method_3021: () => unknown }
            | { method_3022: () => unknown };
        method_1787: (arg0: unknown) => void;
        method_2298: () => unknown;
        method_3056: (arg0: number, arg1: number) => number;
        method_3044: () => unknown;
        method_3046: (arg0: boolean) => void;
        method_3048: () => void;
        method_1050: (arg0: boolean) => void;
        method_3047: () =>
            | { method_3033: (arg0: unknown, arg1: unknown) => void }
            | { method_3034: (arg0: number, arg1: number, arg2: Float64Array, arg3: Float64Array, arg4: number) => void }
            | { method_3035: (arg0: unknown) => unknown }
            | { method_3036: (arg0: number) => unknown; field_3352: number };
        method_3045: () => Camera;
    };

    // 789 obf: bootstrap._ckb
    method_1784: () => unknown;
    // 789 obf: bootstrap._ckr
    sceneManager: typeof SceneManager;
    // 789 obf: bootstrap._bxb
    field_1482: typeof GameStateManager;
    // 789 obf: bootstrap._coj
    interfaceManager: { method_3041: () => { getCurrentWidth: () => number; getCurrentHeight: () => number } };
};
// 789 obf: bootstrap.po.e
let field_6494: {
    // 789 obf: bootstrap._cac
    getGraphicsDefaults: () => { method_1783: () => unknown };
};

// 789 obf: bootstrap.po.f
// 789 obf: bootstrap.po
export class Camera_ {
    private constructor() {}

    // 789 obf: bootstrap.po._bi
    static method_27(
        arg0: {
            // 789 obf: bootstrap._cnp
            field_1706: {
                method_2242: () => Camera;
                method_2246: () =>
                    | PositionEntity
                    | { ready: () => unknown }
                    | { method_2008: (arg0: Float32Array, arg1: Float64Array) => void }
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
                          method_428: (
                              arg0: number,
                              arg1: number,
                              arg2: number,
                              arg3: number,
                              arg4: number,
                              arg5: boolean,
                              arg6: Float64Array
                          ) => void;
                      }
                    | { method_3029: (arg0: unknown, arg1: unknown) => void }
                    | { method_3030: (arg0: unknown, arg1: unknown) => void }
                    | {
                          method_3032: (
                              arg0: { method_2944: unknown },
                              arg1: number,
                              arg2: number,
                              arg3: { method_2944: unknown },
                              arg4: number,
                              arg5: number
                          ) => void;
                      }
                    | { method_3023: () => void }
                    | { method_3024: () => void }
                    | { method_3026: () => void }
                    | { method_3025: () => void }
                    | { method_2993: (arg0: number, arg1: number) => void }
                    | { method_3020: (arg0: unknown, arg1: unknown) => void }
                    | { method_2996: (arg0: number, arg1: number, arg2: number, arg3: number) => void }
                    | { method_2994: () => unknown }
                    | { method_2995: () => unknown }
                    | { method_3021: () => unknown }
                    | { method_3022: () => unknown };
                method_1787: (arg0: unknown) => void;
                method_2298: () => unknown;
                method_3056: (arg0: number, arg1: number) => number;
                method_3044: () => unknown;
                method_3046: (arg0: boolean) => void;
                method_3048: () => void;
                method_1050: (arg0: boolean) => void;
                method_3047: () =>
                    | { method_3033: (arg0: unknown, arg1: unknown) => void }
                    | { method_3034: (arg0: number, arg1: number, arg2: Float64Array, arg3: Float64Array, arg4: number) => void }
                    | { method_3035: (arg0: unknown) => unknown }
                    | { method_3036: (arg0: number) => unknown; field_3352: number };
                method_3045: () => Camera;
            };

            // 789 obf: bootstrap._ckb
            method_1784: () => unknown;
            // 789 obf: bootstrap._ckr
            sceneManager: typeof SceneManager;
            // 789 obf: bootstrap._bxb
            field_1482: typeof GameStateManager;
            // 789 obf: bootstrap._coj
            interfaceManager: { method_3041: () => { getCurrentWidth: () => number; getCurrentHeight: () => number } };
        },
        arg1: {
            // 789 obf: bootstrap._cac
            getGraphicsDefaults: () => { method_1783: () => unknown };
        }
    ): void {
        field_6493 = arg0;
        field_6494 = arg1;
    }
}
// 789 obf: bootstrap.po.g
const field_6496 = new Float64Array(3);
// 789 obf: bootstrap.po.j
const field_6497 = new Float64Array(3);
// 789 obf: bootstrap.po.i
const field_6498 = new Float64Array(3);
// 789 obf: bootstrap.po.h
const field_6499 = new Float64Array(3);
// 789 obf: bootstrap.po.d
const field_6500 = quat4.create();
// 789 obf: bootstrap.po.c
const field_6501 = [1, 0, 0];
// 789 obf: bootstrap.po.b
const field_6502 = [0, 1, 0];
// 789 obf: bootstrap.po.o
const field_6503 = [0, 0, 1];
// 789 obf: bootstrap.po.k
const field_6504 = 1e3;

// 789 obf: bootstrap.ww._sgv._bbn
ClientScriptOpCode._cam_modeisfollowplayer.execute = (arg0: ClientScriptState): void => {
    arg0.field_2153[arg0.field_2154++] = field_6493.field_1706.method_2242().method_2973() === CameraState.field_3316 ? 1 : 0;
};

// 789 obf: bootstrap.ww._rbn._bbn
ClientScriptOpCode._cam_forceangle.execute = (arg0: ClientScriptState) => {
    if (!field_6493.method_1784()) {
        return true;
    }
    const var1 = field_6493.field_1706.method_2246();
    if (!(var1 as typeof var1 & { ready: () => unknown }).ready()) {
        return true;
    }
    arg0.field_2154 -= 2;
    let var2 = arg0.field_2153[arg0.field_2154 + 1];
    let var3 = arg0.field_2153[arg0.field_2154];
    if ((var1 as typeof var1 & { method_2003: () => unknown }).method_2003()) {
        var3 = Math.min(CameraHelpers.field_2159, Math.max(CameraHelpers.field_2158, var3));
        var2 %= AngleUtils_.field_1589;
        if (var2 < 0) {
            var2 += AngleUtils_.field_1589;
        }
    }
    CameraHelpers.method_1959(var3, var2, 0, field_6500);
    (var1 as typeof var1 & { method_2009: (arg0: Float32Array<ArrayBuffer>, arg1: number, arg2: number) => void }).method_2009(
        field_6500,
        var3,
        var2
    );
};

// 789 obf: bootstrap.ww._rbu._bbn
ClientScriptOpCode._cam_setfollowheight.execute = (arg0: ClientScriptState): void => {
    --arg0.field_2154;
};

// 789 obf: bootstrap.ww._sge._bbn
ClientScriptOpCode._cam_getfollowheight.execute = (arg0: ClientScriptState): void => {
    arg0.field_2153[arg0.field_2154++] = 0;
};

// 789 obf: bootstrap.ww._sgc._bbn
ClientScriptOpCode._cam_getangle_xa.execute = (arg0: ClientScriptState) => {
    if (!field_6493.method_1784() || !(field_6493.field_1706.method_2246() as { ready: () => unknown }).ready()) {
        return true;
    }
    (
        field_6493.field_1706.method_2246() as { method_2008: (arg0: Float32Array<ArrayBuffer>, arg1: Float64Array<ArrayBuffer>) => void }
    ).method_2008(field_6500, field_6496);
    arg0.field_2153[arg0.field_2154++] = field_6496[0];
};

// 789 obf: bootstrap.ww._sgd._bbn
ClientScriptOpCode._cam_getangle_ya.execute = (arg0: ClientScriptState) => {
    if (!field_6493.method_1784() || !(field_6493.field_1706.method_2246() as { ready: () => unknown }).ready()) {
        return true;
    }
    (
        field_6493.field_1706.method_2246() as { method_2008: (arg0: Float32Array<ArrayBuffer>, arg1: Float64Array<ArrayBuffer>) => void }
    ).method_2008(field_6500, field_6496);
    arg0.field_2153[arg0.field_2154++] = field_6496[1];
};

// 789 obf: bootstrap.ww._rbm._bbn
ClientScriptOpCode._cam_reset.execute = (arg0?: ClientScriptState): void => {
    field_6493.field_1706.method_1787(field_6494.getGraphicsDefaults().method_1783());
};

// 789 obf: bootstrap.ww._sgt._bbn
ClientScriptOpCode._cam2_legacycam_ready.execute = (arg0: ClientScriptState): void => {
    arg0.field_2153[arg0.field_2154++] = (field_6493.field_1706.method_2246() as { ready: () => unknown }).ready() ? 1 : 0;
};

// 789 obf: bootstrap.ww._rbj._bbn
ClientScriptOpCode._cam_moveto.execute = (arg0: ClientScriptState) => {
    if (!field_6493.method_1784() || !(field_6493.field_1706.method_2246() as { ready: () => unknown }).ready()) {
        return true;
    }
    arg0.field_2154 -= 4;
    const var1 = arg0.field_2153[arg0.field_2154];
    let var2 = arg0.field_2153[arg0.field_2154 + 1] << MapConstants.field_102;
    const var3 = arg0.field_2153[arg0.field_2154 + 2];
    const var4 = arg0.field_2153[arg0.field_2154 + 3];
    const var5 = field_6493.field_1706.method_2298();
    const var6 = ((var1 >> 14) & 16383) * MapConstants.field_101 + MapConstants.field_101 / 2;
    const var7 = (var1 & 16383) * MapConstants.field_101 + MapConstants.field_101 / 2;
    const var8 = field_6493.field_1706.method_3056(var6, var7);
    if (var8 === -1) {
        arg0.field_2154 += 4;
        return true;
    }
    var2 += var8;
    const var9 = field_6493.field_1706.method_3044();
    field_6493.field_1706.method_2242().method_564(field_6496);
    if (var9) {
        field_6493.field_1706.method_3046(false);
    }
    (
        field_6493.field_1706.method_2246() as {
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
    ).moveTo(var6, var7, var2, var3, var4, true, field_6496);
    if (var9) {
        field_6493.field_1706.method_2242().method_3003(field_6496);
        (
            field_6493.field_1706.method_2246() as {
                method_428: (
                    arg0: number,
                    arg1: number,
                    arg2: number,
                    arg3: number,
                    arg4: number,
                    arg5: boolean,
                    arg6: Float64Array<ArrayBuffer>
                ) => void;
            }
        ).method_428(field_6496[0], field_6496[2], field_6496[1], var3, CameraHelpers.field_2167, true, field_6496);
    }
};

// 789 obf: bootstrap.ww._rbk._bbn
ClientScriptOpCode._cam_lookat.execute = (arg0: ClientScriptState) => {
    if (!field_6493.method_1784() || !(field_6493.field_1706.method_2246() as { ready: () => unknown }).ready()) {
        return true;
    }
    arg0.field_2154 -= 4;
    const var1 = arg0.field_2153[arg0.field_2154];
    let var2 = arg0.field_2153[arg0.field_2154 + 1] << MapConstants.field_102;
    const var3 = arg0.field_2153[arg0.field_2154 + 2];
    const var4 = arg0.field_2153[arg0.field_2154 + 3];
    const var5 = field_6493.field_1706.method_2298();
    const var6 = ((var1 >> 14) & 16383) * MapConstants.field_101 + MapConstants.field_101 / 2;
    const var7 = (var1 & 16383) * MapConstants.field_101 + MapConstants.field_101 / 2;
    const var8 = field_6493.field_1706.method_3056(var6, var7);
    if (var8 === -1) {
        arg0.field_2154 += 4;
        return true;
    }
    var2 += var8;
    const var9 = field_6493.field_1706.method_3044();
    field_6493.field_1706.method_2242().method_3003(field_6496);
    if (var9) {
        field_6493.field_1706.method_3046(false);
    }
    (
        field_6493.field_1706.method_2246() as {
            method_428: (
                arg0: number,
                arg1: number,
                arg2: number,
                arg3: number,
                arg4: number,
                arg5: boolean,
                arg6: Float64Array<ArrayBuffer>
            ) => void;
        }
    ).method_428(var6, var7, var2, var3, var4, true, field_6496);
    if (var9) {
        field_6493.field_1706.method_2242().method_564(field_6496);
        (
            field_6493.field_1706.method_2246() as {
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
        ).moveTo(field_6496[0], field_6496[2], field_6496[1], var3, CameraHelpers.field_2167, true, field_6496);
    }
};

// 789 obf: bootstrap.ww._rbw._bbn
ClientScriptOpCode._cam_followcoord.execute = (arg0: ClientScriptState) => {
    if (!field_6493.method_1784() || !(field_6493.field_1706.method_2246() as { ready: () => unknown }).ready()) {
        return true;
    }
    const var1 = arg0.field_2153[--arg0.field_2154];
    const var2 = ((var1 >> 14) & 16383) * MapConstants.field_101 + MapConstants.field_101 / 2;
    const var3 = (var1 & 16383) * MapConstants.field_101 + MapConstants.field_101 / 2;
    const var4 = field_6493.field_1706.method_3056(var2, var3);
    if (var4 === -1) {
        arg0.field_2154++;
        return true;
    }
    const var5 = CameraHelpers.method_1961(var2, var3, var4, field_6493.sceneManager.method_1785());
    if (field_6494.getGraphicsDefaults().method_1783()) {
        field_6493.field_1706.method_3046(false);
    }
    (field_6493.field_1706.method_2246() as { method_3029: (arg0: unknown, arg1: unknown) => void }).method_3029(
        var5,
        field_6493.field_1482.method_1492()
    );
};

// 789 obf: bootstrap.ww._rql._bbn
ClientScriptOpCode._movecoord.execute = (arg0: ClientScriptState): void => {
    arg0.field_2154 -= 4;
    let var1 = arg0.field_2153[arg0.field_2154];
    const var2 = arg0.field_2153[arg0.field_2154 + 1];
    const var3 = arg0.field_2153[arg0.field_2154 + 2];
    const var4 = arg0.field_2153[arg0.field_2154 + 3];
    var1 += var2 << 14;
    var1 += var3 << 28;
    var1 += var4;
    arg0.field_2153[arg0.field_2154++] = var1;
};

// 789 obf: bootstrap.ww._rbx._bbn
ClientScriptOpCode._cam_smoothreset.execute = (arg0?: ClientScriptState) => {
    if (field_6494.getGraphicsDefaults().method_1783()) {
        field_6493.field_1706.method_3048();
    } else {
        if (!field_6493.method_1784() || !(field_6493.field_1706.method_2246() as { ready: () => unknown }).ready()) {
            return true;
        }
        const var1 = field_6493.method_1784();
        if (var1 !== undefined) {
            (field_6493.field_1706.method_2246() as { method_3030: (arg0: unknown, arg1: unknown) => void }).method_3030(
                (var1 as typeof var1 & { method_1629: () => unknown }).method_1629(),
                field_6493.field_1482.method_1492()
            );
        }
    }
};

// 789 obf: bootstrap.ww._rbz._bbn
ClientScriptOpCode._cam_removeroof.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2153[--arg0.field_2154];
    field_6493.field_1706.method_1050(var1 !== -1);
};

// 789 obf: bootstrap.ww._ram._bbn
ClientScriptOpCode._spline_new.execute = (arg0: ClientScriptState): void => {
    arg0.field_2154 -= 2;
    const var1 = arg0.field_2153[arg0.field_2154];
    const var2 = arg0.field_2153[arg0.field_2154 + 1];
    (
        field_6493.field_1706.method_3047() as (
            | { method_3033: (arg0: unknown, arg1: unknown) => void }
            | { method_3034: (arg0: number, arg1: number, arg2: Float64Array, arg3: Float64Array, arg4: number) => void }
            | { method_3035: (arg0: unknown) => unknown }
            | { method_3036: (arg0: number) => unknown; field_3352: number }
        ) & { method_3033: (arg0: number, arg1: number) => void }
    ).method_3033(var1, var2);
};

// 789 obf: bootstrap.ww._rao._bbn
ClientScriptOpCode._spline_addpoint.execute = (arg0: ClientScriptState): void => {
    arg0.field_2154 -= 7;
    const var1 = arg0.field_2153[arg0.field_2154];
    const var2 = arg0.field_2153[arg0.field_2154 + 1];
    const var3 = arg0.field_2153[arg0.field_2154 + 2];
    const var4 = arg0.field_2153[arg0.field_2154 + 3];
    const var5 = arg0.field_2153[arg0.field_2154 + 4];
    const var6 = arg0.field_2153[arg0.field_2154 + 5];
    const var7 = AngleConversion.method_1577(arg0.field_2153[arg0.field_2154 + 6]);
    field_6496[0] = ((var3 >> 14) & (16383 + 0.5)) * MapConstants.field_101;
    field_6496[1] = var4 << MapConstants.field_102;
    field_6496[2] = (var3 & (16383 + 0.5)) * MapConstants.field_101;
    field_6497[0] = ((var5 >> 14) & (16383 + 0.5)) * MapConstants.field_101;
    field_6497[1] = var6 << MapConstants.field_102;
    field_6497[2] = (var5 & (16383 + 0.5)) * MapConstants.field_101;
    (
        field_6493.field_1706.method_3047() as (
            | { method_3033: (arg0: unknown, arg1: unknown) => void }
            | { method_3034: (arg0: number, arg1: number, arg2: Float64Array, arg3: Float64Array, arg4: number) => void }
            | { method_3035: (arg0: unknown) => unknown }
            | { method_3036: (arg0: number) => unknown; field_3352: number }
        ) & {
            method_3034: (
                arg0: number,
                arg1: number,
                arg2: Float64Array<ArrayBuffer>,
                arg3: Float64Array<ArrayBuffer>,
                arg4: number
            ) => void;
        }
    ).method_3034(var1, var2, field_6496, field_6497, var7);
};

// 789 obf: bootstrap.ww._sfm._bbn
ClientScriptOpCode._spline_length.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2153[--arg0.field_2154];
    const var2 = (
        field_6493.field_1706.method_3047() as (
            | { method_3033: (arg0: unknown, arg1: unknown) => void }
            | { method_3034: (arg0: number, arg1: number, arg2: Float64Array, arg3: Float64Array, arg4: number) => void }
            | { method_3035: (arg0: unknown) => unknown }
            | { method_3036: (arg0: number) => unknown; field_3352: number }
        ) & { method_3035: (arg0: number) => number }
    ).method_3035(var1);
    arg0.field_2153[arg0.field_2154++] = var2;
};

// 789 obf: bootstrap.ww._rbl._bbn
ClientScriptOpCode._cam_movealong.execute = (arg0: ClientScriptState) => {
    if (!field_6493.method_1784() || !(field_6493.field_1706.method_2246() as { ready: () => unknown }).ready()) {
        return true;
    }
    arg0.field_2154 -= 6;
    const var1 = field_6493.field_1706.method_3047();
    const var2 = arg0.field_2153[arg0.field_2154];
    let var3 = (var1 as typeof var1 & { method_3036: (arg0: number) => unknown }).method_3036(var2);
    if (var3 === undefined) {
        throw new Error('1297 ');
    }
    const var4 = arg0.field_2153[arg0.field_2154 + 1];
    var3 = (var3 as typeof var3 & { method_2944: (arg0: number, arg1: number) => unknown }).method_2944(var4, var4 + 1);
    const var5 = arg0.field_2153[arg0.field_2154 + 2];
    const var6 = arg0.field_2153[arg0.field_2154 + 3];
    const var7 = var5 / (var1 as typeof var1 & { field_3352: number }).field_3352;
    const var8 = var6 / (var1 as typeof var1 & { field_3352: number }).field_3352;
    const var9 = arg0.field_2153[arg0.field_2154 + 4];
    let var10 = (var1 as typeof var1 & { method_3036: (arg0: number) => unknown }).method_3036(var9);
    if (var10 === undefined) {
        throw new Error('1298 ');
    }
    const var11 = arg0.field_2153[arg0.field_2154 + 5];
    var10 = (var10 as typeof var10 & { method_2944: (arg0: number, arg1: number) => unknown }).method_2944(var11, var11 + 1);
    const var12 = var5 / (var1 as typeof var1 & { field_3352: number }).field_3352;
    const var13 = var6 / (var1 as typeof var1 & { field_3352: number }).field_3352;
    if (field_6494.getGraphicsDefaults().method_1783()) {
        field_6493.field_1706.method_3046(false);
    }
    (
        field_6493.field_1706.method_2246() as {
            method_3032: (arg0: unknown, arg1: number, arg2: number, arg3: unknown, arg4: number, arg5: number) => void;
        }
    ).method_3032(var3, var7, var8, var10, var12, var13);
};

// 789 obf: bootstrap.ww._rbo._bbn
ClientScriptOpCode._cam_inc_x.execute = (arg0?: ClientScriptState) => {
    if (!field_6493.method_1784() || !(field_6493.field_1706.method_2246() as { ready: () => unknown }).ready()) {
        return true;
    }
    (field_6493.field_1706.method_2246() as { method_3023: () => void }).method_3023();
};

// 789 obf: bootstrap.ww._rbq._bbn
ClientScriptOpCode._cam_dec_x.execute = (arg0?: ClientScriptState) => {
    if (!field_6493.method_1784() || !(field_6493.field_1706.method_2246() as { ready: () => unknown }).ready()) {
        return true;
    }
    (field_6493.field_1706.method_2246() as { method_3024: () => void }).method_3024();
};

// 789 obf: bootstrap.ww._rbr._bbn
ClientScriptOpCode._cam_inc_y.execute = (arg0?: ClientScriptState) => {
    if (!field_6493.method_1784() || !(field_6493.field_1706.method_2246() as { ready: () => unknown }).ready()) {
        return true;
    }
    (field_6493.field_1706.method_2246() as { method_3026: () => void }).method_3026();
};

// 789 obf: bootstrap.ww._rbt._bbn
ClientScriptOpCode._cam_dec_y.execute = (arg0?: ClientScriptState) => {
    if (!field_6493.method_1784() || !(field_6493.field_1706.method_2246() as { ready: () => unknown }).ready()) {
        return true;
    }
    (field_6493.field_1706.method_2246() as { method_3025: () => void }).method_3025();
};

// 789 obf: bootstrap.ww._rha._bbn
ClientScriptOpCode._viewport_setfov.execute = (arg0: ClientScriptState): void => {
    arg0.field_2154 -= 2;
    let var1 = arg0.field_2153[arg0.field_2154];
    let var2 = arg0.field_2153[arg0.field_2154 + 1];
    var1 = (CameraHelpers.field_2164 * 256) / var1;
    var2 = (CameraHelpers.field_2164 * 256) / var2;
    (field_6493.field_1706.method_2246() as { method_2993: (arg0: number, arg1: number) => void }).method_2993(var1, var2);
    field_6493.field_1706.method_3045().method_2993(var1, var2);
};

// 789 obf: bootstrap.ww._rhc._bbn
ClientScriptOpCode._viewport_setzoom.execute = (arg0: ClientScriptState): void => {
    arg0.field_2154 -= 2;
    (field_6493.field_1706.method_2246() as { method_3020: (arg0: number, arg1: number) => void }).method_3020(
        arg0.field_2153[arg0.field_2154],
        arg0.field_2153[arg0.field_2154 + 1]
    );
};

// 789 obf: bootstrap.ww._rhe._bbn
ClientScriptOpCode._viewport_clampfov.execute = (arg0: ClientScriptState): void => {
    arg0.field_2154 -= 4;
    let var1 = arg0.field_2153[arg0.field_2154];
    if (var1 <= 0) {
        var1 = 0;
    } else {
        var1 = (CameraHelpers.field_2164 * 256) / var1;
    }
    let var2 = arg0.field_2153[arg0.field_2154 + 1];
    if (var2 <= 0) {
        var2 = 0;
    } else {
        var2 = (CameraHelpers.field_2164 * 256) / var2;
    }
    let var3 = arg0.field_2153[arg0.field_2154 + 2];
    if (var3 <= 0) {
        var3 = 0;
    } else {
        var3 = (CameraHelpers.field_2165 * 256 * CameraHelpers.field_2163) / var3;
    }
    let var4 = arg0.field_2153[arg0.field_2154 + 3];
    if (var4 <= 0) {
        var4 = 0;
    } else {
        var4 = (CameraHelpers.field_2165 * 256 * CameraHelpers.field_2163) / var4;
    }
    (field_6493.field_1706.method_2246() as { method_2996: (arg0: number, arg1: number, arg2: number, arg3: number) => void }).method_2996(
        var1,
        var2,
        var3,
        var4
    );
    field_6493.field_1706.method_3045().method_2996(var1, var2, var3, var4);
};

// 789 obf: bootstrap.ww._skp._bbn
ClientScriptOpCode._viewport_geteffectivesize.execute = (arg0: ClientScriptState): void => {
    const var1 = field_6493.interfaceManager.method_3041();
    if (var1 !== undefined) {
        arg0.field_2153[arg0.field_2154++] = var1.getCurrentWidth();
        arg0.field_2153[arg0.field_2154++] = var1.getCurrentHeight();
    } else {
        arg0.field_2153[arg0.field_2154++] = -1;
        arg0.field_2153[arg0.field_2154++] = -1;
    }
};

// 789 obf: bootstrap.ww._skr._bbn
ClientScriptOpCode._viewport_getfov.execute = (arg0: ClientScriptState): void => {
    arg0.field_2153[arg0.field_2154++] = (field_6493.field_1706.method_2246() as { method_2994: () => number }).method_2994();
    arg0.field_2153[arg0.field_2154++] = (field_6493.field_1706.method_2246() as { method_2995: () => number }).method_2995();
};

// 789 obf: bootstrap.ww._skq._bbn
ClientScriptOpCode._viewport_getzoom.execute = (arg0: ClientScriptState): void => {
    arg0.field_2153[arg0.field_2154++] = (field_6493.field_1706.method_2246() as { method_3021: () => number }).method_3021();
    arg0.field_2153[arg0.field_2154++] = (field_6493.field_1706.method_2246() as { method_3022: () => number }).method_3022();
};

// 789 obf: bootstrap.ww._sgs._bbn
ClientScriptOpCode._cam2_isenabled.execute = (arg0: ClientScriptState): void => {
    arg0.field_2153[arg0.field_2154++] = field_6493.field_1706.method_2242().method_2973() === CameraState.field_3321 ? 1 : 0;
};

// 789 obf: bootstrap.ww._rdt._bbn
ClientScriptOpCode._cam2_enable.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2153[--arg0.field_2154] === 1;
    field_6493.field_1706.method_3046(var1);
};

// 789 obf: bootstrap.ww._rcb._bbn
ClientScriptOpCode._cam2_setlookatmode.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2153[--arg0.field_2154];
    field_6493.field_1706.method_3045().method_2979(var1, false);
};

// 789 obf: bootstrap.ww._rcc._bbn
ClientScriptOpCode._cam2_setpositionmode.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2153[--arg0.field_2154];
    field_6493.field_1706.method_3045().method_2981(var1, false);
};

// 789 obf: bootstrap.ww._rcd._bbn
ClientScriptOpCode._cam2_setlookatacceleration.execute = (arg0: ClientScriptState): void => {
    arg0.field_2154 -= 2;
    let var1 = arg0.field_2153[arg0.field_2154];
    const var2 = arg0.field_2153[arg0.field_2154 + 1];
    if (var1 === -1) {
        var1 = CameraMovement.field_3298;
    }
    field_6496[0] = var1;
    field_6496[1] = var1;
    field_6496[2] = var1;
    field_6493.field_1706.method_3045().method_3007(field_6496);
    field_6493.field_1706.method_3045().method_3005(var2 / field_6504);
};

// 789 obf: bootstrap.ww._rce._bbn
ClientScriptOpCode._cam2_setpositionacceleration.execute = (arg0: ClientScriptState): void => {
    arg0.field_2154 -= 2;
    let var1 = arg0.field_2153[arg0.field_2154];
    const var2 = arg0.field_2153[arg0.field_2154 + 1];
    if (var1 === -1) {
        var1 = CameraMovement.field_3298;
    }
    field_6496[0] = var1;
    field_6496[1] = var1;
    field_6496[2] = var1;
    field_6493.field_1706.method_3045().method_3008(field_6496);
    field_6493.field_1706.method_3045().method_3006(var2 / field_6504);
};

// 789 obf: bootstrap.ww._rcf._bbn
ClientScriptOpCode._cam2_setlookatmaxspeed.execute = (arg0: ClientScriptState): void => {
    arg0.field_2154 -= 2;
    const var1 = arg0.field_2153[arg0.field_2154];
    field_6496[0] = var1;
    field_6496[1] = var1;
    field_6496[2] = var1;
    field_6493.field_1706.method_3045().method_3009(field_6496);
};

// 789 obf: bootstrap.ww._rch._bbn
ClientScriptOpCode._cam2_setpositionmaxspeed.execute = (arg0: ClientScriptState): void => {
    arg0.field_2154 -= 2;
    const var1 = arg0.field_2153[arg0.field_2154];
    field_6496[0] = var1;
    field_6496[1] = var1;
    field_6496[2] = var1;
    field_6493.field_1706.method_3045().method_3010(field_6496);
};

// 789 obf: bootstrap.ww._rck._bbn
ClientScriptOpCode._cam2_setlookatpoint_point.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2155[--arg0.field_2156];
    if (field_6493.field_1706.method_3045().method_2978() === LookatMode.field_2232) {
        field_6493.field_1706.method_3045().method_3014(var1);
    }
};

// 789 obf: bootstrap.ww._rcj._bbn
ClientScriptOpCode._cam2_setfieldofview.execute = (arg0: ClientScriptState): void => {
    arg0.field_2154 -= 2;
    let var1 = 2 * arg0.field_2153[arg0.field_2154];
    let var2 = 2 * arg0.field_2153[arg0.field_2154 + 1];
    var1 = AngleConversion.method_1577(var1);
    var2 = AngleConversion.method_1577(var2);
    if (var1 < 0) {
        var1 += 2 * Math.PI;
    }
    if (var2 < 0) {
        var2 += 2 * Math.PI;
    }
    field_6493.field_1706.method_3045().method_2998(var2, var1);
};

// 789 obf: bootstrap.ww._rcm._bbn
ClientScriptOpCode._cam2_setpositionpoint_point.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2155[--arg0.field_2156];
    if (field_6493.field_1706.method_3045().method_2980() === PositionMode.field_2232) {
        field_6493.field_1706.method_3045().method_3015(var1);
    }
};

// 789 obf: bootstrap.ww._rcy._bbn
ClientScriptOpCode._cam2_setlookatspline_spline.execute = (arg0?: ClientScriptState): void => {
    if (field_6493.field_1706.method_3045().method_2978() === LookatMode.field_2233) {
    }
};

// 789 obf: bootstrap.ww._rcw._bbn
ClientScriptOpCode._cam2_setpositionspline_spline.execute = (arg0?: ClientScriptState): void => {
    if (field_6493.field_1706.method_3045().method_2980() === PositionMode.field_2233) {
    }
};

// 789 obf: bootstrap.ww._sgn._bbn
ClientScriptOpCode._cam2_getpositionentity_lookatangleoffsets.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2153[--arg0.field_2154];
    if (field_6493.field_1706.method_3045().method_2978() === LookatMode.field_1620 && field_6493.field_1706.method_3045().method_2980() === PositionMode.field_1620) {
        const var2 = field_6496;
        field_6493.field_1706.method_3045().method_3000(var2);
        const var3 = (vec3.set as ((arg0: typeof var2, arg1: typeof field_6497) => unknown[]) & typeof vec3.set)(var2, field_6497);
        (var3[1] as number) += var1;
        const var4 = field_6498;
        field_6493.field_1706.method_3045().method_3003(var4);
        const var5 = field_6499;
        (vec3.method_370 as ((arg0: typeof var4, arg1: typeof var3, arg2: typeof var5) => number[]) & typeof vec3.method_370)(
            var4,
            var3,
            var5
        );
        (vec3.normalize as ((arg0: typeof var5) => number[]) & typeof vec3.normalize)(var5);
        field_6493.field_1706.method_3045().method_3002(field_6497);
        const var6 = (vec3.length as ((arg0: typeof field_6497) => unknown) & typeof vec3.length)(field_6497);
        const var7 = (
            IntersectionTests.method_2022 as ((
                arg0: typeof var4,
                arg1: typeof var5,
                arg2: typeof var2,
                arg3: typeof var6
            ) => Float32Array<ArrayBufferLike>[] | undefined) &
                typeof IntersectionTests.method_2022
        )(var4, var5, var2, var6);
        let var8: ReturnType<NonNullable<typeof vec3.set>> | undefined = undefined;
        if (var7 === undefined) {
            throw new Error('1299 ');
        } else if ((var7 as typeof var7 & { field_2180: unknown }).field_2180 === undefined) {
            var8 = (vec3.set as ((arg0: unknown[], arg1: typeof field_6499) => unknown[]) & typeof vec3.set)(
                (var7 as typeof var7 & { field_2179: unknown[] }).field_2179,
                field_6499
            );
        } else if (vec3.length((vec3.method_370 as ((arg0: typeof var4, arg1: number[], arg2: typeof field_6499) => number[]) & typeof vec3.method_370)(var4, (var7 as typeof var7 & { field_2179: number[] }).field_2179, field_6499)) < vec3.length((vec3.method_370 as ((arg0: typeof var4, arg1: number[], arg2: typeof field_6499) => number[]) & typeof vec3.method_370)(var4, (var7 as typeof var7 & { field_2180: number[] }).field_2180, field_6499))) {
            var8 = (vec3.set as ((arg0: unknown[], arg1: typeof field_6499) => unknown[]) & typeof vec3.set)(
                (var7 as typeof var7 & { field_2180: unknown[] }).field_2180,
                field_6499
            );
        } else {
            var8 = (vec3.set as ((arg0: unknown[], arg1: typeof field_6499) => unknown[]) & typeof vec3.set)(
                (var7 as typeof var7 & { field_2179: unknown[] }).field_2179,
                field_6499
            );
        }

        const var9 = Math.atan2(var2[0] - (var8[0] as number), var2[2] - (var8[2] as number));
        arg0.field_2153[arg0.field_2154++] = 0;
        arg0.field_2153[arg0.field_2154++] = AngleConversion.method_1579(-var9);
    } else {
        throw new Error('1300 ');
    }
};

// 789 obf: bootstrap.ww._sgo._bbn
ClientScriptOpCode._cam2_getpositionentity_lookatangle.execute = (arg0: ClientScriptState): void => {
    if (field_6493.field_1706.method_3045().method_2978() === LookatMode.field_1620 && field_6493.field_1706.method_3045().method_2980() === PositionMode.field_1620) {
        const var1 = field_6496;
        field_6493.field_1706.method_3045().method_3000(var1);
        const var2 = field_6497;
        field_6493.field_1706.method_3045().method_2827(field_6497);
        (vec3.method_370 as ((arg0: typeof var1, arg1: typeof var2, arg2: typeof field_6498) => number[]) & typeof vec3.method_370)(
            var1,
            var2,
            field_6498
        );
        const var3 = Math.atan2(field_6498[0], field_6498[2]);
        arg0.field_2153[arg0.field_2154++] = AngleConversion.method_1579(-var3);
    } else {
        throw new Error('1301 ');
    }
};

// 789 obf: bootstrap.ww._sgp._bbn
ClientScriptOpCode._cam2_getpositionentity_lookatdistance.execute = (arg0: ClientScriptState): void => {
    if (field_6493.field_1706.method_3045().method_2978() === LookatMode.field_1620 && field_6493.field_1706.method_3045().method_2980() === PositionMode.field_1620) {
        const var1 = field_6496;
        field_6493.field_1706.method_3045().method_3000(field_6496);
        const var2 = field_6497;
        field_6493.field_1706.method_3045().method_2827(field_6497);
        (vec3.method_370 as ((arg0: typeof var1, arg1: typeof var2, arg2: typeof field_6498) => number[]) & typeof vec3.method_370)(
            var1,
            var2,
            field_6498
        );
        arg0.field_2153[arg0.field_2154++] = (vec3.length as ((arg0: typeof field_6498) => number) & typeof vec3.length)(field_6498);
    } else {
        throw new Error('1302 ');
    }
};

// 789 obf: bootstrap.ww._sgj._bbn
ClientScriptOpCode._cam2_getpositionentity_angleoffsets.execute = (arg0: ClientScriptState): void => {
    if (field_6493.field_1706.method_3045().method_2980() === PositionMode.field_1620) {
        field_6493.field_1706.method_3045().method_2008(field_6500);
        quat4.method_414(field_6500, field_6503, field_6496);
        const var1 = Math.PI / 2 - Math.acos(field_6496[1]);
        const var2 = Math.atan2(field_6496[0], field_6496[2]);
        const var3 = AngleConversion.method_1579(var1);
        const var4 = AngleConversion.method_1579(var2);
        arg0.field_2153[arg0.field_2154++] = var3;
        arg0.field_2153[arg0.field_2154++] = var4;
    } else {
        throw new Error('1303 ');
    }
};

// 789 obf: bootstrap.ww._rcs._bbn
ClientScriptOpCode.field_2068.execute = (arg0: ClientScriptState): void => {
    if (field_6493.field_1706.method_3045().method_2980() !== PositionMode.field_1620) {
        throw new Error('1304 ');
    }
    const var1 = field_6493.method_1784();
    if (var1 !== undefined) {
        method_5145(arg0, (var1 as typeof var1 & { method_1629: () => unknown }).method_1629());
    } else {
        throw new Error('1305 ');
    }
};

// 789 obf: bootstrap.ww._rcu._bbn
ClientScriptOpCode._cam2_setpositionentity_npc.execute = (
    arg0: ClientScriptState & {
        // 789 obf: bootstrap._sk
        field_3814: unknown;
    }
): void => {
    if (field_6493.field_1706.method_3045().method_2980() !== PositionMode.field_1620) {
        throw new Error('1306 ');
    }
    method_5145(arg0, arg0.field_3814);
};

// 789 obf: bootstrap.po.m
method_5145 = (arg0: ClientScriptState, arg1: unknown): void => {
    arg0.field_2154 -= 7;
    const var1 = arg0.field_2153[arg0.field_2154];
    const var2 = arg0.field_2153[arg0.field_2154 + 1];
    const var3 = arg0.field_2153[arg0.field_2154 + 2];
    const var4 = arg0.field_2153[arg0.field_2154 + 3];
    const var5 = arg0.field_2153[arg0.field_2154 + 4];
    const var6 = arg0.field_2153[arg0.field_2154 + 5] === 1;
    const var7 = arg0.field_2153[arg0.field_2154 + 6];
    field_6493.field_1706.method_3045().method_2012(arg1, var1, var2, var3, var4, var5, var6, var7);
};

// 789 obf: bootstrap.ww._rco._bbn
ClientScriptOpCode.field_2067.execute = (arg0: ClientScriptState): void => {
    if (field_6493.field_1706.method_3045().method_2980() !== PositionMode.field_1620) {
        throw new Error('1307 ');
    }
    const var1 = field_6493.method_1784();
    if (var1 !== undefined) {
        method_5146(arg0, (var1 as typeof var1 & { method_1629: () => unknown }).method_1629());
    } else {
        throw new Error('1308 ');
    }
};

// 789 obf: bootstrap.ww._rcq._bbn
ClientScriptOpCode._cam2_setlookatentity_npc.execute = (
    arg0: ClientScriptState & {
        // 789 obf: bootstrap._sk
        field_3814: unknown;
    }
): void => {
    if (field_6493.field_1706.method_3045().method_2980() !== PositionMode.field_1620) {
        throw new Error('1309 ');
    }
    method_5146(arg0, arg0.field_3814);
};

// 789 obf: bootstrap.po.a
method_5146 = (arg0: ClientScriptState, arg1: unknown): void => {
    arg0.field_2154 -= 4;
    const var1 = arg0.field_2153[arg0.field_2154];
    const var2 = arg0.field_2153[arg0.field_2154 + 1];
    const var3 = arg0.field_2153[arg0.field_2154 + 2];
    const var4 = arg0.field_2153[arg0.field_2154 + 3] === 1;
    field_6493.field_1706.method_3045().method_2966(arg1, var1, var2, var3, var4);
};

// 789 obf: bootstrap.ww._rdl._bbn
ClientScriptOpCode._cam2_setlinearmovementmode.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2153[--arg0.field_2154];
    if (CameraMovement.method_2946(var1)) {
        field_6493.field_1706.method_3045().method_2989(var1);
    }
};

// 789 obf: bootstrap.ww._rdn._bbn
ClientScriptOpCode._cam2_setlookatangularinterpolation.execute = (arg0: ClientScriptState): void => {
    field_6493.field_1706.method_3045().method_3005(arg0.field_2153[--arg0.field_2154] / 1e3);
};

// 789 obf: bootstrap.ww._rdo._bbn
ClientScriptOpCode._cam2_setpositionangularinterpolation.execute = (arg0: ClientScriptState): void => {
    field_6493.field_1706.method_3045().method_3006(arg0.field_2153[--arg0.field_2154] / 1e3);
};

// 789 obf: bootstrap.ww._rdm._bbn
ClientScriptOpCode._cam2_setspringproperties.execute = (arg0: ClientScriptState): void => {
    arg0.field_2154 -= 4;
    const var1 = arg0.field_2153[arg0.field_2154];
    const var2 = arg0.field_2153[arg0.field_2154 + 1];
    const var3 = arg0.field_2153[arg0.field_2154 + 2];
    const var4 = arg0.field_2153[arg0.field_2154 + 3] / 1e3;
    field_6493.field_1706.method_3045().method_3011([var1, var2, var3], var4);
};

// 789 obf: bootstrap.ww._rdq._bbn
ClientScriptOpCode._cam2_setlookatspringproperties.execute = (arg0: ClientScriptState): void => {
    arg0.field_2154 -= 4;
    const var1 = arg0.field_2153[arg0.field_2154];
    const var2 = arg0.field_2153[arg0.field_2154 + 1];
    const var3 = arg0.field_2153[arg0.field_2154 + 2];
    const var4 = arg0.field_2153[arg0.field_2154 + 3] / 1e3;
    field_6493.field_1706.method_3045().method_3012([var1, var2, var3], var4);
};

// 789 obf: bootstrap.ww._rds._bbn
ClientScriptOpCode._cam2_setpositionspringproperties.execute = (arg0: ClientScriptState): void => {
    arg0.field_2154 -= 4;
    const var1 = arg0.field_2153[arg0.field_2154];
    const var2 = arg0.field_2153[arg0.field_2154 + 1];
    const var3 = arg0.field_2153[arg0.field_2154 + 2];
    const var4 = arg0.field_2153[arg0.field_2154 + 3] / 1e3;
    field_6493.field_1706.method_3045().method_3013([var1, var2, var3], var4);
};

// 789 obf: bootstrap.ww._rdc._bbn
ClientScriptOpCode._cam2_setlookatacceleration_axis.execute = (arg0: ClientScriptState): void => {
    arg0.field_2154 -= 4;
    const var1 = arg0.field_2153[arg0.field_2154];
    const var2 = arg0.field_2153[arg0.field_2154 + 1];
    const var3 = arg0.field_2153[arg0.field_2154 + 2];
    const var4 = arg0.field_2153[arg0.field_2154 + 3];
    const var5 = [
        var1 === -1 ? CameraMovement.field_3298 : var1,
        var2 === -1 ? CameraMovement.field_3298 : var2,
        var3 === -1 ? CameraMovement.field_3298 : var3
    ];
    field_6493.field_1706.method_3045().method_3007(var5);
    field_6493.field_1706.method_3045().method_3005(var4 / 1e3);
};

// 789 obf: bootstrap.ww._rde._bbn
ClientScriptOpCode._cam2_setpositionacceleration_axis.execute = (arg0: ClientScriptState): void => {
    arg0.field_2154 -= 4;
    const var1 = arg0.field_2153[arg0.field_2154];
    const var2 = arg0.field_2153[arg0.field_2154 + 1];
    const var3 = arg0.field_2153[arg0.field_2154 + 2];
    const var4 = arg0.field_2153[arg0.field_2154 + 3];
    const var5 = [
        var1 === -1 ? CameraMovement.field_3298 : var1,
        var2 === -1 ? CameraMovement.field_3298 : var2,
        var3 === -1 ? CameraMovement.field_3298 : var3
    ];
    field_6493.field_1706.method_3045().method_3008(var5);
    field_6493.field_1706.method_3045().method_3006(var4 / 1e3);
};

// 789 obf: bootstrap.ww._rdf._bbn
ClientScriptOpCode._cam2_setlookatmaxspeed_axis.execute = (arg0: ClientScriptState): void => {
    arg0.field_2154 -= 4;
    const var1 = arg0.field_2153[arg0.field_2154];
    const var2 = arg0.field_2153[arg0.field_2154 + 1];
    const var3 = arg0.field_2153[arg0.field_2154 + 2];
    field_6493.field_1706.method_3045().method_3009([var1, var2, var3]);
};

// 789 obf: bootstrap.ww._rdg._bbn
ClientScriptOpCode._cam2_setpositionmaxspeed_axis.execute = (arg0: ClientScriptState): void => {
    arg0.field_2154 -= 4;
    const var1 = arg0.field_2153[arg0.field_2154];
    const var2 = arg0.field_2153[arg0.field_2154 + 1];
    const var3 = arg0.field_2153[arg0.field_2154 + 2];
    field_6493.field_1706.method_3045().method_3010([var1, var2, var3]);
};

// 789 obf: bootstrap.ww._sgf._bbn
ClientScriptOpCode._cam2_getcontrolmode.execute = (arg0: ClientScriptState): void => {
    arg0.field_2153[arg0.field_2154++] = field_6493.field_1706.method_3045().method_2975() ? 1 : 0;
};

// 789 obf: bootstrap.ww._sgh._bbn
ClientScriptOpCode._cam2_getlookatmode.execute = (arg0: ClientScriptState): void => {
    arg0.field_2153[arg0.field_2154++] = field_6493.field_1706.method_3045().method_2978();
};

// 789 obf: bootstrap.ww._sgi._bbn
ClientScriptOpCode._cam2_getpositionmode.execute = (arg0: ClientScriptState): void => {
    arg0.field_2153[arg0.field_2154++] = field_6493.field_1706.method_3045().method_2980();
};

// 789 obf: bootstrap.ww._rdh._bbn
ClientScriptOpCode._cam2_setcollisionmode.execute = (arg0: ClientScriptState): void => {
    arg0.field_2154 -= 2;
    const var1 = arg0.field_2153[arg0.field_2154] == 1;
    const var2 = arg0.field_2153[arg0.field_2154 + 1] == 1;
    field_6493.field_1706.method_3045().method_2987(var1, var2);
};

// 789 obf: bootstrap.ww._rcv._bbn
ClientScriptOpCode._cam2_setfieldofviewscreen.execute = (arg0: ClientScriptState): void => {
    arg0.field_2154 -= 3;
    const var1 = arg0.field_2153[arg0.field_2154];
    const var2 = arg0.field_2153[arg0.field_2154 + 1];
    const var3 = arg0.field_2153[arg0.field_2154 + 2];
    const var4 = 4 * Math.atan(var1 / 2 / var3);
    const var5 = 4 * Math.atan(var2 / 2 / var3);
    field_6493.field_1706.method_3045().method_2998(var5, var4);
};

// 789 obf: bootstrap.ww._rdk._bbn
ClientScriptOpCode._cam2_settraildistance.execute = (arg0: ClientScriptState): void => {
    arg0.field_2154 -= 2;
    const var1 = arg0.field_2153[arg0.field_2154];
    const var2 = arg0.field_2153[arg0.field_2154 + 1] / 1e3;
    field_6493.field_1706.method_3045().method_2990(var1, var2);
};

// 789 obf: bootstrap.ww._rci._bbn
ClientScriptOpCode._cam2_setdepthplanes.execute = (arg0: ClientScriptState): void => {
    arg0.field_2154 -= 2;
    const var1 = arg0.field_2153[arg0.field_2154];
    field_6493.field_1706.method_3045().method_575(var1);
};

// 789 obf: bootstrap.ww._rdu._bbn
ClientScriptOpCode._cam2_setsnapdistances.execute = (arg0: ClientScriptState): void => {
    arg0.field_2154 -= 3;
    field_6493.field_1706
        .method_3045()
        .method_2991(arg0.field_2153[arg0.field_2154], arg0.field_2153[arg0.field_2154 + 1], arg0.field_2153[arg0.field_2154 + 2]);
};

// 789 obf: bootstrap.ww._rdw._bbn
ClientScriptOpCode._cam2_resetsnapdistances.execute = (arg0?: ClientScriptState): void => {
    field_6493.field_1706.method_3045().method_2992();
};

// 789 obf: bootstrap.ww._sgl._bbn
ClientScriptOpCode.field_2133.execute = (arg0: ClientScriptState): void => {
    arg0.field_2154 -= 3;
    const var1 = field_6493.field_1706.method_3045();
    const var2 = arg0.field_2153[arg0.field_2154];
    let var3 = arg0.field_2153[arg0.field_2154 + 1];
    const var4 = arg0.field_2153[arg0.field_2154 + 2];
    if (var2 === ShakeMode.field_3306 || var2 === ShakeMode.field_3307 || var2 === ShakeMode.field_3308) {
        var3 = AngleConversion.method_1577(var3);
        if (var3 < 0) {
            var3 += 2 * Math.PI;
        }
    }
    const var5 = var1.method_2986();
    const var6 = Shake({
        field_3340: var5,
        field_1177: var2,
        field_3341: var3,
        field_3342: var4
    });
    (var1 as typeof var1 & { method_2983: (arg0: unknown) => void }).method_2983(var6);
    arg0.field_2153[arg0.field_2154++] = var5;
};

// 789 obf: bootstrap.ww._sgr._bbn
ClientScriptOpCode._cam2_addeffect_ztilt.execute = (arg0: ClientScriptState): void => {
    arg0.field_2154--;
    const var1 = field_6493.field_1706.method_3045();
    const var2 = AngleConversion.method_1577(arg0.field_2153[arg0.field_2154]);
    const var3 = var1.method_2986();
    const var4 = class_152({
        field_3340: var3,
        field_3343: var2
    });
    (var1 as typeof var1 & { method_2983: (arg0: unknown) => void }).method_2983(var4);
    arg0.field_2153[arg0.field_2154++] = var3;
};

// 789 obf: bootstrap.ww._rdj._bbn
ClientScriptOpCode._cam2_updateeffect_ztilt.execute = (arg0: ClientScriptState): void => {
    arg0.field_2154 -= 2;
    const var1 = field_6493.field_1706.method_3045();
    const var2 = arg0.field_2153[arg0.field_2154];
    const var3 = AngleConversion.method_1577(arg0.field_2153[arg0.field_2154 + 1]);
    const var4 = var1.method_643(var2);
    if (var4 === undefined) {
        throw new Error('1310 ');
    }
    if ((var4 as typeof var4 & { method_2970: () => number }).method_2970() !== class_169.field_3339) {
        throw new Error('1311 ');
    }
    (var4 as typeof var4 & { method_2972: (arg0: number) => void }).method_2972(var3);
};

// 789 obf: bootstrap.ww._rda._bbn
ClientScriptOpCode._cam2_removeeffect.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2153[--arg0.field_2154];
    field_6493.field_1706.method_3045().method_2984(var1);
};

// 789 obf: bootstrap.ww._rdb._bbn
ClientScriptOpCode._cam2_removealleffects.execute = (arg0?: ClientScriptState): void => {
    field_6493.field_1706.method_3045().method_2985();
};
