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
import { class_19 } from '../../../unidentified/class_19';
import { class_6 } from '../../../unidentified/class_6';

// 822 obf: bootstrap.bqb.o
let method_5094: (arg0: ClientScriptState, arg1: unknown) => void;
// 822 obf: bootstrap.bqb.d
let method_5095: (arg0: ClientScriptState, arg1: unknown) => void;

// 822 obf: bootstrap.bqb.n
let field_6658: {
    // 822 obf: bootstrap._coc
    field_1653: {
        method_3019: () => Camera;
        method_2170: () =>
            | PositionEntity
            | { ready: () => unknown }
            | { method_2171: (arg0: Float32Array, arg1: Float64Array) => void }
            | { moveTo: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean, arg6: Float64Array) => void }
            | {
                  method_257: (
                      arg0: number,
                      arg1: number,
                      arg2: number,
                      arg3: number,
                      arg4: number,
                      arg5: boolean,
                      arg6: Float64Array
                  ) => void;
              }
            | { method_2641: (arg0: unknown, arg1: unknown) => void }
            | { method_2643: (arg0: unknown, arg1: unknown) => void }
            | {
                  method_2645: (
                      arg0: { method_2561: unknown },
                      arg1: number,
                      arg2: number,
                      arg3: { method_2561: unknown },
                      arg4: number,
                      arg5: number
                  ) => void;
              }
            | { method_2634: () => void }
            | { method_2635: () => void }
            | { method_2637: () => void }
            | { method_2636: () => void }
            | { method_2602: (arg0: number, arg1: number) => void }
            | { method_2631: (arg0: unknown, arg1: unknown) => void }
            | { method_2605: (arg0: number, arg1: number, arg2: number, arg3: number) => void }
            | { method_2603: () => unknown }
            | { method_2604: () => unknown }
            | { method_2632: () => unknown }
            | { method_2633: () => unknown };
        method_1812: (arg0: unknown) => void;
        method_2352: () => unknown;
        method_3297: (arg0: number, arg1: number) => number;
        method_3285: () => unknown;
        method_3287: (arg0: boolean) => void;
        method_3289: () => void;
        method_1030: (arg0: boolean) => void;
        method_3288: () =>
            | { method_3096: (arg0: unknown, arg1: unknown) => void }
            | { method_3097: (arg0: number, arg1: number, arg2: Float64Array, arg3: Float64Array, arg4: number) => void }
            | { method_3098: (arg0: unknown) => unknown }
            | { method_3099: (arg0: number) => unknown; field_3410: number };
        method_3286: () => Camera;
    };

    // 822 obf: bootstrap._cke
    method_1809: () => unknown;
    // 822 obf: bootstrap._cla
    sceneManager: typeof SceneManager;
    // 822 obf: bootstrap._bwx
    field_1612: typeof GameStateManager;
    // 822 obf: bootstrap._coy
    interfaceManager: { method_3284: () => { getCurrentWidth: () => number; getCurrentHeight: () => number } };
};
// 822 obf: bootstrap.bqb.q
let field_6659: {
    // 822 obf: bootstrap._cab
    getGraphicsDefaults: () => { method_1808: () => unknown };
};

// 822 obf: bootstrap.bqb.g
// 822 obf: bootstrap.bqb
export class Camera__ {
    private constructor() {}

    // 822 obf: bootstrap.bqb._bg
    static method_1(
        arg0: {
            // 822 obf: bootstrap._coc
            field_1653: {
                method_3019: () => Camera;
                method_2170: () =>
                    | PositionEntity
                    | { ready: () => unknown }
                    | { method_2171: (arg0: Float32Array, arg1: Float64Array) => void }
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
                          method_257: (
                              arg0: number,
                              arg1: number,
                              arg2: number,
                              arg3: number,
                              arg4: number,
                              arg5: boolean,
                              arg6: Float64Array
                          ) => void;
                      }
                    | { method_2641: (arg0: unknown, arg1: unknown) => void }
                    | { method_2643: (arg0: unknown, arg1: unknown) => void }
                    | {
                          method_2645: (
                              arg0: { method_2561: unknown },
                              arg1: number,
                              arg2: number,
                              arg3: { method_2561: unknown },
                              arg4: number,
                              arg5: number
                          ) => void;
                      }
                    | { method_2634: () => void }
                    | { method_2635: () => void }
                    | { method_2637: () => void }
                    | { method_2636: () => void }
                    | { method_2602: (arg0: number, arg1: number) => void }
                    | { method_2631: (arg0: unknown, arg1: unknown) => void }
                    | { method_2605: (arg0: number, arg1: number, arg2: number, arg3: number) => void }
                    | { method_2603: () => unknown }
                    | { method_2604: () => unknown }
                    | { method_2632: () => unknown }
                    | { method_2633: () => unknown };
                method_1812: (arg0: unknown) => void;
                method_2352: () => unknown;
                method_3297: (arg0: number, arg1: number) => number;
                method_3285: () => unknown;
                method_3287: (arg0: boolean) => void;
                method_3289: () => void;
                method_1030: (arg0: boolean) => void;
                method_3288: () =>
                    | { method_3096: (arg0: unknown, arg1: unknown) => void }
                    | { method_3097: (arg0: number, arg1: number, arg2: Float64Array, arg3: Float64Array, arg4: number) => void }
                    | { method_3098: (arg0: unknown) => unknown }
                    | { method_3099: (arg0: number) => unknown; field_3410: number };
                method_3286: () => Camera;
            };

            // 822 obf: bootstrap._cke
            method_1809: () => unknown;
            // 822 obf: bootstrap._cla
            sceneManager: typeof SceneManager;
            // 822 obf: bootstrap._bwx
            field_1612: typeof GameStateManager;
            // 822 obf: bootstrap._coy
            interfaceManager: { method_3284: () => { getCurrentWidth: () => number; getCurrentHeight: () => number } };
        },
        arg1: {
            // 822 obf: bootstrap._cab
            getGraphicsDefaults: () => { method_1808: () => unknown };
        }
    ): void {
        field_6658 = arg0;
        field_6659 = arg1;
    }
}
// 822 obf: bootstrap.bqb.h
const field_6661 = new Float64Array(3);
// 822 obf: bootstrap.bqb.k
const field_6662 = new Float64Array(3);
// 822 obf: bootstrap.bqb.j
const field_6663 = new Float64Array(3);
// 822 obf: bootstrap.bqb.i
const field_6664 = new Float64Array(3);
// 822 obf: bootstrap.bqb.e
const field_6665 = quat4.create();
// 822 obf: bootstrap.bqb.c
const field_6666 = [1, 0, 0];
// 822 obf: bootstrap.bqb.a
const field_6667 = [0, 1, 0];
// 822 obf: bootstrap.bqb.r
const field_6668 = [0, 0, 1];
// 822 obf: bootstrap.bqb.m
const field_6669 = 1e3;

// 822 obf: bootstrap.wt._sqh._bcg
ClientScriptOpCode._cam_modeisfollowplayer.execute = (arg0: ClientScriptState): void => {
    arg0.field_2679[arg0.field_2680++] = field_6658.field_1653.method_3019().method_2580() === CameraState.field_3035 ? 1 : 0;
};

