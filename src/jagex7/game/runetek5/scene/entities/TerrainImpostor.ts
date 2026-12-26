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

// 822 obf: bootstrap.bja.b
type TerrainImpostorBInstance = TerrainImpostorBInstanceImpl;

// 822 obf: bootstrap.bja.c
const field_6388 = mat4.method_225();
// 822 obf: bootstrap.bja
export class TerrainImpostor {
    // 822 obf: bootstrap.bja._bi
    field_236:
        | {
              gl: WebGLRenderingContext;
              setBlendState: (arg0: boolean) => void;
              bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;
              field_696: number;
              method_596: () => void;
              method_597: (arg0: number) => void;
              method_329: () => void;
          }
        | undefined;
    // 822 obf: bootstrap.bja._cuk
    squareX: number | undefined;
    // 822 obf: bootstrap.bja._cul
    squareZ: number | undefined;
    // 822 obf: bootstrap.bja.texture
    texture: { method_165: () => unknown } | undefined;
    // 822 obf: bootstrap.bja._cue
    world:
        | {
              method_3303: () => {
                  method_2302: (
                      arg0:
                          | {
                                gl: unknown;
                                setBlendState: unknown;
                                bindTexture: unknown;
                                field_696: unknown;
                                method_596: unknown;
                                method_597: unknown;
                                method_329: unknown;
                            }
                          | undefined
                  ) => { texture: unknown; field_2836: number; field_2837: number };
              };
          }
        | undefined;
    // 822 obf: bootstrap.bja._cum
    field_3672: WebGLBuffer | null | undefined;
    // 822 obf: bootstrap.bja._cuo
    field_3673: number;
    // 822 obf: bootstrap.bdf._fwc
    method_129!: typeof Entity.prototype.method_129;
    // 822 obf: bootstrap.bdf._fvf
    field_234!: number;
    // 822 obf: bootstrap.bdf._jr
    method_1666!: typeof Entity.prototype.method_1666;
    // 822 obf: bootstrap.bdf._ji
    method_1650!: typeof Entity.prototype.method_1650;
    // 822 obf: bootstrap.bdf._fyl
    method_1665!: typeof Entity.prototype.method_1665;
    // 822 obf: bootstrap.bdf._fvx
    method_1355!: () => GraphNode;
    // 822 obf: bootstrap.bdf._fvy
    method_1145!: typeof Entity.prototype.method_1145;
    // 822 obf: bootstrap.bdf._fwa
    method_1629!: typeof Entity.prototype.method_1629;
    // 822 obf: bootstrap.bdf._fwe
    method_1630!: typeof Entity.prototype.method_1630;
    // 822 obf: bootstrap.bdf._fwf
    method_1631!: typeof Entity.prototype.method_1631;
    // 822 obf: bootstrap.bdf._fwg
    method_1632!: typeof Entity.prototype.method_1632;
    // 822 obf: bootstrap.bdf._fwi
    method_1633!: typeof Entity.prototype.method_1633;
    // 822 obf: bootstrap.bdf._fwk
    method_1634!: typeof Entity.prototype.method_1634;
    // 822 obf: bootstrap.bdf._fwm
    method_1635!: typeof Entity.prototype.method_1635;
    // 822 obf: bootstrap.bdf._fwn
    method_1636!: typeof Entity.prototype.method_1636;
    // 822 obf: bootstrap.bdf._fwo
    method_1637!: typeof Entity.prototype.method_1637;
    // 822 obf: bootstrap.bdf._fwq
    method_1638!: typeof Entity.prototype.method_1638;
    // 822 obf: bootstrap.bdf._fws
    method_1639!: typeof Entity.prototype.method_1639;
    // 822 obf: bootstrap.bdf._fwt
    method_1640!: typeof Entity.prototype.method_1640;
    // 822 obf: bootstrap.bdf._fwv
    method_1641!: typeof Entity.prototype.method_1641;
    // 822 obf: bootstrap.bdf._fwx
    method_939!: typeof Entity.prototype.method_939;
    // 822 obf: bootstrap.bdf._fwz
    method_1642!: typeof Entity.prototype.method_1642;
    // 822 obf: bootstrap.bdf._fxb
    method_1628!: typeof Entity.prototype.method_1628;
    // 822 obf: bootstrap.bdf._fxd
    method_1643!: typeof Entity.prototype.method_1643;
    // 822 obf: bootstrap.bdf._fxf
    method_1644!: typeof Entity.prototype.method_1644;
    // 822 obf: bootstrap.bdf._fxh
    method_1645!: typeof Entity.prototype.method_1645;
    // 822 obf: bootstrap.bdf._fxi
    method_1646!: typeof Entity.prototype.method_1646;
    // 822 obf: bootstrap.bdf._fxk
    method_1647!: typeof Entity.prototype.method_1647;
    // 822 obf: bootstrap.bdf._bdn
    method_347!: typeof Entity.prototype.method_347;
    // 822 obf: bootstrap.bdf.getWorldPosition
    getWorldPosition!: typeof Entity.prototype.getWorldPosition;
    // 822 obf: bootstrap.bdf._fxl
    method_1648!: typeof Entity.prototype.method_1648;
    // 822 obf: bootstrap.bdf._fxm
    method_1649!: typeof Entity.prototype.method_1649;
    // 822 obf: bootstrap.bdf._fxo
    method_1651!: typeof Entity.prototype.method_1651;
    // 822 obf: bootstrap.bdf._fxs
    method_1652!: typeof Entity.prototype.method_1652;
    // 822 obf: bootstrap.bdf._fxu
    method_1653!: typeof Entity.prototype.method_1653;
    // 822 obf: bootstrap.bdf._fxv
    method_1654!: typeof Entity.prototype.method_1654;
    // 822 obf: bootstrap.bdf._fxw
    method_1655!: typeof Entity.prototype.method_1655;
    // 822 obf: bootstrap.bdf._fxx
    method_1656!: typeof Entity.prototype.method_1656;
    // 822 obf: bootstrap.bdf._fxy
    method_1657!: typeof Entity.prototype.method_1657;
    // 822 obf: bootstrap.bdf._fxz
    method_1658!: typeof Entity.prototype.method_1658;
    // 822 obf: bootstrap.bdf._fya
    method_1659!: typeof Entity.prototype.method_1659;
    // 822 obf: bootstrap.bdf._fyb
    method_1660!: typeof Entity.prototype.method_1660;
    // 822 obf: bootstrap.bdf._fyf
    method_1661!: typeof Entity.prototype.method_1661;
    // 822 obf: bootstrap.bdf._fyh
    method_1662!: typeof Entity.prototype.method_1662;
    // 822 obf: bootstrap.bdf._fyj
    method_1663!: typeof Entity.prototype.method_1663;
    // 822 obf: bootstrap.bdf._fyk
    method_1664!: typeof Entity.prototype.method_1664;
    // 822 obf: bootstrap.bdf._fym
    method_1667!: typeof Entity.prototype.method_1667;
    // 822 obf: bootstrap.bdf._fyo
    method_1668!: typeof Entity.prototype.method_1668;
    // 822 obf: bootstrap.bdf._fyr
    method_1669!: typeof Entity.prototype.method_1669;
    // 822 obf: bootstrap.bdf._fys
    method_1670!: typeof Entity.prototype.method_1670;
    // 822 obf: bootstrap.bdf.node
    node!: {
        method_939: () => { getHeight: () => number };
        method_1642: (arg0: Float32Array<ArrayBufferLike>) => void;
        method_251: (arg0: unknown) => void;
        method_1671: () => Float32Array<ArrayBufferLike>;
    } | null;
    // 822 obf: bootstrap.bdf.parent
    parent!: { method_1641: unknown } | null;
    // 822 obf: bootstrap.bdf._fvg
    field_1613!: number;
    // 822 obf: bootstrap.bdf._fvi
    field_1614: { field_1615: unknown; field_1616: unknown }[] | undefined;
    // 822 obf: bootstrap.bdf.level
    level!: number;
    // 822 obf: bootstrap.bdf._fuf
    field_1617: unknown;
    // 822 obf: bootstrap.bdf._fvk
    field_1618!: number;
    // 822 obf: bootstrap.bdf._fvl
    field_1619!: number;
    // 822 obf: bootstrap.bdf._fvn
    field_1620!: boolean;
    // 822 obf: bootstrap.bdf._fvo
    field_1621: unknown;
    // 822 obf: bootstrap.bdf._fvq
    field_1622!: boolean;
    // 822 obf: bootstrap.bdf._fvr
    field_1623!: number;
    // 822 obf: bootstrap.bdf._fxq
    field_1624: unknown;
    // 822 obf: bootstrap.bdf._fvs
    field_1625!: boolean;
    // 822 obf: bootstrap.bdf._fvt
    field_1626!: boolean;
    // 822 obf: bootstrap.bdf._fvv
    field_1627!: boolean;

