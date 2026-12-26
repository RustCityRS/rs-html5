import { BrowserRuntime } from '../../../../core/platform/BrowserRuntime';
import type { GraphNode } from '../../../../graphics/runetek7/scenegraph/GraphNode';
import type { ViewTransforms } from '../../../../graphics/view/ViewTransforms';

import type { DrawableQueueManager } from '../../../../graphics/runetek7/renderer/DrawableQueueManager';
import { MapConstants } from '../../../../constants/MapConstants';
import { mat4 } from '../../../../glMatrix/mat4';
import { EffectList } from '../../../../graphics/runetek7/effects/EffectList';
import { EffectType } from '../../../../graphics/runetek7/effects/EffectType';
import { ShaderElement } from '../../../../graphics/runetek7/materials/shaders/ShaderElement';
import { ShaderManager } from '../../../../graphics/runetek7/materials/shaders/ShaderManager';
import { ShaderType } from '../../../../graphics/runetek7/materials/shaders/ShaderType';
import { TextureUnits } from '../../../../graphics/runetek7/materials/textures/TextureUnits';
import { DrawCommand } from '../../../../graphics/runetek7/renderer/DrawCommand';
import { DrawCommandPool } from '../../../../graphics/runetek7/renderer/DrawCommandPool';
import { DrawCommandType } from '../../../../graphics/runetek7/renderer/DrawCommandType';
import { DrawableSortFlags } from '../../../../graphics/runetek7/renderer/DrawableSortFlags';
import { AABB } from '../../../../math/primitives/AABB';
import { Entity } from '../Entity';
import { EntityType } from '../EntityType';

// 831 obf: bootstrap.xr.b
type TerrainImpostorBInstance = TerrainImpostorBInstanceImpl;

