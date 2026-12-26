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
import { class_51 } from '../../../unidentified/class_51';
import { class_120 } from '../../../unidentified/class_120';

// 831 obf: bootstrap.bku.k
let method_4969: (arg0: ClientScriptState, arg1: unknown) => void;
// 831 obf: bootstrap.bku.q
let method_4970: (arg0: ClientScriptState, arg1: unknown) => void;

// 831 obf: bootstrap.bku.o
let field_6454: {
    // 831 obf: bootstrap._coy
    field_2255: {
        method_2740: () => Camera_;
        method_2734: () =>
            | PositionEntity
            | { ready: () => unknown }
            | { method_2991: (arg0: Float32Array, arg1: Float64Array) => void }
            | { moveTo: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean, arg6: Float64Array) => void }
            | {
                  method_381: (
                      arg0: number,
                      arg1: number,
                      arg2: number,
                      arg3: number,
                      arg4: number,
                      arg5: boolean,
                      arg6: Float64Array
                  ) => void;
              }
            | { method_3060: (arg0: unknown, arg1: unknown) => void }
            | { method_2736: (arg0: unknown, arg1: unknown) => void }
            | {
                  method_3063: (
                      arg0: { method_2772: unknown },
                      arg1: number,
                      arg2: number,
                      arg3: { method_2772: unknown },
                      arg4: number,
                      arg5: number
                  ) => void;
              }
            | { method_3053: () => void }
            | { method_3054: () => void }
            | { method_3056: () => void }
            | { method_3055: () => void }
            | { method_3021: (arg0: number, arg1: number) => void }
            | { method_3050: (arg0: unknown, arg1: unknown) => void }
            | { method_3024: (arg0: number, arg1: number, arg2: number, arg3: number) => void }
            | { method_3022: () => unknown }
            | { method_3023: () => unknown }
            | { method_3051: () => unknown }
            | { method_3052: () => unknown };
        method_1813: (arg0: unknown) => void;
        method_1897: () => unknown;
        method_2738: (arg0: number, arg1: number) => number;
        method_2739: () => unknown;
        method_2733: (arg0: boolean) => void;
        method_2741: () => void;
        method_1424: (arg0: boolean) => void;
        method_3073: () =>
            | { method_2792: (arg0: unknown, arg1: unknown) => void }
            | { method_2793: (arg0: number, arg1: number, arg2: Float64Array, arg3: Float64Array, arg4: number) => void }
            | { method_2794: (arg0: unknown) => unknown }
            | { method_2795: (arg0: number) => unknown; field_3362: number };
        method_2731: () => Camera_;
    };

    // 831 obf: bootstrap._clb
    method_1810: () => unknown;
    // 831 obf: bootstrap._clu
    sceneManager: typeof SceneManager;
    // 831 obf: bootstrap._bxs
    field_2119: typeof GameStateManager;
    // 831 obf: bootstrap._cpq
    interfaceManager: { method_3067: () => { getCurrentWidth: () => number; getCurrentHeight: () => number } };
};
// 831 obf: bootstrap.bku.d
let field_6455: {
    // 831 obf: bootstrap._cas
    getGraphicsDefaults: () => { method_1809: () => unknown };
};

// 831 obf: bootstrap.bku.g
// 831 obf: bootstrap.bku
export class Camera__ {
    private constructor() {}

    // 831 obf: bootstrap.bku._bg
    static method_21(
        arg0: {
            // 831 obf: bootstrap._coy
            field_2255: {
                method_2740: () => Camera_;
                method_2734: () =>
                    | PositionEntity
                    | { ready: () => unknown }
                    | { method_2991: (arg0: Float32Array, arg1: Float64Array) => void }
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
                          method_381: (
                              arg0: number,
                              arg1: number,
                              arg2: number,
                              arg3: number,
                              arg4: number,
                              arg5: boolean,
                              arg6: Float64Array
                          ) => void;
                      }
                    | { method_3060: (arg0: unknown, arg1: unknown) => void }
                    | { method_2736: (arg0: unknown, arg1: unknown) => void }
                    | {
                          method_3063: (
                              arg0: { method_2772: unknown },
                              arg1: number,
                              arg2: number,
                              arg3: { method_2772: unknown },
                              arg4: number,
                              arg5: number
                          ) => void;
                      }
                    | { method_3053: () => void }
                    | { method_3054: () => void }
                    | { method_3056: () => void }
                    | { method_3055: () => void }
                    | { method_3021: (arg0: number, arg1: number) => void }
                    | { method_3050: (arg0: unknown, arg1: unknown) => void }
                    | { method_3024: (arg0: number, arg1: number, arg2: number, arg3: number) => void }
                    | { method_3022: () => unknown }
                    | { method_3023: () => unknown }
                    | { method_3051: () => unknown }
                    | { method_3052: () => unknown };
                method_1813: (arg0: unknown) => void;
                method_1897: () => unknown;
                method_2738: (arg0: number, arg1: number) => number;
                method_2739: () => unknown;
                method_2733: (arg0: boolean) => void;
                method_2741: () => void;
                method_1424: (arg0: boolean) => void;
                method_3073: () =>
                    | { method_2792: (arg0: unknown, arg1: unknown) => void }
                    | { method_2793: (arg0: number, arg1: number, arg2: Float64Array, arg3: Float64Array, arg4: number) => void }
                    | { method_2794: (arg0: unknown) => unknown }
                    | { method_2795: (arg0: number) => unknown; field_3362: number };
                method_2731: () => Camera_;
            };

            // 831 obf: bootstrap._clb
            method_1810: () => unknown;
            // 831 obf: bootstrap._clu
            sceneManager: typeof SceneManager;
            // 831 obf: bootstrap._bxs
            field_2119: typeof GameStateManager;
            // 831 obf: bootstrap._cpq
            interfaceManager: { method_3067: () => { getCurrentWidth: () => number; getCurrentHeight: () => number } };
        },
        arg1: {
            // 831 obf: bootstrap._cas
            getGraphicsDefaults: () => { method_1809: () => unknown };
        }
    ): void {
        field_6454 = arg0;
        field_6455 = arg1;
    }
}
// 831 obf: bootstrap.bku.h
const field_6457 = new Float64Array(3);
// 831 obf: bootstrap.bku.m
const field_6458 = new Float64Array(3);
// 831 obf: bootstrap.bku.j
const field_6459 = new Float64Array(3);
// 831 obf: bootstrap.bku.i
const field_6460 = new Float64Array(3);
// 831 obf: bootstrap.bku.e
const field_6461 = quat4.create();
// 831 obf: bootstrap.bku.c
const field_6462 = [1, 0, 0];
// 831 obf: bootstrap.bku.a
const field_6463 = [0, 1, 0];
// 831 obf: bootstrap.bku.r
const field_6464 = [0, 0, 1];
// 831 obf: bootstrap.bku.n
const field_6465 = 1e3;

// 831 obf: bootstrap.re._szu._bcq
ClientScriptOpCode._cam_modeisfollowplayer.execute = (arg0: ClientScriptState): void => {
    arg0.field_639[arg0.field_640++] = field_6454.field_2255.method_2740().method_3001() === CameraState.field_3516 ? 1 : 0;
};