    // 822 obf: bootstrap.bja.<init>
    constructor(
        arg0: typeof TerrainImpostor.prototype.field_236,
        arg1: GraphNode,
        arg2: unknown,
        arg3: typeof TerrainImpostor.prototype.world,
        arg4: number,
        arg5: number
    ) {
        if (arg0 === undefined || arg1 === undefined || arg2 === undefined || arg3 === undefined || arg4 === undefined || arg5 === undefined) {
            throw new Error('801 ');
        }
        this.field_236 = undefined;
        this.squareX = undefined;
        this.squareZ = undefined;
        this.texture = undefined;
        this.world = undefined;
        this.field_3672 = undefined;
        this.field_3673 = 16;
        (
            BrowserRuntime.method_16 as (
                arg0: TerrainImpostor,
                arg1_2: typeof Entity,
                arg2_2: typeof arg1,
                arg3_2: typeof arg2,
                arg4: typeof arg3,
                arg5: number,
                arg6: number
            ) => void
        )(this, Entity, arg1, arg2, arg3, EntityType.field_1607, -1);
        this.field_236 = arg0;
        this.world = arg3;
        this.squareX = arg4;
        this.squareZ = arg5;
        this.method_1642(AABB(new Float32Array([0, -5, 0]), new Float32Array([MapConstants.field_1145, 5, MapConstants.field_1145])));
    }