// 831 obf: bootstrap.xr.c
const field_6324 = mat4.method_168();
// 831 obf: bootstrap.xr
export class TerrainImpostor {
    // 831 obf: bootstrap.xr._bh
    field_936:
        | {
              gl: WebGLRenderingContext;
              setBlendState: (arg0: boolean) => void;
              bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;
              field_1348: number;
              method_841: () => void;
              method_842: (arg0: number) => void;
              method_484: () => void;
          }
        | undefined;
    // 831 obf: bootstrap.xr._cux
    squareX: number | undefined;
    // 831 obf: bootstrap.xr._cuy
    squareZ: number | undefined;
    // 831 obf: bootstrap.xr.texture
    texture: { method_442: () => unknown } | undefined;
    // 831 obf: bootstrap.xr._cut
    world:
        | {
              method_2429: () => {
                  method_3216: (
                      arg0:
                          | {
                                gl: unknown;
                                setBlendState: unknown;
                                bindTexture: unknown;
                                field_1348: unknown;
                                method_841: unknown;
                                method_842: unknown;
                                method_484: unknown;
                            }
                          | undefined
                  ) => { texture: unknown; field_3650: number; field_3651: number };
              };
          }
        | undefined;
    // 831 obf: bootstrap.xr._cva
    field_3818: WebGLBuffer | null | undefined;
    // 831 obf: bootstrap.xr._cvb
    field_3819: number;
    // 831 obf: bootstrap.on._fxa
    method_181!: typeof Entity.prototype.method_181;
    // 831 obf: bootstrap.on._fwc
    field_1020!: number;
    // 831 obf: bootstrap.on._jm
    method_1673!: typeof Entity.prototype.method_1673;
    // 831 obf: bootstrap.on._jc
    method_1657!: typeof Entity.prototype.method_1657;
    // 831 obf: bootstrap.on._fzj
    method_1672!: typeof Entity.prototype.method_1672;
    // 831 obf: bootstrap.on._fwu
    method_1290!: () => GraphNode;
    // 831 obf: bootstrap.on._fww
    method_645!: typeof Entity.prototype.method_645;
    // 831 obf: bootstrap.on._fwy
    method_1636!: typeof Entity.prototype.method_1636;
    // 831 obf: bootstrap.on._fxc
    method_1637!: typeof Entity.prototype.method_1637;
    // 831 obf: bootstrap.on._fxd
    method_1638!: typeof Entity.prototype.method_1638;
    // 831 obf: bootstrap.on._fxf
    method_1639!: typeof Entity.prototype.method_1639;
    // 831 obf: bootstrap.on._fxg
    method_1640!: typeof Entity.prototype.method_1640;
    // 831 obf: bootstrap.on._fxh
    method_1641!: typeof Entity.prototype.method_1641;
    // 831 obf: bootstrap.on._fxi
    method_1642!: typeof Entity.prototype.method_1642;
    // 831 obf: bootstrap.on._fxk
    method_1643!: typeof Entity.prototype.method_1643;
    // 831 obf: bootstrap.on._fxm
    method_1644!: typeof Entity.prototype.method_1644;
    // 831 obf: bootstrap.on._fxo
    method_1645!: typeof Entity.prototype.method_1645;
    // 831 obf: bootstrap.on._fxp
    method_1646!: typeof Entity.prototype.method_1646;
    // 831 obf: bootstrap.on._fxr
    method_1647!: typeof Entity.prototype.method_1647;
    // 831 obf: bootstrap.on._fxt
    method_1648!: typeof Entity.prototype.method_1648;
    // 831 obf: bootstrap.on._fxu
    method_1024!: typeof Entity.prototype.method_1024;
    // 831 obf: bootstrap.on._fxv
    method_1649!: typeof Entity.prototype.method_1649;
    // 831 obf: bootstrap.on._fxx
    method_1635!: typeof Entity.prototype.method_1635;
    // 831 obf: bootstrap.on._fxy
    method_1650!: typeof Entity.prototype.method_1650;
    // 831 obf: bootstrap.on._fxz
    method_1651!: typeof Entity.prototype.method_1651;
    // 831 obf: bootstrap.on._fya
    method_1652!: typeof Entity.prototype.method_1652;
    // 831 obf: bootstrap.on._fyb
    method_1653!: typeof Entity.prototype.method_1653;
    // 831 obf: bootstrap.on._fyd
    method_1654!: typeof Entity.prototype.method_1654;
    // 831 obf: bootstrap.on._bdx
    method_942!: typeof Entity.prototype.method_942;
    // 831 obf: bootstrap.on.getWorldPosition
    getWorldPosition!: typeof Entity.prototype.getWorldPosition;
    // 831 obf: bootstrap.on._fyf
    method_1655!: typeof Entity.prototype.method_1655;
    // 831 obf: bootstrap.on._fyh
    method_1656!: typeof Entity.prototype.method_1656;
    // 831 obf: bootstrap.on._fyi
    method_1658!: typeof Entity.prototype.method_1658;
    // 831 obf: bootstrap.on._fyl
    method_1659!: typeof Entity.prototype.method_1659;
    // 831 obf: bootstrap.on._fym
    method_1660!: typeof Entity.prototype.method_1660;
    // 831 obf: bootstrap.on._fyo
    method_1661!: typeof Entity.prototype.method_1661;
    // 831 obf: bootstrap.on._fyq
    method_1662!: typeof Entity.prototype.method_1662;
    // 831 obf: bootstrap.on._fys
    method_1663!: typeof Entity.prototype.method_1663;
    // 831 obf: bootstrap.on._fyu
    method_1664!: typeof Entity.prototype.method_1664;
    // 831 obf: bootstrap.on._fyw
    method_1665!: typeof Entity.prototype.method_1665;
    // 831 obf: bootstrap.on._fyy
    method_1666!: typeof Entity.prototype.method_1666;
    // 831 obf: bootstrap.on._fza
    method_1667!: typeof Entity.prototype.method_1667;
    // 831 obf: bootstrap.on._fzd
    method_1668!: typeof Entity.prototype.method_1668;
    // 831 obf: bootstrap.on._fze
    method_1669!: typeof Entity.prototype.method_1669;
    // 831 obf: bootstrap.on._fzf
    method_1670!: typeof Entity.prototype.method_1670;
    // 831 obf: bootstrap.on._fzh
    method_1671!: typeof Entity.prototype.method_1671;
    // 831 obf: bootstrap.on._fzl
    method_1674!: typeof Entity.prototype.method_1674;
    // 831 obf: bootstrap.on._fzn
    method_1675!: typeof Entity.prototype.method_1675;
    // 831 obf: bootstrap.on._fzq
    method_1676!: typeof Entity.prototype.method_1676;
    // 831 obf: bootstrap.on._fzs
    method_1677!: typeof Entity.prototype.method_1677;
    // 831 obf: bootstrap.on.node
    node!: {
        method_1024: () => { getHeight: () => number };
        method_1649: (arg0: Float32Array<ArrayBufferLike>) => void;
        method_375: (arg0: unknown) => void;
        method_1678: () => Float32Array<ArrayBufferLike>;
    } | null;
    // 831 obf: bootstrap.on.parent
    parent!: { method_1648: unknown } | null;
    // 831 obf: bootstrap.on._fwd
    field_2156!: number;
    // 831 obf: bootstrap.on._fwe
    field_2157: { field_2158: unknown; field_2159: unknown }[] | undefined;
    // 831 obf: bootstrap.on.level
    level!: number;
    // 831 obf: bootstrap.on._fve
    field_2160: unknown;
    // 831 obf: bootstrap.on._fwg
    field_2161!: number;
    // 831 obf: bootstrap.on._fwi
    field_2162!: number;
    // 831 obf: bootstrap.on._fwj
    field_2163!: boolean;
    // 831 obf: bootstrap.on._fwk
    field_2164: unknown;
    // 831 obf: bootstrap.on._fwl
    field_2165!: boolean;
    // 831 obf: bootstrap.on._fwn
    field_2166!: number;
    // 831 obf: bootstrap.on._fyk
    field_2167: unknown;
    // 831 obf: bootstrap.on._fwp
    field_2168!: boolean;
    // 831 obf: bootstrap.on._fwq
    field_2169!: boolean;
    // 831 obf: bootstrap.on._fws
    field_2170!: boolean;