// 831 obf: bootstrap.re._rup._bcq
ClientScriptOpCode._cam_forceangle.execute = (arg0: ClientScriptState) => {
    if (!field_6454.method_1810()) {
        return true;
    }
    const var1 = field_6454.field_2255.method_2734();
    if (!(var1 as typeof var1 & { ready: () => unknown }).ready()) {
        return true;
    }
    arg0.field_640 -= 2;
    let var2 = arg0.field_639[arg0.field_640 + 1];
    let var3 = arg0.field_639[arg0.field_640];
    if ((var1 as typeof var1 & { method_2986: () => unknown }).method_2986()) {
        var3 = Math.min(CameraHelpers.field_3183, Math.max(CameraHelpers.field_3182, var3));
        var2 %= AngleUtils_.field_2155;
        if (var2 < 0) {
            var2 += AngleUtils_.field_2155;
        }
    }
    CameraHelpers.method_2728(var3, var2, 0, field_6461);
    (var1 as typeof var1 & { method_2735: (arg0: Float32Array<ArrayBuffer>, arg1: number, arg2: number) => void }).method_2735(
        field_6461,
        var3,
        var2
    );
};

// 831 obf: bootstrap.re._ruu._bcq
ClientScriptOpCode._cam_setfollowheight.execute = (arg0: ClientScriptState): void => {
    --arg0.field_640;
};

// 831 obf: bootstrap.re._szh._bcq
ClientScriptOpCode._cam_getfollowheight.execute = (arg0: ClientScriptState): void => {
    arg0.field_639[arg0.field_640++] = 0;
};

// 831 obf: bootstrap.re._szf._bcq
ClientScriptOpCode._cam_getangle_xa.execute = (arg0: ClientScriptState) => {
    if (!field_6454.method_1810() || !(field_6454.field_2255.method_2734() as { ready: () => unknown }).ready()) {
        return true;
    }
    (
        field_6454.field_2255.method_2734() as { method_2991: (arg0: Float32Array<ArrayBuffer>, arg1: Float64Array<ArrayBuffer>) => void }
    ).method_2991(field_6461, field_6457);
    arg0.field_639[arg0.field_640++] = field_6457[0];
};

// 831 obf: bootstrap.re._szg._bcq
ClientScriptOpCode._cam_getangle_ya.execute = (arg0: ClientScriptState) => {
    if (!field_6454.method_1810() || !(field_6454.field_2255.method_2734() as { ready: () => unknown }).ready()) {
        return true;
    }
    (
        field_6454.field_2255.method_2734() as { method_2991: (arg0: Float32Array<ArrayBuffer>, arg1: Float64Array<ArrayBuffer>) => void }
    ).method_2991(field_6461, field_6457);
    arg0.field_639[arg0.field_640++] = field_6457[1];
};

// 831 obf: bootstrap.re._run._bcq
ClientScriptOpCode._cam_reset.execute = (arg0?: ClientScriptState): void => {
    field_6454.field_2255.method_1813(field_6455.getGraphicsDefaults().method_1809());
};

// 831 obf: bootstrap.re._szt._bcq
ClientScriptOpCode._cam2_legacycam_ready.execute = (arg0: ClientScriptState): void => {
    arg0.field_639[arg0.field_640++] = (field_6454.field_2255.method_2734() as { ready: () => unknown }).ready() ? 1 : 0;
};

