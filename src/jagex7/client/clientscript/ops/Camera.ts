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
import { CameraEffectType } from '../../../game/runetek5/camera/effects/CameraEffectType';
import { Shake } from '../../../game/runetek5/camera/effects/Shake';
import { ShakeMode } from '../../../game/runetek5/camera/effects/ShakeMode';
import { ZTilt } from '../../../game/runetek5/camera/effects/ZTilt';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';
import { quat4 } from '../../../glMatrix/quat4';
import { vec3 } from '../../../glMatrix/vec3';
import { AngleUtils_ } from '../../../math/AngleUtils';
import { IntersectionTests } from '../../../math/IntersectionTests';
import { AngleConversion } from '../../../math/conversion/AngleConversion';

// 858 obf: bootstrap.yi.i
let method_3919: (arg0: ClientScriptState, arg1: unknown) => void;
// 858 obf: bootstrap.yi.g
let method_3920: (arg0: ClientScriptState, arg1: unknown) => void;

// 858 obf: bootstrap.yi.a
let field_4594: {
    // 858 obf: bootstrap._cpb
    mainLogicManager: {
        method_2343: () => Camera;
        method_2342: () =>
            | PositionEntity
            | { ready: () => unknown }
            | { method_2247: (arg0: Float32Array, arg1: Float64Array) => void }
            | { moveTo: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean, arg6: Float64Array) => void }
            | { lookAt: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean, arg6: Float64Array) => void }
            | { method_2327: (arg0: unknown, arg1: unknown) => void }
            | { method_2329: (arg0: unknown, arg1: unknown) => void }
            | {
                  method_2331: (
                      arg0: { method_2235: unknown },
                      arg1: number,
                      arg2: number,
                      arg3: { method_2235: unknown },
                      arg4: number,
                      arg5: number
                  ) => void;
              }
            | { method_2320: () => void }
            | { method_2321: () => void }
            | { method_2323: () => void }
            | { method_2322: () => void }
            | { method_2287: (arg0: number, arg1: number) => void }
            | { method_2317: (arg0: number, arg1: number) => void }
            | { method_2290: (arg0: number, arg1: number, arg2: number, arg3: number) => void }
            | { method_2288: () => unknown }
            | { method_2289: () => unknown }
            | { method_2318: () => unknown }
            | { method_2319: () => unknown };
        method_1927: (arg0: unknown) => void;
        getWorldOrigin: () => unknown;
        method_2352: (arg0: number, arg1: number) => number;
        method_2340: () => unknown;
        method_2344: (arg0: boolean) => void;
        method_2346: () => void;
        method_1030: (arg0: boolean) => void;
        method_2345: () =>
            | { method_2332: (arg0: number, arg1: number) => void }
            | { method_2333: (arg0: number, arg1: number, arg2: Float64Array, arg3: Float64Array, arg4: number) => void }
            | { method_2334: (arg0: number) => number }
            | { method_2335: (arg0: number) => unknown; field_1971: number };
        method_2341: () => Camera;
    };

    // 858 obf: bootstrap._cll
    getUserDetails: () => unknown;
    // 858 obf: bootstrap._cmi
    sceneManager: typeof SceneManager;
    // 858 obf: bootstrap._bxu
    field_1434: typeof GameStateManager;
    // 858 obf: bootstrap._cpt
    interfaceManager: { method_1789: () => { getCurrentWidth: () => number; getCurrentHeight: () => number } };
};
// 858 obf: bootstrap.yi.q
let field_4595: {
    // 858 obf: bootstrap._cau
    getGraphicsDefaults: () => { method_1926: () => unknown };
};

// 858 obf: bootstrap.yi.h
// 858 obf: bootstrap.yi
export class Camera_ {
    private constructor() {}

    // 858 obf: bootstrap.yi._bf
    static method_7(
        arg0: {
            // 858 obf: bootstrap._cpb
            mainLogicManager: {
                method_2343: () => Camera;
                method_2342: () =>
                    | PositionEntity
                    | { ready: () => unknown }
                    | { method_2247: (arg0: Float32Array, arg1: Float64Array) => void }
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
                          lookAt: (
                              arg0: number,
                              arg1: number,
                              arg2: number,
                              arg3: number,
                              arg4: number,
                              arg5: boolean,
                              arg6: Float64Array
                          ) => void;
                      }
                    | { method_2327: (arg0: unknown, arg1: unknown) => void }
                    | { method_2329: (arg0: unknown, arg1: unknown) => void }
                    | {
                          method_2331: (
                              arg0: { method_2235: unknown },
                              arg1: number,
                              arg2: number,
                              arg3: { method_2235: unknown },
                              arg4: number,
                              arg5: number
                          ) => void;
                      }
                    | { method_2320: () => void }
                    | { method_2321: () => void }
                    | { method_2323: () => void }
                    | { method_2322: () => void }
                    | { method_2287: (arg0: number, arg1: number) => void }
                    | { method_2317: (arg0: number, arg1: number) => void }
                    | { method_2290: (arg0: number, arg1: number, arg2: number, arg3: number) => void }
                    | { method_2288: () => unknown }
                    | { method_2289: () => unknown }
                    | { method_2318: () => unknown }
                    | { method_2319: () => unknown };
                method_1927: (arg0: unknown) => void;
                getWorldOrigin: () => unknown;
                method_2352: (arg0: number, arg1: number) => number;
                method_2340: () => unknown;
                method_2344: (arg0: boolean) => void;
                method_2346: () => void;
                method_1030: (arg0: boolean) => void;
                method_2345: () =>
                    | { method_2332: (arg0: number, arg1: number) => void }
                    | { method_2333: (arg0: number, arg1: number, arg2: Float64Array, arg3: Float64Array, arg4: number) => void }
                    | { method_2334: (arg0: number) => number }
                    | { method_2335: (arg0: number) => unknown; field_1971: number };
                method_2341: () => Camera;
            };

            // 858 obf: bootstrap._cll
            getUserDetails: () => unknown;
            // 858 obf: bootstrap._cmi
            sceneManager: typeof SceneManager;
            // 858 obf: bootstrap._bxu
            field_1434: typeof GameStateManager;
            // 858 obf: bootstrap._cpt
            interfaceManager: { method_1789: () => { getCurrentWidth: () => number; getCurrentHeight: () => number } };
        },
        arg1: {
            // 858 obf: bootstrap._cau
            getGraphicsDefaults: () => { method_1926: () => unknown };
        }
    ): void {
        field_4594 = arg0;
        field_4595 = arg1;
    }
}
// 858 obf: bootstrap.yi.j
const field_4597 = new Float64Array(3);
// 858 obf: bootstrap.yi.n
const field_4598 = new Float64Array(3);
// 858 obf: bootstrap.yi.m
const field_4599 = new Float64Array(3);
// 858 obf: bootstrap.yi.k
const field_4600 = new Float64Array(3);
// 858 obf: bootstrap.yi.e
const field_4601 = quat4.create();
// 858 obf: bootstrap.yi.d
const field_4602 = [1, 0, 0];
// 858 obf: bootstrap.yi.b
const field_4603 = [0, 1, 0];
// 858 obf: bootstrap.yi.r
const field_4604 = [0, 0, 1];
// 858 obf: bootstrap.yi.o
const field_4605 = 1e3;

// 858 obf: bootstrap.bli._szo._bcc
ClientScriptOpCode._cam_modeisfollowplayer.execute = (arg0: ClientScriptState): void => {
    arg0.intStack[arg0.intStackPointer++] = field_4594.mainLogicManager.method_2343().method_2265() === CameraState.FOLLOW ? 1 : 0;
};