// 822 obf: bootstrap.wt._rln._bcg
ClientScriptOpCode._cam_forceangle.execute = (arg0: ClientScriptState) => {
    if (!field_6658.method_1809()) {
        return true;
    }
    const var1 = field_6658.field_1653.method_2170();
    if (!(var1 as typeof var1 & { ready: () => unknown }).ready()) {
        return true;
    }
    arg0.field_2680 -= 2;
    let var2 = arg0.field_2679[arg0.field_2680 + 1];
    let var3 = arg0.field_2679[arg0.field_2680];
    if ((var1 as typeof var1 & { method_2513: () => unknown }).method_2513()) {
        var3 = Math.min(CameraHelpers.field_1844, Math.max(CameraHelpers.field_1843, var3));
        var2 %= AngleUtils_.field_1564;
        if (var2 < 0) {
            var2 += AngleUtils_.field_1564;
        }
    }
    CameraHelpers.method_1937(var3, var2, 0, field_6665);
    (var1 as typeof var1 & { method_2518: (arg0: Float32Array<ArrayBuffer>, arg1: number, arg2: number) => void }).method_2518(
        field_6665,
        var3,
        var2
    );
};

// 822 obf: bootstrap.wt._rlu._bcg
ClientScriptOpCode._cam_setfollowheight.execute = (arg0: ClientScriptState): void => {
    --arg0.field_2680;
};

// 822 obf: bootstrap.wt._sps._bcg
ClientScriptOpCode._cam_getfollowheight.execute = (arg0: ClientScriptState): void => {
    arg0.field_2679[arg0.field_2680++] = 0;
};

// 822 obf: bootstrap.wt._spp._bcg
ClientScriptOpCode._cam_getangle_xa.execute = (arg0: ClientScriptState) => {
    if (!field_6658.method_1809() || !(field_6658.field_1653.method_2170() as { ready: () => unknown }).ready()) {
        return true;
    }
    (
        field_6658.field_1653.method_2170() as { method_2171: (arg0: Float32Array<ArrayBuffer>, arg1: Float64Array<ArrayBuffer>) => void }
    ).method_2171(field_6665, field_6661);
    arg0.field_2679[arg0.field_2680++] = field_6661[0];
};

// 822 obf: bootstrap.wt._spq._bcg
ClientScriptOpCode._cam_getangle_ya.execute = (arg0: ClientScriptState) => {
    if (!field_6658.method_1809() || !(field_6658.field_1653.method_2170() as { ready: () => unknown }).ready()) {
        return true;
    }
    (
        field_6658.field_1653.method_2170() as { method_2171: (arg0: Float32Array<ArrayBuffer>, arg1: Float64Array<ArrayBuffer>) => void }
    ).method_2171(field_6665, field_6661);
    arg0.field_2679[arg0.field_2680++] = field_6661[1];
};

// 822 obf: bootstrap.wt._rll._bcg
ClientScriptOpCode._cam_reset.execute = (arg0?: ClientScriptState): void => {
    field_6658.field_1653.method_1812(field_6659.getGraphicsDefaults().method_1808());
};

// 822 obf: bootstrap.wt._sqg._bcg
ClientScriptOpCode._cam2_legacycam_ready.execute = (arg0: ClientScriptState): void => {
    arg0.field_2679[arg0.field_2680++] = (field_6658.field_1653.method_2170() as { ready: () => unknown }).ready() ? 1 : 0;
};

