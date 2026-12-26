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

// 855 obf: bootstrap.bri.b
type TerrainImpostorBInstance = TerrainImpostorBInstanceImpl;

// 855 obf: bootstrap.bri.c
const field_5879 = mat4.method_316();
// 855 obf: bootstrap.bri
export class TerrainImpostor {
    // 855 obf: bootstrap.bri._bi
    field_129:
        | {
              gl: WebGLRenderingContext;
              setBlendState: (arg0: boolean) => void;
              bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;
              field_887: number;
              method_789: () => void;
              method_790: (arg0: number) => void;
              method_431: () => void;
          }
        | undefined;
    // 855 obf: bootstrap.bri._cui
    squareX: number | undefined;
    // 855 obf: bootstrap.bri._cuj
    squareZ: number | undefined;
    // 855 obf: bootstrap.bri.texture
    texture: { method_101: () => unknown } | undefined;
    // 855 obf: bootstrap.bri._ckf
    world:
        | {
              method_2577: () => {
                  method_2578: (
                      arg0:
                          | {
                                gl: unknown;
                                setBlendState: unknown;
                                bindTexture: unknown;
                                field_887: unknown;
                                method_789: unknown;
                                method_790: unknown;
                                method_431: unknown;
                            }
                          | undefined
                  ) => { texture: unknown; field_2874: number; field_2875: number };
              };
          }
        | undefined;
    // 855 obf: bootstrap.bri._cul
    field_2876: WebGLBuffer | null | undefined;
    // 855 obf: bootstrap.bri._cum
    field_2877: number;
    // 855 obf: bootstrap.qa._fuk
    method_89!: typeof Entity.prototype.method_89;
    // 855 obf: bootstrap.qa._ftj
    field_127!: number;
    // 855 obf: bootstrap.qa._fue
    method_1336!: () => GraphNode;
    // 855 obf: bootstrap.qa._fug
    method_1020!: typeof Entity.prototype.method_1020;
    // 855 obf: bootstrap.qa._fui
    method_1810!: typeof Entity.prototype.method_1810;
    // 855 obf: bootstrap.qa._ful
    method_1151!: typeof Entity.prototype.method_1151;
    // 855 obf: bootstrap.qa._fum
    method_1811!: typeof Entity.prototype.method_1811;
    // 855 obf: bootstrap.qa._fuo
    method_1812!: typeof Entity.prototype.method_1812;
    // 855 obf: bootstrap.qa._fup
    method_1813!: typeof Entity.prototype.method_1813;
    // 855 obf: bootstrap.qa._fut
    method_1814!: typeof Entity.prototype.method_1814;
    // 855 obf: bootstrap.qa._fuu
    method_1815!: typeof Entity.prototype.method_1815;
    // 855 obf: bootstrap.qa._fuv
    method_1816!: typeof Entity.prototype.method_1816;
    // 855 obf: bootstrap.qa._fuw
    method_1817!: typeof Entity.prototype.method_1817;
    // 855 obf: bootstrap.qa._fuy
    method_1818!: typeof Entity.prototype.method_1818;
    // 855 obf: bootstrap.qa._fva
    method_1819!: typeof Entity.prototype.method_1819;
    // 855 obf: bootstrap.qa._fvb
    method_1820!: typeof Entity.prototype.method_1820;
    // 855 obf: bootstrap.qa._fvc
    method_1821!: typeof Entity.prototype.method_1821;
    // 855 obf: bootstrap.qa._fve
    method_976!: typeof Entity.prototype.method_976;
    // 855 obf: bootstrap.qa._fvf
    method_1822!: typeof Entity.prototype.method_1822;
    // 855 obf: bootstrap.qa._fvg
    method_1809!: typeof Entity.prototype.method_1809;
    // 855 obf: bootstrap.qa._fvh
    method_1823!: typeof Entity.prototype.method_1823;
    // 855 obf: bootstrap.qa._fvj
    method_1824!: typeof Entity.prototype.method_1824;
    // 855 obf: bootstrap.qa._fvl
    method_1825!: typeof Entity.prototype.method_1825;
    // 855 obf: bootstrap.qa._fvm
    method_1826!: typeof Entity.prototype.method_1826;
    // 855 obf: bootstrap.qa._fvn
    method_1827!: typeof Entity.prototype.method_1827;
    // 855 obf: bootstrap.qa._bda
    method_229!: typeof Entity.prototype.method_229;
    // 855 obf: bootstrap.qa.getWorldPosition
    getWorldPosition!: typeof Entity.prototype.getWorldPosition;
    // 855 obf: bootstrap.qa._fvp
    method_1828!: typeof Entity.prototype.method_1828;
    // 855 obf: bootstrap.qa._fvq
    method_1829!: typeof Entity.prototype.method_1829;
    // 855 obf: bootstrap.qa._jc
    method_1830!: typeof Entity.prototype.method_1830;
    // 855 obf: bootstrap.qa._fvs
    method_1831!: typeof Entity.prototype.method_1831;
    // 855 obf: bootstrap.qa._fvw
    method_1832!: typeof Entity.prototype.method_1832;
    // 855 obf: bootstrap.qa._fvx
    method_1833!: typeof Entity.prototype.method_1833;
    // 855 obf: bootstrap.qa._fvz
    method_1834!: typeof Entity.prototype.method_1834;
    // 855 obf: bootstrap.qa._fwb
    method_1835!: typeof Entity.prototype.method_1835;
    // 855 obf: bootstrap.qa._fwd
    method_1836!: typeof Entity.prototype.method_1836;
    // 855 obf: bootstrap.qa._fwf
    method_1837!: typeof Entity.prototype.method_1837;
    // 855 obf: bootstrap.qa._fwg
    method_1838!: typeof Entity.prototype.method_1838;
    // 855 obf: bootstrap.qa._fwi
    method_1839!: typeof Entity.prototype.method_1839;
    // 855 obf: bootstrap.qa._fwk
    method_1840!: typeof Entity.prototype.method_1840;
    // 855 obf: bootstrap.qa._fwo
    method_1841!: typeof Entity.prototype.method_1841;
    // 855 obf: bootstrap.qa._fwq
    method_1842!: typeof Entity.prototype.method_1842;
    // 855 obf: bootstrap.qa._fwr
    method_1843!: typeof Entity.prototype.method_1843;
    // 855 obf: bootstrap.qa._fwt
    method_1844!: typeof Entity.prototype.method_1844;
    // 855 obf: bootstrap.qa._fwv
    method_1845!: typeof Entity.prototype.method_1845;
    // 855 obf: bootstrap.qa._jl
    method_1846!: typeof Entity.prototype.method_1846;
    // 855 obf: bootstrap.qa._fwx
    method_1847!: typeof Entity.prototype.method_1847;
    // 855 obf: bootstrap.qa._fwy
    method_1848!: typeof Entity.prototype.method_1848;
    // 855 obf: bootstrap.qa._fxb
    method_1849!: typeof Entity.prototype.method_1849;
    // 855 obf: bootstrap.qa._fxc
    method_1850!: typeof Entity.prototype.method_1850;
    // 855 obf: bootstrap.qa.node
    node!: {
        method_976: () => { getHeight: () => number };
        method_1822: (arg0: Float32Array<ArrayBufferLike>) => void;
        method_343: (arg0: unknown) => void;
        method_1335: () => Float32Array<ArrayBufferLike>;
    } | null;
    // 855 obf: bootstrap.qa.parent
    parent!: { method_1821: unknown } | null;
    // 855 obf: bootstrap.qa._ftk
    field_2097!: number;
    // 855 obf: bootstrap.qa._ftl
    field_2098: { field_2099: unknown; field_2100: unknown }[] | undefined;
    // 855 obf: bootstrap.qa.level
    level!: number;
    // 855 obf: bootstrap.qa._fsk
    field_2101: unknown;
    // 855 obf: bootstrap.qa._ftn
    field_2102!: number;
    // 855 obf: bootstrap.qa._ftp
    field_2103!: number;
    // 855 obf: bootstrap.qa._ftr
    field_2104!: boolean;
    // 855 obf: bootstrap.qa._fts
    field_2105: unknown;
    // 855 obf: bootstrap.qa._ftu
    field_2106!: boolean;
    // 855 obf: bootstrap.qa._ftw
    field_2107!: number;
    // 855 obf: bootstrap.qa._fvu
    field_2108: unknown;
    // 855 obf: bootstrap.qa._fty
    field_2109!: boolean;
    // 855 obf: bootstrap.qa._fua
    field_2110!: boolean;
    // 855 obf: bootstrap.qa._fuc
    field_2111!: boolean;