// 858 obf: bootstrap.bli._rtx._bcc
ClientScriptOpCode._cam_forceangle.execute = (arg0: ClientScriptState) => {
    if (!field_4594.getUserDetails()) {
        return true;
    }
    const var1 = field_4594.mainLogicManager.method_2342();
    if (!(var1 as typeof var1 & { ready: () => unknown }).ready()) {
        return true;
    }
    arg0.intStackPointer -= 2;
    let var2 = arg0.intStack[arg0.intStackPointer + 1];
    let var3 = arg0.intStack[arg0.intStackPointer];
    if ((var1 as typeof var1 & { method_2242: () => unknown }).method_2242()) {
        var3 = Math.min(CameraHelpers.field_1410, Math.max(CameraHelpers.field_1409, var3));
        var2 %= AngleUtils_.field_1321;
        if (var2 < 0) {
            var2 += AngleUtils_.field_1321;
        }
    }
    CameraHelpers.method_1389(var3, var2, 0, field_4601);
    (var1 as typeof var1 & { method_2248: (arg0: Float32Array<ArrayBuffer>, arg1: number, arg2: number) => void }).method_2248(
        field_4601,
        var3,
        var2
    );
};

// 858 obf: bootstrap.bli._ruf._bcc
ClientScriptOpCode._cam_setfollowheight.execute = (arg0: ClientScriptState): void => {
    --arg0.intStackPointer;
};

// 858 obf: bootstrap.bli._syx._bcc
ClientScriptOpCode._cam_getfollowheight.execute = (arg0: ClientScriptState): void => {
    arg0.intStack[arg0.intStackPointer++] = 0;
};

// 858 obf: bootstrap.bli._syv._bcc
ClientScriptOpCode._cam_getangle_xa.execute = (arg0: ClientScriptState) => {
    if (!field_4594.getUserDetails() || !(field_4594.mainLogicManager.method_2342() as { ready: () => unknown }).ready()) {
        return true;
    }
    (
        field_4594.mainLogicManager.method_2342() as {
            method_2247: (arg0: Float32Array<ArrayBuffer>, arg1: Float64Array<ArrayBuffer>) => void;
        }
    ).method_2247(field_4601, field_4597);
    arg0.intStack[arg0.intStackPointer++] = field_4597[0];
};

// 858 obf: bootstrap.bli._syw._bcc
ClientScriptOpCode._cam_getangle_ya.execute = (arg0: ClientScriptState) => {
    if (!field_4594.getUserDetails() || !(field_4594.mainLogicManager.method_2342() as { ready: () => unknown }).ready()) {
        return true;
    }
    (
        field_4594.mainLogicManager.method_2342() as {
            method_2247: (arg0: Float32Array<ArrayBuffer>, arg1: Float64Array<ArrayBuffer>) => void;
        }
    ).method_2247(field_4601, field_4597);
    arg0.intStack[arg0.intStackPointer++] = field_4597[1];
};

// 858 obf: bootstrap.bli._rtv._bcc
ClientScriptOpCode._cam_reset.execute = (arg0?: ClientScriptState): void => {
    field_4594.mainLogicManager.method_1927(field_4595.getGraphicsDefaults().method_1926());
};

// 858 obf: bootstrap.bli._szm._bcc
ClientScriptOpCode._cam2_legacycam_ready.execute = (arg0: ClientScriptState): void => {
    arg0.intStack[arg0.intStackPointer++] = (field_4594.mainLogicManager.method_2342() as { ready: () => unknown }).ready() ? 1 : 0;
};