// 822 obf: bootstrap.wt._rlg._bcg
ClientScriptOpCode._cam_moveto.execute = (arg0: ClientScriptState) => {
    if (!field_6658.method_1809() || !(field_6658.field_1653.method_2170() as { ready: () => unknown }).ready()) {
        return true;
    }
    arg0.field_2680 -= 4;
    const var1 = arg0.field_2679[arg0.field_2680];
    let var2 = arg0.field_2679[arg0.field_2680 + 1] << MapConstants.field_1134;
    const var3 = arg0.field_2679[arg0.field_2680 + 2];
    const var4 = arg0.field_2679[arg0.field_2680 + 3];
    const var5 = field_6658.field_1653.method_2352();
    const var6 = ((var1 >> 14) & 16383) * MapConstants.field_1133 + MapConstants.field_1133 / 2;
    const var7 = (var1 & 16383) * MapConstants.field_1133 + MapConstants.field_1133 / 2;
    const var8 = field_6658.field_1653.method_3297(var6, var7);
    if (var8 === -1) {
        arg0.field_2680 += 4;
        return true;
    }
    var2 += var8;
    const var9 = field_6658.field_1653.method_3285();
    field_6658.field_1653.method_3019().method_698(field_6661);
    if (var9) {
        field_6658.field_1653.method_3287(false);
    }
    (
        field_6658.field_1653.method_2170() as {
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
    ).moveTo(var6, var7, var2, var3, var4, true, field_6661);
    if (var9) {
        field_6658.field_1653.method_3019().method_2613(field_6661);
        (
            field_6658.field_1653.method_2170() as {
                method_257: (
                    arg0: number,
                    arg1: number,
                    arg2: number,
                    arg3: number,
                    arg4: number,
                    arg5: boolean,
                    arg6: Float64Array<ArrayBuffer>
                ) => void;
            }
        ).method_257(field_6661[0], field_6661[2], field_6661[1], var3, CameraHelpers.field_1852, true, field_6661);
    }
};

// 822 obf: bootstrap.wt._rli._bcg
ClientScriptOpCode._cam_lookat.execute = (arg0: ClientScriptState) => {
    if (!field_6658.method_1809() || !(field_6658.field_1653.method_2170() as { ready: () => unknown }).ready()) {
        return true;
    }
    arg0.field_2680 -= 4;
    const var1 = arg0.field_2679[arg0.field_2680];
    let var2 = arg0.field_2679[arg0.field_2680 + 1] << MapConstants.field_1134;
    const var3 = arg0.field_2679[arg0.field_2680 + 2];
    const var4 = arg0.field_2679[arg0.field_2680 + 3];
    const var5 = field_6658.field_1653.method_2352();
    const var6 = ((var1 >> 14) & 16383) * MapConstants.field_1133 + MapConstants.field_1133 / 2;
    const var7 = (var1 & 16383) * MapConstants.field_1133 + MapConstants.field_1133 / 2;
    const var8 = field_6658.field_1653.method_3297(var6, var7);
    if (var8 === -1) {
        arg0.field_2680 += 4;
        return true;
    }
    var2 += var8;
    const var9 = field_6658.field_1653.method_3285();
    field_6658.field_1653.method_3019().method_2613(field_6661);
    if (var9) {
        field_6658.field_1653.method_3287(false);
    }
    (
        field_6658.field_1653.method_2170() as {
            method_257: (
                arg0: number,
                arg1: number,
                arg2: number,
                arg3: number,
                arg4: number,
                arg5: boolean,
                arg6: Float64Array<ArrayBuffer>
            ) => void;
        }
    ).method_257(var6, var7, var2, var3, var4, true, field_6661);
    if (var9) {
        field_6658.field_1653.method_3019().method_698(field_6661);
        (
            field_6658.field_1653.method_2170() as {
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
        ).moveTo(field_6661[0], field_6661[2], field_6661[1], var3, CameraHelpers.field_1852, true, field_6661);
    }
};

// 822 obf: bootstrap.wt._rlv._bcg
ClientScriptOpCode._cam_followcoord.execute = (arg0: ClientScriptState) => {
    if (!field_6658.method_1809() || !(field_6658.field_1653.method_2170() as { ready: () => unknown }).ready()) {
        return true;
    }
    const var1 = arg0.field_2679[--arg0.field_2680];
    const var2 = ((var1 >> 14) & 16383) * MapConstants.field_1133 + MapConstants.field_1133 / 2;
    const var3 = (var1 & 16383) * MapConstants.field_1133 + MapConstants.field_1133 / 2;
    const var4 = field_6658.field_1653.method_3297(var2, var3);
    if (var4 === -1) {
        arg0.field_2680++;
        return true;
    }
    const var5 = CameraHelpers.method_1939(var2, var3, var4, field_6658.sceneManager.method_1810());
    if (field_6659.getGraphicsDefaults().method_1808()) {
        field_6658.field_1653.method_3287(false);
    }
    (field_6658.field_1653.method_2170() as { method_2641: (arg0: unknown, arg1: unknown) => void }).method_2641(
        var5,
        field_6658.field_1612.method_1681()
    );
};

// 822 obf: bootstrap.wt._sat._bcg
ClientScriptOpCode._movecoord.execute = (arg0: ClientScriptState): void => {
    arg0.field_2680 -= 4;
    let var1 = arg0.field_2679[arg0.field_2680];
    const var2 = arg0.field_2679[arg0.field_2680 + 1];
    const var3 = arg0.field_2679[arg0.field_2680 + 2];
    const var4 = arg0.field_2679[arg0.field_2680 + 3];
    var1 += var2 << 14;
    var1 += var3 << 28;
    var1 += var4;
    arg0.field_2679[arg0.field_2680++] = var1;
};

// 822 obf: bootstrap.wt._rlw._bcg
ClientScriptOpCode._cam_smoothreset.execute = (arg0?: ClientScriptState) => {
    if (field_6659.getGraphicsDefaults().method_1808()) {
        field_6658.field_1653.method_3289();
    } else {
        if (!field_6658.method_1809() || !(field_6658.field_1653.method_2170() as { ready: () => unknown }).ready()) {
            return true;
        }
        const var1 = field_6658.method_1809();
        if (var1 !== undefined) {
            (field_6658.field_1653.method_2170() as { method_2643: (arg0: unknown, arg1: unknown) => void }).method_2643(
                (var1 as typeof var1 & { method_1608: () => unknown }).method_1608(),
                field_6658.field_1612.method_1681()
            );
        }
    }
};

// 822 obf: bootstrap.wt._rlx._bcg
ClientScriptOpCode._cam_removeroof.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2679[--arg0.field_2680];
    field_6658.field_1653.method_1030(var1 !== -1);
};

// 822 obf: bootstrap.wt._rkg._bcg
ClientScriptOpCode._spline_new.execute = (arg0: ClientScriptState): void => {
    arg0.field_2680 -= 2;
    const var1 = arg0.field_2679[arg0.field_2680];
    const var2 = arg0.field_2679[arg0.field_2680 + 1];
    (
        field_6658.field_1653.method_3288() as (
            | { method_3096: (arg0: unknown, arg1: unknown) => void }
            | { method_3097: (arg0: number, arg1: number, arg2: Float64Array, arg3: Float64Array, arg4: number) => void }
            | { method_3098: (arg0: unknown) => unknown }
            | { method_3099: (arg0: number) => unknown; field_3410: number }
        ) & { method_3096: (arg0: number, arg1: number) => void }
    ).method_3096(var1, var2);
};

// 822 obf: bootstrap.wt._rkh._bcg
ClientScriptOpCode._spline_addpoint.execute = (arg0: ClientScriptState): void => {
    arg0.field_2680 -= 7;
    const var1 = arg0.field_2679[arg0.field_2680];
    const var2 = arg0.field_2679[arg0.field_2680 + 1];
    const var3 = arg0.field_2679[arg0.field_2680 + 2];
    const var4 = arg0.field_2679[arg0.field_2680 + 3];
    const var5 = arg0.field_2679[arg0.field_2680 + 4];
    const var6 = arg0.field_2679[arg0.field_2680 + 5];
    const var7 = AngleConversion.method_1603(arg0.field_2679[arg0.field_2680 + 6]);
    field_6661[0] = ((var3 >> 14) & (16383 + 0.5)) * MapConstants.field_1133;
    field_6661[1] = var4 << MapConstants.field_1134;
    field_6661[2] = (var3 & (16383 + 0.5)) * MapConstants.field_1133;
    field_6662[0] = ((var5 >> 14) & (16383 + 0.5)) * MapConstants.field_1133;
    field_6662[1] = var6 << MapConstants.field_1134;
    field_6662[2] = (var5 & (16383 + 0.5)) * MapConstants.field_1133;
    (
        field_6658.field_1653.method_3288() as (
            | { method_3096: (arg0: unknown, arg1: unknown) => void }
            | { method_3097: (arg0: number, arg1: number, arg2: Float64Array, arg3: Float64Array, arg4: number) => void }
            | { method_3098: (arg0: unknown) => unknown }
            | { method_3099: (arg0: number) => unknown; field_3410: number }
        ) & {
            method_3097: (
                arg0: number,
                arg1: number,
                arg2: Float64Array<ArrayBuffer>,
                arg3: Float64Array<ArrayBuffer>,
                arg4: number
            ) => void;
        }
    ).method_3097(var1, var2, field_6661, field_6662, var7);
};

// 822 obf: bootstrap.wt._soz._bcg
ClientScriptOpCode._spline_length.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2679[--arg0.field_2680];
    const var2 = (
        field_6658.field_1653.method_3288() as (
            | { method_3096: (arg0: unknown, arg1: unknown) => void }
            | { method_3097: (arg0: number, arg1: number, arg2: Float64Array, arg3: Float64Array, arg4: number) => void }
            | { method_3098: (arg0: unknown) => unknown }
            | { method_3099: (arg0: number) => unknown; field_3410: number }
        ) & { method_3098: (arg0: number) => number }
    ).method_3098(var1);
    arg0.field_2679[arg0.field_2680++] = var2;
};

