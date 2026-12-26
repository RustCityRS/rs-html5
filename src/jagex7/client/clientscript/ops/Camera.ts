import type { Camera_ } from '../../../game/runetek5/camera/Camera';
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
import { class_25 } from '../../../unidentified/class_25';
import { class_41 } from '../../../unidentified/class_41';

// 783 obf: bootstrap.qb.j
let method_4432: (arg0: ClientScriptState, arg1: unknown) => void;
// 783 obf: bootstrap.qb.o
let method_4433: (arg0: ClientScriptState, arg1: unknown) => void;

// 783 obf: bootstrap.qb.n
let field_5115: {
    // 783 obf: bootstrap._cmu
    field_1691: {
        method_1679: () => Camera_;
        method_1682: () =>
            | PositionEntity
            | { ready: () => unknown }
            | { method_1685: (arg0: Float32Array, arg1: Float64Array) => void }
            | { moveTo: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean, arg6: Float64Array) => void }
            | {
                  method_621: (
                      arg0: number,
                      arg1: number,
                      arg2: number,
                      arg3: number,
                      arg4: number,
                      arg5: boolean,
                      arg6: Float64Array
                  ) => void;
              }
            | { method_1686: (arg0: unknown, arg1: unknown) => void }
            | { method_1687: (arg0: unknown, arg1: unknown) => void }
            | {
                  method_1688: (
                      arg0: { method_1689: unknown },
                      arg1: number,
                      arg2: number,
                      arg3: { method_1689: unknown },
                      arg4: number,
                      arg5: number
                  ) => void;
              }
            | { method_1690: () => void }
            | { method_1691: () => void }
            | { method_1692: () => void }
            | { method_1693: () => void }
            | { method_1694: (arg0: number, arg1: number) => void }
            | { method_1695: (arg0: unknown, arg1: unknown) => void }
            | { method_1696: (arg0: number, arg1: number, arg2: number, arg3: number) => void }
            | { method_1697: () => unknown }
            | { method_1698: () => unknown }
            | { method_1699: () => unknown }
            | { method_1700: () => unknown };
        method_1701: (arg0: unknown) => void;
        method_1702: () => unknown;
        method_1703: (arg0: number, arg1: number) => number;
        method_1704: () => unknown;
        method_1705: (arg0: boolean) => void;
        method_1706: () => void;
        method_1583: (arg0: boolean) => void;
        method_1707: () =>
            | { method_1708: (arg0: unknown, arg1: unknown) => void }
            | { method_1709: (arg0: number, arg1: number, arg2: Float64Array, arg3: Float64Array, arg4: number) => void }
            | { method_1710: (arg0: unknown) => unknown }
            | { method_1711: (arg0: number) => unknown; field_1692: number };
        method_1712: () => Camera_;
    };

    // 783 obf: bootstrap._cjd
    method_1744: () => unknown;
    // 783 obf: bootstrap._cjz
    sceneManager: typeof SceneManager;
    // 783 obf: bootstrap._bwm
    field_1693: typeof GameStateManager;
    // 783 obf: bootstrap._ckj
    field_1694: { method_1747: () => { getCurrentWidth: () => number; getCurrentHeight: () => number } };
};
// 783 obf: bootstrap.qb.b
let field_5116: {
    // 783 obf: bootstrap._bzm
    getGraphicsDefaults: () => { method_1678: () => unknown };
};

// 783 obf: bootstrap.qb.f
// 783 obf: bootstrap.qb
export class Camera {
    private constructor() {}

    // 783 obf: bootstrap.qb._bg
    static method_1(
        arg0: {
            // 783 obf: bootstrap._cmu
            field_1691: {
                method_1679: () => Camera_;
                method_1682: () =>
                    | PositionEntity
                    | { ready: () => unknown }
                    | { method_1685: (arg0: Float32Array, arg1: Float64Array) => void }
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
                          method_621: (
                              arg0: number,
                              arg1: number,
                              arg2: number,
                              arg3: number,
                              arg4: number,
                              arg5: boolean,
                              arg6: Float64Array
                          ) => void;
                      }
                    | { method_1686: (arg0: unknown, arg1: unknown) => void }
                    | { method_1687: (arg0: unknown, arg1: unknown) => void }
                    | {
                          method_1688: (
                              arg0: { method_1689: unknown },
                              arg1: number,
                              arg2: number,
                              arg3: { method_1689: unknown },
                              arg4: number,
                              arg5: number
                          ) => void;
                      }
                    | { method_1690: () => void }
                    | { method_1691: () => void }
                    | { method_1692: () => void }
                    | { method_1693: () => void }
                    | { method_1694: (arg0: number, arg1: number) => void }
                    | { method_1695: (arg0: unknown, arg1: unknown) => void }
                    | { method_1696: (arg0: number, arg1: number, arg2: number, arg3: number) => void }
                    | { method_1697: () => unknown }
                    | { method_1698: () => unknown }
                    | { method_1699: () => unknown }
                    | { method_1700: () => unknown };
                method_1701: (arg0: unknown) => void;
                method_1702: () => unknown;
                method_1703: (arg0: number, arg1: number) => number;
                method_1704: () => unknown;
                method_1705: (arg0: boolean) => void;
                method_1706: () => void;
                method_1583: (arg0: boolean) => void;
                method_1707: () =>
                    | { method_1708: (arg0: unknown, arg1: unknown) => void }
                    | { method_1709: (arg0: number, arg1: number, arg2: Float64Array, arg3: Float64Array, arg4: number) => void }
                    | { method_1710: (arg0: unknown) => unknown }
                    | { method_1711: (arg0: number) => unknown; field_1692: number };
                method_1712: () => Camera_;
            };

            // 783 obf: bootstrap._cjd
            method_1744: () => unknown;
            // 783 obf: bootstrap._cjz
            sceneManager: typeof SceneManager;
            // 783 obf: bootstrap._bwm
            field_1693: typeof GameStateManager;
            // 783 obf: bootstrap._ckj
            field_1694: { method_1747: () => { getCurrentWidth: () => number; getCurrentHeight: () => number } };
        },
        arg1: {
            // 783 obf: bootstrap._bzm
            getGraphicsDefaults: () => { method_1678: () => unknown };
        }
    ): void {
        field_5115 = arg0;
        field_5116 = arg1;
    }
}
// 783 obf: bootstrap.qb.g
const field_5118 = new Float64Array(3);
// 783 obf: bootstrap.qb.k
const field_5119 = new Float64Array(3);
// 783 obf: bootstrap.qb.i
const field_5120 = new Float64Array(3);
// 783 obf: bootstrap.qb.h
const field_5121 = new Float64Array(3);
// 783 obf: bootstrap.qb.e
const field_5122 = quat4.create();
// 783 obf: bootstrap.qb.d
const field_5123 = [1, 0, 0];
// 783 obf: bootstrap.qb.a
const field_5124 = [0, 1, 0];
// 783 obf: bootstrap.qb.q
const field_5125 = [0, 0, 1];
// 783 obf: bootstrap.qb.m
const field_5126 = 1e3;