    // 822 obf: bootstrap.bja._jk
    method_150(): void {
        if (this.field_3672 !== undefined) {
            this.field_236!.gl.deleteBuffer(this.field_3672);
            this.field_3672 = undefined;
        }
    }

    // 822 obf: bootstrap.bja._jh
    method_1178(arg0?: unknown, arg1?: unknown, arg2?: unknown, arg3?: unknown, arg4?: unknown): void {
        if (this.field_3672 === undefined) {
            this.method_3576();
        }
        const var1 = this.field_3672 !== undefined;
        this.method_1653(var1);
        this.method_1655(var1);
        this.method_1649(DrawableSortFlags.field_1499);
    }

    // 822 obf: bootstrap.bja._cuq
    method_3576(): undefined {
        const var1 = this.world!.method_3303().method_2302(this.field_236);
        if (var1 === undefined || var1 === null) {
            return;
        }
        this.texture = var1.texture as { method_165: () => unknown } | undefined;
        let var2: ArrayBuffer | undefined = new ArrayBuffer(this.field_3673 * 6);
        let var3: Uint16Array<ArrayBuffer> | undefined = new Uint16Array(var2);
        let var4: Float32Array<ArrayBuffer> | undefined = new Float32Array(var2);
        let var5 = 0;
        const var6 = this.squareX! * var1.field_2836;
        const var7 = this.squareZ! * var1.field_2837;
        const var8 = var6 + var1.field_2836;
        const var9 = var7 + var1.field_2837;
        const var10 = 0;
        const var11 = 0;
        const var12 = MapConstants.field_1145;
        const var13 = MapConstants.field_1145;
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
        this.field_3672 = this.field_236!.gl.createBuffer();
        this.field_236!.gl.bindBuffer(this.field_236!.gl.ARRAY_BUFFER, this.field_3672);
        this.field_236!.gl.bufferData(this.field_236!.gl.ARRAY_BUFFER, var2, this.field_236!.gl.STATIC_DRAW);
        var2 = undefined;
        var3 = undefined;
        var4 = undefined;
    }

