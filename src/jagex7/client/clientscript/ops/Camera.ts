import type { Camera } from '../../../game/runetek5/camera/Camera';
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
import { class_14 } from '../../../unidentified/class_14';
import { class_108 } from '../../../unidentified/class_108';

// 855 obf: bootstrap.sg.i
let method_5035: (arg0: ClientScriptState, arg1: unknown) => void;
// 855 obf: bootstrap.sg.o
let method_5036: (arg0: ClientScriptState, arg1: unknown) => void;

// 855 obf: bootstrap.sg.n
let field_6403: {
    // 855 obf: bootstrap._cnr
    field_2774: {
        method_2394: () => Camera;
        method_2393: () =>
            | PositionEntity
            | { ready: () => unknown }
            | { method_2208: (arg0: Float32Array, arg1: Float64Array) => void }
            | { moveTo: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean, arg6: Float64Array) => void }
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
            | { method_2364: (arg0: unknown, arg1: unknown) => void }
            | { method_2366: (arg0: unknown, arg1: unknown) => void }
            | {
                  method_2368: (
                      arg0: { method_2043: unknown },
                      arg1: number,
                      arg2: number,
                      arg3: { method_2043: unknown },
                      arg4: number,
                      arg5: number
                  ) => void;
              }
            | { method_2357: () => void }
            | { method_2358: () => void }
            | { method_2360: () => void }
            | { method_2359: () => void }
            | { method_2324: (arg0: number, arg1: number) => void }
            | { method_2354: (arg0: unknown, arg1: unknown) => void }
            | { method_2327: (arg0: number, arg1: number, arg2: number, arg3: number) => void }
            | { method_2325: () => unknown }
            | { method_2326: () => unknown }
            | { method_2355: () => unknown }
            | { method_2356: () => unknown };
        method_2397: (arg0: unknown) => void;
        method_2400: () => unknown;
        method_2411: (arg0: number, arg1: number) => number;
        method_2391: () => unknown;
        method_2395: (arg0: boolean) => void;
        method_2398: () => void;
        method_1641: (arg0: boolean) => void;
        method_2396: () =>
            | { method_2369: (arg0: unknown, arg1: unknown) => void }
            | { method_2370: (arg0: number, arg1: number, arg2: Float64Array, arg3: Float64Array, arg4: number) => void }
            | { method_2371: (arg0: unknown) => unknown }
            | { method_2372: (arg0: number) => unknown; field_2484: number };
        method_2392: () => Camera;
    };

    // 855 obf: bootstrap._cka
    method_1149: () => unknown;
    // 855 obf: bootstrap._ckv
    sceneManager: typeof SceneManager;
    // 855 obf: bootstrap._bwq
    field_1322: typeof GameStateManager;
    // 855 obf: bootstrap._coj
    interfaceManager: { method_2381: () => { getCurrentWidth: () => number; getCurrentHeight: () => number } };
};
// 855 obf: bootstrap.sg.q
let field_6404: {
    // 855 obf: bootstrap._bzl
    getGraphicsDefaults: () => { method_3046: () => unknown };
};

// 855 obf: bootstrap.sg.e
// 855 obf: bootstrap.sg
export class Camera__ {
    private constructor() {}

    // 855 obf: bootstrap.sg._bg
    static method_1(
        arg0: {
            // 855 obf: bootstrap._cnr
            field_2774: {
                method_2394: () => Camera;
                method_2393: () =>
                    | PositionEntity
                    | { ready: () => unknown }
                    | { method_2208: (arg0: Float32Array, arg1: Float64Array) => void }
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
                    | { method_2364: (arg0: unknown, arg1: unknown) => void }
                    | { method_2366: (arg0: unknown, arg1: unknown) => void }
                    | {
                          method_2368: (
                              arg0: { method_2043: unknown },
                              arg1: number,
                              arg2: number,
                              arg3: { method_2043: unknown },
                              arg4: number,
                              arg5: number
                          ) => void;
                      }
                    | { method_2357: () => void }
                    | { method_2358: () => void }
                    | { method_2360: () => void }
                    | { method_2359: () => void }
                    | { method_2324: (arg0: number, arg1: number) => void }
                    | { method_2354: (arg0: unknown, arg1: unknown) => void }
                    | { method_2327: (arg0: number, arg1: number, arg2: number, arg3: number) => void }
                    | { method_2325: () => unknown }
                    | { method_2326: () => unknown }
                    | { method_2355: () => unknown }
                    | { method_2356: () => unknown };
                method_2397: (arg0: unknown) => void;
                method_2400: () => unknown;
                method_2411: (arg0: number, arg1: number) => number;
                method_2391: () => unknown;
                method_2395: (arg0: boolean) => void;
                method_2398: () => void;
                method_1641: (arg0: boolean) => void;
                method_2396: () =>
                    | { method_2369: (arg0: unknown, arg1: unknown) => void }
                    | { method_2370: (arg0: number, arg1: number, arg2: Float64Array, arg3: Float64Array, arg4: number) => void }
                    | { method_2371: (arg0: unknown) => unknown }
                    | { method_2372: (arg0: number) => unknown; field_2484: number };
                method_2392: () => Camera;
            };

            // 855 obf: bootstrap._cka
            method_1149: () => unknown;
            // 855 obf: bootstrap._ckv
            sceneManager: typeof SceneManager;
            // 855 obf: bootstrap._bwq
            field_1322: typeof GameStateManager;
            // 855 obf: bootstrap._coj
            interfaceManager: { method_2381: () => { getCurrentWidth: () => number; getCurrentHeight: () => number } };
        },
        arg1: {
            // 855 obf: bootstrap._bzl
            getGraphicsDefaults: () => { method_3046: () => unknown };
        }
    ): void {
        field_6403 = arg0;
        field_6404 = arg1;
    }
}
// 855 obf: bootstrap.sg.g
const field_6406 = new Float64Array(3);
// 855 obf: bootstrap.sg.k
const field_6407 = new Float64Array(3);
// 855 obf: bootstrap.sg.j
const field_6408 = new Float64Array(3);
// 855 obf: bootstrap.sg.h
const field_6409 = new Float64Array(3);
// 855 obf: bootstrap.sg.d
const field_6410 = quat4.create();
// 855 obf: bootstrap.sg.c
const field_6411 = [1, 0, 0];
// 855 obf: bootstrap.sg.a
const field_6412 = [0, 1, 0];
// 855 obf: bootstrap.sg.r
const field_6413 = [0, 0, 1];
// 855 obf: bootstrap.sg.m
const field_6414 = 1e3;

// 855 obf: bootstrap.cbk._tao._bbz
ClientScriptOpCode._cam_modeisfollowplayer.execute = (arg0: ClientScriptState): void => {
    arg0.field_2758[arg0.field_2759++] = field_6403.field_2774.method_2394().method_2302() === CameraState.field_2476 ? 1 : 0;
};