// 831 obf: bootstrap.re._ruh._bcq
ClientScriptOpCode._cam_moveto.execute = (arg0: ClientScriptState) => {
    if (!field_6454.method_1810() || !(field_6454.field_2255.method_2734() as { ready: () => unknown }).ready()) {
        return true;
    }
    arg0.field_640 -= 4;
    const var1 = arg0.field_639[arg0.field_640];
    let var2 = arg0.field_639[arg0.field_640 + 1] << MapConstants.field_913;
    const var3 = arg0.field_639[arg0.field_640 + 2];
    const var4 = arg0.field_639[arg0.field_640 + 3];
    const var5 = field_6454.field_2255.method_1897();
    const var6 = ((var1 >> 14) & 16383) * MapConstants.field_912 + MapConstants.field_912 / 2;
    const var7 = (var1 & 16383) * MapConstants.field_912 + MapConstants.field_912 / 2;
    const var8 = field_6454.field_2255.method_2738(var6, var7);
    if (var8 === -1) {
        arg0.field_640 += 4;
        return true;
    }
    var2 += var8;
    const var9 = field_6454.field_2255.method_2739();
    field_6454.field_2255.method_2740().method_1278(field_6457);
    if (var9) {
        field_6454.field_2255.method_2733(false);
    }
    (
        field_6454.field_2255.method_2734() as {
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
    ).moveTo(var6, var7, var2, var3, var4, true, field_6457);
    if (var9) {
        field_6454.field_2255.method_2740().method_2732(field_6457);
        (
            field_6454.field_2255.method_2734() as {
                method_381: (
                    arg0: number,
                    arg1: number,
                    arg2: number,
                    arg3: number,
                    arg4: number,
                    arg5: boolean,
                    arg6: Float64Array<ArrayBuffer>
                ) => void;
            }
        ).method_381(field_6457[0], field_6457[2], field_6457[1], var3, CameraHelpers.field_3191, true, field_6457);
    }
};

// 831 obf: bootstrap.re._ruj._bcq
ClientScriptOpCode._cam_lookat.execute = (arg0: ClientScriptState) => {
    if (!field_6454.method_1810() || !(field_6454.field_2255.method_2734() as { ready: () => unknown }).ready()) {
        return true;
    }
    arg0.field_640 -= 4;
    const var1 = arg0.field_639[arg0.field_640];
    let var2 = arg0.field_639[arg0.field_640 + 1] << MapConstants.field_913;
    const var3 = arg0.field_639[arg0.field_640 + 2];
    const var4 = arg0.field_639[arg0.field_640 + 3];
    const var5 = field_6454.field_2255.method_1897();
    const var6 = ((var1 >> 14) & 16383) * MapConstants.field_912 + MapConstants.field_912 / 2;
    const var7 = (var1 & 16383) * MapConstants.field_912 + MapConstants.field_912 / 2;
    const var8 = field_6454.field_2255.method_2738(var6, var7);
    if (var8 === -1) {
        arg0.field_640 += 4;
        return true;
    }
    var2 += var8;
    const var9 = field_6454.field_2255.method_2739();
    field_6454.field_2255.method_2740().method_2732(field_6457);
    if (var9) {
        field_6454.field_2255.method_2733(false);
    }
    (
        field_6454.field_2255.method_2734() as {
            method_381: (
                arg0: number,
                arg1: number,
                arg2: number,
                arg3: number,
                arg4: number,
                arg5: boolean,
                arg6: Float64Array<ArrayBuffer>
            ) => void;
        }
    ).method_381(var6, var7, var2, var3, var4, true, field_6457);
    if (var9) {
        field_6454.field_2255.method_2740().method_1278(field_6457);
        (
            field_6454.field_2255.method_2734() as {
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
        ).moveTo(field_6457[0], field_6457[2], field_6457[1], var3, CameraHelpers.field_3191, true, field_6457);
    }
};

// 831 obf: bootstrap.re._ruw._bcq
ClientScriptOpCode._cam_followcoord.execute = (arg0: ClientScriptState) => {
    if (!field_6454.method_1810() || !(field_6454.field_2255.method_2734() as { ready: () => unknown }).ready()) {
        return true;
    }
    const var1 = arg0.field_639[--arg0.field_640];
    const var2 = ((var1 >> 14) & 16383) * MapConstants.field_912 + MapConstants.field_912 / 2;
    const var3 = (var1 & 16383) * MapConstants.field_912 + MapConstants.field_912 / 2;
    const var4 = field_6454.field_2255.method_2738(var2, var3);
    if (var4 === -1) {
        arg0.field_640++;
        return true;
    }
    const var5 = CameraHelpers.method_2730(var2, var3, var4, field_6454.sceneManager.method_1811());
    if (field_6455.getGraphicsDefaults().method_1809()) {
        field_6454.field_2255.method_2733(false);
    }
    (field_6454.field_2255.method_2734() as { method_3060: (arg0: unknown, arg1: unknown) => void }).method_3060(
        var5,
        field_6454.field_2119.method_1607()
    );
};

// 831 obf: bootstrap.re._sjr._bcq
ClientScriptOpCode._movecoord.execute = (arg0: ClientScriptState): void => {
    arg0.field_640 -= 4;
    let var1 = arg0.field_639[arg0.field_640];
    const var2 = arg0.field_639[arg0.field_640 + 1];
    const var3 = arg0.field_639[arg0.field_640 + 2];
    const var4 = arg0.field_639[arg0.field_640 + 3];
    var1 += var2 << 14;
    var1 += var3 << 28;
    var1 += var4;
    arg0.field_639[arg0.field_640++] = var1;
};

// 831 obf: bootstrap.re._ruy._bcq
ClientScriptOpCode._cam_smoothreset.execute = (arg0?: ClientScriptState) => {
    if (field_6455.getGraphicsDefaults().method_1809()) {
        field_6454.field_2255.method_2741();
    } else {
        if (!field_6454.method_1810() || !(field_6454.field_2255.method_2734() as { ready: () => unknown }).ready()) {
            return true;
        }
        const var1 = field_6454.method_1810();
        if (var1 !== undefined) {
            (field_6454.field_2255.method_2734() as { method_2736: (arg0: unknown, arg1: unknown) => void }).method_2736(
                (var1 as typeof var1 & { method_1690: () => unknown }).method_1690(),
                field_6454.field_2119.method_1607()
            );
        }
    }
};

// 831 obf: bootstrap.re._rva._bcq
ClientScriptOpCode._cam_removeroof.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_639[--arg0.field_640];
    field_6454.field_2255.method_1424(var1 !== -1);
};

// 831 obf: bootstrap.re._rti._bcq
ClientScriptOpCode._spline_new.execute = (arg0: ClientScriptState): void => {
    arg0.field_640 -= 2;
    const var1 = arg0.field_639[arg0.field_640];
    const var2 = arg0.field_639[arg0.field_640 + 1];
    (
        field_6454.field_2255.method_3073() as (
            | { method_2792: (arg0: unknown, arg1: unknown) => void }
            | { method_2793: (arg0: number, arg1: number, arg2: Float64Array, arg3: Float64Array, arg4: number) => void }
            | { method_2794: (arg0: unknown) => unknown }
            | { method_2795: (arg0: number) => unknown; field_3362: number }
        ) & { method_2792: (arg0: number, arg1: number) => void }
    ).method_2792(var1, var2);
};

// 831 obf: bootstrap.re._rtj._bcq
ClientScriptOpCode._spline_addpoint.execute = (arg0: ClientScriptState): void => {
    arg0.field_640 -= 7;
    const var1 = arg0.field_639[arg0.field_640];
    const var2 = arg0.field_639[arg0.field_640 + 1];
    const var3 = arg0.field_639[arg0.field_640 + 2];
    const var4 = arg0.field_639[arg0.field_640 + 3];
    const var5 = arg0.field_639[arg0.field_640 + 4];
    const var6 = arg0.field_639[arg0.field_640 + 5];
    const var7 = AngleConversion.method_1630(arg0.field_639[arg0.field_640 + 6]);
    field_6457[0] = ((var3 >> 14) & (16383 + 0.5)) * MapConstants.field_912;
    field_6457[1] = var4 << MapConstants.field_913;
    field_6457[2] = (var3 & (16383 + 0.5)) * MapConstants.field_912;
    field_6458[0] = ((var5 >> 14) & (16383 + 0.5)) * MapConstants.field_912;
    field_6458[1] = var6 << MapConstants.field_913;
    field_6458[2] = (var5 & (16383 + 0.5)) * MapConstants.field_912;
    (
        field_6454.field_2255.method_3073() as (
            | { method_2792: (arg0: unknown, arg1: unknown) => void }
            | { method_2793: (arg0: number, arg1: number, arg2: Float64Array, arg3: Float64Array, arg4: number) => void }
            | { method_2794: (arg0: unknown) => unknown }
            | { method_2795: (arg0: number) => unknown; field_3362: number }
        ) & {
            method_2793: (
                arg0: number,
                arg1: number,
                arg2: Float64Array<ArrayBuffer>,
                arg3: Float64Array<ArrayBuffer>,
                arg4: number
            ) => void;
        }
    ).method_2793(var1, var2, field_6457, field_6458, var7);
};

// 831 obf: bootstrap.re._syq._bcq
ClientScriptOpCode._spline_length.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_639[--arg0.field_640];
    const var2 = (
        field_6454.field_2255.method_3073() as (
            | { method_2792: (arg0: unknown, arg1: unknown) => void }
            | { method_2793: (arg0: number, arg1: number, arg2: Float64Array, arg3: Float64Array, arg4: number) => void }
            | { method_2794: (arg0: unknown) => unknown }
            | { method_2795: (arg0: number) => unknown; field_3362: number }
        ) & { method_2794: (arg0: number) => number }
    ).method_2794(var1);
    arg0.field_639[arg0.field_640++] = var2;
};

// 831 obf: bootstrap.re._rul._bcq
ClientScriptOpCode._cam_movealong.execute = (arg0: ClientScriptState) => {
    if (!field_6454.method_1810() || !(field_6454.field_2255.method_2734() as { ready: () => unknown }).ready()) {
        return true;
    }
    arg0.field_640 -= 6;
    const var1 = field_6454.field_2255.method_3073();
    const var2 = arg0.field_639[arg0.field_640];
    let var3 = (var1 as typeof var1 & { method_2795: (arg0: number) => unknown }).method_2795(var2);
    if (var3 === undefined) {
        throw new Error('876 ');
    }
    const var4 = arg0.field_639[arg0.field_640 + 1];
    var3 = (var3 as typeof var3 & { method_2772: (arg0: number, arg1: number) => unknown }).method_2772(var4, var4 + 1);
    const var5 = arg0.field_639[arg0.field_640 + 2];
    const var6 = arg0.field_639[arg0.field_640 + 3];
    const var7 = var5 / (var1 as typeof var1 & { field_3362: number }).field_3362;
    const var8 = var6 / (var1 as typeof var1 & { field_3362: number }).field_3362;
    const var9 = arg0.field_639[arg0.field_640 + 4];
    let var10 = (var1 as typeof var1 & { method_2795: (arg0: number) => unknown }).method_2795(var9);
    if (var10 === undefined) {
        throw new Error('877 ');
    }
    const var11 = arg0.field_639[arg0.field_640 + 5];
    var10 = (var10 as typeof var10 & { method_2772: (arg0: number, arg1: number) => unknown }).method_2772(var11, var11 + 1);
    const var12 = var5 / (var1 as typeof var1 & { field_3362: number }).field_3362;
    const var13 = var6 / (var1 as typeof var1 & { field_3362: number }).field_3362;
    if (field_6455.getGraphicsDefaults().method_1809()) {
        field_6454.field_2255.method_2733(false);
    }
    (
        field_6454.field_2255.method_2734() as {
            method_3063: (arg0: unknown, arg1: number, arg2: number, arg3: unknown, arg4: number, arg5: number) => void;
        }
    ).method_3063(var3, var7, var8, var10, var12, var13);
};