// 783 obf: bootstrap.bfl._rxp._bbq
ClientScriptOpCode._cam_modeisfollowplayer.execute = (arg0: ClientScriptState): void => {
    arg0.field_822[arg0.field_823++] = field_5115.field_1691.method_1679().method_1680() === CameraState.field_1653 ? 1 : 0;
};

// 783 obf: bootstrap.bfl._qti._bbq
ClientScriptOpCode._cam_forceangle.execute = (arg0: ClientScriptState) => {
    if (!field_5115.method_1744()) {
        return true;
    }
    const var1 = field_5115.field_1691.method_1682();
    if (!(var1 as typeof var1 & { ready: () => unknown }).ready()) {
        return true;
    }
    arg0.field_823 -= 2;
    let var2 = arg0.field_822[arg0.field_823 + 1];
    let var3 = arg0.field_822[arg0.field_823];
    if ((var1 as typeof var1 & { method_1683: () => unknown }).method_1683()) {
        var3 = Math.min(CameraHelpers.field_1678, Math.max(CameraHelpers.field_1677, var3));
        var2 %= AngleUtils_.field_1422;
        if (var2 < 0) {
            var2 += AngleUtils_.field_1422;
        }
    }
    CameraHelpers.method_1675(var3, var2, 0, field_5122);
    (var1 as typeof var1 & { method_1684: (arg0: Float32Array<ArrayBuffer>, arg1: number, arg2: number) => void }).method_1684(
        field_5122,
        var3,
        var2
    );
};

// 783 obf: bootstrap.bfl._qtp._bbq
ClientScriptOpCode._cam_setfollowheight.execute = (arg0: ClientScriptState): void => {
    --arg0.field_823;
};

// 783 obf: bootstrap.bfl._rwx._bbq
ClientScriptOpCode._cam_getfollowheight.execute = (arg0: ClientScriptState): void => {
    arg0.field_822[arg0.field_823++] = 0;
};

// 783 obf: bootstrap.bfl._rwv._bbq
ClientScriptOpCode._cam_getangle_xa.execute = (arg0: ClientScriptState) => {
    if (!field_5115.method_1744() || !(field_5115.field_1691.method_1682() as { ready: () => unknown }).ready()) {
        return true;
    }
    (
        field_5115.field_1691.method_1682() as { method_1685: (arg0: Float32Array<ArrayBuffer>, arg1: Float64Array<ArrayBuffer>) => void }
    ).method_1685(field_5122, field_5118);
    arg0.field_822[arg0.field_823++] = field_5118[0];
};

// 783 obf: bootstrap.bfl._rww._bbq
ClientScriptOpCode._cam_getangle_ya.execute = (arg0: ClientScriptState) => {
    if (!field_5115.method_1744() || !(field_5115.field_1691.method_1682() as { ready: () => unknown }).ready()) {
        return true;
    }
    (
        field_5115.field_1691.method_1682() as { method_1685: (arg0: Float32Array<ArrayBuffer>, arg1: Float64Array<ArrayBuffer>) => void }
    ).method_1685(field_5122, field_5118);
    arg0.field_822[arg0.field_823++] = field_5118[1];
};

// 783 obf: bootstrap.bfl._qtg._bbq
ClientScriptOpCode._cam_reset.execute = (arg0?: ClientScriptState): void => {
    field_5115.field_1691.method_1701(field_5116.getGraphicsDefaults().method_1678());
};

// 783 obf: bootstrap.bfl._rxn._bbq
ClientScriptOpCode._cam2_legacycam_ready.execute = (arg0: ClientScriptState): void => {
    arg0.field_822[arg0.field_823++] = (field_5115.field_1691.method_1682() as { ready: () => unknown }).ready() ? 1 : 0;
};