// 855 obf: bootstrap.cbk._rux._bbz
ClientScriptOpCode._cam_forceangle.execute = (arg0: ClientScriptState) => {
    if (!field_6403.method_1149()) {
        return true;
    }
    const var1 = field_6403.field_2774.method_2393();
    if (!(var1 as typeof var1 & { ready: () => unknown }).ready()) {
        return true;
    }
    arg0.field_2759 -= 2;
    let var2 = arg0.field_2758[arg0.field_2759 + 1];
    let var3 = arg0.field_2758[arg0.field_2759];
    if ((var1 as typeof var1 & { method_2203: () => unknown }).method_2203()) {
        var3 = Math.min(CameraHelpers.field_2422, Math.max(CameraHelpers.field_2421, var3));
        var2 %= AngleUtils_.field_587;
        if (var2 < 0) {
            var2 += AngleUtils_.field_587;
        }
    }
    CameraHelpers.method_2200(var3, var2, 0, field_6410);
    (var1 as typeof var1 & { method_2209: (arg0: Float32Array<ArrayBuffer>, arg1: number, arg2: number) => void }).method_2209(
        field_6410,
        var3,
        var2
    );
};

// 855 obf: bootstrap.cbk._rvf._bbz
ClientScriptOpCode._cam_setfollowheight.execute = (arg0: ClientScriptState): void => {
    --arg0.field_2759;
};

// 855 obf: bootstrap.cbk._szs._bbz
ClientScriptOpCode._cam_getfollowheight.execute = (arg0: ClientScriptState): void => {
    arg0.field_2758[arg0.field_2759++] = 0;
};

// 855 obf: bootstrap.cbk._szq._bbz
ClientScriptOpCode._cam_getangle_xa.execute = (arg0: ClientScriptState) => {
    if (!field_6403.method_1149() || !(field_6403.field_2774.method_2393() as { ready: () => unknown }).ready()) {
        return true;
    }
    (
        field_6403.field_2774.method_2393() as { method_2208: (arg0: Float32Array<ArrayBuffer>, arg1: Float64Array<ArrayBuffer>) => void }
    ).method_2208(field_6410, field_6406);
    arg0.field_2758[arg0.field_2759++] = field_6406[0];
};

// 855 obf: bootstrap.cbk._szr._bbz
ClientScriptOpCode._cam_getangle_ya.execute = (arg0: ClientScriptState) => {
    if (!field_6403.method_1149() || !(field_6403.field_2774.method_2393() as { ready: () => unknown }).ready()) {
        return true;
    }
    (
        field_6403.field_2774.method_2393() as { method_2208: (arg0: Float32Array<ArrayBuffer>, arg1: Float64Array<ArrayBuffer>) => void }
    ).method_2208(field_6410, field_6406);
    arg0.field_2758[arg0.field_2759++] = field_6406[1];
};

// 855 obf: bootstrap.cbk._ruv._bbz
ClientScriptOpCode._cam_reset.execute = (arg0?: ClientScriptState): void => {
    field_6403.field_2774.method_2397(field_6404.getGraphicsDefaults().method_3046());
};

// 855 obf: bootstrap.cbk._tam._bbz
ClientScriptOpCode._cam2_legacycam_ready.execute = (arg0: ClientScriptState): void => {
    arg0.field_2758[arg0.field_2759++] = (field_6403.field_2774.method_2393() as { ready: () => unknown }).ready() ? 1 : 0;
};