// 831 obf: bootstrap.re._ruq._bcq
ClientScriptOpCode._cam_inc_x.execute = (arg0?: ClientScriptState) => {
    if (!field_6454.method_1810() || !(field_6454.field_2255.method_2734() as { ready: () => unknown }).ready()) {
        return true;
    }
    (field_6454.field_2255.method_2734() as { method_3053: () => void }).method_3053();
};

// 831 obf: bootstrap.re._rur._bcq
ClientScriptOpCode._cam_dec_x.execute = (arg0?: ClientScriptState) => {
    if (!field_6454.method_1810() || !(field_6454.field_2255.method_2734() as { ready: () => unknown }).ready()) {
        return true;
    }
    (field_6454.field_2255.method_2734() as { method_3054: () => void }).method_3054();
};

// 831 obf: bootstrap.re._rus._bcq
ClientScriptOpCode._cam_inc_y.execute = (arg0?: ClientScriptState) => {
    if (!field_6454.method_1810() || !(field_6454.field_2255.method_2734() as { ready: () => unknown }).ready()) {
        return true;
    }
    (field_6454.field_2255.method_2734() as { method_3056: () => void }).method_3056();
};

// 831 obf: bootstrap.re._rut._bcq
ClientScriptOpCode._cam_dec_y.execute = (arg0?: ClientScriptState) => {
    if (!field_6454.method_1810() || !(field_6454.field_2255.method_2734() as { ready: () => unknown }).ready()) {
        return true;
    }
    (field_6454.field_2255.method_2734() as { method_3055: () => void }).method_3055();
};

// 831 obf: bootstrap.re._sar._bcq
ClientScriptOpCode._viewport_setfov.execute = (arg0: ClientScriptState): void => {
    arg0.field_640 -= 2;
    let var1 = arg0.field_639[arg0.field_640];
    let var2 = arg0.field_639[arg0.field_640 + 1];
    var1 = (CameraHelpers.field_3188 * 256) / var1;
    var2 = (CameraHelpers.field_3188 * 256) / var2;
    (field_6454.field_2255.method_2734() as { method_3021: (arg0: number, arg1: number) => void }).method_3021(var1, var2);
    field_6454.field_2255.method_2731().method_3021(var1, var2);
};

// 831 obf: bootstrap.re._sat._bcq
ClientScriptOpCode._viewport_setzoom.execute = (arg0: ClientScriptState): void => {
    arg0.field_640 -= 2;
    (field_6454.field_2255.method_2734() as { method_3050: (arg0: number, arg1: number) => void }).method_3050(
        arg0.field_639[arg0.field_640],
        arg0.field_639[arg0.field_640 + 1]
    );
};

// 831 obf: bootstrap.re._sau._bcq
ClientScriptOpCode._viewport_clampfov.execute = (arg0: ClientScriptState): void => {
    arg0.field_640 -= 4;
    let var1 = arg0.field_639[arg0.field_640];
    if (var1 <= 0) {
        var1 = 0;
    } else {
        var1 = (CameraHelpers.field_3188 * 256) / var1;
    }
    let var2 = arg0.field_639[arg0.field_640 + 1];
    if (var2 <= 0) {
        var2 = 0;
    } else {
        var2 = (CameraHelpers.field_3188 * 256) / var2;
    }
    let var3 = arg0.field_639[arg0.field_640 + 2];
    if (var3 <= 0) {
        var3 = 0;
    } else {
        var3 = (CameraHelpers.field_3189 * 256 * CameraHelpers.field_3187) / var3;
    }
    let var4 = arg0.field_639[arg0.field_640 + 3];
    if (var4 <= 0) {
        var4 = 0;
    } else {
        var4 = (CameraHelpers.field_3189 * 256 * CameraHelpers.field_3187) / var4;
    }
    (field_6454.field_2255.method_2734() as { method_3024: (arg0: number, arg1: number, arg2: number, arg3: number) => void }).method_3024(
        var1,
        var2,
        var3,
        var4
    );
    field_6454.field_2255.method_2731().method_3024(var1, var2, var3, var4);
};

// 831 obf: bootstrap.re._tdr._bcq
ClientScriptOpCode._viewport_geteffectivesize.execute = (arg0: ClientScriptState): void => {
    const var1 = field_6454.interfaceManager.method_3067();
    if (var1 !== undefined) {
        arg0.field_639[arg0.field_640++] = var1.getCurrentWidth();
        arg0.field_639[arg0.field_640++] = var1.getCurrentHeight();
    } else {
        arg0.field_639[arg0.field_640++] = -1;
        arg0.field_639[arg0.field_640++] = -1;
    }
};

// 831 obf: bootstrap.re._tdu._bcq
ClientScriptOpCode._viewport_getfov.execute = (arg0: ClientScriptState): void => {
    arg0.field_639[arg0.field_640++] = (field_6454.field_2255.method_2734() as { method_3022: () => number }).method_3022();
    arg0.field_639[arg0.field_640++] = (field_6454.field_2255.method_2734() as { method_3023: () => number }).method_3023();
};

// 831 obf: bootstrap.re._tds._bcq
ClientScriptOpCode._viewport_getzoom.execute = (arg0: ClientScriptState): void => {
    arg0.field_639[arg0.field_640++] = (field_6454.field_2255.method_2734() as { method_3051: () => number }).method_3051();
    arg0.field_639[arg0.field_640++] = (field_6454.field_2255.method_2734() as { method_3052: () => number }).method_3052();
};

// 831 obf: bootstrap.re._szs._bcq
ClientScriptOpCode._cam2_isenabled.execute = (arg0: ClientScriptState): void => {
    arg0.field_639[arg0.field_640++] = field_6454.field_2255.method_2740().method_3001() === CameraState.field_3521 ? 1 : 0;
};

// 831 obf: bootstrap.re._rwz._bcq
ClientScriptOpCode._cam2_enable.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_639[--arg0.field_640] === 1;
    field_6454.field_2255.method_2733(var1);
};

// 831 obf: bootstrap.re._rvc._bcq
ClientScriptOpCode._cam2_setlookatmode.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_639[--arg0.field_640];
    field_6454.field_2255.method_2731().method_3008(var1, false);
};

// 831 obf: bootstrap.re._rvd._bcq
ClientScriptOpCode._cam2_setpositionmode.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_639[--arg0.field_640];
    field_6454.field_2255.method_2731().method_3010(var1, false);
};

// 831 obf: bootstrap.re._rvf._bcq
ClientScriptOpCode._cam2_setlookatacceleration.execute = (arg0: ClientScriptState): void => {
    arg0.field_640 -= 2;
    let var1 = arg0.field_639[arg0.field_640];
    const var2 = arg0.field_639[arg0.field_640 + 1];
    if (var1 === -1) {
        var1 = CameraMovement.field_3511;
    }
    field_6457[0] = var1;
    field_6457[1] = var1;
    field_6457[2] = var1;
    field_6454.field_2255.method_2731().method_3037(field_6457);
    field_6454.field_2255.method_2731().method_3035(var2 / field_6465);
};