// 783 obf: bootstrap.bfl._qtc._bbq
ClientScriptOpCode._cam_moveto.execute = (arg0: ClientScriptState) => {
    if (!field_5115.method_1744() || !(field_5115.field_1691.method_1682() as { ready: () => unknown }).ready()) {
        return true;
    }
    arg0.field_823 -= 4;
    const var1 = arg0.field_822[arg0.field_823];
    let var2 = arg0.field_822[arg0.field_823 + 1] << MapConstants.field_1587;
    const var3 = arg0.field_822[arg0.field_823 + 2];
    const var4 = arg0.field_822[arg0.field_823 + 3];
    const var5 = field_5115.field_1691.method_1702();
    const var6 = ((var1 >> 14) & 16383) * MapConstants.field_1586 + MapConstants.field_1586 / 2;
    const var7 = (var1 & 16383) * MapConstants.field_1586 + MapConstants.field_1586 / 2;
    const var8 = field_5115.field_1691.method_1703(var6, var7);
    if (var8 === -1) {
        arg0.field_823 += 4;
        return true;
    }
    var2 += var8;
    const var9 = field_5115.field_1691.method_1704();
    field_5115.field_1691.method_1679().method_742(field_5118);
    if (var9) {
        field_5115.field_1691.method_1705(false);
    }
    (
        field_5115.field_1691.method_1682() as {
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
    ).moveTo(var6, var7, var2, var3, var4, true, field_5118);
    if (var9) {
        field_5115.field_1691.method_1679().method_1681(field_5118);
        (
            field_5115.field_1691.method_1682() as {
                method_621: (
                    arg0: number,
                    arg1: number,
                    arg2: number,
                    arg3: number,
                    arg4: number,
                    arg5: boolean,
                    arg6: Float64Array<ArrayBuffer>
                ) => void;
            }
        ).method_621(field_5118[0], field_5118[2], field_5118[1], var3, CameraHelpers.field_1686, true, field_5118);
    }
};

// 783 obf: bootstrap.bfl._qtd._bbq
ClientScriptOpCode._cam_lookat.execute = (arg0: ClientScriptState) => {
    if (!field_5115.method_1744() || !(field_5115.field_1691.method_1682() as { ready: () => unknown }).ready()) {
        return true;
    }
    arg0.field_823 -= 4;
    const var1 = arg0.field_822[arg0.field_823];
    let var2 = arg0.field_822[arg0.field_823 + 1] << MapConstants.field_1587;
    const var3 = arg0.field_822[arg0.field_823 + 2];
    const var4 = arg0.field_822[arg0.field_823 + 3];
    const var5 = field_5115.field_1691.method_1702();
    const var6 = ((var1 >> 14) & 16383) * MapConstants.field_1586 + MapConstants.field_1586 / 2;
    const var7 = (var1 & 16383) * MapConstants.field_1586 + MapConstants.field_1586 / 2;
    const var8 = field_5115.field_1691.method_1703(var6, var7);
    if (var8 === -1) {
        arg0.field_823 += 4;
        return true;
    }
    var2 += var8;
    const var9 = field_5115.field_1691.method_1704();
    field_5115.field_1691.method_1679().method_1681(field_5118);
    if (var9) {
        field_5115.field_1691.method_1705(false);
    }
    (
        field_5115.field_1691.method_1682() as {
            method_621: (
                arg0: number,
                arg1: number,
                arg2: number,
                arg3: number,
                arg4: number,
                arg5: boolean,
                arg6: Float64Array<ArrayBuffer>
            ) => void;
        }
    ).method_621(var6, var7, var2, var3, var4, true, field_5118);
    if (var9) {
        field_5115.field_1691.method_1679().method_742(field_5118);
        (
            field_5115.field_1691.method_1682() as {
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
        ).moveTo(field_5118[0], field_5118[2], field_5118[1], var3, CameraHelpers.field_1686, true, field_5118);
    }
};

// 783 obf: bootstrap.bfl._qtq._bbq
ClientScriptOpCode._cam_followcoord.execute = (arg0: ClientScriptState) => {
    if (!field_5115.method_1744() || !(field_5115.field_1691.method_1682() as { ready: () => unknown }).ready()) {
        return true;
    }
    const var1 = arg0.field_822[--arg0.field_823];
    const var2 = ((var1 >> 14) & 16383) * MapConstants.field_1586 + MapConstants.field_1586 / 2;
    const var3 = (var1 & 16383) * MapConstants.field_1586 + MapConstants.field_1586 / 2;
    const var4 = field_5115.field_1691.method_1703(var2, var3);
    if (var4 === -1) {
        arg0.field_823++;
        return true;
    }
    const var5 = CameraHelpers.method_1677(var2, var3, var4, field_5115.sceneManager.method_1745());
    if (field_5116.getGraphicsDefaults().method_1678()) {
        field_5115.field_1691.method_1705(false);
    }
    (field_5115.field_1691.method_1682() as { method_1686: (arg0: unknown, arg1: unknown) => void }).method_1686(
        var5,
        field_5115.field_1693.method_1746()
    );
};

// 783 obf: bootstrap.bfl._rin._bbq
ClientScriptOpCode._movecoord.execute = (arg0: ClientScriptState): void => {
    arg0.field_823 -= 4;
    let var1 = arg0.field_822[arg0.field_823];
    const var2 = arg0.field_822[arg0.field_823 + 1];
    const var3 = arg0.field_822[arg0.field_823 + 2];
    const var4 = arg0.field_822[arg0.field_823 + 3];
    var1 += var2 << 14;
    var1 += var3 << 28;
    var1 += var4;
    arg0.field_822[arg0.field_823++] = var1;
};

// 783 obf: bootstrap.bfl._qtr._bbq
ClientScriptOpCode._cam_smoothreset.execute = (arg0?: ClientScriptState) => {
    if (field_5116.getGraphicsDefaults().method_1678()) {
        field_5115.field_1691.method_1706();
    } else {
        if (!field_5115.method_1744() || !(field_5115.field_1691.method_1682() as { ready: () => unknown }).ready()) {
            return true;
        }
        const var1 = field_5115.method_1744();
        if (var1 !== undefined) {
            (field_5115.field_1691.method_1682() as { method_1687: (arg0: unknown, arg1: unknown) => void }).method_1687(
                (var1 as typeof var1 & { method_1748: () => unknown }).method_1748(),
                field_5115.field_1693.method_1746()
            );
        }
    }
};

// 783 obf: bootstrap.bfl._qtt._bbq
ClientScriptOpCode._cam_removeroof.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_822[--arg0.field_823];
    field_5115.field_1691.method_1583(var1 !== -1);
};

// 783 obf: bootstrap.bfl._qsd._bbq
ClientScriptOpCode._spline_new.execute = (arg0: ClientScriptState): void => {
    arg0.field_823 -= 2;
    const var1 = arg0.field_822[arg0.field_823];
    const var2 = arg0.field_822[arg0.field_823 + 1];
    (
        field_5115.field_1691.method_1707() as (
            | { method_1708: (arg0: unknown, arg1: unknown) => void }
            | { method_1709: (arg0: number, arg1: number, arg2: Float64Array, arg3: Float64Array, arg4: number) => void }
            | { method_1710: (arg0: unknown) => unknown }
            | { method_1711: (arg0: number) => unknown; field_1692: number }
        ) & { method_1708: (arg0: number, arg1: number) => void }
    ).method_1708(var1, var2);
};

// 783 obf: bootstrap.bfl._qse._bbq
ClientScriptOpCode._spline_addpoint.execute = (arg0: ClientScriptState): void => {
    arg0.field_823 -= 7;
    const var1 = arg0.field_822[arg0.field_823];
    const var2 = arg0.field_822[arg0.field_823 + 1];
    const var3 = arg0.field_822[arg0.field_823 + 2];
    const var4 = arg0.field_822[arg0.field_823 + 3];
    const var5 = arg0.field_822[arg0.field_823 + 4];
    const var6 = arg0.field_822[arg0.field_823 + 5];
    const var7 = AngleConversion.method_1326(arg0.field_822[arg0.field_823 + 6]);
    field_5118[0] = ((var3 >> 14) & (16383 + 0.5)) * MapConstants.field_1586;
    field_5118[1] = var4 << MapConstants.field_1587;
    field_5118[2] = (var3 & (16383 + 0.5)) * MapConstants.field_1586;
    field_5119[0] = ((var5 >> 14) & (16383 + 0.5)) * MapConstants.field_1586;
    field_5119[1] = var6 << MapConstants.field_1587;
    field_5119[2] = (var5 & (16383 + 0.5)) * MapConstants.field_1586;
    (
        field_5115.field_1691.method_1707() as (
            | { method_1708: (arg0: unknown, arg1: unknown) => void }
            | { method_1709: (arg0: number, arg1: number, arg2: Float64Array, arg3: Float64Array, arg4: number) => void }
            | { method_1710: (arg0: unknown) => unknown }
            | { method_1711: (arg0: number) => unknown; field_1692: number }
        ) & {
            method_1709: (
                arg0: number,
                arg1: number,
                arg2: Float64Array<ArrayBuffer>,
                arg3: Float64Array<ArrayBuffer>,
                arg4: number
            ) => void;
        }
    ).method_1709(var1, var2, field_5118, field_5119, var7);
};

// 783 obf: bootstrap.bfl._rwf._bbq
ClientScriptOpCode._spline_length.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_822[--arg0.field_823];
    const var2 = (
        field_5115.field_1691.method_1707() as (
            | { method_1708: (arg0: unknown, arg1: unknown) => void }
            | { method_1709: (arg0: number, arg1: number, arg2: Float64Array, arg3: Float64Array, arg4: number) => void }
            | { method_1710: (arg0: unknown) => unknown }
            | { method_1711: (arg0: number) => unknown; field_1692: number }
        ) & { method_1710: (arg0: number) => number }
    ).method_1710(var1);
    arg0.field_822[arg0.field_823++] = var2;
};