// 855 obf: bootstrap.cbk._rur._bbz
ClientScriptOpCode._cam_moveto.execute = (arg0: ClientScriptState) => {
    if (!field_6403.method_1149() || !(field_6403.field_2774.method_2393() as { ready: () => unknown }).ready()) {
        return true;
    }
    arg0.field_2759 -= 4;
    const var1 = arg0.field_2758[arg0.field_2759];
    let var2 = arg0.field_2758[arg0.field_2759 + 1] << MapConstants.field_1419;
    const var3 = arg0.field_2758[arg0.field_2759 + 2];
    const var4 = arg0.field_2758[arg0.field_2759 + 3];
    const var5 = field_6403.field_2774.method_2400();
    const var6 = ((var1 >> 14) & 16383) * MapConstants.field_1418 + MapConstants.field_1418 / 2;
    const var7 = (var1 & 16383) * MapConstants.field_1418 + MapConstants.field_1418 / 2;
    const var8 = field_6403.field_2774.method_2411(var6, var7);
    if (var8 === -1) {
        arg0.field_2759 += 4;
        return true;
    }
    var2 += var8;
    const var9 = field_6403.field_2774.method_2391();
    field_6403.field_2774.method_2394().method_1513(field_6406);
    if (var9) {
        field_6403.field_2774.method_2395(false);
    }
    (
        field_6403.field_2774.method_2393() as {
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
    ).moveTo(var6, var7, var2, var3, var4, true, field_6406);
    if (var9) {
        field_6403.field_2774.method_2394().method_2335(field_6406);
        (
            field_6403.field_2774.method_2393() as {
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
        ).method_349(field_6406[0], field_6406[2], field_6406[1], var3, CameraHelpers.field_2430, true, field_6406);
    }
};

// 855 obf: bootstrap.cbk._rus._bbz
ClientScriptOpCode._cam_lookat.execute = (arg0: ClientScriptState) => {
    if (!field_6403.method_1149() || !(field_6403.field_2774.method_2393() as { ready: () => unknown }).ready()) {
        return true;
    }
    arg0.field_2759 -= 4;
    const var1 = arg0.field_2758[arg0.field_2759];
    let var2 = arg0.field_2758[arg0.field_2759 + 1] << MapConstants.field_1419;
    const var3 = arg0.field_2758[arg0.field_2759 + 2];
    const var4 = arg0.field_2758[arg0.field_2759 + 3];
    const var5 = field_6403.field_2774.method_2400();
    const var6 = ((var1 >> 14) & 16383) * MapConstants.field_1418 + MapConstants.field_1418 / 2;
    const var7 = (var1 & 16383) * MapConstants.field_1418 + MapConstants.field_1418 / 2;
    const var8 = field_6403.field_2774.method_2411(var6, var7);
    if (var8 === -1) {
        arg0.field_2759 += 4;
        return true;
    }
    var2 += var8;
    const var9 = field_6403.field_2774.method_2391();
    field_6403.field_2774.method_2394().method_2335(field_6406);
    if (var9) {
        field_6403.field_2774.method_2395(false);
    }
    (
        field_6403.field_2774.method_2393() as {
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
    ).method_349(var6, var7, var2, var3, var4, true, field_6406);
    if (var9) {
        field_6403.field_2774.method_2394().method_1513(field_6406);
        (
            field_6403.field_2774.method_2393() as {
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
        ).moveTo(field_6406[0], field_6406[2], field_6406[1], var3, CameraHelpers.field_2430, true, field_6406);
    }
};

// 855 obf: bootstrap.cbk._rvg._bbz
ClientScriptOpCode._cam_followcoord.execute = (arg0: ClientScriptState) => {
    if (!field_6403.method_1149() || !(field_6403.field_2774.method_2393() as { ready: () => unknown }).ready()) {
        return true;
    }
    const var1 = arg0.field_2758[--arg0.field_2759];
    const var2 = ((var1 >> 14) & 16383) * MapConstants.field_1418 + MapConstants.field_1418 / 2;
    const var3 = (var1 & 16383) * MapConstants.field_1418 + MapConstants.field_1418 / 2;
    const var4 = field_6403.field_2774.method_2411(var2, var3);
    if (var4 === -1) {
        arg0.field_2759++;
        return true;
    }
    const var5 = CameraHelpers.method_2202(var2, var3, var4, field_6403.sceneManager.method_1323());
    if (field_6404.getGraphicsDefaults().method_3046()) {
        field_6403.field_2774.method_2395(false);
    }
    (field_6403.field_2774.method_2393() as { method_2364: (arg0: unknown, arg1: unknown) => void }).method_2364(
        var5,
        field_6403.field_1322.method_2287()
    );
};

// 855 obf: bootstrap.cbk._skl._bbz
ClientScriptOpCode._movecoord.execute = (arg0: ClientScriptState): void => {
    arg0.field_2759 -= 4;
    let var1 = arg0.field_2758[arg0.field_2759];
    const var2 = arg0.field_2758[arg0.field_2759 + 1];
    const var3 = arg0.field_2758[arg0.field_2759 + 2];
    const var4 = arg0.field_2758[arg0.field_2759 + 3];
    var1 += var2 << 14;
    var1 += var3 << 28;
    var1 += var4;
    arg0.field_2758[arg0.field_2759++] = var1;
};

// 855 obf: bootstrap.cbk._rvh._bbz
ClientScriptOpCode._cam_smoothreset.execute = (arg0?: ClientScriptState) => {
    if (field_6404.getGraphicsDefaults().method_3046()) {
        field_6403.field_2774.method_2398();
    } else {
        if (!field_6403.method_1149() || !(field_6403.field_2774.method_2393() as { ready: () => unknown }).ready()) {
            return true;
        }
        const var1 = field_6403.method_1149();
        if (var1 !== undefined) {
            (field_6403.field_2774.method_2393() as { method_2366: (arg0: unknown, arg1: unknown) => void }).method_2366(
                (var1 as typeof var1 & { method_1150: () => unknown }).method_1150(),
                field_6403.field_1322.method_2287()
            );
        }
    }
};

// 855 obf: bootstrap.cbk._rvj._bbz
ClientScriptOpCode._cam_removeroof.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2758[--arg0.field_2759];
    field_6403.field_2774.method_1641(var1 !== -1);
};

// 855 obf: bootstrap.cbk._rtx._bbz
ClientScriptOpCode._spline_new.execute = (arg0: ClientScriptState): void => {
    arg0.field_2759 -= 2;
    const var1 = arg0.field_2758[arg0.field_2759];
    const var2 = arg0.field_2758[arg0.field_2759 + 1];
    (
        field_6403.field_2774.method_2396() as (
            | { method_2369: (arg0: unknown, arg1: unknown) => void }
            | { method_2370: (arg0: number, arg1: number, arg2: Float64Array, arg3: Float64Array, arg4: number) => void }
            | { method_2371: (arg0: unknown) => unknown }
            | { method_2372: (arg0: number) => unknown; field_2484: number }
        ) & { method_2369: (arg0: number, arg1: number) => void }
    ).method_2369(var1, var2);
};

// 855 obf: bootstrap.cbk._rtz._bbz
ClientScriptOpCode._spline_addpoint.execute = (arg0: ClientScriptState): void => {
    arg0.field_2759 -= 7;
    const var1 = arg0.field_2758[arg0.field_2759];
    const var2 = arg0.field_2758[arg0.field_2759 + 1];
    const var3 = arg0.field_2758[arg0.field_2759 + 2];
    const var4 = arg0.field_2758[arg0.field_2759 + 3];
    const var5 = arg0.field_2758[arg0.field_2759 + 4];
    const var6 = arg0.field_2758[arg0.field_2759 + 5];
    const var7 = AngleConversion.method_311(arg0.field_2758[arg0.field_2759 + 6]);
    field_6406[0] = ((var3 >> 14) & (16383 + 0.5)) * MapConstants.field_1418;
    field_6406[1] = var4 << MapConstants.field_1419;
    field_6406[2] = (var3 & (16383 + 0.5)) * MapConstants.field_1418;
    field_6407[0] = ((var5 >> 14) & (16383 + 0.5)) * MapConstants.field_1418;
    field_6407[1] = var6 << MapConstants.field_1419;
    field_6407[2] = (var5 & (16383 + 0.5)) * MapConstants.field_1418;
    (
        field_6403.field_2774.method_2396() as (
            | { method_2369: (arg0: unknown, arg1: unknown) => void }
            | { method_2370: (arg0: number, arg1: number, arg2: Float64Array, arg3: Float64Array, arg4: number) => void }
            | { method_2371: (arg0: unknown) => unknown }
            | { method_2372: (arg0: number) => unknown; field_2484: number }
        ) & {
            method_2370: (
                arg0: number,
                arg1: number,
                arg2: Float64Array<ArrayBuffer>,
                arg3: Float64Array<ArrayBuffer>,
                arg4: number
            ) => void;
        }
    ).method_2370(var1, var2, field_6406, field_6407, var7);
};

// 855 obf: bootstrap.cbk._szf._bbz
ClientScriptOpCode._spline_length.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2758[--arg0.field_2759];
    const var2 = (
        field_6403.field_2774.method_2396() as (
            | { method_2369: (arg0: unknown, arg1: unknown) => void }
            | { method_2370: (arg0: number, arg1: number, arg2: Float64Array, arg3: Float64Array, arg4: number) => void }
            | { method_2371: (arg0: unknown) => unknown }
            | { method_2372: (arg0: number) => unknown; field_2484: number }
        ) & { method_2371: (arg0: number) => number }
    ).method_2371(var1);
    arg0.field_2758[arg0.field_2759++] = var2;
};

// 855 obf: bootstrap.cbk._ruu._bbz
ClientScriptOpCode._cam_movealong.execute = (arg0: ClientScriptState) => {
    if (!field_6403.method_1149() || !(field_6403.field_2774.method_2393() as { ready: () => unknown }).ready()) {
        return true;
    }
    arg0.field_2759 -= 6;
    const var1 = field_6403.field_2774.method_2396();
    const var2 = arg0.field_2758[arg0.field_2759];
    let var3 = (var1 as typeof var1 & { method_2372: (arg0: number) => unknown }).method_2372(var2);
    if (var3 === undefined) {
        throw new Error('1684 ');
    }
    const var4 = arg0.field_2758[arg0.field_2759 + 1];
    var3 = (var3 as typeof var3 & { method_2043: (arg0: number, arg1: number) => unknown }).method_2043(var4, var4 + 1);
    const var5 = arg0.field_2758[arg0.field_2759 + 2];
    const var6 = arg0.field_2758[arg0.field_2759 + 3];
    const var7 = var5 / (var1 as typeof var1 & { field_2484: number }).field_2484;
    const var8 = var6 / (var1 as typeof var1 & { field_2484: number }).field_2484;
    const var9 = arg0.field_2758[arg0.field_2759 + 4];
    let var10 = (var1 as typeof var1 & { method_2372: (arg0: number) => unknown }).method_2372(var9);
    if (var10 === undefined) {
        throw new Error('1685 ');
    }
    const var11 = arg0.field_2758[arg0.field_2759 + 5];
    var10 = (var10 as typeof var10 & { method_2043: (arg0: number, arg1: number) => unknown }).method_2043(var11, var11 + 1);
    const var12 = var5 / (var1 as typeof var1 & { field_2484: number }).field_2484;
    const var13 = var6 / (var1 as typeof var1 & { field_2484: number }).field_2484;
    if (field_6404.getGraphicsDefaults().method_3046()) {
        field_6403.field_2774.method_2395(false);
    }
    (
        field_6403.field_2774.method_2393() as {
            method_2368: (arg0: unknown, arg1: number, arg2: number, arg3: unknown, arg4: number, arg5: number) => void;
        }
    ).method_2368(var3, var7, var8, var10, var12, var13);
};

// 855 obf: bootstrap.cbk._ruz._bbz
ClientScriptOpCode._cam_inc_x.execute = (arg0?: ClientScriptState) => {
    if (!field_6403.method_1149() || !(field_6403.field_2774.method_2393() as { ready: () => unknown }).ready()) {
        return true;
    }
    (field_6403.field_2774.method_2393() as { method_2357: () => void }).method_2357();
};

// 855 obf: bootstrap.cbk._rvb._bbz
ClientScriptOpCode._cam_dec_x.execute = (arg0?: ClientScriptState) => {
    if (!field_6403.method_1149() || !(field_6403.field_2774.method_2393() as { ready: () => unknown }).ready()) {
        return true;
    }
    (field_6403.field_2774.method_2393() as { method_2358: () => void }).method_2358();
};

// 855 obf: bootstrap.cbk._rvc._bbz
ClientScriptOpCode._cam_inc_y.execute = (arg0?: ClientScriptState) => {
    if (!field_6403.method_1149() || !(field_6403.field_2774.method_2393() as { ready: () => unknown }).ready()) {
        return true;
    }
    (field_6403.field_2774.method_2393() as { method_2360: () => void }).method_2360();
};

// 855 obf: bootstrap.cbk._rvd._bbz
ClientScriptOpCode._cam_dec_y.execute = (arg0?: ClientScriptState) => {
    if (!field_6403.method_1149() || !(field_6403.field_2774.method_2393() as { ready: () => unknown }).ready()) {
        return true;
    }
    (field_6403.field_2774.method_2393() as { method_2359: () => void }).method_2359();
};

// 855 obf: bootstrap.cbk._sbg._bbz
ClientScriptOpCode._viewport_setfov.execute = (arg0: ClientScriptState): void => {
    arg0.field_2759 -= 2;
    let var1 = arg0.field_2758[arg0.field_2759];
    let var2 = arg0.field_2758[arg0.field_2759 + 1];
    var1 = (CameraHelpers.field_2427 * 256) / var1;
    var2 = (CameraHelpers.field_2427 * 256) / var2;
    (field_6403.field_2774.method_2393() as { method_2324: (arg0: number, arg1: number) => void }).method_2324(var1, var2);
    field_6403.field_2774.method_2392().method_2324(var1, var2);
};

// 855 obf: bootstrap.cbk._sbi._bbz
ClientScriptOpCode._viewport_setzoom.execute = (arg0: ClientScriptState): void => {
    arg0.field_2759 -= 2;
    (field_6403.field_2774.method_2393() as { method_2354: (arg0: number, arg1: number) => void }).method_2354(
        arg0.field_2758[arg0.field_2759],
        arg0.field_2758[arg0.field_2759 + 1]
    );
};

// 855 obf: bootstrap.cbk._sbk._bbz
ClientScriptOpCode._viewport_clampfov.execute = (arg0: ClientScriptState): void => {
    arg0.field_2759 -= 4;
    let var1 = arg0.field_2758[arg0.field_2759];
    if (var1 <= 0) {
        var1 = 0;
    } else {
        var1 = (CameraHelpers.field_2427 * 256) / var1;
    }
    let var2 = arg0.field_2758[arg0.field_2759 + 1];
    if (var2 <= 0) {
        var2 = 0;
    } else {
        var2 = (CameraHelpers.field_2427 * 256) / var2;
    }
    let var3 = arg0.field_2758[arg0.field_2759 + 2];
    if (var3 <= 0) {
        var3 = 0;
    } else {
        var3 = (CameraHelpers.field_2428 * 256 * CameraHelpers.field_2426) / var3;
    }
    let var4 = arg0.field_2758[arg0.field_2759 + 3];
    if (var4 <= 0) {
        var4 = 0;
    } else {
        var4 = (CameraHelpers.field_2428 * 256 * CameraHelpers.field_2426) / var4;
    }
    (field_6403.field_2774.method_2393() as { method_2327: (arg0: number, arg1: number, arg2: number, arg3: number) => void }).method_2327(
        var1,
        var2,
        var3,
        var4
    );
    field_6403.field_2774.method_2392().method_2327(var1, var2, var3, var4);
};

// 855 obf: bootstrap.cbk._tef._bbz
ClientScriptOpCode._viewport_geteffectivesize.execute = (arg0: ClientScriptState): void => {
    const var1 = field_6403.interfaceManager.method_2381();
    if (var1 !== undefined) {
        arg0.field_2758[arg0.field_2759++] = var1.getCurrentWidth();
        arg0.field_2758[arg0.field_2759++] = var1.getCurrentHeight();
    } else {
        arg0.field_2758[arg0.field_2759++] = -1;
        arg0.field_2758[arg0.field_2759++] = -1;
    }
};

// 855 obf: bootstrap.cbk._teh._bbz
ClientScriptOpCode._viewport_getfov.execute = (arg0: ClientScriptState): void => {
    arg0.field_2758[arg0.field_2759++] = (field_6403.field_2774.method_2393() as { method_2325: () => number }).method_2325();
    arg0.field_2758[arg0.field_2759++] = (field_6403.field_2774.method_2393() as { method_2326: () => number }).method_2326();
};

// 855 obf: bootstrap.cbk._teg._bbz
ClientScriptOpCode._viewport_getzoom.execute = (arg0: ClientScriptState): void => {
    arg0.field_2758[arg0.field_2759++] = (field_6403.field_2774.method_2393() as { method_2355: () => number }).method_2355();
    arg0.field_2758[arg0.field_2759++] = (field_6403.field_2774.method_2393() as { method_2356: () => number }).method_2356();
};

// 855 obf: bootstrap.cbk._tak._bbz
ClientScriptOpCode._cam2_isenabled.execute = (arg0: ClientScriptState): void => {
    arg0.field_2758[arg0.field_2759++] = field_6403.field_2774.method_2394().method_2302() === CameraState.field_2481 ? 1 : 0;
};

// 855 obf: bootstrap.cbk._rxm._bbz
ClientScriptOpCode._cam2_enable.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2758[--arg0.field_2759] === 1;
    field_6403.field_2774.method_2395(var1);
};

// 855 obf: bootstrap.cbk._rvl._bbz
ClientScriptOpCode._cam2_setlookatmode.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2758[--arg0.field_2759];
    field_6403.field_2774.method_2392().method_2310(var1, false);
};