// 831 obf: bootstrap.re._rvg._bcq
ClientScriptOpCode._cam2_setpositionacceleration.execute = (arg0: ClientScriptState): void => {
    arg0.field_640 -= 2;
    let var1 = arg0.field_639[arg0.field_640];
    const var2 = arg0.field_639[arg0.field_640 + 1];
    if (var1 === -1) {
        var1 = CameraMovement.field_3511;
    }
    field_6457[0] = var1;
    field_6457[1] = var1;
    field_6457[2] = var1;
    field_6454.field_2255.method_2731().method_3038(field_6457);
    field_6454.field_2255.method_2731().method_3036(var2 / field_6465);
};

// 831 obf: bootstrap.re._rvi._bcq
ClientScriptOpCode._cam2_setlookatmaxspeed.execute = (arg0: ClientScriptState): void => {
    arg0.field_640 -= 2;
    const var1 = arg0.field_639[arg0.field_640];
    field_6457[0] = var1;
    field_6457[1] = var1;
    field_6457[2] = var1;
    field_6454.field_2255.method_2731().method_3039(field_6457);
};

// 831 obf: bootstrap.re._rvk._bcq
ClientScriptOpCode._cam2_setpositionmaxspeed.execute = (arg0: ClientScriptState): void => {
    arg0.field_640 -= 2;
    const var1 = arg0.field_639[arg0.field_640];
    field_6457[0] = var1;
    field_6457[1] = var1;
    field_6457[2] = var1;
    field_6454.field_2255.method_2731().method_3040(field_6457);
};

// 831 obf: bootstrap.re._rvo._bcq
ClientScriptOpCode._cam2_setlookatpoint_point.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_641[--arg0.field_642];
    if (field_6454.field_2255.method_2731().method_3007() === LookatMode.field_3420) {
        field_6454.field_2255.method_2731().method_3044(var1);
    }
};

// 831 obf: bootstrap.re._rvm._bcq
ClientScriptOpCode._cam2_setfieldofview.execute = (arg0: ClientScriptState): void => {
    arg0.field_640 -= 2;
    let var1 = 2 * arg0.field_639[arg0.field_640];
    let var2 = 2 * arg0.field_639[arg0.field_640 + 1];
    var1 = AngleConversion.method_1630(var1);
    var2 = AngleConversion.method_1630(var2);
    if (var1 < 0) {
        var1 += 2 * Math.PI;
    }
    if (var2 < 0) {
        var2 += 2 * Math.PI;
    }
    field_6454.field_2255.method_2731().method_3026(var2, var1);
};

// 831 obf: bootstrap.re._rvq._bcq
ClientScriptOpCode._cam2_setpositionpoint_point.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_641[--arg0.field_642];
    if (field_6454.field_2255.method_2731().method_3009() === PositionMode.field_3420) {
        field_6454.field_2255.method_2731().method_3045(var1);
    }
};

// 831 obf: bootstrap.re._rvr._bcq
ClientScriptOpCode._cam2_getpositionpoint_point.execute = (arg0: ClientScriptState<string | CoordFine>): void => {
    if (field_6454.field_2255.method_2731().method_3009() === PositionMode.field_3420) {
        arg0.field_641[arg0.field_642++] = field_6454.field_2255.method_2731().method_1784();
    }
};

// 831 obf: bootstrap.re._rwc._bcq
ClientScriptOpCode._cam2_setlookatspline_spline.execute = (arg0?: ClientScriptState): void => {
    if (field_6454.field_2255.method_2731().method_3007() === LookatMode.field_3421) {
    }
};

// 831 obf: bootstrap.re._rwa._bcq
ClientScriptOpCode._cam2_setpositionspline_spline.execute = (arg0?: ClientScriptState): void => {
    if (field_6454.field_2255.method_2731().method_3009() === PositionMode.field_3421) {
    }
};

// 831 obf: bootstrap.re._szn._bcq
ClientScriptOpCode._cam2_getpositionentity_lookatangleoffsets.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_639[--arg0.field_640];
    if (field_6454.field_2255.method_2731().method_3007() === LookatMode.field_2130 && field_6454.field_2255.method_2731().method_3009() === PositionMode.field_2130) {
        const var2 = field_6457;
        field_6454.field_2255.method_2731().method_3029(var2);
        const var3 = (vec3.set as ((arg0: typeof var2, arg1: typeof field_6458) => unknown[]) & typeof vec3.set)(var2, field_6458);
        (var3[1] as number) += var1;
        const var4 = field_6459;
        field_6454.field_2255.method_2731().method_2732(var4);
        const var5 = field_6460;
        (vec3.method_184 as ((arg0: typeof var4, arg1: typeof var3, arg2: typeof var5) => number[]) & typeof vec3.method_184)(
            var4,
            var3,
            var5
        );
        (vec3.normalize as ((arg0: typeof var5) => number[]) & typeof vec3.normalize)(var5);
        field_6454.field_2255.method_2731().method_3031(field_6458);
        const var6 = (vec3.length as ((arg0: typeof field_6458) => unknown) & typeof vec3.length)(field_6458);
        const var7 = (
            IntersectionTests.method_2811 as ((
                arg0: typeof var4,
                arg1: typeof var5,
                arg2: typeof var2,
                arg3: typeof var6
            ) => Float32Array<ArrayBufferLike>[] | undefined) &
                typeof IntersectionTests.method_2811
        )(var4, var5, var2, var6);
        let var8: ReturnType<NonNullable<typeof vec3.set>> | undefined = undefined;
        if (var7 === undefined) {
            throw new Error('878 ');
        } else if ((var7 as typeof var7 & { field_3435: unknown }).field_3435 === undefined) {
            var8 = (vec3.set as ((arg0: unknown[], arg1: typeof field_6460) => unknown[]) & typeof vec3.set)(
                (var7 as typeof var7 & { field_3434: unknown[] }).field_3434,
                field_6460
            );
        } else if (vec3.length((vec3.method_184 as ((arg0: typeof var4, arg1: number[], arg2: typeof field_6460) => number[]) & typeof vec3.method_184)(var4, (var7 as typeof var7 & { field_3434: number[] }).field_3434, field_6460)) < vec3.length((vec3.method_184 as ((arg0: typeof var4, arg1: number[], arg2: typeof field_6460) => number[]) & typeof vec3.method_184)(var4, (var7 as typeof var7 & { field_3435: number[] }).field_3435, field_6460))) {
            var8 = (vec3.set as ((arg0: unknown[], arg1: typeof field_6460) => unknown[]) & typeof vec3.set)(
                (var7 as typeof var7 & { field_3435: unknown[] }).field_3435,
                field_6460
            );
        } else {
            var8 = (vec3.set as ((arg0: unknown[], arg1: typeof field_6460) => unknown[]) & typeof vec3.set)(
                (var7 as typeof var7 & { field_3434: unknown[] }).field_3434,
                field_6460
            );
        }

        const var9 = Math.atan2(var2[0] - (var8[0] as number), var2[2] - (var8[2] as number));
        arg0.field_639[arg0.field_640++] = 0;
        arg0.field_639[arg0.field_640++] = AngleConversion.method_1632(-var9);
    } else {
        throw new Error('879 ');
    }
};