// 822 obf: bootstrap.wt._rlj._bcg
ClientScriptOpCode._cam_movealong.execute = (arg0: ClientScriptState) => {
    if (!field_6658.method_1809() || !(field_6658.field_1653.method_2170() as { ready: () => unknown }).ready()) {
        return true;
    }
    arg0.field_2680 -= 6;
    const var1 = field_6658.field_1653.method_3288();
    const var2 = arg0.field_2679[arg0.field_2680];
    let var3 = (var1 as typeof var1 & { method_3099: (arg0: number) => unknown }).method_3099(var2);
    if (var3 === undefined) {
        throw new Error('1614 ');
    }
    const var4 = arg0.field_2679[arg0.field_2680 + 1];
    var3 = (var3 as typeof var3 & { method_2561: (arg0: number, arg1: number) => unknown }).method_2561(var4, var4 + 1);
    const var5 = arg0.field_2679[arg0.field_2680 + 2];
    const var6 = arg0.field_2679[arg0.field_2680 + 3];
    const var7 = var5 / (var1 as typeof var1 & { field_3410: number }).field_3410;
    const var8 = var6 / (var1 as typeof var1 & { field_3410: number }).field_3410;
    const var9 = arg0.field_2679[arg0.field_2680 + 4];
    let var10 = (var1 as typeof var1 & { method_3099: (arg0: number) => unknown }).method_3099(var9);
    if (var10 === undefined) {
        throw new Error('1615 ');
    }
    const var11 = arg0.field_2679[arg0.field_2680 + 5];
    var10 = (var10 as typeof var10 & { method_2561: (arg0: number, arg1: number) => unknown }).method_2561(var11, var11 + 1);
    const var12 = var5 / (var1 as typeof var1 & { field_3410: number }).field_3410;
    const var13 = var6 / (var1 as typeof var1 & { field_3410: number }).field_3410;
    if (field_6659.getGraphicsDefaults().method_1808()) {
        field_6658.field_1653.method_3287(false);
    }
    (
        field_6658.field_1653.method_2170() as {
            method_2645: (arg0: unknown, arg1: number, arg2: number, arg3: unknown, arg4: number, arg5: number) => void;
        }
    ).method_2645(var3, var7, var8, var10, var12, var13);
};

// 822 obf: bootstrap.wt._rlo._bcg
ClientScriptOpCode._cam_inc_x.execute = (arg0?: ClientScriptState) => {
    if (!field_6658.method_1809() || !(field_6658.field_1653.method_2170() as { ready: () => unknown }).ready()) {
        return true;
    }
    (field_6658.field_1653.method_2170() as { method_2634: () => void }).method_2634();
};

// 822 obf: bootstrap.wt._rlp._bcg
ClientScriptOpCode._cam_dec_x.execute = (arg0?: ClientScriptState) => {
    if (!field_6658.method_1809() || !(field_6658.field_1653.method_2170() as { ready: () => unknown }).ready()) {
        return true;
    }
    (field_6658.field_1653.method_2170() as { method_2635: () => void }).method_2635();
};

// 822 obf: bootstrap.wt._rlq._bcg
ClientScriptOpCode._cam_inc_y.execute = (arg0?: ClientScriptState) => {
    if (!field_6658.method_1809() || !(field_6658.field_1653.method_2170() as { ready: () => unknown }).ready()) {
        return true;
    }
    (field_6658.field_1653.method_2170() as { method_2637: () => void }).method_2637();
};

// 822 obf: bootstrap.wt._rls._bcg
ClientScriptOpCode._cam_dec_y.execute = (arg0?: ClientScriptState) => {
    if (!field_6658.method_1809() || !(field_6658.field_1653.method_2170() as { ready: () => unknown }).ready()) {
        return true;
    }
    (field_6658.field_1653.method_2170() as { method_2636: () => void }).method_2636();
};

// 822 obf: bootstrap.wt._rro._bcg
ClientScriptOpCode._viewport_setfov.execute = (arg0: ClientScriptState): void => {
    arg0.field_2680 -= 2;
    let var1 = arg0.field_2679[arg0.field_2680];
    let var2 = arg0.field_2679[arg0.field_2680 + 1];
    var1 = (CameraHelpers.field_1849 * 256) / var1;
    var2 = (CameraHelpers.field_1849 * 256) / var2;
    (field_6658.field_1653.method_2170() as { method_2602: (arg0: number, arg1: number) => void }).method_2602(var1, var2);
    field_6658.field_1653.method_3286().method_2602(var1, var2);
};

// 822 obf: bootstrap.wt._rrq._bcg
ClientScriptOpCode._viewport_setzoom.execute = (arg0: ClientScriptState): void => {
    arg0.field_2680 -= 2;
    (field_6658.field_1653.method_2170() as { method_2631: (arg0: number, arg1: number) => void }).method_2631(
        arg0.field_2679[arg0.field_2680],
        arg0.field_2679[arg0.field_2680 + 1]
    );
};

// 822 obf: bootstrap.wt._rrs._bcg
ClientScriptOpCode._viewport_clampfov.execute = (arg0: ClientScriptState): void => {
    arg0.field_2680 -= 4;
    let var1 = arg0.field_2679[arg0.field_2680];
    if (var1 <= 0) {
        var1 = 0;
    } else {
        var1 = (CameraHelpers.field_1849 * 256) / var1;
    }
    let var2 = arg0.field_2679[arg0.field_2680 + 1];
    if (var2 <= 0) {
        var2 = 0;
    } else {
        var2 = (CameraHelpers.field_1849 * 256) / var2;
    }
    let var3 = arg0.field_2679[arg0.field_2680 + 2];
    if (var3 <= 0) {
        var3 = 0;
    } else {
        var3 = (CameraHelpers.field_1850 * 256 * CameraHelpers.field_1848) / var3;
    }
    let var4 = arg0.field_2679[arg0.field_2680 + 3];
    if (var4 <= 0) {
        var4 = 0;
    } else {
        var4 = (CameraHelpers.field_1850 * 256 * CameraHelpers.field_1848) / var4;
    }
    (field_6658.field_1653.method_2170() as { method_2605: (arg0: number, arg1: number, arg2: number, arg3: number) => void }).method_2605(
        var1,
        var2,
        var3,
        var4
    );
    field_6658.field_1653.method_3286().method_2605(var1, var2, var3, var4);
};

// 822 obf: bootstrap.wt._sua._bcg
ClientScriptOpCode._viewport_geteffectivesize.execute = (arg0: ClientScriptState): void => {
    const var1 = field_6658.interfaceManager.method_3284();
    if (var1 !== undefined) {
        arg0.field_2679[arg0.field_2680++] = var1.getCurrentWidth();
        arg0.field_2679[arg0.field_2680++] = var1.getCurrentHeight();
    } else {
        arg0.field_2679[arg0.field_2680++] = -1;
        arg0.field_2679[arg0.field_2680++] = -1;
    }
};

// 822 obf: bootstrap.wt._sue._bcg
ClientScriptOpCode._viewport_getfov.execute = (arg0: ClientScriptState): void => {
    arg0.field_2679[arg0.field_2680++] = (field_6658.field_1653.method_2170() as { method_2603: () => number }).method_2603();
    arg0.field_2679[arg0.field_2680++] = (field_6658.field_1653.method_2170() as { method_2604: () => number }).method_2604();
};

// 822 obf: bootstrap.wt._suc._bcg
ClientScriptOpCode._viewport_getzoom.execute = (arg0: ClientScriptState): void => {
    arg0.field_2679[arg0.field_2680++] = (field_6658.field_1653.method_2170() as { method_2632: () => number }).method_2632();
    arg0.field_2679[arg0.field_2680++] = (field_6658.field_1653.method_2170() as { method_2633: () => number }).method_2633();
};

// 822 obf: bootstrap.wt._sqf._bcg
ClientScriptOpCode._cam2_isenabled.execute = (arg0: ClientScriptState): void => {
    arg0.field_2679[arg0.field_2680++] = field_6658.field_1653.method_3019().method_2580() === CameraState.field_3040 ? 1 : 0;
};

// 822 obf: bootstrap.wt._rnx._bcg
ClientScriptOpCode._cam2_enable.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2679[--arg0.field_2680] === 1;
    field_6658.field_1653.method_3287(var1);
};