// 855 obf: bootstrap.cbk._rvm._bbz
ClientScriptOpCode._cam2_setpositionmode.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2758[--arg0.field_2759];
    field_6403.field_2774.method_2392().method_2312(var1, false);
};

// 855 obf: bootstrap.cbk._rvn._bbz
ClientScriptOpCode._cam2_setlookatacceleration.execute = (arg0: ClientScriptState): void => {
    arg0.field_2759 -= 2;
    let var1 = arg0.field_2758[arg0.field_2759];
    const var2 = arg0.field_2758[arg0.field_2759 + 1];
    if (var1 === -1) {
        var1 = CameraMovement.field_2326;
    }
    field_6406[0] = var1;
    field_6406[1] = var1;
    field_6406[2] = var1;
    field_6403.field_2774.method_2392().method_2341(field_6406);
    field_6403.field_2774.method_2392().method_2339(var2 / field_6414);
};

// 855 obf: bootstrap.cbk._rvp._bbz
ClientScriptOpCode._cam2_setpositionacceleration.execute = (arg0: ClientScriptState): void => {
    arg0.field_2759 -= 2;
    let var1 = arg0.field_2758[arg0.field_2759];
    const var2 = arg0.field_2758[arg0.field_2759 + 1];
    if (var1 === -1) {
        var1 = CameraMovement.field_2326;
    }
    field_6406[0] = var1;
    field_6406[1] = var1;
    field_6406[2] = var1;
    field_6403.field_2774.method_2392().method_2342(field_6406);
    field_6403.field_2774.method_2392().method_2340(var2 / field_6414);
};