// 858 obf: bootstrap.bli._rts._bcc
ClientScriptOpCode._cam_moveto.execute = (arg0: ClientScriptState) => {
    if (!field_4594.getUserDetails() || !(field_4594.mainLogicManager.method_2342() as { ready: () => unknown }).ready()) {
        return true;
    }
    arg0.intStackPointer -= 4;
    const var1 = arg0.intStack[arg0.intStackPointer];
    let var2 = arg0.intStack[arg0.intStackPointer + 1] << MapConstants.TILE_BITS_SCALE;
    const var3 = arg0.intStack[arg0.intStackPointer + 2];
    const var4 = arg0.intStack[arg0.intStackPointer + 3];
    const var5 = field_4594.mainLogicManager.getWorldOrigin();
    const var6 = ((var1 >> 14) & 16383) * MapConstants.FINE_PER_TILE + MapConstants.FINE_PER_TILE / 2;
    const var7 = (var1 & 16383) * MapConstants.FINE_PER_TILE + MapConstants.FINE_PER_TILE / 2;
    const var8 = field_4594.mainLogicManager.method_2352(var6, var7);
    if (var8 === -1) {
        arg0.intStackPointer += 4;
        return true;
    }
    var2 += var8;
    const var9 = field_4594.mainLogicManager.method_2340();
    field_4594.mainLogicManager.method_2343().method_916(field_4597);
    if (var9) {
        field_4594.mainLogicManager.method_2344(false);
    }
    (
        field_4594.mainLogicManager.method_2342() as {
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
    ).moveTo(var6, var7, var2, var3, var4, true, field_4597);
    if (var9) {
        field_4594.mainLogicManager.method_2343().method_2298(field_4597);
        (
            field_4594.mainLogicManager.method_2342() as {
                lookAt: (
                    arg0: number,
                    arg1: number,
                    arg2: number,
                    arg3: number,
                    arg4: number,
                    arg5: boolean,
                    arg6: Float64Array<ArrayBuffer>
                ) => void;
            }
        ).lookAt(field_4597[0], field_4597[2], field_4597[1], var3, CameraHelpers.field_1418, true, field_4597);
    }
};

// 858 obf: bootstrap.bli._rtt._bcc
ClientScriptOpCode._cam_lookat.execute = (arg0: ClientScriptState) => {
    if (!field_4594.getUserDetails() || !(field_4594.mainLogicManager.method_2342() as { ready: () => unknown }).ready()) {
        return true;
    }
    arg0.intStackPointer -= 4;
    const var1 = arg0.intStack[arg0.intStackPointer];
    let var2 = arg0.intStack[arg0.intStackPointer + 1] << MapConstants.TILE_BITS_SCALE;
    const var3 = arg0.intStack[arg0.intStackPointer + 2];
    const var4 = arg0.intStack[arg0.intStackPointer + 3];
    const var5 = field_4594.mainLogicManager.getWorldOrigin();
    const var6 = ((var1 >> 14) & 16383) * MapConstants.FINE_PER_TILE + MapConstants.FINE_PER_TILE / 2;
    const var7 = (var1 & 16383) * MapConstants.FINE_PER_TILE + MapConstants.FINE_PER_TILE / 2;
    const var8 = field_4594.mainLogicManager.method_2352(var6, var7);
    if (var8 === -1) {
        arg0.intStackPointer += 4;
        return true;
    }
    var2 += var8;
    const var9 = field_4594.mainLogicManager.method_2340();
    field_4594.mainLogicManager.method_2343().method_2298(field_4597);
    if (var9) {
        field_4594.mainLogicManager.method_2344(false);
    }
    (
        field_4594.mainLogicManager.method_2342() as {
            lookAt: (
                arg0: number,
                arg1: number,
                arg2: number,
                arg3: number,
                arg4: number,
                arg5: boolean,
                arg6: Float64Array<ArrayBuffer>
            ) => void;
        }
    ).lookAt(var6, var7, var2, var3, var4, true, field_4597);
    if (var9) {
        field_4594.mainLogicManager.method_2343().method_916(field_4597);
        (
            field_4594.mainLogicManager.method_2342() as {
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
        ).moveTo(field_4597[0], field_4597[2], field_4597[1], var3, CameraHelpers.field_1418, true, field_4597);
    }
};

// 858 obf: bootstrap.bli._ruh._bcc
ClientScriptOpCode._cam_followcoord.execute = (arg0: ClientScriptState) => {
    if (!field_4594.getUserDetails() || !(field_4594.mainLogicManager.method_2342() as { ready: () => unknown }).ready()) {
        return true;
    }
    const var1 = arg0.intStack[--arg0.intStackPointer];
    const var2 = ((var1 >> 14) & 16383) * MapConstants.FINE_PER_TILE + MapConstants.FINE_PER_TILE / 2;
    const var3 = (var1 & 16383) * MapConstants.FINE_PER_TILE + MapConstants.FINE_PER_TILE / 2;
    const var4 = field_4594.mainLogicManager.method_2352(var2, var3);
    if (var4 === -1) {
        arg0.intStackPointer++;
        return true;
    }
    const var5 = CameraHelpers.method_1391(var2, var3, var4, field_4594.sceneManager.getActiveWorld());
    if (field_4595.getGraphicsDefaults().method_1926()) {
        field_4594.mainLogicManager.method_2344(false);
    }
    (field_4594.mainLogicManager.method_2342() as { method_2327: (arg0: unknown, arg1: unknown) => void }).method_2327(
        var5,
        field_4594.field_1434.method_1634()
    );
};

// 858 obf: bootstrap.bli._sjj._bcc
ClientScriptOpCode._movecoord.execute = (arg0: ClientScriptState): void => {
    arg0.intStackPointer -= 4;
    let var1 = arg0.intStack[arg0.intStackPointer];
    const var2 = arg0.intStack[arg0.intStackPointer + 1];
    const var3 = arg0.intStack[arg0.intStackPointer + 2];
    const var4 = arg0.intStack[arg0.intStackPointer + 3];
    var1 += var2 << 14;
    var1 += var3 << 28;
    var1 += var4;
    arg0.intStack[arg0.intStackPointer++] = var1;
};

// 858 obf: bootstrap.bli._rui._bcc
ClientScriptOpCode._cam_smoothreset.execute = (arg0?: ClientScriptState) => {
    if (field_4595.getGraphicsDefaults().method_1926()) {
        field_4594.mainLogicManager.method_2346();
    } else {
        if (!field_4594.getUserDetails() || !(field_4594.mainLogicManager.method_2342() as { ready: () => unknown }).ready()) {
            return true;
        }
        const var1 = field_4594.getUserDetails();
        if (var1 !== undefined) {
            (field_4594.mainLogicManager.method_2342() as { method_2329: (arg0: unknown, arg1: unknown) => void }).method_2329(
                (var1 as typeof var1 & { getPlayer: () => unknown }).getPlayer(),
                field_4594.field_1434.method_1634()
            );
        }
    }
};

// 858 obf: bootstrap.bli._ruk._bcc
ClientScriptOpCode._cam_removeroof.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.intStack[--arg0.intStackPointer];
    field_4594.mainLogicManager.method_1030(var1 !== -1);
};

// 858 obf: bootstrap.bli._rsv._bcc
ClientScriptOpCode._spline_new.execute = (arg0: ClientScriptState): void => {
    arg0.intStackPointer -= 2;
    const var1 = arg0.intStack[arg0.intStackPointer];
    const var2 = arg0.intStack[arg0.intStackPointer + 1];
    (
        field_4594.mainLogicManager.method_2345() as (
            | { method_2332: (arg0: number, arg1: number) => void }
            | { method_2333: (arg0: number, arg1: number, arg2: Float64Array, arg3: Float64Array, arg4: number) => void }
            | { method_2334: (arg0: number) => number }
            | { method_2335: (arg0: number) => unknown; field_1971: number }
        ) & { method_2332: (arg0: number, arg1: number) => void }
    ).method_2332(var1, var2);
};

// 858 obf: bootstrap.bli._rsw._bcc
ClientScriptOpCode._spline_addpoint.execute = (arg0: ClientScriptState): void => {
    arg0.intStackPointer -= 7;
    const var1 = arg0.intStack[arg0.intStackPointer];
    const var2 = arg0.intStack[arg0.intStackPointer + 1];
    const var3 = arg0.intStack[arg0.intStackPointer + 2];
    const var4 = arg0.intStack[arg0.intStackPointer + 3];
    const var5 = arg0.intStack[arg0.intStackPointer + 4];
    const var6 = arg0.intStack[arg0.intStackPointer + 5];
    const var7 = AngleConversion.method_1384(arg0.intStack[arg0.intStackPointer + 6]);
    field_4597[0] = ((var3 >> 14) & (16383 + 0.5)) * MapConstants.FINE_PER_TILE;
    field_4597[1] = var4 << MapConstants.TILE_BITS_SCALE;
    field_4597[2] = (var3 & (16383 + 0.5)) * MapConstants.FINE_PER_TILE;
    field_4598[0] = ((var5 >> 14) & (16383 + 0.5)) * MapConstants.FINE_PER_TILE;
    field_4598[1] = var6 << MapConstants.TILE_BITS_SCALE;
    field_4598[2] = (var5 & (16383 + 0.5)) * MapConstants.FINE_PER_TILE;
    (
        field_4594.mainLogicManager.method_2345() as (
            | { method_2332: (arg0: number, arg1: number) => void }
            | { method_2333: (arg0: number, arg1: number, arg2: Float64Array, arg3: Float64Array, arg4: number) => void }
            | { method_2334: (arg0: number) => number }
            | { method_2335: (arg0: number) => unknown; field_1971: number }
        ) & {
            method_2333: (
                arg0: number,
                arg1: number,
                arg2: Float64Array<ArrayBuffer>,
                arg3: Float64Array<ArrayBuffer>,
                arg4: number
            ) => void;
        }
    ).method_2333(var1, var2, field_4597, field_4598, var7);
};

// 858 obf: bootstrap.bli._syi._bcc
ClientScriptOpCode._spline_length.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.intStack[--arg0.intStackPointer];
    const var2 = (
        field_4594.mainLogicManager.method_2345() as (
            | { method_2332: (arg0: number, arg1: number) => void }
            | { method_2333: (arg0: number, arg1: number, arg2: Float64Array, arg3: Float64Array, arg4: number) => void }
            | { method_2334: (arg0: number) => number }
            | { method_2335: (arg0: number) => unknown; field_1971: number }
        ) & { method_2334: (arg0: number) => number }
    ).method_2334(var1);
    arg0.intStack[arg0.intStackPointer++] = var2;
};