// 783 obf: bootstrap.bfl._qte._bbq
ClientScriptOpCode._cam_movealong.execute = (arg0: ClientScriptState) => {
    if (!field_5115.method_1744() || !(field_5115.field_1691.method_1682() as { ready: () => unknown }).ready()) {
        return true;
    }
    arg0.field_823 -= 6;
    const var1 = field_5115.field_1691.method_1707();
    const var2 = arg0.field_822[arg0.field_823];
    let var3 = (var1 as typeof var1 & { method_1711: (arg0: number) => unknown }).method_1711(var2);
    if (var3 === undefined) {
        throw new Error('1756 ');
    }
    const var4 = arg0.field_822[arg0.field_823 + 1];
    var3 = (var3 as typeof var3 & { method_1689: (arg0: number, arg1: number) => unknown }).method_1689(var4, var4 + 1);
    const var5 = arg0.field_822[arg0.field_823 + 2];
    const var6 = arg0.field_822[arg0.field_823 + 3];
    const var7 = var5 / (var1 as typeof var1 & { field_1692: number }).field_1692;
    const var8 = var6 / (var1 as typeof var1 & { field_1692: number }).field_1692;
    const var9 = arg0.field_822[arg0.field_823 + 4];
    let var10 = (var1 as typeof var1 & { method_1711: (arg0: number) => unknown }).method_1711(var9);
    if (var10 === undefined) {
        throw new Error('1757 ');
    }
    const var11 = arg0.field_822[arg0.field_823 + 5];
    var10 = (var10 as typeof var10 & { method_1689: (arg0: number, arg1: number) => unknown }).method_1689(var11, var11 + 1);
    const var12 = var5 / (var1 as typeof var1 & { field_1692: number }).field_1692;
    const var13 = var6 / (var1 as typeof var1 & { field_1692: number }).field_1692;
    if (field_5116.getGraphicsDefaults().method_1678()) {
        field_5115.field_1691.method_1705(false);
    }
    (
        field_5115.field_1691.method_1682() as {
            method_1688: (arg0: unknown, arg1: number, arg2: number, arg3: unknown, arg4: number, arg5: number) => void;
        }
    ).method_1688(var3, var7, var8, var10, var12, var13);
};

// 783 obf: bootstrap.bfl._qtj._bbq
ClientScriptOpCode._cam_inc_x.execute = (arg0?: ClientScriptState) => {
    if (!field_5115.method_1744() || !(field_5115.field_1691.method_1682() as { ready: () => unknown }).ready()) {
        return true;
    }
    (field_5115.field_1691.method_1682() as { method_1690: () => void }).method_1690();
};

// 783 obf: bootstrap.bfl._qtl._bbq
ClientScriptOpCode._cam_dec_x.execute = (arg0?: ClientScriptState) => {
    if (!field_5115.method_1744() || !(field_5115.field_1691.method_1682() as { ready: () => unknown }).ready()) {
        return true;
    }
    (field_5115.field_1691.method_1682() as { method_1691: () => void }).method_1691();
};

// 783 obf: bootstrap.bfl._qtm._bbq
ClientScriptOpCode._cam_inc_y.execute = (arg0?: ClientScriptState) => {
    if (!field_5115.method_1744() || !(field_5115.field_1691.method_1682() as { ready: () => unknown }).ready()) {
        return true;
    }
    (field_5115.field_1691.method_1682() as { method_1692: () => void }).method_1692();
};

// 783 obf: bootstrap.bfl._qtn._bbq
ClientScriptOpCode._cam_dec_y.execute = (arg0?: ClientScriptState) => {
    if (!field_5115.method_1744() || !(field_5115.field_1691.method_1682() as { ready: () => unknown }).ready()) {
        return true;
    }
    (field_5115.field_1691.method_1682() as { method_1693: () => void }).method_1693();
};

// 783 obf: bootstrap.bfl._qze._bbq
ClientScriptOpCode._viewport_setfov.execute = (arg0: ClientScriptState): void => {
    arg0.field_823 -= 2;
    let var1 = arg0.field_822[arg0.field_823];
    let var2 = arg0.field_822[arg0.field_823 + 1];
    var1 = (CameraHelpers.field_1683 * 256) / var1;
    var2 = (CameraHelpers.field_1683 * 256) / var2;
    (field_5115.field_1691.method_1682() as { method_1694: (arg0: number, arg1: number) => void }).method_1694(var1, var2);
    field_5115.field_1691.method_1712().method_1694(var1, var2);
};

// 783 obf: bootstrap.bfl._qzf._bbq
ClientScriptOpCode._viewport_setzoom.execute = (arg0: ClientScriptState): void => {
    arg0.field_823 -= 2;
    (field_5115.field_1691.method_1682() as { method_1695: (arg0: number, arg1: number) => void }).method_1695(
        arg0.field_822[arg0.field_823],
        arg0.field_822[arg0.field_823 + 1]
    );
};

// 783 obf: bootstrap.bfl._qzg._bbq
ClientScriptOpCode._viewport_clampfov.execute = (arg0: ClientScriptState): void => {
    arg0.field_823 -= 4;
    let var1 = arg0.field_822[arg0.field_823];
    if (var1 <= 0) {
        var1 = 0;
    } else {
        var1 = (CameraHelpers.field_1683 * 256) / var1;
    }
    let var2 = arg0.field_822[arg0.field_823 + 1];
    if (var2 <= 0) {
        var2 = 0;
    } else {
        var2 = (CameraHelpers.field_1683 * 256) / var2;
    }
    let var3 = arg0.field_822[arg0.field_823 + 2];
    if (var3 <= 0) {
        var3 = 0;
    } else {
        var3 = (CameraHelpers.field_1684 * 256 * CameraHelpers.field_1682) / var3;
    }
    let var4 = arg0.field_822[arg0.field_823 + 3];
    if (var4 <= 0) {
        var4 = 0;
    } else {
        var4 = (CameraHelpers.field_1684 * 256 * CameraHelpers.field_1682) / var4;
    }
    (field_5115.field_1691.method_1682() as { method_1696: (arg0: number, arg1: number, arg2: number, arg3: number) => void }).method_1696(
        var1,
        var2,
        var3,
        var4
    );
    field_5115.field_1691.method_1712().method_1696(var1, var2, var3, var4);
};