// 855 obf: bootstrap.cbk._rvr._bbz
ClientScriptOpCode._cam2_setlookatmaxspeed.execute = (arg0: ClientScriptState): void => {
    arg0.field_2759 -= 2;
    const var1 = arg0.field_2758[arg0.field_2759];
    field_6406[0] = var1;
    field_6406[1] = var1;
    field_6406[2] = var1;
    field_6403.field_2774.method_2392().method_2343(field_6406);
};

// 855 obf: bootstrap.cbk._rvt._bbz
ClientScriptOpCode._cam2_setpositionmaxspeed.execute = (arg0: ClientScriptState): void => {
    arg0.field_2759 -= 2;
    const var1 = arg0.field_2758[arg0.field_2759];
    field_6406[0] = var1;
    field_6406[1] = var1;
    field_6406[2] = var1;
    field_6403.field_2774.method_2392().method_2344(field_6406);
};

// 855 obf: bootstrap.cbk._rvx._bbz
ClientScriptOpCode._cam2_setlookatpoint_point.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2760[--arg0.field_2761];
    if (field_6403.field_2774.method_2392().method_2309() === LookatMode.field_2307) {
        field_6403.field_2774.method_2392().method_2348(var1);
    }
};

// 855 obf: bootstrap.cbk._rvw._bbz
ClientScriptOpCode._cam2_setfieldofview.execute = (arg0: ClientScriptState): void => {
    arg0.field_2759 -= 2;
    let var1 = 2 * arg0.field_2758[arg0.field_2759];
    let var2 = 2 * arg0.field_2758[arg0.field_2759 + 1];
    var1 = AngleConversion.method_311(var1);
    var2 = AngleConversion.method_311(var2);
    if (var1 < 0) {
        var1 += 2 * Math.PI;
    }
    if (var2 < 0) {
        var2 += 2 * Math.PI;
    }
    field_6403.field_2774.method_2392().method_2329(var2, var1);
};

// 855 obf: bootstrap.cbk._rvy._bbz
ClientScriptOpCode._cam2_setpositionpoint_point.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2760[--arg0.field_2761];
    if (field_6403.field_2774.method_2392().method_2311() === PositionMode.field_2307) {
        field_6403.field_2774.method_2392().method_2349(var1);
    }
};

// 855 obf: bootstrap.cbk._rvz._bbz
ClientScriptOpCode._cam2_getpositionpoint_point.execute = (arg0: ClientScriptState<string | CoordFine>): void => {
    if (field_6403.field_2774.method_2392().method_2311() === PositionMode.field_2307) {
        arg0.field_2760[arg0.field_2761++] = field_6403.field_2774.method_2392().method_2215();
    }
};

// 855 obf: bootstrap.cbk._rwk._bbz
ClientScriptOpCode._cam2_setlookatspline_spline.execute = (arg0?: ClientScriptState): void => {
    if (field_6403.field_2774.method_2392().method_2309() === LookatMode.field_2309) {
    }
};

// 855 obf: bootstrap.cbk._rwi._bbz
ClientScriptOpCode._cam2_setpositionspline_spline.execute = (arg0?: ClientScriptState): void => {
    if (field_6403.field_2774.method_2392().method_2311() === PositionMode.field_2309) {
    }
};

// 855 obf: bootstrap.cbk._tad._bbz
ClientScriptOpCode._cam2_getpositionentity_lookatangleoffsets.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2758[--arg0.field_2759];
    if (field_6403.field_2774.method_2392().method_2309() === LookatMode.field_2308 && field_6403.field_2774.method_2392().method_2311() === PositionMode.field_2308) {
        const var2 = field_6406;
        field_6403.field_2774.method_2392().method_2332(var2);
        const var3 = (vec3.set as ((arg0: typeof var2, arg1: typeof field_6407) => unknown[]) & typeof vec3.set)(var2, field_6407);
        (var3[1] as number) += var1;
        const var4 = field_6408;
        field_6403.field_2774.method_2392().method_2335(var4);
        const var5 = field_6409;
        (vec3.method_325 as ((arg0: typeof var4, arg1: typeof var3, arg2: typeof var5) => number[]) & typeof vec3.method_325)(
            var4,
            var3,
            var5
        );
        (vec3.normalize as ((arg0: typeof var5) => number[]) & typeof vec3.normalize)(var5);
        field_6403.field_2774.method_2392().method_2334(field_6407);
        const var6 = (vec3.length as ((arg0: typeof field_6407) => unknown) & typeof vec3.length)(field_6407);
        const var7 = (
            IntersectionTests.method_2560 as ((
                arg0: typeof var4,
                arg1: typeof var5,
                arg2: typeof var2,
                arg3: typeof var6
            ) => Float32Array<ArrayBufferLike>[] | undefined) &
                typeof IntersectionTests.method_2560
        )(var4, var5, var2, var6);
        let var8: ReturnType<NonNullable<typeof vec3.set>> | undefined = undefined;
        if (var7 === undefined) {
            throw new Error('1686 ');
        } else if ((var7 as typeof var7 & { field_2864: unknown }).field_2864 === undefined) {
            var8 = (vec3.set as ((arg0: unknown[], arg1: typeof field_6409) => unknown[]) & typeof vec3.set)(
                (var7 as typeof var7 & { field_2863: unknown[] }).field_2863,
                field_6409
            );
        } else if (vec3.length((vec3.method_325 as ((arg0: typeof var4, arg1: number[], arg2: typeof field_6409) => number[]) & typeof vec3.method_325)(var4, (var7 as typeof var7 & { field_2863: number[] }).field_2863, field_6409)) < vec3.length((vec3.method_325 as ((arg0: typeof var4, arg1: number[], arg2: typeof field_6409) => number[]) & typeof vec3.method_325)(var4, (var7 as typeof var7 & { field_2864: number[] }).field_2864, field_6409))) {
            var8 = (vec3.set as ((arg0: unknown[], arg1: typeof field_6409) => unknown[]) & typeof vec3.set)(
                (var7 as typeof var7 & { field_2864: unknown[] }).field_2864,
                field_6409
            );
        } else {
            var8 = (vec3.set as ((arg0: unknown[], arg1: typeof field_6409) => unknown[]) & typeof vec3.set)(
                (var7 as typeof var7 & { field_2863: unknown[] }).field_2863,
                field_6409
            );
        }

        const var9 = Math.atan2(var2[0] - (var8[0] as number), var2[2] - (var8[2] as number));
        arg0.field_2758[arg0.field_2759++] = 0;
        arg0.field_2758[arg0.field_2759++] = AngleConversion.method_313(-var9);
    } else {
        throw new Error('1687 ');
    }
};

// 855 obf: bootstrap.cbk._taf._bbz
ClientScriptOpCode._cam2_getpositionentity_lookatangle.execute = (arg0: ClientScriptState): void => {
    if (field_6403.field_2774.method_2392().method_2309() === LookatMode.field_2308 && field_6403.field_2774.method_2392().method_2311() === PositionMode.field_2308) {
        const var1 = field_6406;
        field_6403.field_2774.method_2392().method_2332(var1);
        const var2 = field_6407;
        field_6403.field_2774.method_2392().method_2336(field_6407);
        (vec3.method_325 as ((arg0: typeof var1, arg1: typeof var2, arg2: typeof field_6408) => number[]) & typeof vec3.method_325)(
            var1,
            var2,
            field_6408
        );
        const var3 = Math.atan2(field_6408[0], field_6408[2]);
        arg0.field_2758[arg0.field_2759++] = AngleConversion.method_313(-var3);
    } else {
        throw new Error('1688 ');
    }
};