// 822 obf: bootstrap.wt._rlz._bcg
ClientScriptOpCode._cam2_setlookatmode.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2679[--arg0.field_2680];
    field_6658.field_1653.method_3286().method_2588(var1, false);
};

// 822 obf: bootstrap.wt._rmb._bcg
ClientScriptOpCode._cam2_setpositionmode.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2679[--arg0.field_2680];
    field_6658.field_1653.method_3286().method_2590(var1, false);
};

// 822 obf: bootstrap.wt._rmc._bcg
ClientScriptOpCode._cam2_setlookatacceleration.execute = (arg0: ClientScriptState): void => {
    arg0.field_2680 -= 2;
    let var1 = arg0.field_2679[arg0.field_2680];
    const var2 = arg0.field_2679[arg0.field_2680 + 1];
    if (var1 === -1) {
        var1 = CameraMovement.field_3046;
    }
    field_6661[0] = var1;
    field_6661[1] = var1;
    field_6661[2] = var1;
    field_6658.field_1653.method_3286().method_2618(field_6661);
    field_6658.field_1653.method_3286().method_2616(var2 / field_6669);
};

// 822 obf: bootstrap.wt._rme._bcg
ClientScriptOpCode._cam2_setpositionacceleration.execute = (arg0: ClientScriptState): void => {
    arg0.field_2680 -= 2;
    let var1 = arg0.field_2679[arg0.field_2680];
    const var2 = arg0.field_2679[arg0.field_2680 + 1];
    if (var1 === -1) {
        var1 = CameraMovement.field_3046;
    }
    field_6661[0] = var1;
    field_6661[1] = var1;
    field_6661[2] = var1;
    field_6658.field_1653.method_3286().method_2619(field_6661);
    field_6658.field_1653.method_3286().method_2617(var2 / field_6669);
};

// 822 obf: bootstrap.wt._rmf._bcg
ClientScriptOpCode._cam2_setlookatmaxspeed.execute = (arg0: ClientScriptState): void => {
    arg0.field_2680 -= 2;
    const var1 = arg0.field_2679[arg0.field_2680];
    field_6661[0] = var1;
    field_6661[1] = var1;
    field_6661[2] = var1;
    field_6658.field_1653.method_3286().method_2620(field_6661);
};

// 822 obf: bootstrap.wt._rmg._bcg
ClientScriptOpCode._cam2_setpositionmaxspeed.execute = (arg0: ClientScriptState): void => {
    arg0.field_2680 -= 2;
    const var1 = arg0.field_2679[arg0.field_2680];
    field_6661[0] = var1;
    field_6661[1] = var1;
    field_6661[2] = var1;
    field_6658.field_1653.method_3286().method_2621(field_6661);
};

// 822 obf: bootstrap.wt._rml._bcg
ClientScriptOpCode._cam2_setlookatpoint_point.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2681[--arg0.field_2682];
    if (field_6658.field_1653.method_3286().method_2587() === LookatMode.field_3029) {
        field_6658.field_1653.method_3286().method_2625(var1);
    }
};

// 822 obf: bootstrap.wt._rmj._bcg
ClientScriptOpCode._cam2_setfieldofview.execute = (arg0: ClientScriptState): void => {
    arg0.field_2680 -= 2;
    let var1 = 2 * arg0.field_2679[arg0.field_2680];
    let var2 = 2 * arg0.field_2679[arg0.field_2680 + 1];
    var1 = AngleConversion.method_1603(var1);
    var2 = AngleConversion.method_1603(var2);
    if (var1 < 0) {
        var1 += 2 * Math.PI;
    }
    if (var2 < 0) {
        var2 += 2 * Math.PI;
    }
    field_6658.field_1653.method_3286().method_2607(var2, var1);
};

// 822 obf: bootstrap.wt._rmm._bcg
ClientScriptOpCode._cam2_setpositionpoint_point.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2681[--arg0.field_2682];
    if (field_6658.field_1653.method_3286().method_2589() === PositionMode.field_3029) {
        field_6658.field_1653.method_3286().method_2626(var1);
    }
};

// 822 obf: bootstrap.wt._rmy._bcg
ClientScriptOpCode._cam2_setlookatspline_spline.execute = (arg0?: ClientScriptState): void => {
    if (field_6658.field_1653.method_3286().method_2587() === LookatMode.field_3030) {
    }
};

// 822 obf: bootstrap.wt._rmw._bcg
ClientScriptOpCode._cam2_setpositionspline_spline.execute = (arg0?: ClientScriptState): void => {
    if (field_6658.field_1653.method_3286().method_2589() === PositionMode.field_3030) {
    }
};

// 822 obf: bootstrap.wt._spz._bcg
ClientScriptOpCode._cam2_getpositionentity_lookatangleoffsets.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2679[--arg0.field_2680];
    if (field_6658.field_1653.method_3286().method_2587() === LookatMode.field_1584 && field_6658.field_1653.method_3286().method_2589() === PositionMode.field_1584) {
        const var2 = field_6661;
        field_6658.field_1653.method_3286().method_2610(var2);
        const var3 = (vec3.set as ((arg0: typeof var2, arg1: typeof field_6662) => unknown[]) & typeof vec3.set)(var2, field_6662);
        (var3[1] as number) += var1;
        const var4 = field_6663;
        field_6658.field_1653.method_3286().method_2613(var4);
        const var5 = field_6664;
        (vec3.method_226 as ((arg0: typeof var4, arg1: typeof var3, arg2: typeof var5) => number[]) & typeof vec3.method_226)(
            var4,
            var3,
            var5
        );
        (vec3.normalize as ((arg0: typeof var5) => number[]) & typeof vec3.normalize)(var5);
        field_6658.field_1653.method_3286().method_2612(field_6662);
        const var6 = (vec3.length as ((arg0: typeof field_6662) => unknown) & typeof vec3.length)(field_6662);
        const var7 = (
            IntersectionTests.method_3528 as ((
                arg0: typeof var4,
                arg1: typeof var5,
                arg2: typeof var2,
                arg3: typeof var6
            ) => Float32Array<ArrayBufferLike>[] | undefined) &
                typeof IntersectionTests.method_3528
        )(var4, var5, var2, var6);
        let var8: ReturnType<NonNullable<typeof vec3.set>> | undefined = undefined;
        if (var7 === undefined) {
            throw new Error('1616 ');
        } else if ((var7 as typeof var7 & { field_3642: unknown }).field_3642 === undefined) {
            var8 = (vec3.set as ((arg0: unknown[], arg1: typeof field_6664) => unknown[]) & typeof vec3.set)(
                (var7 as typeof var7 & { field_3641: unknown[] }).field_3641,
                field_6664
            );
        } else if (vec3.length((vec3.method_226 as ((arg0: typeof var4, arg1: number[], arg2: typeof field_6664) => number[]) & typeof vec3.method_226)(var4, (var7 as typeof var7 & { field_3641: number[] }).field_3641, field_6664)) < vec3.length((vec3.method_226 as ((arg0: typeof var4, arg1: number[], arg2: typeof field_6664) => number[]) & typeof vec3.method_226)(var4, (var7 as typeof var7 & { field_3642: number[] }).field_3642, field_6664))) {
            var8 = (vec3.set as ((arg0: unknown[], arg1: typeof field_6664) => unknown[]) & typeof vec3.set)(
                (var7 as typeof var7 & { field_3642: unknown[] }).field_3642,
                field_6664
            );
        } else {
            var8 = (vec3.set as ((arg0: unknown[], arg1: typeof field_6664) => unknown[]) & typeof vec3.set)(
                (var7 as typeof var7 & { field_3641: unknown[] }).field_3641,
                field_6664
            );
        }

        const var9 = Math.atan2(var2[0] - (var8[0] as number), var2[2] - (var8[2] as number));
        arg0.field_2679[arg0.field_2680++] = 0;
        arg0.field_2679[arg0.field_2680++] = AngleConversion.method_1605(-var9);
    } else {
        throw new Error('1617 ');
    }
};