    // 855 obf: bootstrap.bri.<init>
    constructor(
        arg0: typeof TerrainImpostor.prototype.field_129,
        arg1: GraphNode,
        arg2: unknown,
        arg3: typeof TerrainImpostor.prototype.world,
        arg4: number,
        arg5: number
    ) {
        if (arg0 === undefined || arg1 === undefined || arg2 === undefined || arg3 === undefined || arg4 === undefined || arg5 === undefined) {
            throw new Error('850 ');
        }
        this.field_129 = undefined;
        this.squareX = undefined;
        this.squareZ = undefined;
        this.texture = undefined;
        this.world = undefined;
        this.field_2876 = undefined;
        this.field_2877 = 16;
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
        )(this, Entity, arg1, arg2, arg3, EntityType.field_1632, -1);
        this.field_129 = arg0;
        this.world = arg3;
        this.squareX = arg4;
        this.squareZ = arg5;
        this.method_1822(AABB(new Float32Array([0, -5, 0]), new Float32Array([MapConstants.field_1430, 5, MapConstants.field_1430])));
    }

    // 855 obf: bootstrap.bri._jd
    method_93(): void {
        if (this.field_2876 !== undefined) {
            this.field_129!.gl.deleteBuffer(this.field_2876);
            this.field_2876 = undefined;
        }
    }

    // 855 obf: bootstrap.bri._ja
    method_1736(arg0?: unknown, arg1?: unknown, arg2?: unknown, arg3?: unknown, arg4?: unknown): void {
        if (this.field_2876 === undefined) {
            this.method_2576();
        }
        const var1 = this.field_2876 !== undefined;
        this.method_1833(var1);
        this.method_1835(var1);
        this.method_1829(DrawableSortFlags.field_1996);
    }

    // 855 obf: bootstrap.bri._cuo
    method_2576(): undefined {
        const var1 = this.world!.method_2577().method_2578(this.field_129);
        if (var1 === undefined || var1 === null) {
            return;
        }
        this.texture = var1.texture as { method_101: () => unknown } | undefined;
        let var2: ArrayBuffer | undefined = new ArrayBuffer(this.field_2877 * 6);
        let var3: Uint16Array<ArrayBuffer> | undefined = new Uint16Array(var2);
        let var4: Float32Array<ArrayBuffer> | undefined = new Float32Array(var2);
        let var5 = 0;
        const var6 = this.squareX! * var1.field_2874;
        const var7 = this.squareZ! * var1.field_2875;
        const var8 = var6 + var1.field_2874;
        const var9 = var7 + var1.field_2875;
        const var10 = 0;
        const var11 = 0;
        const var12 = MapConstants.field_1430;
        const var13 = MapConstants.field_1430;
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
        this.field_2876 = this.field_129!.gl.createBuffer();
        this.field_129!.gl.bindBuffer(this.field_129!.gl.ARRAY_BUFFER, this.field_2876);
        this.field_129!.gl.bufferData(this.field_129!.gl.ARRAY_BUFFER, var2, this.field_129!.gl.STATIC_DRAW);
        var2 = undefined;
        var3 = undefined;
        var4 = undefined;
    }

    // 855 obf: bootstrap.bri._it
    method_561(arg0: DrawableQueueManager, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown): void;
    method_561(this: TerrainImpostor, arg0: DrawableQueueManager, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown): void {
        const var1 = DrawCommandPool.allocate(DrawCommandType.field_818, method_4766);
        (var1 as { drawEyeDepth: unknown }).drawEyeDepth = arg0.drawEyeDepth;
        (var1 as { field_2878: TerrainImpostor }).field_2878 = this;
        (var1 as { field_738: unknown }).field_738 = arg1;
        (var1 as { field_2879: unknown }).field_2879 = arg2;
        (var1 as { field_2880: unknown }).field_2880 = arg3;
        (var1 as { alphaMode: unknown }).alphaMode = arg4;
        arg0.append(var1);
    }

    // 855 obf: bootstrap.bri._iu
    mainDraw(arg0: ViewTransforms, arg1: Float32Array | number[], arg2?: unknown, arg3?: unknown): void {
        this.field_129!.setBlendState(true);
        const var1 = ShaderManager.method_391(ShaderType.field_717.id, new EffectList([EffectType.field_626]));
        ShaderManager.method_425(var1, true);
        this.field_129!.gl.bindBuffer(this.field_129!.gl.ARRAY_BUFFER, this.field_2876!);
        const var2 = this.field_129!.bindTexture(TextureUnits.field_98, this.texture!.method_101(), this.field_129!.gl.TEXTURE_2D);
        this.field_129!.gl.uniform1i(var1.method_407(ShaderElement.field_188.id)!, var2);
        mat4.method_326(arg0.viewMatrix, arg1, field_5879);
        mat4.method_326(arg0.projectionMatrix, field_5879, field_5879);
        this.field_129!.gl.uniformMatrix4fv(var1.method_407(ShaderElement.field_171.id)!, false, field_5879);
        this.field_129!.gl.vertexAttribPointer(
            var1.method_409(ShaderElement.field_290.id),
            3,
            this.field_129!.gl.FLOAT,
            false,
            this.field_2877,
            0
        );
        this.field_129!.gl.vertexAttribPointer(
            var1.method_409(ShaderElement.field_297.id),
            2,
            this.field_129!.gl.SHORT,
            false,
            this.field_2877,
            12
        );
        this.field_129!.gl.drawArrays(this.field_129!.field_887, 0, 6);
        this.field_129!.method_789();
        this.field_129!.method_790(2);
        this.field_129!.method_431();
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
// 855 obf: bootstrap.bri.b
class TerrainImpostorBInstanceImpl {
    // 855 obf: bootstrap.bri.b._bqi
    shaderTypeID: number;
    // 855 obf: bootstrap.bri.b._cup
    field_2878: { mainDraw: (arg0: undefined, arg1: undefined, arg2: undefined, arg3: undefined) => void } | undefined;
    // 855 obf: bootstrap.bri.b._bqo
    field_738: undefined;
    // 855 obf: bootstrap.bri.b._cuq
    field_2879: undefined;
    // 855 obf: bootstrap.bri.b._cus
    field_2880: undefined;
    // 855 obf: bootstrap.bri.b._cut
    alphaMode: undefined;
    // 855 obf: bootstrap.ij._dub
    field_749: unknown;
    // 855 obf: bootstrap.ij._brl
    drawEyeDepth!: number;
    // 855 obf: bootstrap.ij._gaj
    field_811!: boolean;
    // 855 obf: bootstrap.ij._paw
    field_812!: number;
    // 855 obf: bootstrap.ij._gak
    field_813!: boolean;

    // 855 obf: bootstrap.bri.b.<init>
    constructor() {
        (BrowserRuntime.method_16 as (arg0: TerrainImpostorBInstance, arg1: typeof DrawCommand) => void)(this, DrawCommand);
        this.shaderTypeID = ShaderType.field_700.id;
        this.field_2878 = undefined;
        this.field_738 = undefined;
        this.field_2879 = undefined;
        this.field_2880 = undefined;
        this.alphaMode = undefined;
    }

    // 855 obf: bootstrap.bri.b._bbz
    execute(): void {
        this.field_2878!.mainDraw(this.field_738, this.field_2879, this.field_2880, this.alphaMode);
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

// 855 obf: bootstrap.bri.d
const method_4766 = () => {
    return new TerrainImpostorBInstanceImpl();
};