// 855 obf: bootstrap.cbk._tah._bbz
ClientScriptOpCode._cam2_getpositionentity_lookatdistance.execute = (arg0: ClientScriptState): void => {
    if (field_6403.field_2774.method_2392().method_2309() === LookatMode.field_2308 && field_6403.field_2774.method_2392().method_2311() === PositionMode.field_2308) {
        const var1 = field_6406;
        field_6403.field_2774.method_2392().method_2332(field_6406);
        const var2 = field_6407;
        field_6403.field_2774.method_2392().method_2336(field_6407);
        (vec3.method_325 as ((arg0: typeof var1, arg1: typeof var2, arg2: typeof field_6408) => number[]) & typeof vec3.method_325)(
            var1,
            var2,
            field_6408
        );
        arg0.field_2758[arg0.field_2759++] = (vec3.length as ((arg0: typeof field_6408) => number) & typeof vec3.length)(field_6408);
    } else {
        throw new Error('1689 ');
    }
};

// 855 obf: bootstrap.cbk._szz._bbz
ClientScriptOpCode._cam2_getpositionentity_angleoffsets.execute = (arg0: ClientScriptState): void => {
    if (field_6403.field_2774.method_2392().method_2311() === PositionMode.field_2308) {
        field_6403.field_2774.method_2392().method_2208(field_6410);
        quat4.method_322(field_6410, field_6413, field_6406);
        const var1 = Math.PI / 2 - Math.acos(field_6406[1]);
        const var2 = Math.atan2(field_6406[0], field_6406[2]);
        const var3 = AngleConversion.method_313(var1);
        const var4 = AngleConversion.method_313(var2);
        arg0.field_2758[arg0.field_2759++] = var3;
        arg0.field_2758[arg0.field_2759++] = var4;
    } else {
        throw new Error('1690 ');
    }
};

// 855 obf: bootstrap.cbk._rwc._bbz
ClientScriptOpCode._cam2_setpositionentity_player.execute = (arg0: ClientScriptState): void => {
    if (field_6403.field_2774.method_2392().method_2311() !== PositionMode.field_2308) {
        throw new Error('1691 ');
    }
    const var1 = field_6403.method_1149();
    if (var1 !== undefined && (var1 as typeof var1 & { method_1150: () => unknown }).method_1150() !== undefined) {
        method_5035(arg0, (var1 as typeof var1 & { method_1150: () => unknown }).method_1150());
    }
};

// 855 obf: bootstrap.cbk._rwe._bbz
ClientScriptOpCode._cam2_setpositionentity_npc.execute = (
    arg0: ClientScriptState & {
        // 855 obf: bootstrap._sx
        field_3005: unknown;
    }
): void => {
    if (field_6403.field_2774.method_2392().method_2311() !== PositionMode.field_2308) {
        throw new Error('1692 ');
    }
    method_5035(arg0, arg0.field_3005);
};

// 855 obf: bootstrap.sg.i
method_5035 = (arg0: ClientScriptState, arg1: unknown): void => {
    arg0.field_2759 -= 7;
    const var1 = arg0.field_2758[arg0.field_2759];
    const var2 = arg0.field_2758[arg0.field_2759 + 1];
    const var3 = arg0.field_2758[arg0.field_2759 + 2];
    const var4 = arg0.field_2758[arg0.field_2759 + 3];
    const var5 = arg0.field_2758[arg0.field_2759 + 4];
    const var6 = arg0.field_2758[arg0.field_2759 + 5] === 1;
    const var7 = arg0.field_2758[arg0.field_2759 + 6];
    field_6403.field_2774.method_2392().method_2211(arg1, var1, var2, var3, var4, var5, var6, var7);
};

// 855 obf: bootstrap.cbk._rwa._bbz
ClientScriptOpCode._cam2_setlookatentity_player.execute = (arg0: ClientScriptState): void => {
    if (field_6403.field_2774.method_2392().method_2311() !== PositionMode.field_2308) {
        throw new Error('1693 ');
    }
    const var1 = field_6403.method_1149();
    if (var1 !== undefined && (var1 as typeof var1 & { method_1150: () => unknown }).method_1150() !== undefined) {
        method_5036(arg0, (var1 as typeof var1 & { method_1150: () => unknown }).method_1150());
    }
};

// 855 obf: bootstrap.cbk._rwb._bbz
ClientScriptOpCode._cam2_setlookatentity_npc.execute = (
    arg0: ClientScriptState & {
        // 855 obf: bootstrap._sx
        field_3005: unknown;
    }
): void => {
    if (field_6403.field_2774.method_2392().method_2311() !== PositionMode.field_2308) {
        throw new Error('1694 ');
    }
    method_5036(arg0, arg0.field_3005);
};

// 855 obf: bootstrap.sg.o
method_5036 = (arg0: ClientScriptState, arg1: unknown): void => {
    arg0.field_2759 -= 4;
    const var1 = arg0.field_2758[arg0.field_2759];
    const var2 = arg0.field_2758[arg0.field_2759 + 1];
    const var3 = arg0.field_2758[arg0.field_2759 + 2];
    const var4 = arg0.field_2758[arg0.field_2759 + 3] === 1;
    field_6403.field_2774.method_2392().method_2014(arg1, var1, var2, var3, var4);
};

// 855 obf: bootstrap.cbk._rxd._bbz
ClientScriptOpCode._cam2_setlinearmovementmode.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2758[--arg0.field_2759];
    if (CameraMovement.method_2027(var1)) {
        field_6403.field_2774.method_2392().method_2320(var1);
    }
};

// 855 obf: bootstrap.cbk._rxf._bbz
ClientScriptOpCode._cam2_setlookatangularinterpolation.execute = (arg0: ClientScriptState): void => {
    field_6403.field_2774.method_2392().method_2339(arg0.field_2758[--arg0.field_2759] / 1e3);
};

// 855 obf: bootstrap.cbk._rxg._bbz
ClientScriptOpCode._cam2_setpositionangularinterpolation.execute = (arg0: ClientScriptState): void => {
    field_6403.field_2774.method_2392().method_2340(arg0.field_2758[--arg0.field_2759] / 1e3);
};

// 855 obf: bootstrap.cbk._rxe._bbz
ClientScriptOpCode._cam2_setspringproperties.execute = (arg0: ClientScriptState): void => {
    arg0.field_2759 -= 4;
    const var1 = arg0.field_2758[arg0.field_2759];
    const var2 = arg0.field_2758[arg0.field_2759 + 1];
    const var3 = arg0.field_2758[arg0.field_2759 + 2];
    const var4 = arg0.field_2758[arg0.field_2759 + 3] / 1e3;
    field_6403.field_2774.method_2392().method_2345([var1, var2, var3], var4);
};