// 783 obf: bootstrap.bfl._sbi._bbq
ClientScriptOpCode._viewport_geteffectivesize.execute = (arg0: ClientScriptState): void => {
    const var1 = field_5115.field_1694.method_1747();
    if (var1 !== undefined) {
        arg0.field_822[arg0.field_823++] = var1.getCurrentWidth();
        arg0.field_822[arg0.field_823++] = var1.getCurrentHeight();
    } else {
        arg0.field_822[arg0.field_823++] = -1;
        arg0.field_822[arg0.field_823++] = -1;
    }
};

// 783 obf: bootstrap.bfl._sbm._bbq
ClientScriptOpCode._viewport_getfov.execute = (arg0: ClientScriptState): void => {
    arg0.field_822[arg0.field_823++] = (field_5115.field_1691.method_1682() as { method_1697: () => number }).method_1697();
    arg0.field_822[arg0.field_823++] = (field_5115.field_1691.method_1682() as { method_1698: () => number }).method_1698();
};

// 783 obf: bootstrap.bfl._sbk._bbq
ClientScriptOpCode._viewport_getzoom.execute = (arg0: ClientScriptState): void => {
    arg0.field_822[arg0.field_823++] = (field_5115.field_1691.method_1682() as { method_1699: () => number }).method_1699();
    arg0.field_822[arg0.field_823++] = (field_5115.field_1691.method_1682() as { method_1700: () => number }).method_1700();
};

// 783 obf: bootstrap.bfl._rxl._bbq
ClientScriptOpCode._cam2_isenabled.execute = (arg0: ClientScriptState): void => {
    arg0.field_822[arg0.field_823++] = field_5115.field_1691.method_1679().method_1680() === CameraState.field_1658 ? 1 : 0;
};

// 783 obf: bootstrap.bfl._qvt._bbq
ClientScriptOpCode._cam2_enable.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_822[--arg0.field_823] === 1;
    field_5115.field_1691.method_1705(var1);
};

// 783 obf: bootstrap.bfl._qtv._bbq
ClientScriptOpCode._cam2_setlookatmode.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_822[--arg0.field_823];
    field_5115.field_1691.method_1712().method_1713(var1, false);
};

// 783 obf: bootstrap.bfl._qtx._bbq
ClientScriptOpCode._cam2_setpositionmode.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_822[--arg0.field_823];
    field_5115.field_1691.method_1712().method_1714(var1, false);
};

// 783 obf: bootstrap.bfl._qtz._bbq
ClientScriptOpCode._cam2_setlookatacceleration.execute = (arg0: ClientScriptState): void => {
    arg0.field_823 -= 2;
    let var1 = arg0.field_822[arg0.field_823];
    const var2 = arg0.field_822[arg0.field_823 + 1];
    if (var1 === -1) {
        var1 = CameraMovement.field_662;
    }
    field_5118[0] = var1;
    field_5118[1] = var1;
    field_5118[2] = var1;
    field_5115.field_1691.method_1712().method_1715(field_5118);
    field_5115.field_1691.method_1712().method_1716(var2 / field_5126);
};

// 783 obf: bootstrap.bfl._qua._bbq
ClientScriptOpCode._cam2_setpositionacceleration.execute = (arg0: ClientScriptState): void => {
    arg0.field_823 -= 2;
    let var1 = arg0.field_822[arg0.field_823];
    const var2 = arg0.field_822[arg0.field_823 + 1];
    if (var1 === -1) {
        var1 = CameraMovement.field_662;
    }
    field_5118[0] = var1;
    field_5118[1] = var1;
    field_5118[2] = var1;
    field_5115.field_1691.method_1712().method_1717(field_5118);
    field_5115.field_1691.method_1712().method_1718(var2 / field_5126);
};

// 783 obf: bootstrap.bfl._quc._bbq
ClientScriptOpCode._cam2_setlookatmaxspeed.execute = (arg0: ClientScriptState): void => {
    arg0.field_823 -= 2;
    const var1 = arg0.field_822[arg0.field_823];
    field_5118[0] = var1;
    field_5118[1] = var1;
    field_5118[2] = var1;
    field_5115.field_1691.method_1712().method_1719(field_5118);
};

// 783 obf: bootstrap.bfl._qud._bbq
ClientScriptOpCode._cam2_setpositionmaxspeed.execute = (arg0: ClientScriptState): void => {
    arg0.field_823 -= 2;
    const var1 = arg0.field_822[arg0.field_823];
    field_5118[0] = var1;
    field_5118[1] = var1;
    field_5118[2] = var1;
    field_5115.field_1691.method_1712().method_1720(field_5118);
};

// 783 obf: bootstrap.bfl._qui._bbq
ClientScriptOpCode._cam2_setlookatpoint_point.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_824[--arg0.field_825];
    if (field_5115.field_1691.method_1712().method_1721() === LookatMode.field_383) {
        field_5115.field_1691.method_1712().method_1722(var1);
    }
};

// 783 obf: bootstrap.bfl._quh._bbq
ClientScriptOpCode._cam2_setfieldofview.execute = (arg0: ClientScriptState): void => {
    arg0.field_823 -= 2;
    let var1 = 2 * arg0.field_822[arg0.field_823];
    let var2 = 2 * arg0.field_822[arg0.field_823 + 1];
    var1 = AngleConversion.method_1326(var1);
    var2 = AngleConversion.method_1326(var2);
    if (var1 < 0) {
        var1 += 2 * Math.PI;
    }
    if (var2 < 0) {
        var2 += 2 * Math.PI;
    }
    field_5115.field_1691.method_1712().method_1723(var2, var1);
};

// 783 obf: bootstrap.bfl._quk._bbq
ClientScriptOpCode._cam2_setpositionpoint_point.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_824[--arg0.field_825];
    if (field_5115.field_1691.method_1712().method_1724() === PositionMode.field_383) {
        field_5115.field_1691.method_1712().method_1725(var1);
    }
};

// 783 obf: bootstrap.bfl._quv._bbq
ClientScriptOpCode._cam2_setlookatspline_spline.execute = (arg0?: ClientScriptState): void => {
    if (field_5115.field_1691.method_1712().method_1721() === LookatMode.field_385) {
    }
};

// 783 obf: bootstrap.bfl._quu._bbq
ClientScriptOpCode._cam2_setpositionspline_spline.execute = (arg0?: ClientScriptState): void => {
    if (field_5115.field_1691.method_1712().method_1724() === PositionMode.field_385) {
    }
};