// 831 obf: bootstrap.re._szo._bcq
ClientScriptOpCode._cam2_getpositionentity_lookatangle.execute = (arg0: ClientScriptState): void => {
    if (field_6454.field_2255.method_2731().method_3007() === LookatMode.field_2130 && field_6454.field_2255.method_2731().method_3009() === PositionMode.field_2130) {
        const var1 = field_6457;
        field_6454.field_2255.method_2731().method_3029(var1);
        const var2 = field_6458;
        field_6454.field_2255.method_2731().method_3032(field_6458);
        (vec3.method_184 as ((arg0: typeof var1, arg1: typeof var2, arg2: typeof field_6459) => number[]) & typeof vec3.method_184)(
            var1,
            var2,
            field_6459
        );
        const var3 = Math.atan2(field_6459[0], field_6459[2]);
        arg0.field_639[arg0.field_640++] = AngleConversion.method_1632(-var3);
    } else {
        throw new Error('880 ');
    }
};

// 831 obf: bootstrap.re._szq._bcq
ClientScriptOpCode._cam2_getpositionentity_lookatdistance.execute = (arg0: ClientScriptState): void => {
    if (field_6454.field_2255.method_2731().method_3007() === LookatMode.field_2130 && field_6454.field_2255.method_2731().method_3009() === PositionMode.field_2130) {
        const var1 = field_6457;
        field_6454.field_2255.method_2731().method_3029(field_6457);
        const var2 = field_6458;
        field_6454.field_2255.method_2731().method_3032(field_6458);
        (vec3.method_184 as ((arg0: typeof var1, arg1: typeof var2, arg2: typeof field_6459) => number[]) & typeof vec3.method_184)(
            var1,
            var2,
            field_6459
        );
        arg0.field_639[arg0.field_640++] = (vec3.length as ((arg0: typeof field_6459) => number) & typeof vec3.length)(field_6459);
    } else {
        throw new Error('881 ');
    }
};

// 831 obf: bootstrap.re._szl._bcq
ClientScriptOpCode._cam2_getpositionentity_angleoffsets.execute = (arg0: ClientScriptState): void => {
    if (field_6454.field_2255.method_2731().method_3009() === PositionMode.field_2130) {
        field_6454.field_2255.method_2731().method_2991(field_6461);
        quat4.method_368(field_6461, field_6464, field_6457);
        const var1 = Math.PI / 2 - Math.acos(field_6457[1]);
        const var2 = Math.atan2(field_6457[0], field_6457[2]);
        const var3 = AngleConversion.method_1632(var1);
        const var4 = AngleConversion.method_1632(var2);
        arg0.field_639[arg0.field_640++] = var3;
        arg0.field_639[arg0.field_640++] = var4;
    } else {
        throw new Error('882 ');
    }
};

// 831 obf: bootstrap.re._rvw._bcq
ClientScriptOpCode._cam2_setpositionentity_player.execute = (arg0: ClientScriptState): void => {
    if (field_6454.field_2255.method_2731().method_3009() !== PositionMode.field_2130) {
        throw new Error('883 ');
    }
    const var1 = field_6454.method_1810();
    if (var1 !== undefined && (var1 as typeof var1 & { method_1690: () => unknown }).method_1690() !== undefined) {
        method_4969(arg0, (var1 as typeof var1 & { method_1690: () => unknown }).method_1690());
    }
};

// 831 obf: bootstrap.re._rvx._bcq
ClientScriptOpCode._cam2_setpositionentity_npc.execute = (
    arg0: ClientScriptState & {
        // 831 obf: bootstrap._th
        field_3417: unknown;
    }
): void => {
    if (field_6454.field_2255.method_2731().method_3009() !== PositionMode.field_2130) {
        throw new Error('884 ');
    }
    method_4969(arg0, arg0.field_3417);
};

// 831 obf: bootstrap.bku.k
method_4969 = (arg0: ClientScriptState, arg1: unknown): void => {
    arg0.field_640 -= 7;
    const var1 = arg0.field_639[arg0.field_640];
    const var2 = arg0.field_639[arg0.field_640 + 1];
    const var3 = arg0.field_639[arg0.field_640 + 2];
    const var4 = arg0.field_639[arg0.field_640 + 3];
    const var5 = arg0.field_639[arg0.field_640 + 4];
    const var6 = arg0.field_639[arg0.field_640 + 5] === 1;
    const var7 = arg0.field_639[arg0.field_640 + 6];
    field_6454.field_2255.method_2731().method_2993(arg1, var1, var2, var3, var4, var5, var6, var7);
};

// 831 obf: bootstrap.re._rvt._bcq
ClientScriptOpCode._cam2_setlookatentity_player.execute = (arg0: ClientScriptState): void => {
    if (field_6454.field_2255.method_2731().method_3009() !== PositionMode.field_2130) {
        throw new Error('885 ');
    }
    const var1 = field_6454.method_1810();
    if (var1 !== undefined && (var1 as typeof var1 & { method_1690: () => unknown }).method_1690() !== undefined) {
        method_4970(arg0, (var1 as typeof var1 & { method_1690: () => unknown }).method_1690());
    }
};

// 831 obf: bootstrap.re._rvv._bcq
ClientScriptOpCode._cam2_setlookatentity_npc.execute = (
    arg0: ClientScriptState & {
        // 831 obf: bootstrap._th
        field_3417: unknown;
    }
): void => {
    if (field_6454.field_2255.method_2731().method_3009() !== PositionMode.field_2130) {
        throw new Error('886 ');
    }
    method_4970(arg0, arg0.field_3417);
};

// 831 obf: bootstrap.bku.q
method_4970 = (arg0: ClientScriptState, arg1: unknown): void => {
    arg0.field_640 -= 4;
    const var1 = arg0.field_639[arg0.field_640];
    const var2 = arg0.field_639[arg0.field_640 + 1];
    const var3 = arg0.field_639[arg0.field_640 + 2];
    const var4 = arg0.field_639[arg0.field_640 + 3] === 1;
    field_6454.field_2255.method_2731().method_2967(arg1, var1, var2, var3, var4);
};

// 831 obf: bootstrap.re._rwq._bcq
ClientScriptOpCode._cam2_setlinearmovementmode.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_639[--arg0.field_640];
    if (CameraMovement.method_2953(var1)) {
        field_6454.field_2255.method_2731().method_3017(var1);
    }
};

// 831 obf: bootstrap.re._rwt._bcq
ClientScriptOpCode._cam2_setlookatangularinterpolation.execute = (arg0: ClientScriptState): void => {
    field_6454.field_2255.method_2731().method_3035(arg0.field_639[--arg0.field_640] / 1e3);
};

// 831 obf: bootstrap.re._rwu._bcq
ClientScriptOpCode._cam2_setpositionangularinterpolation.execute = (arg0: ClientScriptState): void => {
    field_6454.field_2255.method_2731().method_3036(arg0.field_639[--arg0.field_640] / 1e3);
};

// 831 obf: bootstrap.re._rwr._bcq
ClientScriptOpCode._cam2_setspringproperties.execute = (arg0: ClientScriptState): void => {
    arg0.field_640 -= 4;
    const var1 = arg0.field_639[arg0.field_640];
    const var2 = arg0.field_639[arg0.field_640 + 1];
    const var3 = arg0.field_639[arg0.field_640 + 2];
    const var4 = arg0.field_639[arg0.field_640 + 3] / 1e3;
    field_6454.field_2255.method_2731().method_3041([var1, var2, var3], var4);
};