// 855 obf: bootstrap.cbk._rxi._bbz
ClientScriptOpCode._cam2_setlookatspringproperties.execute = (arg0: ClientScriptState): void => {
    arg0.field_2759 -= 4;
    const var1 = arg0.field_2758[arg0.field_2759];
    const var2 = arg0.field_2758[arg0.field_2759 + 1];
    const var3 = arg0.field_2758[arg0.field_2759 + 2];
    const var4 = arg0.field_2758[arg0.field_2759 + 3] / 1e3;
    field_6403.field_2774.method_2392().method_2346([var1, var2, var3], var4);
};

// 855 obf: bootstrap.cbk._rxk._bbz
ClientScriptOpCode._cam2_setpositionspringproperties.execute = (arg0: ClientScriptState): void => {
    arg0.field_2759 -= 4;
    const var1 = arg0.field_2758[arg0.field_2759];
    const var2 = arg0.field_2758[arg0.field_2759 + 1];
    const var3 = arg0.field_2758[arg0.field_2759 + 2];
    const var4 = arg0.field_2758[arg0.field_2759 + 3] / 1e3;
    field_6403.field_2774.method_2392().method_2347([var1, var2, var3], var4);
};

// 855 obf: bootstrap.cbk._rwp._bbz
ClientScriptOpCode._cam2_setlookatacceleration_axis.execute = (arg0: ClientScriptState): void => {
    arg0.field_2759 -= 4;
    const var1 = arg0.field_2758[arg0.field_2759];
    const var2 = arg0.field_2758[arg0.field_2759 + 1];
    const var3 = arg0.field_2758[arg0.field_2759 + 2];
    const var4 = arg0.field_2758[arg0.field_2759 + 3];
    const var5 = [
        var1 === -1 ? CameraMovement.field_2326 : var1,
        var2 === -1 ? CameraMovement.field_2326 : var2,
        var3 === -1 ? CameraMovement.field_2326 : var3
    ];
    field_6403.field_2774.method_2392().method_2341(var5);
    field_6403.field_2774.method_2392().method_2339(var4 / 1e3);
};

// 855 obf: bootstrap.cbk._rwr._bbz
ClientScriptOpCode._cam2_setpositionacceleration_axis.execute = (arg0: ClientScriptState): void => {
    arg0.field_2759 -= 4;
    const var1 = arg0.field_2758[arg0.field_2759];
    const var2 = arg0.field_2758[arg0.field_2759 + 1];
    const var3 = arg0.field_2758[arg0.field_2759 + 2];
    const var4 = arg0.field_2758[arg0.field_2759 + 3];
    const var5 = [
        var1 === -1 ? CameraMovement.field_2326 : var1,
        var2 === -1 ? CameraMovement.field_2326 : var2,
        var3 === -1 ? CameraMovement.field_2326 : var3
    ];
    field_6403.field_2774.method_2392().method_2342(var5);
    field_6403.field_2774.method_2392().method_2340(var4 / 1e3);
};

// 855 obf: bootstrap.cbk._rwt._bbz
ClientScriptOpCode._cam2_setlookatmaxspeed_axis.execute = (arg0: ClientScriptState): void => {
    arg0.field_2759 -= 4;
    const var1 = arg0.field_2758[arg0.field_2759];
    const var2 = arg0.field_2758[arg0.field_2759 + 1];
    const var3 = arg0.field_2758[arg0.field_2759 + 2];
    field_6403.field_2774.method_2392().method_2343([var1, var2, var3]);
};

// 855 obf: bootstrap.cbk._rwv._bbz
ClientScriptOpCode._cam2_setpositionmaxspeed_axis.execute = (arg0: ClientScriptState): void => {
    arg0.field_2759 -= 4;
    const var1 = arg0.field_2758[arg0.field_2759];
    const var2 = arg0.field_2758[arg0.field_2759 + 1];
    const var3 = arg0.field_2758[arg0.field_2759 + 2];
    field_6403.field_2774.method_2392().method_2344([var1, var2, var3]);
};

// 855 obf: bootstrap.cbk._szu._bbz
ClientScriptOpCode._cam2_getcontrolmode.execute = (arg0: ClientScriptState): void => {
    arg0.field_2758[arg0.field_2759++] = field_6403.field_2774.method_2392().method_2304() ? 1 : 0;
};

// 855 obf: bootstrap.cbk._szw._bbz
ClientScriptOpCode._cam2_getlookatmode.execute = (arg0: ClientScriptState): void => {
    arg0.field_2758[arg0.field_2759++] = field_6403.field_2774.method_2392().method_2309();
};

// 855 obf: bootstrap.cbk._szx._bbz
ClientScriptOpCode._cam2_getpositionmode.execute = (arg0: ClientScriptState): void => {
    arg0.field_2758[arg0.field_2759++] = field_6403.field_2774.method_2392().method_2311();
};

// 855 obf: bootstrap.cbk._rww._bbz
ClientScriptOpCode._cam2_setcollisionmode.execute = (arg0: ClientScriptState): void => {
    arg0.field_2759 -= 2;
    const var1 = arg0.field_2758[arg0.field_2759] == 1;
    const var2 = arg0.field_2758[arg0.field_2759 + 1] == 1;
    field_6403.field_2774.method_2392().method_2318(var1, var2);
};

// 855 obf: bootstrap.cbk._rwx._bbz
ClientScriptOpCode._cam2_setpositionpointcollision.execute = (arg0: ClientScriptState): void => {
    if (field_6403.field_2774.method_2392().method_2311() === PositionMode.field_2307) {
        (field_6403.field_2774.method_2392() as { method_2308: () => { method_2220: (arg0: boolean) => void } })
            .method_2308()
            .method_2220(arg0.field_2758[--arg0.field_2759] === 1);
    }
};

// 855 obf: bootstrap.cbk._rwg._bbz
ClientScriptOpCode._cam2_setfieldofviewscreen.execute = (arg0: ClientScriptState): void => {
    arg0.field_2759 -= 3;
    const var1 = arg0.field_2758[arg0.field_2759];
    const var2 = arg0.field_2758[arg0.field_2759 + 1];
    const var3 = arg0.field_2758[arg0.field_2759 + 2];
    const var4 = 4 * Math.atan(var1 / 2 / var3);
    const var5 = 4 * Math.atan(var2 / 2 / var3);
    field_6403.field_2774.method_2392().method_2329(var5, var4);
};

// 855 obf: bootstrap.cbk._rxb._bbz
ClientScriptOpCode._cam2_settraildistance.execute = (arg0: ClientScriptState): void => {
    arg0.field_2759 -= 2;
    const var1 = arg0.field_2758[arg0.field_2759];
    const var2 = arg0.field_2758[arg0.field_2759 + 1] / 1e3;
    field_6403.field_2774.method_2392().method_2321(var1, var2);
};

// 855 obf: bootstrap.cbk._rvu._bbz
ClientScriptOpCode._cam2_setdepthplanes.execute = (arg0: ClientScriptState): void => {
    arg0.field_2759 -= 2;
    const var1 = arg0.field_2758[arg0.field_2759];
    field_6403.field_2774.method_2392().method_1632(var1);
};

// 855 obf: bootstrap.cbk._rxn._bbz
ClientScriptOpCode._cam2_setsnapdistances.execute = (arg0: ClientScriptState): void => {
    arg0.field_2759 -= 3;
    field_6403.field_2774
        .method_2392()
        .method_2322(arg0.field_2758[arg0.field_2759], arg0.field_2758[arg0.field_2759 + 1], arg0.field_2758[arg0.field_2759 + 2]);
};