// 858 obf: bootstrap.bli._rtu._bcc
ClientScriptOpCode._cam_movealong.execute = (arg0: ClientScriptState) => {
    if (!field_4594.getUserDetails() || !(field_4594.mainLogicManager.method_2342() as { ready: () => unknown }).ready()) {
        return true;
    }
    arg0.intStackPointer -= 6;
    const var1 = field_4594.mainLogicManager.method_2345();
    const var2 = arg0.intStack[arg0.intStackPointer];
    let var3 = (var1 as typeof var1 & { method_2335: (arg0: number) => unknown }).method_2335(var2);
    if (var3 === undefined) {
        throw new Error('1759 ');
    }
    const var4 = arg0.intStack[arg0.intStackPointer + 1];
    var3 = (var3 as typeof var3 & { method_2235: (arg0: number, arg1: number) => unknown }).method_2235(var4, var4 + 1);
    const var5 = arg0.intStack[arg0.intStackPointer + 2];
    const var6 = arg0.intStack[arg0.intStackPointer + 3];
    const var7 = var5 / (var1 as typeof var1 & { field_1971: number }).field_1971;
    const var8 = var6 / (var1 as typeof var1 & { field_1971: number }).field_1971;
    const var9 = arg0.intStack[arg0.intStackPointer + 4];
    let var10 = (var1 as typeof var1 & { method_2335: (arg0: number) => unknown }).method_2335(var9);
    if (var10 === undefined) {
        throw new Error('1760 ');
    }
    const var11 = arg0.intStack[arg0.intStackPointer + 5];
    var10 = (var10 as typeof var10 & { method_2235: (arg0: number, arg1: number) => unknown }).method_2235(var11, var11 + 1);
    const var12 = var5 / (var1 as typeof var1 & { field_1971: number }).field_1971;
    const var13 = var6 / (var1 as typeof var1 & { field_1971: number }).field_1971;
    if (field_4595.getGraphicsDefaults().method_1926()) {
        field_4594.mainLogicManager.method_2344(false);
    }
    (
        field_4594.mainLogicManager.method_2342() as {
            method_2331: (arg0: unknown, arg1: number, arg2: number, arg3: unknown, arg4: number, arg5: number) => void;
        }
    ).method_2331(var3, var7, var8, var10, var12, var13);
};

// 858 obf: bootstrap.bli._rty._bcc
ClientScriptOpCode._cam_inc_x.execute = (arg0?: ClientScriptState) => {
    if (!field_4594.getUserDetails() || !(field_4594.mainLogicManager.method_2342() as { ready: () => unknown }).ready()) {
        return true;
    }
    (field_4594.mainLogicManager.method_2342() as { method_2320: () => void }).method_2320();
};

// 858 obf: bootstrap.bli._rua._bcc
ClientScriptOpCode._cam_dec_x.execute = (arg0?: ClientScriptState) => {
    if (!field_4594.getUserDetails() || !(field_4594.mainLogicManager.method_2342() as { ready: () => unknown }).ready()) {
        return true;
    }
    (field_4594.mainLogicManager.method_2342() as { method_2321: () => void }).method_2321();
};

// 858 obf: bootstrap.bli._ruc._bcc
ClientScriptOpCode._cam_inc_y.execute = (arg0?: ClientScriptState) => {
    if (!field_4594.getUserDetails() || !(field_4594.mainLogicManager.method_2342() as { ready: () => unknown }).ready()) {
        return true;
    }
    (field_4594.mainLogicManager.method_2342() as { method_2323: () => void }).method_2323();
};

// 858 obf: bootstrap.bli._rud._bcc
ClientScriptOpCode._cam_dec_y.execute = (arg0?: ClientScriptState) => {
    if (!field_4594.getUserDetails() || !(field_4594.mainLogicManager.method_2342() as { ready: () => unknown }).ready()) {
        return true;
    }
    (field_4594.mainLogicManager.method_2342() as { method_2322: () => void }).method_2322();
};

// 858 obf: bootstrap.bli._sag._bcc
ClientScriptOpCode._viewport_setfov.execute = (arg0: ClientScriptState): void => {
    arg0.intStackPointer -= 2;
    let var1 = arg0.intStack[arg0.intStackPointer];
    let var2 = arg0.intStack[arg0.intStackPointer + 1];
    var1 = (CameraHelpers.field_1415 * 256) / var1;
    var2 = (CameraHelpers.field_1415 * 256) / var2;
    (field_4594.mainLogicManager.method_2342() as { method_2287: (arg0: number, arg1: number) => void }).method_2287(var1, var2);
    field_4594.mainLogicManager.method_2341().method_2287(var1, var2);
};

// 858 obf: bootstrap.bli._sai._bcc
ClientScriptOpCode._viewport_setzoom.execute = (arg0: ClientScriptState): void => {
    arg0.intStackPointer -= 2;
    (field_4594.mainLogicManager.method_2342() as { method_2317: (arg0: number, arg1: number) => void }).method_2317(
        arg0.intStack[arg0.intStackPointer],
        arg0.intStack[arg0.intStackPointer + 1]
    );
};

// 858 obf: bootstrap.bli._saj._bcc
ClientScriptOpCode._viewport_clampfov.execute = (arg0: ClientScriptState): void => {
    arg0.intStackPointer -= 4;
    let var1 = arg0.intStack[arg0.intStackPointer];
    if (var1 <= 0) {
        var1 = 0;
    } else {
        var1 = (CameraHelpers.field_1415 * 256) / var1;
    }
    let var2 = arg0.intStack[arg0.intStackPointer + 1];
    if (var2 <= 0) {
        var2 = 0;
    } else {
        var2 = (CameraHelpers.field_1415 * 256) / var2;
    }
    let var3 = arg0.intStack[arg0.intStackPointer + 2];
    if (var3 <= 0) {
        var3 = 0;
    } else {
        var3 = (CameraHelpers.field_1416 * 256 * CameraHelpers.field_1414) / var3;
    }
    let var4 = arg0.intStack[arg0.intStackPointer + 3];
    if (var4 <= 0) {
        var4 = 0;
    } else {
        var4 = (CameraHelpers.field_1416 * 256 * CameraHelpers.field_1414) / var4;
    }
    (
        field_4594.mainLogicManager.method_2342() as { method_2290: (arg0: number, arg1: number, arg2: number, arg3: number) => void }
    ).method_2290(var1, var2, var3, var4);
    field_4594.mainLogicManager.method_2341().method_2290(var1, var2, var3, var4);
};

// 858 obf: bootstrap.bli._tdl._bcc
ClientScriptOpCode._viewport_geteffectivesize.execute = (arg0: ClientScriptState): void => {
    const var1 = field_4594.interfaceManager.method_1789();
    if (var1 !== undefined) {
        arg0.intStack[arg0.intStackPointer++] = var1.getCurrentWidth();
        arg0.intStack[arg0.intStackPointer++] = var1.getCurrentHeight();
    } else {
        arg0.intStack[arg0.intStackPointer++] = -1;
        arg0.intStack[arg0.intStackPointer++] = -1;
    }
};

// 858 obf: bootstrap.bli._tdo._bcc
ClientScriptOpCode._viewport_getfov.execute = (arg0: ClientScriptState): void => {
    arg0.intStack[arg0.intStackPointer++] = (field_4594.mainLogicManager.method_2342() as { method_2288: () => number }).method_2288();
    arg0.intStack[arg0.intStackPointer++] = (field_4594.mainLogicManager.method_2342() as { method_2289: () => number }).method_2289();
};

// 858 obf: bootstrap.bli._tdn._bcc
ClientScriptOpCode._viewport_getzoom.execute = (arg0: ClientScriptState): void => {
    arg0.intStack[arg0.intStackPointer++] = (field_4594.mainLogicManager.method_2342() as { method_2318: () => number }).method_2318();
    arg0.intStack[arg0.intStackPointer++] = (field_4594.mainLogicManager.method_2342() as { method_2319: () => number }).method_2319();
};

// 858 obf: bootstrap.bli._szl._bcc
ClientScriptOpCode._cam2_isenabled.execute = (arg0: ClientScriptState): void => {
    arg0.intStack[arg0.intStackPointer++] = field_4594.mainLogicManager.method_2343().method_2265() === CameraState.SCRIPTED ? 1 : 0;
};