// 822 obf: bootstrap.wt._sqa._bcg
ClientScriptOpCode._cam2_getpositionentity_lookatangle.execute = (arg0: ClientScriptState): void => {
    if (field_6658.field_1653.method_3286().method_2587() === LookatMode.field_1584 && field_6658.field_1653.method_3286().method_2589() === PositionMode.field_1584) {
        const var1 = field_6661;
        field_6658.field_1653.method_3286().method_2610(var1);
        const var2 = field_6662;
        field_6658.field_1653.method_3286().method_2614(field_6662);
        (vec3.method_226 as ((arg0: typeof var1, arg1: typeof var2, arg2: typeof field_6663) => number[]) & typeof vec3.method_226)(
            var1,
            var2,
            field_6663
        );
        const var3 = Math.atan2(field_6663[0], field_6663[2]);
        arg0.field_2679[arg0.field_2680++] = AngleConversion.method_1605(-var3);
    } else {
        throw new Error('1618 ');
    }
};

// 822 obf: bootstrap.wt._sqc._bcg
ClientScriptOpCode._cam2_getpositionentity_lookatdistance.execute = (arg0: ClientScriptState): void => {
    if (field_6658.field_1653.method_3286().method_2587() === LookatMode.field_1584 && field_6658.field_1653.method_3286().method_2589() === PositionMode.field_1584) {
        const var1 = field_6661;
        field_6658.field_1653.method_3286().method_2610(field_6661);
        const var2 = field_6662;
        field_6658.field_1653.method_3286().method_2614(field_6662);
        (vec3.method_226 as ((arg0: typeof var1, arg1: typeof var2, arg2: typeof field_6663) => number[]) & typeof vec3.method_226)(
            var1,
            var2,
            field_6663
        );
        arg0.field_2679[arg0.field_2680++] = (vec3.length as ((arg0: typeof field_6663) => number) & typeof vec3.length)(field_6663);
    } else {
        throw new Error('1619 ');
    }
};

// 822 obf: bootstrap.wt._spx._bcg
ClientScriptOpCode._cam2_getpositionentity_angleoffsets.execute = (arg0: ClientScriptState): void => {
    if (field_6658.field_1653.method_3286().method_2589() === PositionMode.field_1584) {
        field_6658.field_1653.method_3286().method_2171(field_6665);
        quat4.method_243(field_6665, field_6668, field_6661);
        const var1 = Math.PI / 2 - Math.acos(field_6661[1]);
        const var2 = Math.atan2(field_6661[0], field_6661[2]);
        const var3 = AngleConversion.method_1605(var1);
        const var4 = AngleConversion.method_1605(var2);
        arg0.field_2679[arg0.field_2680++] = var3;
        arg0.field_2679[arg0.field_2680++] = var4;
    } else {
        throw new Error('1620 ');
    }
};

// 822 obf: bootstrap.wt._rmr._bcg
ClientScriptOpCode._cam2_setpositionentity_player.execute = (arg0: ClientScriptState): void => {
    if (field_6658.field_1653.method_3286().method_2589() !== PositionMode.field_1584) {
        throw new Error('1621 ');
    }
    const var1 = field_6658.method_1809();
    if (var1 !== undefined && (var1 as typeof var1 & { method_1608: () => unknown }).method_1608() !== undefined) {
        method_5094(arg0, (var1 as typeof var1 & { method_1608: () => unknown }).method_1608());
    }
};

// 822 obf: bootstrap.wt._rmt._bcg
ClientScriptOpCode._cam2_setpositionentity_npc.execute = (
    arg0: ClientScriptState & {
        // 822 obf: bootstrap._sm
        field_3723: unknown;
    }
): void => {
    if (field_6658.field_1653.method_3286().method_2589() !== PositionMode.field_1584) {
        throw new Error('1622 ');
    }
    method_5094(arg0, arg0.field_3723);
};

// 822 obf: bootstrap.bqb.o
method_5094 = (arg0: ClientScriptState, arg1: unknown): void => {
    arg0.field_2680 -= 7;
    const var1 = arg0.field_2679[arg0.field_2680];
    const var2 = arg0.field_2679[arg0.field_2680 + 1];
    const var3 = arg0.field_2679[arg0.field_2680 + 2];
    const var4 = arg0.field_2679[arg0.field_2680 + 3];
    const var5 = arg0.field_2679[arg0.field_2680 + 4];
    const var6 = arg0.field_2679[arg0.field_2680 + 5] === 1;
    const var7 = arg0.field_2679[arg0.field_2680 + 6];
    field_6658.field_1653.method_3286().method_2521(arg1, var1, var2, var3, var4, var5, var6, var7);
};

// 822 obf: bootstrap.wt._rmo._bcg
ClientScriptOpCode._cam2_setlookatentity_player.execute = (arg0: ClientScriptState): void => {
    if (field_6658.field_1653.method_3286().method_2589() !== PositionMode.field_1584) {
        throw new Error('1623 ');
    }
    const var1 = field_6658.method_1809();
    if (var1 !== undefined && (var1 as typeof var1 & { method_1608: () => unknown }).method_1608() !== undefined) {
        method_5095(arg0, (var1 as typeof var1 & { method_1608: () => unknown }).method_1608());
    }
};

// 822 obf: bootstrap.wt._rmp._bcg
ClientScriptOpCode._cam2_setlookatentity_npc.execute = (
    arg0: ClientScriptState & {
        // 822 obf: bootstrap._sm
        field_3723: unknown;
    }
): void => {
    if (field_6658.field_1653.method_3286().method_2589() !== PositionMode.field_1584) {
        throw new Error('1624 ');
    }
    method_5095(arg0, arg0.field_3723);
};

// 822 obf: bootstrap.bqb.d
method_5095 = (arg0: ClientScriptState, arg1: unknown): void => {
    arg0.field_2680 -= 4;
    const var1 = arg0.field_2679[arg0.field_2680];
    const var2 = arg0.field_2679[arg0.field_2680 + 1];
    const var3 = arg0.field_2679[arg0.field_2680 + 2];
    const var4 = arg0.field_2679[arg0.field_2680 + 3] === 1;
    field_6658.field_1653.method_3286().method_2533(arg1, var1, var2, var3, var4);
};

// 822 obf: bootstrap.wt._rnn._bcg
ClientScriptOpCode._cam2_setlinearmovementmode.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2679[--arg0.field_2680];
    if (CameraMovement.method_2540(var1)) {
        field_6658.field_1653.method_3286().method_2598(var1);
    }
};