// 855 obf: bootstrap.cbk._rxp._bbz
ClientScriptOpCode._cam2_resetsnapdistances.execute = (arg0?: ClientScriptState): void => {
    field_6403.field_2774.method_2392().method_2323();
};

// 855 obf: bootstrap.cbk._rxs._bbz
ClientScriptOpCode._cam2_setlookatorientation_vector.execute = (arg0: ClientScriptState): void => {
    arg0.field_2759 -= 3;
    if (field_6403.field_2774.method_2392().method_2309() !== LookatMode.field_2310) {
        throw new Error('1695 ');
    }
    (field_6403.field_2774.method_2392() as { method_2307: () => { method_2051: (arg0: number, arg1: number, arg2: number) => void } })
        .method_2307()
        .method_2051(arg0.field_2758[arg0.field_2759], arg0.field_2758[arg0.field_2759 + 1], arg0.field_2758[arg0.field_2759 + 2]);
};

// 855 obf: bootstrap.cbk._rxv._bbz
ClientScriptOpCode._cam2_setlookatorientation_yrotation.execute = (arg0: ClientScriptState): void => {
    if (field_6403.field_2774.method_2392().method_2309() !== LookatMode.field_2310) {
        throw new Error('1696 ');
    }
    (field_6403.field_2774.method_2392() as { method_2307: () => { method_2049: (arg0: number) => void } })
        .method_2307()
        .method_2049(arg0.field_2758[--arg0.field_2759]);
};

// 855 obf: bootstrap.cbk._rxt._bbz
ClientScriptOpCode._cam2_setlookatorientation_xrotation.execute = (arg0: ClientScriptState): void => {
    if (field_6403.field_2774.method_2392().method_2309() !== LookatMode.field_2310) {
        throw new Error('1697 ');
    }
    (field_6403.field_2774.method_2392() as { method_2307: () => { method_2050: (arg0: number) => void } })
        .method_2307()
        .method_2050(arg0.field_2758[--arg0.field_2759]);
};

// 855 obf: bootstrap.cbk._rxw._bbz
ClientScriptOpCode._cam2_setlookatorientation_xmovement.execute = (arg0: ClientScriptState): void => {
    if (field_6403.field_2774.method_2392().method_2309() !== LookatMode.field_2310 || field_6403.field_2774.method_2392().method_2311() !== PositionMode.field_2307) {
        throw new Error('1698 ');
    }
    (field_6403.field_2774.method_2392() as { method_2307: () => { method_2046: (arg0: number) => void } })
        .method_2307()
        .method_2046(arg0.field_2758[--arg0.field_2759]);
};

// 855 obf: bootstrap.cbk._rxy._bbz
ClientScriptOpCode._cam2_setlookatorientation_zmovement.execute = (arg0: ClientScriptState): void => {
    if (field_6403.field_2774.method_2392().method_2309() !== LookatMode.field_2310 || field_6403.field_2774.method_2392().method_2311() !== PositionMode.field_2307) {
        throw new Error('1699 ');
    }
    (field_6403.field_2774.method_2392() as { method_2307: () => { method_2047: (arg0: number) => void } })
        .method_2307()
        .method_2047(arg0.field_2758[--arg0.field_2759]);
};

// 855 obf: bootstrap.cbk._rxz._bbz
ClientScriptOpCode._cam2_setlookatorientation_maxdistanceclamping.execute = (
    arg0: ClientScriptState & {
        // 855 obf: bootstrap._whf
        field_2760: { field_1638: unknown }[];
        // 855 obf: bootstrap._whe
        field_2758: unknown[];
    }
): void => {
    arg0.field_2759 -= 6;
    const var1 = arg0.field_2760[--arg0.field_2761];
    if (field_6403.field_2774.method_2392().method_2309() !== LookatMode.field_2310) {
        throw new Error('1700 ');
    }
    (
        field_6403.field_2774.method_2392() as {
            method_2307: () => {
                method_2052: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number, arg6: number) => void;
            };
        }
    )
        .method_2307()
        .method_2052(
            var1.field_1638,
            arg0.field_2758[arg0.field_2759],
            arg0.field_2758[arg0.field_2759 + 1],
            arg0.field_2758[arg0.field_2759 + 2],
            arg0.field_2758[arg0.field_2759 + 3],
            arg0.field_2758[arg0.field_2759 + 4],
            arg0.field_2758[arg0.field_2759 + 5]
        );
};

// 855 obf: bootstrap.cbk._tac._bbz
ClientScriptOpCode._cam2_addeffect_shake.execute = (arg0: ClientScriptState): void => {
    arg0.field_2759 -= 3;
    const var1 = field_6403.field_2774.method_2392();
    const var2 = arg0.field_2758[arg0.field_2759];
    let var3 = arg0.field_2758[arg0.field_2759 + 1];
    const var4 = arg0.field_2758[arg0.field_2759 + 2] / 1e3;
    if (var2 === ShakeMode.field_438 || var2 === ShakeMode.field_439 || var2 === ShakeMode.field_440) {
        var3 = AngleConversion.method_311(var3);
        if (var3 < 0) {
            var3 += 2 * Math.PI;
        }
    }
    const var5 = var1.method_2317();
    const var6 = (
        Shake as ((arg0: { field_2314: unknown; field_598: number; field_599: number; field_600: number }) => Shake) & typeof Shake
    )({
        field_2314: var5,
        field_598: var2,
        field_599: var3,
        field_600: var4
    });
    (var1 as typeof var1 & { method_2314: (arg0: unknown) => void }).method_2314(var6);
    arg0.field_2758[arg0.field_2759++] = var5;
};

// 855 obf: bootstrap.cbk._taj._bbz
ClientScriptOpCode._cam2_addeffect_ztilt.execute = (arg0: ClientScriptState): void => {
    arg0.field_2759--;
    const var1 = field_6403.field_2774.method_2392();
    const var2 = AngleConversion.method_311(arg0.field_2758[arg0.field_2759]);
    const var3 = var1.method_2317();
    const var4 = (class_14 as ((arg0: { field_2314: unknown; field_2315: number }) => class_14) & typeof class_14)({
        field_2314: var3,
        field_2315: var2
    });
    (var1 as typeof var1 & { method_2314: (arg0: unknown) => void }).method_2314(var4);
    arg0.field_2758[arg0.field_2759++] = var3;
};

// 855 obf: bootstrap.cbk._rwz._bbz
ClientScriptOpCode._cam2_updateeffect_ztilt.execute = (arg0: ClientScriptState): void => {
    arg0.field_2759 -= 2;
    const var1 = field_6403.field_2774.method_2392();
    const var2 = arg0.field_2758[arg0.field_2759];
    const var3 = AngleConversion.method_311(arg0.field_2758[arg0.field_2759 + 1]);
    const var4 = var1.method_557(var2);
    if (var4 === undefined) {
        throw new Error('1701 ');
    }
    if ((var4 as typeof var4 & { method_354: () => number }).method_354() !== class_108.field_445) {
        throw new Error('1702 ');
    }
    (var4 as typeof var4 & { method_2008: (arg0: number) => void }).method_2008(var3);
};

// 855 obf: bootstrap.cbk._rwm._bbz
ClientScriptOpCode._cam2_removeeffect.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2758[--arg0.field_2759];
    field_6403.field_2774.method_2392().method_2315(var1);
};

// 855 obf: bootstrap.cbk._rwn._bbz
ClientScriptOpCode._cam2_removealleffects.execute = (arg0?: ClientScriptState): void => {
    field_6403.field_2774.method_2392().method_2316();
};