// 783 obf: bootstrap.bfl._rxf._bbq
ClientScriptOpCode._cam2_getpositionentity_lookatangleoffsets.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_822[--arg0.field_823];
    if (field_5115.field_1691.method_1712().method_1721() === LookatMode.field_384 && field_5115.field_1691.method_1712().method_1724() === PositionMode.field_384) {
        const var2 = field_5118;
        field_5115.field_1691.method_1712().method_1726(var2);
        const var3 = (vec3.set as ((arg0: typeof var2, arg1: typeof field_5119) => unknown[]) & typeof vec3.set)(var2, field_5119);
        (var3[1] as number) += var1;
        const var4 = field_5120;
        field_5115.field_1691.method_1712().method_1681(var4);
        const var5 = field_5121;
        (vec3.method_597 as ((arg0: typeof var4, arg1: typeof var3, arg2: typeof var5) => number[]) & typeof vec3.method_597)(
            var4,
            var3,
            var5
        );
        (vec3.normalize as ((arg0: typeof var5) => number[]) & typeof vec3.normalize)(var5);
        field_5115.field_1691.method_1712().method_1727(field_5119);
        const var6 = (vec3.length as ((arg0: typeof field_5119) => unknown) & typeof vec3.length)(field_5119);
        const var7 = (
            IntersectionTests.method_1674 as ((
                arg0: typeof var4,
                arg1: typeof var5,
                arg2: typeof var2,
                arg3: typeof var6
            ) => Float32Array<ArrayBufferLike>[] | undefined) &
                typeof IntersectionTests.method_1674
        )(var4, var5, var2, var6);
        let var8: ReturnType<NonNullable<typeof vec3.set>> | undefined = undefined;
        if (var7 === undefined) {
            throw new Error('1758 ');
        } else if ((var7 as typeof var7 & { field_1676: unknown }).field_1676 === undefined) {
            var8 = (vec3.set as ((arg0: unknown[], arg1: typeof field_5121) => unknown[]) & typeof vec3.set)(
                (var7 as typeof var7 & { field_1675: unknown[] }).field_1675,
                field_5121
            );
        } else if (vec3.length((vec3.method_597 as ((arg0: typeof var4, arg1: number[], arg2: typeof field_5121) => number[]) & typeof vec3.method_597)(var4, (var7 as typeof var7 & { field_1675: number[] }).field_1675, field_5121)) < vec3.length((vec3.method_597 as ((arg0: typeof var4, arg1: number[], arg2: typeof field_5121) => number[]) & typeof vec3.method_597)(var4, (var7 as typeof var7 & { field_1676: number[] }).field_1676, field_5121))) {
            var8 = (vec3.set as ((arg0: unknown[], arg1: typeof field_5121) => unknown[]) & typeof vec3.set)(
                (var7 as typeof var7 & { field_1676: unknown[] }).field_1676,
                field_5121
            );
        } else {
            var8 = (vec3.set as ((arg0: unknown[], arg1: typeof field_5121) => unknown[]) & typeof vec3.set)(
                (var7 as typeof var7 & { field_1675: unknown[] }).field_1675,
                field_5121
            );
        }

        const var9 = Math.atan2(var2[0] - (var8[0] as number), var2[2] - (var8[2] as number));
        arg0.field_822[arg0.field_823++] = 0;
        arg0.field_822[arg0.field_823++] = AngleConversion.method_1328(-var9);
    } else {
        throw new Error('1759 ');
    }
};

// 783 obf: bootstrap.bfl._rxg._bbq
ClientScriptOpCode._cam2_getpositionentity_lookatangle.execute = (arg0: ClientScriptState): void => {
    if (field_5115.field_1691.method_1712().method_1721() === LookatMode.field_384 && field_5115.field_1691.method_1712().method_1724() === PositionMode.field_384) {
        const var1 = field_5118;
        field_5115.field_1691.method_1712().method_1726(var1);
        const var2 = field_5119;
        field_5115.field_1691.method_1712().method_1728(field_5119);
        (vec3.method_597 as ((arg0: typeof var1, arg1: typeof var2, arg2: typeof field_5120) => number[]) & typeof vec3.method_597)(
            var1,
            var2,
            field_5120
        );
        const var3 = Math.atan2(field_5120[0], field_5120[2]);
        arg0.field_822[arg0.field_823++] = AngleConversion.method_1328(-var3);
    } else {
        throw new Error('1760 ');
    }
};

// 783 obf: bootstrap.bfl._rxh._bbq
ClientScriptOpCode._cam2_getpositionentity_lookatdistance.execute = (arg0: ClientScriptState): void => {
    if (field_5115.field_1691.method_1712().method_1721() === LookatMode.field_384 && field_5115.field_1691.method_1712().method_1724() === PositionMode.field_384) {
        const var1 = field_5118;
        field_5115.field_1691.method_1712().method_1726(field_5118);
        const var2 = field_5119;
        field_5115.field_1691.method_1712().method_1728(field_5119);
        (vec3.method_597 as ((arg0: typeof var1, arg1: typeof var2, arg2: typeof field_5120) => number[]) & typeof vec3.method_597)(
            var1,
            var2,
            field_5120
        );
        arg0.field_822[arg0.field_823++] = (vec3.length as ((arg0: typeof field_5120) => number) & typeof vec3.length)(field_5120);
    } else {
        throw new Error('1761 ');
    }
};

// 783 obf: bootstrap.bfl._rxc._bbq
ClientScriptOpCode._cam2_getpositionentity_angleoffsets.execute = (arg0: ClientScriptState): void => {
    if (field_5115.field_1691.method_1712().method_1724() === PositionMode.field_384) {
        field_5115.field_1691.method_1712().method_1685(field_5122);
        quat4.method_594(field_5122, field_5125, field_5118);
        const var1 = Math.PI / 2 - Math.acos(field_5118[1]);
        const var2 = Math.atan2(field_5118[0], field_5118[2]);
        const var3 = AngleConversion.method_1328(var1);
        const var4 = AngleConversion.method_1328(var2);
        arg0.field_822[arg0.field_823++] = var3;
        arg0.field_822[arg0.field_823++] = var4;
    } else {
        throw new Error('1762 ');
    }
};

// 783 obf: bootstrap.bfl._qup._bbq
ClientScriptOpCode.field_727.execute = (arg0: ClientScriptState): void => {
    if (field_5115.field_1691.method_1712().method_1724() !== PositionMode.field_384) {
        throw new Error('1763 ');
    }
    const var1 = field_5115.method_1744();
    if (var1 !== undefined) {
        method_4432(arg0, (var1 as typeof var1 & { method_1748: () => unknown }).method_1748());
    } else {
        throw new Error('1764 ');
    }
};

// 783 obf: bootstrap.bfl._qur._bbq
ClientScriptOpCode._cam2_setpositionentity_npc.execute = (
    arg0: ClientScriptState & {
        // 783 obf: bootstrap._sn
        field_1695: unknown;
    }
): void => {
    if (field_5115.field_1691.method_1712().method_1724() !== PositionMode.field_384) {
        throw new Error('1765 ');
    }
    method_4432(arg0, arg0.field_1695);
};