// 858 obf: bootstrap.bli._rwn._bcc
ClientScriptOpCode._cam2_enable.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.intStack[--arg0.intStackPointer] === 1;
    field_4594.mainLogicManager.method_2344(var1);
};

// 858 obf: bootstrap.bli._rum._bcc
ClientScriptOpCode._cam2_setlookatmode.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.intStack[--arg0.intStackPointer];
    field_4594.mainLogicManager.method_2341().method_2273(var1, false);
};

// 858 obf: bootstrap.bli._run._bcc
ClientScriptOpCode._cam2_setpositionmode.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.intStack[--arg0.intStackPointer];
    field_4594.mainLogicManager.method_2341().method_2275(var1, false);
};

// 858 obf: bootstrap.bli._ruo._bcc
ClientScriptOpCode._cam2_setlookatacceleration.execute = (arg0: ClientScriptState): void => {
    arg0.intStackPointer -= 2;
    let var1 = arg0.intStack[arg0.intStackPointer];
    const var2 = arg0.intStack[arg0.intStackPointer + 1];
    if (var1 === -1) {
        var1 = CameraMovement.field_1432;
    }
    field_4597[0] = var1;
    field_4597[1] = var1;
    field_4597[2] = var1;
    field_4594.mainLogicManager.method_2341().method_2304(field_4597);
    field_4594.mainLogicManager.method_2341().method_2302(var2 / field_4605);
};

// 858 obf: bootstrap.bli._rup._bcc
ClientScriptOpCode._cam2_setpositionacceleration.execute = (arg0: ClientScriptState): void => {
    arg0.intStackPointer -= 2;
    let var1 = arg0.intStack[arg0.intStackPointer];
    const var2 = arg0.intStack[arg0.intStackPointer + 1];
    if (var1 === -1) {
        var1 = CameraMovement.field_1432;
    }
    field_4597[0] = var1;
    field_4597[1] = var1;
    field_4597[2] = var1;
    field_4594.mainLogicManager.method_2341().method_2305(field_4597);
    field_4594.mainLogicManager.method_2341().method_2303(var2 / field_4605);
};

// 858 obf: bootstrap.bli._rur._bcc
ClientScriptOpCode._cam2_setlookatmaxspeed.execute = (arg0: ClientScriptState): void => {
    arg0.intStackPointer -= 2;
    const var1 = arg0.intStack[arg0.intStackPointer];
    field_4597[0] = var1;
    field_4597[1] = var1;
    field_4597[2] = var1;
    field_4594.mainLogicManager.method_2341().method_2306(field_4597);
};

// 858 obf: bootstrap.bli._rus._bcc
ClientScriptOpCode._cam2_setpositionmaxspeed.execute = (arg0: ClientScriptState): void => {
    arg0.intStackPointer -= 2;
    const var1 = arg0.intStack[arg0.intStackPointer];
    field_4597[0] = var1;
    field_4597[1] = var1;
    field_4597[2] = var1;
    field_4594.mainLogicManager.method_2341().method_2307(field_4597);
};

// 858 obf: bootstrap.bli._ruw._bcc
ClientScriptOpCode._cam2_setlookatpoint_point.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.objectStack[--arg0.objectStackPointer];
    if (field_4594.mainLogicManager.method_2341().method_2272() === LookatMode.POINT) {
        field_4594.mainLogicManager.method_2341().method_2311(var1);
    }
};

// 858 obf: bootstrap.bli._ruv._bcc
ClientScriptOpCode._cam2_setfieldofview.execute = (arg0: ClientScriptState): void => {
    arg0.intStackPointer -= 2;
    let var1 = 2 * arg0.intStack[arg0.intStackPointer];
    let var2 = 2 * arg0.intStack[arg0.intStackPointer + 1];
    var1 = AngleConversion.method_1384(var1);
    var2 = AngleConversion.method_1384(var2);
    if (var1 < 0) {
        var1 += 2 * Math.PI;
    }
    if (var2 < 0) {
        var2 += 2 * Math.PI;
    }
    field_4594.mainLogicManager.method_2341().method_2292(var2, var1);
};

// 858 obf: bootstrap.bli._ruy._bcc
ClientScriptOpCode._cam2_setpositionpoint_point.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.objectStack[--arg0.objectStackPointer];
    if (field_4594.mainLogicManager.method_2341().method_2274() === PositionMode.POINT) {
        field_4594.mainLogicManager.method_2341().method_2312(var1);
    }
};

// 858 obf: bootstrap.bli._rva._bcc
ClientScriptOpCode._cam2_getpositionpoint_point.execute = (arg0: ClientScriptState<string | CoordFine>): void => {
    if (field_4594.mainLogicManager.method_2341().method_2274() === PositionMode.POINT) {
        arg0.objectStack[arg0.objectStackPointer++] = field_4594.mainLogicManager.method_2341().method_1902();
    }
};

// 858 obf: bootstrap.bli._rvl._bcc
ClientScriptOpCode._cam2_setlookatspline_spline.execute = (arg0?: ClientScriptState): void => {
    if (field_4594.mainLogicManager.method_2341().method_2272() === LookatMode.SPLINE_ACCELERATED) {
    }
};

// 858 obf: bootstrap.bli._rvk._bcc
ClientScriptOpCode._cam2_setpositionspline_spline.execute = (arg0?: ClientScriptState): void => {
    if (field_4594.mainLogicManager.method_2341().method_2274() === PositionMode.SPLINE_ACCELERATED) {
    }
};

// 858 obf: bootstrap.bli._sze._bcc
ClientScriptOpCode._cam2_getpositionentity_lookatangleoffsets.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.intStack[--arg0.intStackPointer];
    if (field_4594.mainLogicManager.method_2341().method_2272() === LookatMode.ENTITY && field_4594.mainLogicManager.method_2341().method_2274() === PositionMode.ENTITY) {
        const var2 = field_4597;
        field_4594.mainLogicManager.method_2341().method_2295(var2);
        const var3 = vec3.set(var2, field_4598);
        var3[1] += var1;
        const var4 = field_4599;
        field_4594.mainLogicManager.method_2341().method_2298(var4);
        const var5 = field_4600;
        vec3.subtract(var4, var3, var5);
        vec3.normalize(var5);
        field_4594.mainLogicManager.method_2341().method_2297(field_4598);
        const var6 = vec3.length(field_4598);
        const var7 = IntersectionTests.method_1289(var4, var5, var2, var6);
        let var8: ReturnType<typeof vec3.set> | undefined = undefined;
        if (var7 === undefined) {
            throw new Error('1761 ');
        } else if (var7.field_1286 === undefined) {
            var8 = vec3.set(var7.field_1285, field_4600);
        } else if (vec3.length(vec3.subtract(var4, var7.field_1285, field_4600)) < vec3.length(vec3.subtract(var4, var7.field_1286, field_4600))) {
            var8 = vec3.set(var7.field_1286, field_4600);
        } else {
            var8 = vec3.set(var7.field_1285, field_4600);
        }

        const var9 = Math.atan2(var2[0] - var8[0], var2[2] - var8[2]);
        arg0.intStack[arg0.intStackPointer++] = 0;
        arg0.intStack[arg0.intStackPointer++] = AngleConversion.method_1386(-var9);
    } else {
        throw new Error('1762 ');
    }
};