// 822 obf: bootstrap.wt._rnq._bcg
ClientScriptOpCode._cam2_setlookatangularinterpolation.execute = (arg0: ClientScriptState): void => {
    field_6658.field_1653.method_3286().method_2616(arg0.field_2679[--arg0.field_2680] / 1e3);
};

// 822 obf: bootstrap.wt._rns._bcg
ClientScriptOpCode._cam2_setpositionangularinterpolation.execute = (arg0: ClientScriptState): void => {
    field_6658.field_1653.method_3286().method_2617(arg0.field_2679[--arg0.field_2680] / 1e3);
};

// 822 obf: bootstrap.wt._rno._bcg
ClientScriptOpCode._cam2_setspringproperties.execute = (arg0: ClientScriptState): void => {
    arg0.field_2680 -= 4;
    const var1 = arg0.field_2679[arg0.field_2680];
    const var2 = arg0.field_2679[arg0.field_2680 + 1];
    const var3 = arg0.field_2679[arg0.field_2680 + 2];
    const var4 = arg0.field_2679[arg0.field_2680 + 3] / 1e3;
    field_6658.field_1653.method_3286().method_2622([var1, var2, var3], var4);
};

// 822 obf: bootstrap.wt._rnu._bcg
ClientScriptOpCode._cam2_setlookatspringproperties.execute = (arg0: ClientScriptState): void => {
    arg0.field_2680 -= 4;
    const var1 = arg0.field_2679[arg0.field_2680];
    const var2 = arg0.field_2679[arg0.field_2680 + 1];
    const var3 = arg0.field_2679[arg0.field_2680 + 2];
    const var4 = arg0.field_2679[arg0.field_2680 + 3] / 1e3;
    field_6658.field_1653.method_3286().method_2623([var1, var2, var3], var4);
};

// 822 obf: bootstrap.wt._rnv._bcg
ClientScriptOpCode._cam2_setpositionspringproperties.execute = (arg0: ClientScriptState): void => {
    arg0.field_2680 -= 4;
    const var1 = arg0.field_2679[arg0.field_2680];
    const var2 = arg0.field_2679[arg0.field_2680 + 1];
    const var3 = arg0.field_2679[arg0.field_2680 + 2];
    const var4 = arg0.field_2679[arg0.field_2680 + 3] / 1e3;
    field_6658.field_1653.method_3286().method_2624([var1, var2, var3], var4);
};

// 822 obf: bootstrap.wt._rnc._bcg
ClientScriptOpCode._cam2_setlookatacceleration_axis.execute = (arg0: ClientScriptState): void => {
    arg0.field_2680 -= 4;
    const var1 = arg0.field_2679[arg0.field_2680];
    const var2 = arg0.field_2679[arg0.field_2680 + 1];
    const var3 = arg0.field_2679[arg0.field_2680 + 2];
    const var4 = arg0.field_2679[arg0.field_2680 + 3];
    const var5 = [
        var1 === -1 ? CameraMovement.field_3046 : var1,
        var2 === -1 ? CameraMovement.field_3046 : var2,
        var3 === -1 ? CameraMovement.field_3046 : var3
    ];
    field_6658.field_1653.method_3286().method_2618(var5);
    field_6658.field_1653.method_3286().method_2616(var4 / 1e3);
};

// 822 obf: bootstrap.wt._rne._bcg
ClientScriptOpCode._cam2_setpositionacceleration_axis.execute = (arg0: ClientScriptState): void => {
    arg0.field_2680 -= 4;
    const var1 = arg0.field_2679[arg0.field_2680];
    const var2 = arg0.field_2679[arg0.field_2680 + 1];
    const var3 = arg0.field_2679[arg0.field_2680 + 2];
    const var4 = arg0.field_2679[arg0.field_2680 + 3];
    const var5 = [
        var1 === -1 ? CameraMovement.field_3046 : var1,
        var2 === -1 ? CameraMovement.field_3046 : var2,
        var3 === -1 ? CameraMovement.field_3046 : var3
    ];
    field_6658.field_1653.method_3286().method_2619(var5);
    field_6658.field_1653.method_3286().method_2617(var4 / 1e3);
};

// 822 obf: bootstrap.wt._rnf._bcg
ClientScriptOpCode._cam2_setlookatmaxspeed_axis.execute = (arg0: ClientScriptState): void => {
    arg0.field_2680 -= 4;
    const var1 = arg0.field_2679[arg0.field_2680];
    const var2 = arg0.field_2679[arg0.field_2680 + 1];
    const var3 = arg0.field_2679[arg0.field_2680 + 2];
    field_6658.field_1653.method_3286().method_2620([var1, var2, var3]);
};

// 822 obf: bootstrap.wt._rng._bcg
ClientScriptOpCode._cam2_setpositionmaxspeed_axis.execute = (arg0: ClientScriptState): void => {
    arg0.field_2680 -= 4;
    const var1 = arg0.field_2679[arg0.field_2680];
    const var2 = arg0.field_2679[arg0.field_2680 + 1];
    const var3 = arg0.field_2679[arg0.field_2680 + 2];
    field_6658.field_1653.method_3286().method_2621([var1, var2, var3]);
};

// 822 obf: bootstrap.wt._spt._bcg
ClientScriptOpCode._cam2_getcontrolmode.execute = (arg0: ClientScriptState): void => {
    arg0.field_2679[arg0.field_2680++] = field_6658.field_1653.method_3286().method_2582() ? 1 : 0;
};

// 822 obf: bootstrap.wt._spu._bcg
ClientScriptOpCode._cam2_getlookatmode.execute = (arg0: ClientScriptState): void => {
    arg0.field_2679[arg0.field_2680++] = field_6658.field_1653.method_3286().method_2587();
};

// 822 obf: bootstrap.wt._spv._bcg
ClientScriptOpCode._cam2_getpositionmode.execute = (arg0: ClientScriptState): void => {
    arg0.field_2679[arg0.field_2680++] = field_6658.field_1653.method_3286().method_2589();
};

// 822 obf: bootstrap.wt._rni._bcg
ClientScriptOpCode._cam2_setcollisionmode.execute = (arg0: ClientScriptState): void => {
    arg0.field_2680 -= 2;
    const var1 = arg0.field_2679[arg0.field_2680] == 1;
    const var2 = arg0.field_2679[arg0.field_2680 + 1] == 1;
    field_6658.field_1653.method_3286().method_2596(var1, var2);
};

// 822 obf: bootstrap.wt._rmv._bcg
ClientScriptOpCode._cam2_setfieldofviewscreen.execute = (arg0: ClientScriptState): void => {
    arg0.field_2680 -= 3;
    const var1 = arg0.field_2679[arg0.field_2680];
    const var2 = arg0.field_2679[arg0.field_2680 + 1];
    const var3 = arg0.field_2679[arg0.field_2680 + 2];
    const var4 = 4 * Math.atan(var1 / 2 / var3);
    const var5 = 4 * Math.atan(var2 / 2 / var3);
    field_6658.field_1653.method_3286().method_2607(var5, var4);
};