// 831 obf: bootstrap.re._rwv._bcq
ClientScriptOpCode._cam2_setlookatspringproperties.execute = (arg0: ClientScriptState): void => {
    arg0.field_640 -= 4;
    const var1 = arg0.field_639[arg0.field_640];
    const var2 = arg0.field_639[arg0.field_640 + 1];
    const var3 = arg0.field_639[arg0.field_640 + 2];
    const var4 = arg0.field_639[arg0.field_640 + 3] / 1e3;
    field_6454.field_2255.method_2731().method_3042([var1, var2, var3], var4);
};

// 831 obf: bootstrap.re._rwx._bcq
ClientScriptOpCode._cam2_setpositionspringproperties.execute = (arg0: ClientScriptState): void => {
    arg0.field_640 -= 4;
    const var1 = arg0.field_639[arg0.field_640];
    const var2 = arg0.field_639[arg0.field_640 + 1];
    const var3 = arg0.field_639[arg0.field_640 + 2];
    const var4 = arg0.field_639[arg0.field_640 + 3] / 1e3;
    field_6454.field_2255.method_2731().method_3043([var1, var2, var3], var4);
};

// 831 obf: bootstrap.re._rwh._bcq
ClientScriptOpCode._cam2_setlookatacceleration_axis.execute = (arg0: ClientScriptState): void => {
    arg0.field_640 -= 4;
    const var1 = arg0.field_639[arg0.field_640];
    const var2 = arg0.field_639[arg0.field_640 + 1];
    const var3 = arg0.field_639[arg0.field_640 + 2];
    const var4 = arg0.field_639[arg0.field_640 + 3];
    const var5 = [
        var1 === -1 ? CameraMovement.field_3511 : var1,
        var2 === -1 ? CameraMovement.field_3511 : var2,
        var3 === -1 ? CameraMovement.field_3511 : var3
    ];
    field_6454.field_2255.method_2731().method_3037(var5);
    field_6454.field_2255.method_2731().method_3035(var4 / 1e3);
};

// 831 obf: bootstrap.re._rwi._bcq
ClientScriptOpCode._cam2_setpositionacceleration_axis.execute = (arg0: ClientScriptState): void => {
    arg0.field_640 -= 4;
    const var1 = arg0.field_639[arg0.field_640];
    const var2 = arg0.field_639[arg0.field_640 + 1];
    const var3 = arg0.field_639[arg0.field_640 + 2];
    const var4 = arg0.field_639[arg0.field_640 + 3];
    const var5 = [
        var1 === -1 ? CameraMovement.field_3511 : var1,
        var2 === -1 ? CameraMovement.field_3511 : var2,
        var3 === -1 ? CameraMovement.field_3511 : var3
    ];
    field_6454.field_2255.method_2731().method_3038(var5);
    field_6454.field_2255.method_2731().method_3036(var4 / 1e3);
};

// 831 obf: bootstrap.re._rwj._bcq
ClientScriptOpCode._cam2_setlookatmaxspeed_axis.execute = (arg0: ClientScriptState): void => {
    arg0.field_640 -= 4;
    const var1 = arg0.field_639[arg0.field_640];
    const var2 = arg0.field_639[arg0.field_640 + 1];
    const var3 = arg0.field_639[arg0.field_640 + 2];
    field_6454.field_2255.method_2731().method_3039([var1, var2, var3]);
};

// 831 obf: bootstrap.re._rwk._bcq
ClientScriptOpCode._cam2_setpositionmaxspeed_axis.execute = (arg0: ClientScriptState): void => {
    arg0.field_640 -= 4;
    const var1 = arg0.field_639[arg0.field_640];
    const var2 = arg0.field_639[arg0.field_640 + 1];
    const var3 = arg0.field_639[arg0.field_640 + 2];
    field_6454.field_2255.method_2731().method_3040([var1, var2, var3]);
};

// 831 obf: bootstrap.re._szi._bcq
ClientScriptOpCode._cam2_getcontrolmode.execute = (arg0: ClientScriptState): void => {
    arg0.field_639[arg0.field_640++] = field_6454.field_2255.method_2731().method_3003() ? 1 : 0;
};

// 831 obf: bootstrap.re._szj._bcq
ClientScriptOpCode._cam2_getlookatmode.execute = (arg0: ClientScriptState): void => {
    arg0.field_639[arg0.field_640++] = field_6454.field_2255.method_2731().method_3007();
};

// 831 obf: bootstrap.re._szk._bcq
ClientScriptOpCode._cam2_getpositionmode.execute = (arg0: ClientScriptState): void => {
    arg0.field_639[arg0.field_640++] = field_6454.field_2255.method_2731().method_3009();
};

// 831 obf: bootstrap.re._rwl._bcq
ClientScriptOpCode._cam2_setcollisionmode.execute = (arg0: ClientScriptState): void => {
    arg0.field_640 -= 2;
    const var1 = arg0.field_639[arg0.field_640] == 1;
    const var2 = arg0.field_639[arg0.field_640 + 1] == 1;
    field_6454.field_2255.method_2731().method_3015(var1, var2);
};

// 831 obf: bootstrap.re._rwm._bcq
ClientScriptOpCode._cam2_setpositionpointcollision.execute = (arg0: ClientScriptState): void => {
    if (field_6454.field_2255.method_2731().method_3009() === PositionMode.field_3420) {
        (field_6454.field_2255.method_2731() as { method_2808: () => { method_2975: (arg0: boolean) => void } })
            .method_2808()
            .method_2975(arg0.field_639[--arg0.field_640] === 1);
    }
};

// 831 obf: bootstrap.re._rvy._bcq
ClientScriptOpCode._cam2_setfieldofviewscreen.execute = (arg0: ClientScriptState): void => {
    arg0.field_640 -= 3;
    const var1 = arg0.field_639[arg0.field_640];
    const var2 = arg0.field_639[arg0.field_640 + 1];
    const var3 = arg0.field_639[arg0.field_640 + 2];
    const var4 = 4 * Math.atan(var1 / 2 / var3);
    const var5 = 4 * Math.atan(var2 / 2 / var3);
    field_6454.field_2255.method_2731().method_3026(var5, var4);
};

// 831 obf: bootstrap.re._rwo._bcq
ClientScriptOpCode._cam2_settraildistance.execute = (arg0: ClientScriptState): void => {
    arg0.field_640 -= 2;
    const var1 = arg0.field_639[arg0.field_640];
    const var2 = arg0.field_639[arg0.field_640 + 1] / 1e3;
    field_6454.field_2255.method_2731().method_3018(var1, var2);
};

// 831 obf: bootstrap.re._rvl._bcq
ClientScriptOpCode._cam2_setdepthplanes.execute = (arg0: ClientScriptState): void => {
    arg0.field_640 -= 2;
    const var1 = arg0.field_639[arg0.field_640];
    field_6454.field_2255.method_2731().method_1413(var1);
};