// 858 obf: bootstrap.bli._szg._bcc
ClientScriptOpCode._cam2_getpositionentity_lookatangle.execute = (arg0: ClientScriptState): void => {
    if (field_4594.mainLogicManager.method_2341().method_2272() === LookatMode.ENTITY && field_4594.mainLogicManager.method_2341().method_2274() === PositionMode.ENTITY) {
        const var1 = field_4597;
        field_4594.mainLogicManager.method_2341().method_2295(var1);
        const var2 = field_4598;
        field_4594.mainLogicManager.method_2341().method_2299(field_4598);
        vec3.subtract(var1, var2, field_4599);
        const var3 = Math.atan2(field_4599[0], field_4599[2]);
        arg0.intStack[arg0.intStackPointer++] = AngleConversion.method_1386(-var3);
    } else {
        throw new Error('1763 ');
    }
};

// 858 obf: bootstrap.bli._szi._bcc
ClientScriptOpCode._cam2_getpositionentity_lookatdistance.execute = (arg0: ClientScriptState): void => {
    if (field_4594.mainLogicManager.method_2341().method_2272() === LookatMode.ENTITY && field_4594.mainLogicManager.method_2341().method_2274() === PositionMode.ENTITY) {
        const var1 = field_4597;
        field_4594.mainLogicManager.method_2341().method_2295(field_4597);
        const var2 = field_4598;
        field_4594.mainLogicManager.method_2341().method_2299(field_4598);
        vec3.subtract(var1, var2, field_4599);
        arg0.intStack[arg0.intStackPointer++] = vec3.length(field_4599);
    } else {
        throw new Error('1764 ');
    }
};

// 858 obf: bootstrap.bli._szb._bcc
ClientScriptOpCode._cam2_getpositionentity_angleoffsets.execute = (arg0: ClientScriptState): void => {
    if (field_4594.mainLogicManager.method_2341().method_2274() === PositionMode.ENTITY) {
        field_4594.mainLogicManager.method_2341().method_2247(field_4601);
        quat4.multiplyVec3(field_4601, field_4604, field_4597);
        const var1 = Math.PI / 2 - Math.acos(field_4597[1]);
        const var2 = Math.atan2(field_4597[0], field_4597[2]);
        const var3 = AngleConversion.method_1386(var1);
        const var4 = AngleConversion.method_1386(var2);
        arg0.intStack[arg0.intStackPointer++] = var3;
        arg0.intStack[arg0.intStackPointer++] = var4;
    } else {
        throw new Error('1765 ');
    }
};

// 858 obf: bootstrap.bli._rvf._bcc
ClientScriptOpCode._cam2_setpositionentity_player.execute = (arg0: ClientScriptState): void => {
    if (field_4594.mainLogicManager.method_2341().method_2274() !== PositionMode.ENTITY) {
        throw new Error('1766 ');
    }
    const var1 = field_4594.getUserDetails();
    if (var1 !== undefined && (var1 as typeof var1 & { getPlayer: () => unknown }).getPlayer() !== undefined) {
        method_3919(arg0, (var1 as typeof var1 & { getPlayer: () => unknown }).getPlayer());
    }
};

// 858 obf: bootstrap.bli._rvh._bcc
ClientScriptOpCode._cam2_setpositionentity_npc.execute = (
    arg0: ClientScriptState & {
        // 858 obf: bootstrap._sz
        field_1931: unknown;
    }
): void => {
    if (field_4594.mainLogicManager.method_2341().method_2274() !== PositionMode.ENTITY) {
        throw new Error('1767 ');
    }
    method_3919(arg0, arg0.field_1931);
};

// 858 obf: bootstrap.yi.i
method_3919 = (arg0: ClientScriptState, arg1: unknown): void => {
    arg0.intStackPointer -= 7;
    const var1 = arg0.intStack[arg0.intStackPointer];
    const var2 = arg0.intStack[arg0.intStackPointer + 1];
    const var3 = arg0.intStack[arg0.intStackPointer + 2];
    const var4 = arg0.intStack[arg0.intStackPointer + 3];
    const var5 = arg0.intStack[arg0.intStackPointer + 4];
    const var6 = arg0.intStack[arg0.intStackPointer + 5] === 1;
    const var7 = arg0.intStack[arg0.intStackPointer + 6];
    field_4594.mainLogicManager.method_2341().method_2251(arg1, var1, var2, var3, var4, var5, var6, var7);
};

// 858 obf: bootstrap.bli._rvc._bcc
ClientScriptOpCode._cam2_setlookatentity_player.execute = (arg0: ClientScriptState): void => {
    if (field_4594.mainLogicManager.method_2341().method_2274() !== PositionMode.ENTITY) {
        throw new Error('1768 ');
    }
    const var1 = field_4594.getUserDetails();
    if (var1 !== undefined && (var1 as typeof var1 & { getPlayer: () => unknown }).getPlayer() !== undefined) {
        method_3920(arg0, (var1 as typeof var1 & { getPlayer: () => unknown }).getPlayer());
    }
};

// 858 obf: bootstrap.bli._rvd._bcc
ClientScriptOpCode._cam2_setlookatentity_npc.execute = (
    arg0: ClientScriptState & {
        // 858 obf: bootstrap._sz
        field_1931: unknown;
    }
): void => {
    if (field_4594.mainLogicManager.method_2341().method_2274() !== PositionMode.ENTITY) {
        throw new Error('1769 ');
    }
    method_3920(arg0, arg0.field_1931);
};

// 858 obf: bootstrap.yi.g
method_3920 = (arg0: ClientScriptState, arg1: unknown): void => {
    arg0.intStackPointer -= 4;
    const var1 = arg0.intStack[arg0.intStackPointer];
    const var2 = arg0.intStack[arg0.intStackPointer + 1];
    const var3 = arg0.intStack[arg0.intStackPointer + 2];
    const var4 = arg0.intStack[arg0.intStackPointer + 3] === 1;
    field_4594.mainLogicManager.method_2341().method_2216(arg1, var1, var2, var3, var4);
};

// 858 obf: bootstrap.bli._rwd._bcc
ClientScriptOpCode._cam2_setlinearmovementmode.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.intStack[--arg0.intStackPointer];
    if (CameraMovement.method_1425(var1)) {
        field_4594.mainLogicManager.method_2341().method_2283(var1);
    }
};

// 858 obf: bootstrap.bli._rwh._bcc
ClientScriptOpCode._cam2_setlookatangularinterpolation.execute = (arg0: ClientScriptState): void => {
    field_4594.mainLogicManager.method_2341().method_2302(arg0.intStack[--arg0.intStackPointer] / 1e3);
};

// 858 obf: bootstrap.bli._rwj._bcc
ClientScriptOpCode._cam2_setpositionangularinterpolation.execute = (arg0: ClientScriptState): void => {
    field_4594.mainLogicManager.method_2341().method_2303(arg0.intStack[--arg0.intStackPointer] / 1e3);
};

// 858 obf: bootstrap.bli._rwf._bcc
ClientScriptOpCode._cam2_setspringproperties.execute = (arg0: ClientScriptState): void => {
    arg0.intStackPointer -= 4;
    const var1 = arg0.intStack[arg0.intStackPointer];
    const var2 = arg0.intStack[arg0.intStackPointer + 1];
    const var3 = arg0.intStack[arg0.intStackPointer + 2];
    const var4 = arg0.intStack[arg0.intStackPointer + 3] / 1e3;
    field_4594.mainLogicManager.method_2341().method_2308([var1, var2, var3], var4);
};