    // 831 obf: bootstrap.xr.<init>
    constructor(
        arg0: typeof TerrainImpostor.prototype.field_936,
        arg1: GraphNode,
        arg2: unknown,
        arg3: typeof TerrainImpostor.prototype.world,
        arg4: number,
        arg5: number
    ) {
        if (arg0 === undefined || arg1 === undefined || arg2 === undefined || arg3 === undefined || arg4 === undefined || arg5 === undefined) {
            throw new Error('64 ');
        }
        this.field_936 = undefined;
        this.squareX = undefined;
        this.squareZ = undefined;
        this.texture = undefined;
        this.world = undefined;
        this.field_3818 = undefined;
        this.field_3819 = 16;
        (
            BrowserRuntime.method_36 as (
                arg0: TerrainImpostor,
                arg1_2: typeof Entity,
                arg2_2: typeof arg1,
                arg3_2: typeof arg2,
                arg4: typeof arg3,
                arg5: number,
                arg6: number
            ) => void
        )(this, Entity, arg1, arg2, arg3, EntityType.field_2091, -1);
        this.field_936 = arg0;
        this.world = arg3;
        this.squareX = arg4;
        this.squareZ = arg5;
        this.method_1649(AABB(new Float32Array([0, -5, 0]), new Float32Array([MapConstants.field_924, 5, MapConstants.field_924])));
    }

    // 831 obf: bootstrap.xr._je
    method_420(): void {
        if (this.field_3818 !== undefined) {
            this.field_936!.gl.deleteBuffer(this.field_3818);
            this.field_3818 = undefined;
        }
    }