// 831 obf: bootstrap.re._rxb._bcq
ClientScriptOpCode._cam2_setsnapdistances.execute = (arg0: ClientScriptState): void => {
    arg0.field_640 -= 3;
    field_6454.field_2255
        .method_2731()
        .method_3019(arg0.field_639[arg0.field_640], arg0.field_639[arg0.field_640 + 1], arg0.field_639[arg0.field_640 + 2]);
};

// 831 obf: bootstrap.re._rxd._bcq
ClientScriptOpCode._cam2_resetsnapdistances.execute = (arg0?: ClientScriptState): void => {
    field_6454.field_2255.method_2731().method_3020();
};

// 831 obf: bootstrap.re._rxg._bcq
ClientScriptOpCode._cam2_setlookatorientation_vector.execute = (arg0: ClientScriptState): void => {
    arg0.field_640 -= 3;
    if (field_6454.field_2255.method_2731().method_3007() !== LookatMode.field_3422) {
        throw new Error('887 ');
    }
    (field_6454.field_2255.method_2731() as { method_3006: () => { method_2984: (arg0: number, arg1: number, arg2: number) => void } })
        .method_3006()
        .method_2984(arg0.field_639[arg0.field_640], arg0.field_639[arg0.field_640 + 1], arg0.field_639[arg0.field_640 + 2]);
};

// 831 obf: bootstrap.re._rxi._bcq
ClientScriptOpCode._cam2_setlookatorientation_yrotation.execute = (arg0: ClientScriptState): void => {
    if (field_6454.field_2255.method_2731().method_3007() !== LookatMode.field_3422) {
        throw new Error('888 ');
    }
    (field_6454.field_2255.method_2731() as { method_3006: () => { method_2982: (arg0: number) => void } })
        .method_3006()
        .method_2982(arg0.field_639[--arg0.field_640]);
};

// 831 obf: bootstrap.re._rxh._bcq
ClientScriptOpCode._cam2_setlookatorientation_xrotation.execute = (arg0: ClientScriptState): void => {
    if (field_6454.field_2255.method_2731().method_3007() !== LookatMode.field_3422) {
        throw new Error('889 ');
    }
    (field_6454.field_2255.method_2731() as { method_3006: () => { method_2983: (arg0: number) => void } })
        .method_3006()
        .method_2983(arg0.field_639[--arg0.field_640]);
};

// 831 obf: bootstrap.re._rxj._bcq
ClientScriptOpCode._cam2_setlookatorientation_xmovement.execute = (arg0: ClientScriptState): void => {
    if (field_6454.field_2255.method_2731().method_3007() !== LookatMode.field_3422 || field_6454.field_2255.method_2731().method_3009() !== PositionMode.field_3420) {
        throw new Error('890 ');
    }
    (field_6454.field_2255.method_2731() as { method_3006: () => { method_2979: (arg0: number) => void } })
        .method_3006()
        .method_2979(arg0.field_639[--arg0.field_640]);
};

// 831 obf: bootstrap.re._rxk._bcq
ClientScriptOpCode._cam2_setlookatorientation_zmovement.execute = (arg0: ClientScriptState): void => {
    if (field_6454.field_2255.method_2731().method_3007() !== LookatMode.field_3422 || field_6454.field_2255.method_2731().method_3009() !== PositionMode.field_3420) {
        throw new Error('891 ');
    }
    (field_6454.field_2255.method_2731() as { method_3006: () => { method_2980: (arg0: number) => void } })
        .method_3006()
        .method_2980(arg0.field_639[--arg0.field_640]);
};

// 831 obf: bootstrap.re._rxl._bcq
ClientScriptOpCode._cam2_setlookatorientation_maxdistanceclamping.execute = (
    arg0: ClientScriptState & {
        // 831 obf: bootstrap._wei
        field_641: { field_1920: unknown }[];
        // 831 obf: bootstrap._weg
        field_639: unknown[];
    }
): void => {
    arg0.field_640 -= 6;
    const var1 = arg0.field_641[--arg0.field_642];
    if (field_6454.field_2255.method_2731().method_3007() !== LookatMode.field_3422) {
        throw new Error('892 ');
    }
    (
        field_6454.field_2255.method_2731() as {
            method_3006: () => {
                method_2985: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number, arg6: number) => void;
            };
        }
    )
        .method_3006()
        .method_2985(
            var1.field_1920,
            arg0.field_639[arg0.field_640],
            arg0.field_639[arg0.field_640 + 1],
            arg0.field_639[arg0.field_640 + 2],
            arg0.field_639[arg0.field_640 + 3],
            arg0.field_639[arg0.field_640 + 4],
            arg0.field_639[arg0.field_640 + 5]
        );
};

// 831 obf: bootstrap.re._szm._bcq
ClientScriptOpCode.field_621.execute = (arg0: ClientScriptState): void => {
    arg0.field_640 -= 3;
    const var1 = field_6454.field_2255.method_2731();
    const var2 = arg0.field_639[arg0.field_640];
    let var3 = arg0.field_639[arg0.field_640 + 1];
    const var4 = arg0.field_639[arg0.field_640 + 2];
    if (var2 === ShakeMode.field_3019 || var2 === ShakeMode.field_3020 || var2 === ShakeMode.field_3021) {
        var3 = AngleConversion.method_1630(var3);
        if (var3 < 0) {
            var3 += 2 * Math.PI;
        }
    }
    const var5 = var1.method_3014();
    const var6 = Shake({
        field_2821: var5,
        field_371: var2,
        field_3024: var3,
        field_3025: var4
    });
    (var1 as typeof var1 & { method_2737: (arg0: unknown) => void }).method_2737(var6);
    arg0.field_639[arg0.field_640++] = var5;
};

// 831 obf: bootstrap.re._szr._bcq
ClientScriptOpCode._cam2_addeffect_ztilt.execute = (arg0: ClientScriptState): void => {
    arg0.field_640--;
    const var1 = field_6454.field_2255.method_2731();
    const var2 = AngleConversion.method_1630(arg0.field_639[arg0.field_640]);
    const var3 = var1.method_3014();
    const var4 = class_120({
        field_2821: var3,
        field_2822: var2
    });
    (var1 as typeof var1 & { method_2737: (arg0: unknown) => void }).method_2737(var4);
    arg0.field_639[arg0.field_640++] = var3;
};

// 831 obf: bootstrap.re._rwn._bcq
ClientScriptOpCode._cam2_updateeffect_ztilt.execute = (arg0: ClientScriptState): void => {
    arg0.field_640 -= 2;
    const var1 = field_6454.field_2255.method_2731();
    const var2 = arg0.field_639[arg0.field_640];
    const var3 = AngleConversion.method_1630(arg0.field_639[arg0.field_640 + 1]);
    const var4 = var1.method_144(var2);
    if (var4 === undefined) {
        throw new Error('893 ');
    }
    if ((var4 as typeof var4 & { method_2388: () => number }).method_2388() !== class_51.field_2820) {
        throw new Error('894 ');
    }
    (var4 as typeof var4 & { method_2390: (arg0: number) => void }).method_2390(var3);
};

// 831 obf: bootstrap.re._rwe._bcq
ClientScriptOpCode._cam2_removeeffect.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_639[--arg0.field_640];
    field_6454.field_2255.method_2731().method_3012(var1);
};

// 831 obf: bootstrap.re._rwf._bcq
ClientScriptOpCode._cam2_removealleffects.execute = (arg0?: ClientScriptState): void => {
    field_6454.field_2255.method_2731().method_3013();
};