// 858 obf: bootstrap.bli._rwl._bcc
ClientScriptOpCode._cam2_setlookatspringproperties.execute = (arg0: ClientScriptState): void => {
    arg0.intStackPointer -= 4;
    const var1 = arg0.intStack[arg0.intStackPointer];
    const var2 = arg0.intStack[arg0.intStackPointer + 1];
    const var3 = arg0.intStack[arg0.intStackPointer + 2];
    const var4 = arg0.intStack[arg0.intStackPointer + 3] / 1e3;
    field_4594.mainLogicManager.method_2341().method_2309([var1, var2, var3], var4);
};

// 858 obf: bootstrap.bli._rwm._bcc
ClientScriptOpCode._cam2_setpositionspringproperties.execute = (arg0: ClientScriptState): void => {
    arg0.intStackPointer -= 4;
    const var1 = arg0.intStack[arg0.intStackPointer];
    const var2 = arg0.intStack[arg0.intStackPointer + 1];
    const var3 = arg0.intStack[arg0.intStackPointer + 2];
    const var4 = arg0.intStack[arg0.intStackPointer + 3] / 1e3;
    field_4594.mainLogicManager.method_2341().method_2310([var1, var2, var3], var4);
};

// 858 obf: bootstrap.bli._rvp._bcc
ClientScriptOpCode._cam2_setlookatacceleration_axis.execute = (arg0: ClientScriptState): void => {
    arg0.intStackPointer -= 4;
    const var1 = arg0.intStack[arg0.intStackPointer];
    const var2 = arg0.intStack[arg0.intStackPointer + 1];
    const var3 = arg0.intStack[arg0.intStackPointer + 2];
    const var4 = arg0.intStack[arg0.intStackPointer + 3];
    const var5 = [
        var1 === -1 ? CameraMovement.field_1432 : var1,
        var2 === -1 ? CameraMovement.field_1432 : var2,
        var3 === -1 ? CameraMovement.field_1432 : var3
    ];
    field_4594.mainLogicManager.method_2341().method_2304(var5);
    field_4594.mainLogicManager.method_2341().method_2302(var4 / 1e3);
};

// 858 obf: bootstrap.bli._rvr._bcc
ClientScriptOpCode._cam2_setpositionacceleration_axis.execute = (arg0: ClientScriptState): void => {
    arg0.intStackPointer -= 4;
    const var1 = arg0.intStack[arg0.intStackPointer];
    const var2 = arg0.intStack[arg0.intStackPointer + 1];
    const var3 = arg0.intStack[arg0.intStackPointer + 2];
    const var4 = arg0.intStack[arg0.intStackPointer + 3];
    const var5 = [
        var1 === -1 ? CameraMovement.field_1432 : var1,
        var2 === -1 ? CameraMovement.field_1432 : var2,
        var3 === -1 ? CameraMovement.field_1432 : var3
    ];
    field_4594.mainLogicManager.method_2341().method_2305(var5);
    field_4594.mainLogicManager.method_2341().method_2303(var4 / 1e3);
};

// 858 obf: bootstrap.bli._rvt._bcc
ClientScriptOpCode._cam2_setlookatmaxspeed_axis.execute = (arg0: ClientScriptState): void => {
    arg0.intStackPointer -= 4;
    const var1 = arg0.intStack[arg0.intStackPointer];
    const var2 = arg0.intStack[arg0.intStackPointer + 1];
    const var3 = arg0.intStack[arg0.intStackPointer + 2];
    field_4594.mainLogicManager.method_2341().method_2306([var1, var2, var3]);
};

// 858 obf: bootstrap.bli._rvu._bcc
ClientScriptOpCode._cam2_setpositionmaxspeed_axis.execute = (arg0: ClientScriptState): void => {
    arg0.intStackPointer -= 4;
    const var1 = arg0.intStack[arg0.intStackPointer];
    const var2 = arg0.intStack[arg0.intStackPointer + 1];
    const var3 = arg0.intStack[arg0.intStackPointer + 2];
    field_4594.mainLogicManager.method_2341().method_2307([var1, var2, var3]);
};

// 858 obf: bootstrap.bli._syy._bcc
ClientScriptOpCode._cam2_getcontrolmode.execute = (arg0: ClientScriptState): void => {
    arg0.intStack[arg0.intStackPointer++] = field_4594.mainLogicManager.method_2341().method_2267() ? 1 : 0;
};

// 858 obf: bootstrap.bli._syz._bcc
ClientScriptOpCode._cam2_getlookatmode.execute = (arg0: ClientScriptState): void => {
    arg0.intStack[arg0.intStackPointer++] = field_4594.mainLogicManager.method_2341().method_2272();
};

// 858 obf: bootstrap.bli._sza._bcc
ClientScriptOpCode._cam2_getpositionmode.execute = (arg0: ClientScriptState): void => {
    arg0.intStack[arg0.intStackPointer++] = field_4594.mainLogicManager.method_2341().method_2274();
};

// 858 obf: bootstrap.bli._rvw._bcc
ClientScriptOpCode._cam2_setcollisionmode.execute = (arg0: ClientScriptState): void => {
    arg0.intStackPointer -= 2;
    const var1 = arg0.intStack[arg0.intStackPointer] == 1;
    const var2 = arg0.intStack[arg0.intStackPointer + 1] == 1;
    field_4594.mainLogicManager.method_2341().method_2281(var1, var2);
};

// 858 obf: bootstrap.bli._rvx._bcc
ClientScriptOpCode._cam2_setpositionpointcollision.execute = (arg0: ClientScriptState): void => {
    if (field_4594.mainLogicManager.method_2341().method_2274() === PositionMode.POINT) {
        (field_4594.mainLogicManager.method_2341() as { method_2271: () => { method_2263: (arg0: boolean) => void } })
            .method_2271()
            .method_2263(arg0.intStack[--arg0.intStackPointer] === 1);
    }
};

// 858 obf: bootstrap.bli._rvi._bcc
ClientScriptOpCode._cam2_setfieldofviewscreen.execute = (arg0: ClientScriptState): void => {
    arg0.intStackPointer -= 3;
    const var1 = arg0.intStack[arg0.intStackPointer];
    const var2 = arg0.intStack[arg0.intStackPointer + 1];
    const var3 = arg0.intStack[arg0.intStackPointer + 2];
    const var4 = 4 * Math.atan(var1 / 2 / var3);
    const var5 = 4 * Math.atan(var2 / 2 / var3);
    field_4594.mainLogicManager.method_2341().method_2292(var5, var4);
};

// 858 obf: bootstrap.bli._rwb._bcc
ClientScriptOpCode._cam2_settraildistance.execute = (arg0: ClientScriptState): void => {
    arg0.intStackPointer -= 2;
    const var1 = arg0.intStack[arg0.intStackPointer];
    const var2 = arg0.intStack[arg0.intStackPointer + 1] / 1e3;
    field_4594.mainLogicManager.method_2341().method_2284(var1, var2);
};

// 858 obf: bootstrap.bli._rut._bcc
ClientScriptOpCode._cam2_setdepthplanes.execute = (arg0: ClientScriptState): void => {
    arg0.intStackPointer -= 2;
    const var1 = arg0.intStack[arg0.intStackPointer];
    field_4594.mainLogicManager.method_2341().method_918(var1);
};

// 858 obf: bootstrap.bli._rwo._bcc
ClientScriptOpCode._cam2_setsnapdistances.execute = (arg0: ClientScriptState): void => {
    arg0.intStackPointer -= 3;
    field_4594.mainLogicManager
        .method_2341()
        .method_2285(arg0.intStack[arg0.intStackPointer], arg0.intStack[arg0.intStackPointer + 1], arg0.intStack[arg0.intStackPointer + 2]);
};