    // 831 obf: bootstrap.xr._ja
    method_1369(arg0?: unknown, arg1?: unknown, arg2?: unknown, arg3?: unknown, arg4?: unknown): void {
        if (this.field_3818 === undefined) {
            this.method_3445();
        }
        const var1 = this.field_3818 !== undefined;
        this.method_1660(var1);
        this.method_1662(var1);
        this.method_1656(DrawableSortFlags.field_1831);
    }

    // 831 obf: bootstrap.xr._cvd
    method_3445(): undefined {
        const var1 = this.world!.method_2429().method_3216(this.field_936);
        if (var1 === undefined || var1 === null) {
            return;
        }
        this.texture = var1.texture as { method_442: () => unknown } | undefined;
        let var2: ArrayBuffer | undefined = new ArrayBuffer(this.field_3819 * 6);
        let var3: Uint16Array<ArrayBuffer> | undefined = new Uint16Array(var2);
        let var4: Float32Array<ArrayBuffer> | undefined = new Float32Array(var2);
        let var5 = 0;
        const var6 = this.squareX! * var1.field_3650;
        const var7 = this.squareZ! * var1.field_3651;
        const var8 = var6 + var1.field_3650;
        const var9 = var7 + var1.field_3651;
        const var10 = 0;
        const var11 = 0;
        const var12 = MapConstants.field_924;
        const var13 = MapConstants.field_924;
        const var14 = -1;
        var4[var5++] = var10;
        var4[var5++] = var14;
        var4[var5++] = var11;
        var3[var5 * 2] = var6;
        var3[var5 * 2 + 1] = var7;
        var5++;
        var4[var5++] = var12;
        var4[var5++] = var14;
        var4[var5++] = var13;
        var3[var5 * 2] = var8;
        var3[var5 * 2 + 1] = var9;
        var5++;
        var4[var5++] = var10;
        var4[var5++] = var14;
        var4[var5++] = var13;
        var3[var5 * 2] = var6;
        var3[var5 * 2 + 1] = var9;
        var5++;
        var4[var5++] = var10;
        var4[var5++] = var14;
        var4[var5++] = var11;
        var3[var5 * 2] = var6;
        var3[var5 * 2 + 1] = var7;
        var5++;
        var4[var5++] = var12;
        var4[var5++] = var14;
        var4[var5++] = var11;
        var3[var5 * 2] = var8;
        var3[var5 * 2 + 1] = var7;
        var5++;
        var4[var5++] = var12;
        var4[var5++] = var14;
        var4[var5++] = var13;
        var3[var5 * 2] = var8;
        var3[var5 * 2 + 1] = var9;
        var5++;
        this.field_3818 = this.field_936!.gl.createBuffer();
        this.field_936!.gl.bindBuffer(this.field_936!.gl.ARRAY_BUFFER, this.field_3818);
        this.field_936!.gl.bufferData(this.field_936!.gl.ARRAY_BUFFER, var2, this.field_936!.gl.STATIC_DRAW);
        var2 = undefined;
        var3 = undefined;
        var4 = undefined;
    }

    // 831 obf: bootstrap.xr._it
    method_569(arg0: DrawableQueueManager, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown): void;
    method_569(this: TerrainImpostor, arg0: DrawableQueueManager, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown): void {
        const var1 = DrawCommandPool.allocate(DrawCommandType.field_1055, method_4879);
        (var1 as { drawEyeDepth: unknown }).drawEyeDepth = arg0.drawEyeDepth;
        (var1 as { field_3820: TerrainImpostor }).field_3820 = this;
        (var1 as { field_1015: unknown }).field_1015 = arg1;
        (var1 as { field_2941: unknown }).field_2941 = arg2;
        (var1 as { field_3381: unknown }).field_3381 = arg3;
        (var1 as { alphaMode: unknown }).alphaMode = arg4;
        arg0.append(var1);
    }