    // 822 obf: bootstrap.bja._jd
    method_334(arg0: DrawableQueueManager, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown): void;
    method_334(this: TerrainImpostor, arg0: DrawableQueueManager, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown): void {
        const var1 = DrawCommandPool.allocate(DrawCommandType.field_445, method_4944);
        (var1 as { drawEyeDepth: unknown }).drawEyeDepth = arg0.drawEyeDepth;
        (var1 as { field_3674: TerrainImpostor }).field_3674 = this;
        (var1 as { field_495: unknown }).field_495 = arg1;
        (var1 as { field_3675: unknown }).field_3675 = arg2;
        (var1 as { field_3676: unknown }).field_3676 = arg3;
        (var1 as { alphaMode: unknown }).alphaMode = arg4;
        arg0.append(var1);
    }

    // 822 obf: bootstrap.bja._jf
    mainDraw(arg0: ViewTransforms, arg1: Float32Array | number[], arg2?: unknown, arg3?: unknown): void {
        this.field_236!.setBlendState(true);
        const var1 = ShaderManager.getShader(ShaderType.field_469.id, new EffectList([EffectType.field_124]));
        ShaderManager.method_324(var1, true);
        this.field_236!.gl.bindBuffer(this.field_236!.gl.ARRAY_BUFFER, this.field_3672!);
        const var2 = this.field_236!.bindTexture(TextureUnits.field_220, this.texture!.method_165(), this.field_236!.gl.TEXTURE_2D);
        this.field_236!.gl.uniform1i(var1.method_310(ShaderElement.field_260.id)!, var2);
        mat4.method_227(arg0.viewMatrix, arg1, field_6388);
        mat4.method_227(arg0.projectionMatrix, field_6388, field_6388);
        this.field_236!.gl.uniformMatrix4fv(var1.method_310(ShaderElement.field_243.id)!, false, field_6388);
        this.field_236!.gl.vertexAttribPointer(
            var1.method_312(ShaderElement.field_362.id),
            3,
            this.field_236!.gl.FLOAT,
            false,
            this.field_3673,
            0
        );
        this.field_236!.gl.vertexAttribPointer(
            var1.method_312(ShaderElement.field_369.id),
            2,
            this.field_236!.gl.SHORT,
            false,
            this.field_3673,
            12
        );
        this.field_236!.gl.drawArrays(this.field_236!.field_696, 0, 6);
        this.field_236!.method_596();
        this.field_236!.method_597(2);
        this.field_236!.method_329();
    }
    static {
        Object.setPrototypeOf(this.prototype, Entity.prototype);
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_5', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
// 822 obf: bootstrap.bja.b
class TerrainImpostorBInstanceImpl {
    // 822 obf: bootstrap.bja.b._bqi
    shaderTypeID: number;
    // 822 obf: bootstrap.bja.b._cus
    field_3674: { mainDraw: (arg0: undefined, arg1: undefined, arg2: undefined, arg3: undefined) => void } | undefined;
    // 822 obf: bootstrap.bja.b._bqo
    field_495: undefined;
    // 822 obf: bootstrap.bja.b._cut
    field_3675: undefined;
    // 822 obf: bootstrap.bja.b._cuu
    field_3676: undefined;
    // 822 obf: bootstrap.bja.b._cuw
    alphaMode: undefined;
    // 822 obf: bootstrap.nf._dxe
    field_480: unknown;
    // 822 obf: bootstrap.nf._brl
    drawEyeDepth!: number;
    // 822 obf: bootstrap.nf._gbt
    field_482!: boolean;
    // 822 obf: bootstrap.nf._osy
    field_483!: number;
    // 822 obf: bootstrap.nf._gbu
    field_484!: boolean;

    // 822 obf: bootstrap.bja.b.<init>
    constructor() {
        (BrowserRuntime.method_16 as (arg0: TerrainImpostorBInstance, arg1: typeof DrawCommand) => void)(this, DrawCommand);
        this.shaderTypeID = ShaderType.field_442.id;
        this.field_3674 = undefined;
        this.field_495 = undefined;
        this.field_3675 = undefined;
        this.field_3676 = undefined;
        this.alphaMode = undefined;
    }

    // 822 obf: bootstrap.bja.b._bcg
    execute(): void {
        this.field_3674!.mainDraw(this.field_495, this.field_3675, this.field_3676, this.alphaMode);
    }
    static {
        Object.setPrototypeOf(this.prototype, DrawCommand.prototype);
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_5', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}

// 822 obf: bootstrap.bja.d
const method_4944 = () => {
    return new TerrainImpostorBInstanceImpl();
};