// 858 obf: bootstrap.bli._rwq._bcc
ClientScriptOpCode._cam2_resetsnapdistances.execute = (arg0?: ClientScriptState): void => {
    field_4594.mainLogicManager.method_2341().method_2286();
};

// 858 obf: bootstrap.bli._rwt._bcc
ClientScriptOpCode._cam2_setlookatorientation_vector.execute = (arg0: ClientScriptState): void => {
    arg0.intStackPointer -= 3;
    if (field_4594.mainLogicManager.method_2341().method_2272() !== LookatMode.ORIENTATION) {
        throw new Error('1770 ');
    }
    (
        field_4594.mainLogicManager.method_2341() as {
            method_2270: () => { method_1450: (arg0: number, arg1: number, arg2: number) => void };
        }
    )
        .method_2270()
        .method_1450(arg0.intStack[arg0.intStackPointer], arg0.intStack[arg0.intStackPointer + 1], arg0.intStack[arg0.intStackPointer + 2]);
};

// 858 obf: bootstrap.bli._rwx._bcc
ClientScriptOpCode._cam2_setlookatorientation_yrotation.execute = (arg0: ClientScriptState): void => {
    if (field_4594.mainLogicManager.method_2341().method_2272() !== LookatMode.ORIENTATION) {
        throw new Error('1771 ');
    }
    (field_4594.mainLogicManager.method_2341() as { method_2270: () => { method_1448: (arg0: number) => void } })
        .method_2270()
        .method_1448(arg0.intStack[--arg0.intStackPointer]);
};

// 858 obf: bootstrap.bli._rwv._bcc
ClientScriptOpCode._cam2_setlookatorientation_xrotation.execute = (arg0: ClientScriptState): void => {
    if (field_4594.mainLogicManager.method_2341().method_2272() !== LookatMode.ORIENTATION) {
        throw new Error('1772 ');
    }
    (field_4594.mainLogicManager.method_2341() as { method_2270: () => { method_1449: (arg0: number) => void } })
        .method_2270()
        .method_1449(arg0.intStack[--arg0.intStackPointer]);
};

// 858 obf: bootstrap.bli._rwz._bcc
ClientScriptOpCode._cam2_setlookatorientation_xmovement.execute = (arg0: ClientScriptState): void => {
    if (field_4594.mainLogicManager.method_2341().method_2272() !== LookatMode.ORIENTATION || field_4594.mainLogicManager.method_2341().method_2274() !== PositionMode.POINT) {
        throw new Error('1773 ');
    }
    (field_4594.mainLogicManager.method_2341() as { method_2270: () => { method_1444: (arg0: number) => void } })
        .method_2270()
        .method_1444(arg0.intStack[--arg0.intStackPointer]);
};

// 858 obf: bootstrap.bli._rxb._bcc
ClientScriptOpCode._cam2_setlookatorientation_zmovement.execute = (arg0: ClientScriptState): void => {
    if (field_4594.mainLogicManager.method_2341().method_2272() !== LookatMode.ORIENTATION || field_4594.mainLogicManager.method_2341().method_2274() !== PositionMode.POINT) {
        throw new Error('1774 ');
    }
    (field_4594.mainLogicManager.method_2341() as { method_2270: () => { method_1445: (arg0: number) => void } })
        .method_2270()
        .method_1445(arg0.intStack[--arg0.intStackPointer]);
};

// 858 obf: bootstrap.bli._rxd._bcc
ClientScriptOpCode._cam2_setlookatorientation_maxdistanceclamping.execute = (
    arg0: ClientScriptState & {
        // 858 obf: bootstrap._wgu
        objectStack: { field_851: unknown }[];
    }
): void => {
    arg0.intStackPointer -= 6;
    const var1 = arg0.objectStack[--arg0.objectStackPointer];
    if (field_4594.mainLogicManager.method_2341().method_2272() !== LookatMode.ORIENTATION) {
        throw new Error('1775 ');
    }
    (
        field_4594.mainLogicManager.method_2341() as {
            method_2270: () => {
                method_1451: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number, arg6: number) => void;
            };
        }
    )
        .method_2270()
        .method_1451(
            var1.field_851,
            arg0.intStack[arg0.intStackPointer],
            arg0.intStack[arg0.intStackPointer + 1],
            arg0.intStack[arg0.intStackPointer + 2],
            arg0.intStack[arg0.intStackPointer + 3],
            arg0.intStack[arg0.intStackPointer + 4],
            arg0.intStack[arg0.intStackPointer + 5]
        );
};

// 858 obf: bootstrap.bli._szc._bcc
ClientScriptOpCode._cam2_addeffect_shake.execute = (arg0: ClientScriptState): void => {
    arg0.intStackPointer -= 3;
    const var1 = field_4594.mainLogicManager.method_2341();
    const var2 = arg0.intStack[arg0.intStackPointer];
    let var3 = arg0.intStack[arg0.intStackPointer + 1];
    const var4 = arg0.intStack[arg0.intStackPointer + 2] / 1e3;
    if (var2 === ShakeMode.ROTATE_X || var2 === ShakeMode.ROTATE_Y || var2 === ShakeMode.ROTATE_Z) {
        var3 = AngleConversion.method_1384(var3);
        if (var3 < 0) {
            var3 += 2 * Math.PI;
        }
    }
    const var5 = var1.method_2280();
    const var6 = Shake({
        field_1963: var5,
        field_938: var2,
        field_1399: var3,
        field_1964: var4
    });
    (var1 as typeof var1 & { method_2277: (arg0: unknown) => void }).method_2277(var6);
    arg0.intStack[arg0.intStackPointer++] = var5;
};

// 858 obf: bootstrap.bli._szk._bcc
ClientScriptOpCode._cam2_addeffect_ztilt.execute = (arg0: ClientScriptState): void => {
    arg0.intStackPointer--;
    const var1 = field_4594.mainLogicManager.method_2341();
    const var2 = AngleConversion.method_1384(arg0.intStack[arg0.intStackPointer]);
    const var3 = var1.method_2280();
    const var4 = ZTilt({
        field_1963: var3,
        field_1968: var2
    });
    (var1 as typeof var1 & { method_2277: (arg0: unknown) => void }).method_2277(var4);
    arg0.intStack[arg0.intStackPointer++] = var3;
};

// 858 obf: bootstrap.bli._rvz._bcc
ClientScriptOpCode._cam2_updateeffect_ztilt.execute = (arg0: ClientScriptState): void => {
    arg0.intStackPointer -= 2;
    const var1 = field_4594.mainLogicManager.method_2341();
    const var2 = arg0.intStack[arg0.intStackPointer];
    const var3 = AngleConversion.method_1384(arg0.intStack[arg0.intStackPointer + 1]);
    const var4 = var1.getEffect(var2);
    if (var4 === undefined) {
        throw new Error('1776 ');
    }
    if ((var4 as typeof var4 & { method_2259: () => number }).method_2259() !== CameraEffectType.Z_TILT) {
        throw new Error('1777 ');
    }
    (var4 as typeof var4 & { method_2262: (arg0: number) => void }).method_2262(var3);
};

// 858 obf: bootstrap.bli._rvn._bcc
ClientScriptOpCode._cam2_removeeffect.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.intStack[--arg0.intStackPointer];
    field_4594.mainLogicManager.method_2341().method_2278(var1);
};

// 858 obf: bootstrap.bli._rvo._bcc
ClientScriptOpCode._cam2_removealleffects.execute = (arg0?: ClientScriptState): void => {
    field_4594.mainLogicManager.method_2341().method_2279();
};