    // 831 obf: bootstrap.xr._iv
    mainDraw(arg0: ViewTransforms, arg1: Float32Array | number[], arg2?: unknown, arg3?: unknown): void {
        this.field_936!.setBlendState(true);
        const var1 = ShaderManager.method_394(ShaderType.field_993.id, new EffectList([EffectType.field_666]));
        ShaderManager.method_431(var1, true);
        this.field_936!.gl.bindBuffer(this.field_936!.gl.ARRAY_BUFFER, this.field_3818!);
        const var2 = this.field_936!.bindTexture(TextureUnits.field_980, this.texture!.method_442(), this.field_936!.gl.TEXTURE_2D);
        this.field_936!.gl.uniform1i(var1.method_410(ShaderElement.field_725.id)!, var2);
        mat4.method_185(arg0.field_1500, arg1, field_6324);
        mat4.method_185(arg0.projectionMatrix, field_6324, field_6324);
        this.field_936!.gl.uniformMatrix4fv(var1.method_410(ShaderElement.field_708.id)!, false, field_6324);
        this.field_936!.gl.vertexAttribPointer(
            var1.method_412(ShaderElement.field_827.id),
            3,
            this.field_936!.gl.FLOAT,
            false,
            this.field_3819,
            0
        );
        this.field_936!.gl.vertexAttribPointer(
            var1.method_412(ShaderElement.field_834.id),
            2,
            this.field_936!.gl.SHORT,
            false,
            this.field_3819,
            12
        );
        this.field_936!.gl.drawArrays(this.field_936!.field_1348, 0, 6);
        this.field_936!.method_841();
        this.field_936!.method_842(2);
        this.field_936!.method_484();
    }
    static {
        Object.setPrototypeOf(this.prototype, Entity.prototype);
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_62', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
// 831 obf: bootstrap.xr.b
class TerrainImpostorBInstanceImpl {
    // 831 obf: bootstrap.xr.b._brf
    shaderTypeID: number;
    // 831 obf: bootstrap.xr.b._cve
    field_3820: { mainDraw: (arg0: undefined, arg1: undefined, arg2: undefined, arg3: undefined) => void } | undefined;
    // 831 obf: bootstrap.xr.b._brm
    field_1015: undefined;
    // 831 obf: bootstrap.xr.b._cvf
    field_2941: undefined;
    // 831 obf: bootstrap.xr.b._cvh
    field_3381: undefined;
    // 831 obf: bootstrap.xr.b._cvj
    alphaMode: undefined;
    // 831 obf: bootstrap.bor._dxl
    field_1023: unknown;
    // 831 obf: bootstrap.bor._bsk
    drawEyeDepth!: number;
    // 831 obf: bootstrap.bor._gcr
    field_1105!: boolean;
    // 831 obf: bootstrap.bor._pah
    field_1106!: number;
    // 831 obf: bootstrap.bor._gct
    field_1107!: boolean;

    // 831 obf: bootstrap.xr.b.<init>
    constructor() {
        (BrowserRuntime.method_36 as (arg0: TerrainImpostorBInstance, arg1: typeof DrawCommand) => void)(this, DrawCommand);
        this.shaderTypeID = ShaderType.field_977.id;
        this.field_3820 = undefined;
        this.field_1015 = undefined;
        this.field_2941 = undefined;
        this.field_3381 = undefined;
        this.alphaMode = undefined;
    }

    // 831 obf: bootstrap.xr.b._bcq
    execute(): void {
        this.field_3820!.mainDraw(this.field_1015, this.field_2941, this.field_3381, this.alphaMode);
    }
    static {
        Object.setPrototypeOf(this.prototype, DrawCommand.prototype);
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_62', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}

// 831 obf: bootstrap.xr.d
const method_4879 = () => {
    return new TerrainImpostorBInstanceImpl();
};