// 783 obf: bootstrap.qb.j
method_4432 = (arg0: ClientScriptState, arg1: unknown): void => {
    arg0.field_823 -= 7;
    const var1 = arg0.field_822[arg0.field_823];
    const var2 = arg0.field_822[arg0.field_823 + 1];
    const var3 = arg0.field_822[arg0.field_823 + 2];
    const var4 = arg0.field_822[arg0.field_823 + 3];
    const var5 = arg0.field_822[arg0.field_823 + 4];
    const var6 = arg0.field_822[arg0.field_823 + 5] === 1;
    const var7 = arg0.field_822[arg0.field_823 + 6];
    field_5115.field_1691.method_1712().method_1729(arg1, var1, var2, var3, var4, var5, var6, var7);
};

// 783 obf: bootstrap.bfl._qum._bbq
ClientScriptOpCode.field_726.execute = (arg0: ClientScriptState): void => {
    if (field_5115.field_1691.method_1712().method_1724() !== PositionMode.field_384) {
        throw new Error('1766 ');
    }
    const var1 = field_5115.method_1744();
    if (var1 !== undefined) {
        method_4433(arg0, (var1 as typeof var1 & { method_1748: () => unknown }).method_1748());
    } else {
        throw new Error('1767 ');
    }
};

// 783 obf: bootstrap.bfl._quo._bbq
ClientScriptOpCode._cam2_setlookatentity_npc.execute = (
    arg0: ClientScriptState & {
        // 783 obf: bootstrap._sn
        field_1695: unknown;
    }
): void => {
    if (field_5115.field_1691.method_1712().method_1724() !== PositionMode.field_384) {
        throw new Error('1768 ');
    }
    method_4433(arg0, arg0.field_1695);
};

// 783 obf: bootstrap.qb.o
method_4433 = (arg0: ClientScriptState, arg1: unknown): void => {
    arg0.field_823 -= 4;
    const var1 = arg0.field_822[arg0.field_823];
    const var2 = arg0.field_822[arg0.field_823 + 1];
    const var3 = arg0.field_822[arg0.field_823 + 2];
    const var4 = arg0.field_822[arg0.field_823 + 3] === 1;
    field_5115.field_1691.method_1712().method_1730(arg1, var1, var2, var3, var4);
};

// 783 obf: bootstrap.bfl._qvj._bbq
ClientScriptOpCode._cam2_setlinearmovementmode.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_822[--arg0.field_823];
    if (CameraMovement.method_633(var1)) {
        field_5115.field_1691.method_1712().method_1731(var1);
    }
};

// 783 obf: bootstrap.bfl._qvn._bbq
ClientScriptOpCode._cam2_setlookatangularinterpolation.execute = (arg0: ClientScriptState): void => {
    field_5115.field_1691.method_1712().method_1716(arg0.field_822[--arg0.field_823] / 1e3);
};

// 783 obf: bootstrap.bfl._qvp._bbq
ClientScriptOpCode._cam2_setpositionangularinterpolation.execute = (arg0: ClientScriptState): void => {
    field_5115.field_1691.method_1712().method_1718(arg0.field_822[--arg0.field_823] / 1e3);
};

// 783 obf: bootstrap.bfl._qvl._bbq
ClientScriptOpCode._cam2_setspringproperties.execute = (arg0: ClientScriptState): void => {
    arg0.field_823 -= 4;
    const var1 = arg0.field_822[arg0.field_823];
    const var2 = arg0.field_822[arg0.field_823 + 1];
    const var3 = arg0.field_822[arg0.field_823 + 2];
    const var4 = arg0.field_822[arg0.field_823 + 3] / 1e3;
    field_5115.field_1691.method_1712().method_1732([var1, var2, var3], var4);
};

// 783 obf: bootstrap.bfl._qvq._bbq
ClientScriptOpCode._cam2_setlookatspringproperties.execute = (arg0: ClientScriptState): void => {
    arg0.field_823 -= 4;
    const var1 = arg0.field_822[arg0.field_823];
    const var2 = arg0.field_822[arg0.field_823 + 1];
    const var3 = arg0.field_822[arg0.field_823 + 2];
    const var4 = arg0.field_822[arg0.field_823 + 3] / 1e3;
    field_5115.field_1691.method_1712().method_1733([var1, var2, var3], var4);
};

// 783 obf: bootstrap.bfl._qvs._bbq
ClientScriptOpCode._cam2_setpositionspringproperties.execute = (arg0: ClientScriptState): void => {
    arg0.field_823 -= 4;
    const var1 = arg0.field_822[arg0.field_823];
    const var2 = arg0.field_822[arg0.field_823 + 1];
    const var3 = arg0.field_822[arg0.field_823 + 2];
    const var4 = arg0.field_822[arg0.field_823 + 3] / 1e3;
    field_5115.field_1691.method_1712().method_1734([var1, var2, var3], var4);
};

// 783 obf: bootstrap.bfl._quz._bbq
ClientScriptOpCode._cam2_setlookatacceleration_axis.execute = (arg0: ClientScriptState): void => {
    arg0.field_823 -= 4;
    const var1 = arg0.field_822[arg0.field_823];
    const var2 = arg0.field_822[arg0.field_823 + 1];
    const var3 = arg0.field_822[arg0.field_823 + 2];
    const var4 = arg0.field_822[arg0.field_823 + 3];
    const var5 = [
        var1 === -1 ? CameraMovement.field_662 : var1,
        var2 === -1 ? CameraMovement.field_662 : var2,
        var3 === -1 ? CameraMovement.field_662 : var3
    ];
    field_5115.field_1691.method_1712().method_1715(var5);
    field_5115.field_1691.method_1712().method_1716(var4 / 1e3);
};

// 783 obf: bootstrap.bfl._qva._bbq
ClientScriptOpCode._cam2_setpositionacceleration_axis.execute = (arg0: ClientScriptState): void => {
    arg0.field_823 -= 4;
    const var1 = arg0.field_822[arg0.field_823];
    const var2 = arg0.field_822[arg0.field_823 + 1];
    const var3 = arg0.field_822[arg0.field_823 + 2];
    const var4 = arg0.field_822[arg0.field_823 + 3];
    const var5 = [
        var1 === -1 ? CameraMovement.field_662 : var1,
        var2 === -1 ? CameraMovement.field_662 : var2,
        var3 === -1 ? CameraMovement.field_662 : var3
    ];
    field_5115.field_1691.method_1712().method_1717(var5);
    field_5115.field_1691.method_1712().method_1718(var4 / 1e3);
};

// 783 obf: bootstrap.bfl._qvc._bbq
ClientScriptOpCode._cam2_setlookatmaxspeed_axis.execute = (arg0: ClientScriptState): void => {
    arg0.field_823 -= 4;
    const var1 = arg0.field_822[arg0.field_823];
    const var2 = arg0.field_822[arg0.field_823 + 1];
    const var3 = arg0.field_822[arg0.field_823 + 2];
    field_5115.field_1691.method_1712().method_1719([var1, var2, var3]);
};