// 822 obf: bootstrap.wt._rnl._bcg
ClientScriptOpCode._cam2_settraildistance.execute = (arg0: ClientScriptState): void => {
    arg0.field_2680 -= 2;
    const var1 = arg0.field_2679[arg0.field_2680];
    const var2 = arg0.field_2679[arg0.field_2680 + 1] / 1e3;
    field_6658.field_1653.method_3286().method_2599(var1, var2);
};

// 822 obf: bootstrap.wt._rmi._bcg
ClientScriptOpCode._cam2_setdepthplanes.execute = (arg0: ClientScriptState): void => {
    arg0.field_2680 -= 2;
    const var1 = arg0.field_2679[arg0.field_2680];
    field_6658.field_1653.method_3286().method_700(var1);
};

// 822 obf: bootstrap.wt._rnz._bcg
ClientScriptOpCode._cam2_setsnapdistances.execute = (arg0: ClientScriptState): void => {
    arg0.field_2680 -= 3;
    field_6658.field_1653
        .method_3286()
        .method_2600(arg0.field_2679[arg0.field_2680], arg0.field_2679[arg0.field_2680 + 1], arg0.field_2679[arg0.field_2680 + 2]);
};

// 822 obf: bootstrap.wt._rob._bcg
ClientScriptOpCode._cam2_resetsnapdistances.execute = (arg0?: ClientScriptState): void => {
    field_6658.field_1653.method_3286().method_2601();
};

// 822 obf: bootstrap.wt._roe._bcg
ClientScriptOpCode._cam2_setlookatorientation_vector.execute = (arg0: ClientScriptState): void => {
    arg0.field_2680 -= 3;
    if (field_6658.field_1653.method_3286().method_2587() !== LookatMode.field_3031) {
        throw new Error('1625 ');
    }
    (field_6658.field_1653.method_3286() as { method_2585: () => { method_2573: (arg0: number, arg1: number, arg2: number) => void } })
        .method_2585()
        .method_2573(arg0.field_2679[arg0.field_2680], arg0.field_2679[arg0.field_2680 + 1], arg0.field_2679[arg0.field_2680 + 2]);
};

// 822 obf: bootstrap.wt._rog._bcg
ClientScriptOpCode._cam2_setlookatorientation_yrotation.execute = (arg0: ClientScriptState): void => {
    if (field_6658.field_1653.method_3286().method_2587() !== LookatMode.field_3031) {
        throw new Error('1626 ');
    }
    (field_6658.field_1653.method_3286() as { method_2585: () => { method_2571: (arg0: number) => void } })
        .method_2585()
        .method_2571(arg0.field_2679[--arg0.field_2680]);
};

// 822 obf: bootstrap.wt._rof._bcg
ClientScriptOpCode._cam2_setlookatorientation_xrotation.execute = (arg0: ClientScriptState): void => {
    if (field_6658.field_1653.method_3286().method_2587() !== LookatMode.field_3031) {
        throw new Error('1627 ');
    }
    (field_6658.field_1653.method_3286() as { method_2585: () => { method_2572: (arg0: number) => void } })
        .method_2585()
        .method_2572(arg0.field_2679[--arg0.field_2680]);
};

// 822 obf: bootstrap.wt._roi._bcg
ClientScriptOpCode._cam2_setlookatorientation_xmovement.execute = (arg0: ClientScriptState): void => {
    if (field_6658.field_1653.method_3286().method_2587() !== LookatMode.field_3031 || field_6658.field_1653.method_3286().method_2589() !== PositionMode.field_3029) {
        throw new Error('1628 ');
    }
    (field_6658.field_1653.method_3286() as { method_2585: () => { method_2567: (arg0: number) => void } })
        .method_2585()
        .method_2567(arg0.field_2679[--arg0.field_2680]);
};

// 822 obf: bootstrap.wt._roj._bcg
ClientScriptOpCode._cam2_setlookatorientation_zmovement.execute = (arg0: ClientScriptState): void => {
    if (field_6658.field_1653.method_3286().method_2587() !== LookatMode.field_3031 || field_6658.field_1653.method_3286().method_2589() !== PositionMode.field_3029) {
        throw new Error('1629 ');
    }
    (field_6658.field_1653.method_3286() as { method_2585: () => { method_2568: (arg0: number) => void } })
        .method_2585()
        .method_2568(arg0.field_2679[--arg0.field_2680]);
};

// 822 obf: bootstrap.wt._spy._bcg
ClientScriptOpCode.field_2662.execute = (arg0: ClientScriptState): void => {
    arg0.field_2680 -= 3;
    const var1 = field_6658.field_1653.method_3286();
    const var2 = arg0.field_2679[arg0.field_2680];
    let var3 = arg0.field_2679[arg0.field_2680 + 1];
    const var4 = arg0.field_2679[arg0.field_2680 + 2];
    if (var2 === ShakeMode.field_1829 || var2 === ShakeMode.field_1830 || var2 === ShakeMode.field_1831) {
        var3 = AngleConversion.method_1603(var3);
        if (var3 < 0) {
            var3 += 2 * Math.PI;
        }
    }
    const var5 = var1.method_2595();
    const var6 = Shake({
        field_1837: var5,
        field_1301: var2,
        field_1838: var3,
        field_1839: var4
    });
    (var1 as typeof var1 & { method_2592: (arg0: unknown) => void }).method_2592(var6);
    arg0.field_2679[arg0.field_2680++] = var5;
};

// 822 obf: bootstrap.wt._sqd._bcg
ClientScriptOpCode._cam2_addeffect_ztilt.execute = (arg0: ClientScriptState): void => {
    arg0.field_2680--;
    const var1 = field_6658.field_1653.method_3286();
    const var2 = AngleConversion.method_1603(arg0.field_2679[arg0.field_2680]);
    const var3 = var1.method_2595();
    const var4 = class_6({
        field_1837: var3,
        field_3056: var2
    });
    (var1 as typeof var1 & { method_2592: (arg0: unknown) => void }).method_2592(var4);
    arg0.field_2679[arg0.field_2680++] = var3;
};

// 822 obf: bootstrap.wt._rnj._bcg
ClientScriptOpCode._cam2_updateeffect_ztilt.execute = (arg0: ClientScriptState): void => {
    arg0.field_2680 -= 2;
    const var1 = field_6658.field_1653.method_3286();
    const var2 = arg0.field_2679[arg0.field_2680];
    const var3 = AngleConversion.method_1603(arg0.field_2679[arg0.field_2680 + 1]);
    const var4 = var1.method_212(var2);
    if (var4 === undefined) {
        throw new Error('1630 ');
    }
    if ((var4 as typeof var4 & { method_1934: () => number }).method_1934() !== class_19.field_1836) {
        throw new Error('1631 ');
    }
    (var4 as typeof var4 & { method_2575: (arg0: number) => void }).method_2575(var3);
};

// 822 obf: bootstrap.wt._rmz._bcg
ClientScriptOpCode._cam2_removeeffect.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2679[--arg0.field_2680];
    field_6658.field_1653.method_3286().method_2593(var1);
};

// 822 obf: bootstrap.wt._rna._bcg
ClientScriptOpCode._cam2_removealleffects.execute = (arg0?: ClientScriptState): void => {
    field_6658.field_1653.method_3286().method_2594();
};