// 783 obf: bootstrap.bfl._qve._bbq
ClientScriptOpCode._cam2_setpositionmaxspeed_axis.execute = (arg0: ClientScriptState): void => {
    arg0.field_823 -= 4;
    const var1 = arg0.field_822[arg0.field_823];
    const var2 = arg0.field_822[arg0.field_823 + 1];
    const var3 = arg0.field_822[arg0.field_823 + 2];
    field_5115.field_1691.method_1712().method_1720([var1, var2, var3]);
};

// 783 obf: bootstrap.bfl._rwy._bbq
ClientScriptOpCode._cam2_getcontrolmode.execute = (arg0: ClientScriptState): void => {
    arg0.field_822[arg0.field_823++] = field_5115.field_1691.method_1712().method_1735() ? 1 : 0;
};

// 783 obf: bootstrap.bfl._rwz._bbq
ClientScriptOpCode._cam2_getlookatmode.execute = (arg0: ClientScriptState): void => {
    arg0.field_822[arg0.field_823++] = field_5115.field_1691.method_1712().method_1721();
};

// 783 obf: bootstrap.bfl._rxa._bbq
ClientScriptOpCode._cam2_getpositionmode.execute = (arg0: ClientScriptState): void => {
    arg0.field_822[arg0.field_823++] = field_5115.field_1691.method_1712().method_1724();
};

// 783 obf: bootstrap.bfl._qvf._bbq
ClientScriptOpCode._cam2_setcollisionmode.execute = (arg0: ClientScriptState): void => {
    arg0.field_823 -= 2;
    const var1 = arg0.field_822[arg0.field_823] == 1;
    const var2 = arg0.field_822[arg0.field_823 + 1] == 1;
    field_5115.field_1691.method_1712().method_1736(var1, var2);
};

// 783 obf: bootstrap.bfl._qut._bbq
ClientScriptOpCode._cam2_setfieldofviewscreen.execute = (arg0: ClientScriptState): void => {
    arg0.field_823 -= 3;
    const var1 = arg0.field_822[arg0.field_823];
    const var2 = arg0.field_822[arg0.field_823 + 1];
    const var3 = arg0.field_822[arg0.field_823 + 2];
    const var4 = 4 * Math.atan(var1 / 2 / var3);
    const var5 = 4 * Math.atan(var2 / 2 / var3);
    field_5115.field_1691.method_1712().method_1723(var5, var4);
};

// 783 obf: bootstrap.bfl._qvi._bbq
ClientScriptOpCode._cam2_settraildistance.execute = (arg0: ClientScriptState): void => {
    arg0.field_823 -= 2;
    const var1 = arg0.field_822[arg0.field_823];
    const var2 = arg0.field_822[arg0.field_823 + 1] / 1e3;
    field_5115.field_1691.method_1712().method_1737(var1, var2);
};

// 783 obf: bootstrap.bfl._quf._bbq
ClientScriptOpCode._cam2_setdepthplanes.execute = (arg0: ClientScriptState): void => {
    arg0.field_823 -= 2;
    const var1 = arg0.field_822[arg0.field_823];
    field_5115.field_1691.method_1712().method_747(var1);
};

// 783 obf: bootstrap.bfl._qvv._bbq
ClientScriptOpCode._cam2_setsnapdistances.execute = (arg0: ClientScriptState): void => {
    arg0.field_823 -= 3;
    field_5115.field_1691
        .method_1712()
        .method_1738(arg0.field_822[arg0.field_823], arg0.field_822[arg0.field_823 + 1], arg0.field_822[arg0.field_823 + 2]);
};

// 783 obf: bootstrap.bfl._qvx._bbq
ClientScriptOpCode._cam2_resetsnapdistances.execute = (arg0?: ClientScriptState): void => {
    field_5115.field_1691.method_1712().method_1739();
};

// 783 obf: bootstrap.bfl._rxd._bbq
ClientScriptOpCode.field_803.execute = (arg0: ClientScriptState): void => {
    arg0.field_823 -= 3;
    const var1 = field_5115.field_1691.method_1712();
    const var2 = arg0.field_822[arg0.field_823];
    let var3 = arg0.field_822[arg0.field_823 + 1];
    const var4 = arg0.field_822[arg0.field_823 + 2];
    if (var2 === ShakeMode.field_1510 || var2 === ShakeMode.field_1511 || var2 === ShakeMode.field_1512) {
        var3 = AngleConversion.method_1326(var3);
        if (var3 < 0) {
            var3 += 2 * Math.PI;
        }
    }
    const var5 = var1.method_1740();
    const var6 = Shake({
        field_1515: var5,
        field_559: var2,
        field_1516: var3,
        field_1517: var4
    });
    (var1 as typeof var1 & { method_1741: (arg0: unknown) => void }).method_1741(var6);
    arg0.field_822[arg0.field_823++] = var5;
};

// 783 obf: bootstrap.bfl._rxj._bbq
ClientScriptOpCode._cam2_addeffect_ztilt.execute = (arg0: ClientScriptState): void => {
    arg0.field_823--;
    const var1 = field_5115.field_1691.method_1712();
    const var2 = AngleConversion.method_1326(arg0.field_822[arg0.field_823]);
    const var3 = var1.method_1740();
    const var4 = class_41({
        field_1515: var3,
        field_1674: var2
    });
    (var1 as typeof var1 & { method_1741: (arg0: unknown) => void }).method_1741(var4);
    arg0.field_822[arg0.field_823++] = var3;
};

// 783 obf: bootstrap.bfl._qvg._bbq
ClientScriptOpCode._cam2_updateeffect_ztilt.execute = (arg0: ClientScriptState): void => {
    arg0.field_823 -= 2;
    const var1 = field_5115.field_1691.method_1712();
    const var2 = arg0.field_822[arg0.field_823];
    const var3 = AngleConversion.method_1326(arg0.field_822[arg0.field_823 + 1]);
    const var4 = var1.method_642(var2);
    if (var4 === undefined) {
        throw new Error('1769 ');
    }
    if ((var4 as typeof var4 & { method_1495: () => number }).method_1495() !== class_25.field_1506) {
        throw new Error('1770 ');
    }
    (var4 as typeof var4 & { method_1673: (arg0: number) => void }).method_1673(var3);
};

// 783 obf: bootstrap.bfl._quw._bbq
ClientScriptOpCode._cam2_removeeffect.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_822[--arg0.field_823];
    field_5115.field_1691.method_1712().method_1742(var1);
};

// 783 obf: bootstrap.bfl._quy._bbq
ClientScriptOpCode._cam2_removealleffects.execute = (arg0?: ClientScriptState): void => {
    field_5115.field_1691.method_1712().method_1743();
};
