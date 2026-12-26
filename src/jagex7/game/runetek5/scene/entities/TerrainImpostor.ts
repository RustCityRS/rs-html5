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

// 858 obf: bootstrap.blr.b
type TerrainImpostorBInstance = TerrainImpostorBInstanceImpl;

// 858 obf: bootstrap.blr.c
const field_3761 = mat4.identity();
// 858 obf: bootstrap.blr
export class TerrainImpostor {
    // 858 obf: bootstrap.blr._bg
    field_33:
        | {
              gl: WebGLRenderingContext;
              setBlendState: (arg0: boolean) => void;
              bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;
              polygonMode: number;
              incrementActiveBatchesCount: () => void;
              incrementTrianglesCount: (arg0: number) => void;
              method_194: () => void;
          }
        | undefined;
    // 858 obf: bootstrap.blr._cvc
    squareX: number | undefined;
    // 858 obf: bootstrap.blr._cvd
    squareZ: number | undefined;
    // 858 obf: bootstrap.blr.texture
    texture: { getTextureId: () => unknown } | undefined;
    // 858 obf: bootstrap.blr._clq
    world:
        | {
              getCurrentWorldMapArea: () => {
                  method_1365: (
                      arg0:
                          | {
                                gl: unknown;
                                setBlendState: unknown;
                                bindTexture: unknown;
                                polygonMode: unknown;
                                incrementActiveBatchesCount: unknown;
                                incrementTrianglesCount: unknown;
                                method_194: unknown;
                            }
                          | undefined
                  ) => { texture: unknown; field_1359: number; field_1360: number };
              };
          }
        | undefined;
    // 858 obf: bootstrap.blr._cve
    field_1361: WebGLBuffer | null | undefined;
    // 858 obf: bootstrap.blr._cvf
    field_1362: number;
    // 858 obf: bootstrap.td._ftx
    getEntityType!: typeof Entity.prototype.getEntityType;
    // 858 obf: bootstrap.td._fta
    entityType!: number;
    // 858 obf: bootstrap.td._fts
    getNode!: () => GraphNode;
    // 858 obf: bootstrap.td._ftt
    getParent!: typeof Entity.prototype.getParent;
    // 858 obf: bootstrap.td._ftv
    setParent!: typeof Entity.prototype.setParent;
    // 858 obf: bootstrap.td._ftz
    getLevel!: typeof Entity.prototype.getLevel;
    // 858 obf: bootstrap.td._fub
    setLevel!: typeof Entity.prototype.setLevel;
    // 858 obf: bootstrap.td._fuc
    method_1094!: typeof Entity.prototype.method_1094;
    // 858 obf: bootstrap.td._fud
    method_1095!: typeof Entity.prototype.method_1095;
    // 858 obf: bootstrap.td._fuf
    getWorld!: typeof Entity.prototype.getWorld;
    // 858 obf: bootstrap.td._fug
    setWorld!: typeof Entity.prototype.setWorld;
    // 858 obf: bootstrap.td._fuh
    method_1096!: typeof Entity.prototype.method_1096;
    // 858 obf: bootstrap.td._fui
    method_1097!: typeof Entity.prototype.method_1097;
    // 858 obf: bootstrap.td._fuj
    getLOD!: typeof Entity.prototype.getLOD;
    // 858 obf: bootstrap.td._fuk
    method_1098!: typeof Entity.prototype.method_1098;
    // 858 obf: bootstrap.td._ful
    method_1099!: typeof Entity.prototype.method_1099;
    // 858 obf: bootstrap.td._fun
    method_1100!: typeof Entity.prototype.method_1100;
    // 858 obf: bootstrap.td._fup
    getAABB!: typeof Entity.prototype.getAABB;
    // 858 obf: bootstrap.td._fuq
    setAABB!: typeof Entity.prototype.setAABB;
    // 858 obf: bootstrap.td._fus
    method_920!: typeof Entity.prototype.method_920;
    // 858 obf: bootstrap.td._fuu
    method_1101!: typeof Entity.prototype.method_1101;
    // 858 obf: bootstrap.td._fuw
    method_1102!: typeof Entity.prototype.method_1102;
    // 858 obf: bootstrap.td._fux
    method_1103!: typeof Entity.prototype.method_1103;
    // 858 obf: bootstrap.td._fuz
    method_1104!: typeof Entity.prototype.method_1104;
    // 858 obf: bootstrap.td._fva
    method_1105!: typeof Entity.prototype.method_1105;
    // 858 obf: bootstrap.td._bdo
    getPosition!: typeof Entity.prototype.getPosition;
    // 858 obf: bootstrap.td.getWorldPosition
    getWorldPosition!: typeof Entity.prototype.getWorldPosition;
    // 858 obf: bootstrap.td._fvc
    getDrawSortMode!: typeof Entity.prototype.getDrawSortMode;
    // 858 obf: bootstrap.td._fve
    method_1106!: typeof Entity.prototype.method_1106;
    // 858 obf: bootstrap.td._it
    method_1107!: typeof Entity.prototype.method_1107;
    // 858 obf: bootstrap.td._fvf
    method_1108!: typeof Entity.prototype.method_1108;
    // 858 obf: bootstrap.td._fvh
    method_1109!: typeof Entity.prototype.method_1109;
    // 858 obf: bootstrap.td._fvj
    method_1110!: typeof Entity.prototype.method_1110;
    // 858 obf: bootstrap.td._fvk
    method_1111!: typeof Entity.prototype.method_1111;
    // 858 obf: bootstrap.td._fvm
    method_1112!: typeof Entity.prototype.method_1112;
    // 858 obf: bootstrap.td._fvo
    method_1113!: typeof Entity.prototype.method_1113;
    // 858 obf: bootstrap.td._fvp
    method_1114!: typeof Entity.prototype.method_1114;
    // 858 obf: bootstrap.td._fvq
    method_1115!: typeof Entity.prototype.method_1115;
    // 858 obf: bootstrap.td._fvr
    method_1116!: typeof Entity.prototype.method_1116;
    // 858 obf: bootstrap.td._fvt
    method_1117!: typeof Entity.prototype.method_1117;
    // 858 obf: bootstrap.td._fvx
    method_1118!: typeof Entity.prototype.method_1118;
    // 858 obf: bootstrap.td._fvy
    method_1119!: typeof Entity.prototype.method_1119;
    // 858 obf: bootstrap.td._fvz
    method_1120!: typeof Entity.prototype.method_1120;
    // 858 obf: bootstrap.td._fwb
    method_1121!: typeof Entity.prototype.method_1121;
    // 858 obf: bootstrap.td._fwc
    getOverlayHeight!: typeof Entity.prototype.getOverlayHeight;
    // 858 obf: bootstrap.td._jf
    method_1122!: typeof Entity.prototype.method_1122;
    // 858 obf: bootstrap.td._fwd
    method_1123!: typeof Entity.prototype.method_1123;
    // 858 obf: bootstrap.td._fwf
    method_1124!: typeof Entity.prototype.method_1124;
    // 858 obf: bootstrap.td._fwh
    method_1093!: typeof Entity.prototype.method_1093;
    // 858 obf: bootstrap.td._fwi
    method_1092!: typeof Entity.prototype.method_1092;
    // 858 obf: bootstrap.td.node
    node!: {
        getAABB: () => { getHeight: () => number };
        setAABB: (arg0: Float32Array<ArrayBufferLike>) => void;
        getTranslation: (arg0: unknown) => void;
        getWorldTranslation: () => Float32Array<ArrayBufferLike>;
    } | null;
    // 858 obf: bootstrap.td.parent
    parent!: { method_1100: unknown } | null;
    // 858 obf: bootstrap.td._ftb
    field_1099!: number;
    // 858 obf: bootstrap.td._ftd
    field_1100: { field_1101: unknown; field_1102: unknown }[] | undefined;
    // 858 obf: bootstrap.td.level
    level!: number;
    // 858 obf: bootstrap.td._fsd
    field_1103: unknown;
    // 858 obf: bootstrap.td._fte
    field_1104!: number;
    // 858 obf: bootstrap.td._ftf
    field_1105!: number;
    // 858 obf: bootstrap.td._ftg
    field_1106!: boolean;
    // 858 obf: bootstrap.td._fti
    field_1107: unknown;
    // 858 obf: bootstrap.td._ftk
    field_1108!: boolean;
    // 858 obf: bootstrap.td._ftm
    field_1109!: number;
    // 858 obf: bootstrap.td._fvg
    field_1110: unknown;
    // 858 obf: bootstrap.td._fto
    field_1111!: boolean;
    // 858 obf: bootstrap.td._ftq
    field_1112!: boolean;
    // 858 obf: bootstrap.td._ftr
    field_1113!: boolean;

    // 858 obf: bootstrap.blr.<init>
    constructor(
        arg0: typeof TerrainImpostor.prototype.field_33,
        arg1: GraphNode,
        arg2: unknown,
        arg3: typeof TerrainImpostor.prototype.world,
        arg4: number,
        arg5: number
    ) {
        if (arg0 === undefined || arg1 === undefined || arg2 === undefined || arg3 === undefined || arg4 === undefined || arg5 === undefined) {
            throw new Error('923 ');
        }
        this.field_33 = undefined;
        this.squareX = undefined;
        this.squareZ = undefined;
        this.texture = undefined;
        this.world = undefined;
        this.field_1361 = undefined;
        this.field_1362 = 16;
        (
            BrowserRuntime.method_15 as (
                arg0: TerrainImpostor,
                arg1_2: typeof Entity,
                arg2_2: typeof arg1,
                arg3_2: typeof arg2,
                arg4: typeof arg3,
                arg5: number,
                arg6: number
            ) => void
        )(this, Entity, arg1, arg2, arg3, EntityType.TERRAINIMPOSTOR, -1);
        this.field_33 = arg0;
        this.world = arg3;
        this.squareX = arg4;
        this.squareZ = arg5;
        this.setAABB(AABB(new Float32Array([0, -5, 0]), new Float32Array([MapConstants.FINE_PER_SQUARE, 5, MapConstants.FINE_PER_SQUARE])));
    }

    // 858 obf: bootstrap.blr._iv
    destroy(): void {
        if (this.field_1361 !== undefined) {
            this.field_33!.gl.deleteBuffer(this.field_1361);
            this.field_1361 = undefined;
        }
    }

    // 858 obf: bootstrap.blr._ir
    method_806(arg0?: unknown, arg1?: unknown, arg2?: unknown, arg3?: unknown, arg4?: unknown): void {
        if (this.field_1361 === undefined) {
            this.method_1364();
        }
        const var1 = this.field_1361 !== undefined;
        this.method_1110(var1);
        this.method_1112(var1);
        this.method_1106(DrawableSortFlags.FLAG_OPAQUE);
    }

    // 858 obf: bootstrap.blr._cvh
    method_1364(): undefined {
        const var1 = this.world!.getCurrentWorldMapArea().method_1365(this.field_33);
        if (var1 === undefined || var1 === null) {
            return;
        }
        this.texture = var1.texture as { getTextureId: () => unknown } | undefined;
        let var2: ArrayBuffer | undefined = new ArrayBuffer(this.field_1362 * 6);
        let var3: Uint16Array<ArrayBuffer> | undefined = new Uint16Array(var2);
        let var4: Float32Array<ArrayBuffer> | undefined = new Float32Array(var2);
        let var5 = 0;
        const var6 = this.squareX! * var1.field_1359;
        const var7 = this.squareZ! * var1.field_1360;
        const var8 = var6 + var1.field_1359;
        const var9 = var7 + var1.field_1360;
        const var10 = 0;
        const var11 = 0;
        const var12 = MapConstants.FINE_PER_SQUARE;
        const var13 = MapConstants.FINE_PER_SQUARE;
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
        this.field_1361 = this.field_33!.gl.createBuffer();
        this.field_33!.gl.bindBuffer(this.field_33!.gl.ARRAY_BUFFER, this.field_1361);
        this.field_33!.gl.bufferData(this.field_33!.gl.ARRAY_BUFFER, var2, this.field_33!.gl.STATIC_DRAW);
        var2 = undefined;
        var3 = undefined;
        var4 = undefined;
    }

    // 858 obf: bootstrap.blr._ij
    gatherDrawCommands(arg0: DrawableQueueManager, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown): void;
    gatherDrawCommands(
        this: TerrainImpostor,
        arg0: DrawableQueueManager,
        arg1: unknown,
        arg2: unknown,
        arg3: unknown,
        arg4: unknown
    ): void {
        const var1 = DrawCommandPool.allocate(DrawCommandType.TERRAIN_IMPOSTER, method_3459);
        (var1 as { drawEyeDepth: number }).drawEyeDepth = arg0.drawEyeDepth;
        (var1 as { terrainImpostor: TerrainImpostor }).terrainImpostor = this;
        (var1 as { field_336: unknown }).field_336 = arg1;
        (var1 as { field_1363: unknown }).field_1363 = arg2;
        (var1 as { field_1364: unknown }).field_1364 = arg3;
        (var1 as { alphaMode: unknown }).alphaMode = arg4;
        arg0.append(var1);
    }

    // 858 obf: bootstrap.blr._il
    mainDraw(arg0: ViewTransforms, arg1: Float32Array | number[], arg2?: unknown, arg3?: unknown): void {
        this.field_33!.setBlendState(true);
        const var1 = ShaderManager.getShader(ShaderType.field_308.id, new EffectList([EffectType.TEXTURE_ATLAS]));
        ShaderManager.bindShader(var1, true);
        this.field_33!.gl.bindBuffer(this.field_33!.gl.ARRAY_BUFFER, this.field_1361!);
        const var2 = this.field_33!.bindTexture(TextureUnits.field_295, this.texture!.getTextureId(), this.field_33!.gl.TEXTURE_2D);
        this.field_33!.gl.uniform1i(var1.method_175(ShaderElement.field_109.id)!, var2);
        mat4.multiply(arg0.viewMatrix, arg1, field_3761);
        mat4.multiply(arg0.projectionMatrix, field_3761, field_3761);
        this.field_33!.gl.uniformMatrix4fv(var1.method_175(ShaderElement.uProjectionMatrix.id)!, false, field_3761);
        this.field_33!.gl.vertexAttribPointer(
            var1.getAttributeLocation(ShaderElement.aVertexPosition.id),
            3,
            this.field_33!.gl.FLOAT,
            false,
            this.field_1362,
            0
        );
        this.field_33!.gl.vertexAttribPointer(
            var1.getAttributeLocation(ShaderElement.uTextureAtlas.id),
            2,
            this.field_33!.gl.SHORT,
            false,
            this.field_1362,
            12
        );
        this.field_33!.gl.drawArrays(this.field_33!.polygonMode, 0, 6);
        this.field_33!.incrementActiveBatchesCount();
        this.field_33!.incrementTrianglesCount(2);
        this.field_33!.method_194();
    }
    static {
        Object.setPrototypeOf(this.prototype, Entity.prototype);
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_9', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
// 858 obf: bootstrap.blr.b
class TerrainImpostorBInstanceImpl {
    // 858 obf: bootstrap.blr.b._brb
    shaderTypeID: number;
    // 858 obf: bootstrap.blr.b._cvj
    terrainImpostor: { mainDraw: (arg0: undefined, arg1: undefined, arg2: undefined, arg3: undefined) => void } | undefined;
    // 858 obf: bootstrap.blr.b._brh
    field_336: undefined;
    // 858 obf: bootstrap.blr.b._cvl
    field_1363: undefined;
    // 858 obf: bootstrap.blr.b._cvm
    field_1364: undefined;
    // 858 obf: bootstrap.blr.b._cvo
    alphaMode: undefined;
    // 858 obf: bootstrap.mp._duv
    field_312: unknown;
    // 858 obf: bootstrap.mp._bsf
    drawEyeDepth!: number;
    // 858 obf: bootstrap.mp._fzp
    field_412!: boolean;
    // 858 obf: bootstrap.mp._ozu
    field_413!: number;
    // 858 obf: bootstrap.mp._fzr
    field_414!: boolean;

    // 858 obf: bootstrap.blr.b.<init>
    constructor() {
        (BrowserRuntime.method_15 as (arg0: TerrainImpostorBInstance, arg1: typeof DrawCommand) => void)(this, DrawCommand);
        this.shaderTypeID = ShaderType.TERRAIN.id;
        this.terrainImpostor = undefined;
        this.field_336 = undefined;
        this.field_1363 = undefined;
        this.field_1364 = undefined;
        this.alphaMode = undefined;
    }

    // 858 obf: bootstrap.blr.b._bcc
    execute(): void {
        this.terrainImpostor!.mainDraw(this.field_336, this.field_1363, this.field_1364, this.alphaMode);
    }
    static {
        Object.setPrototypeOf(this.prototype, DrawCommand.prototype);
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_9', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}

// 858 obf: bootstrap.blr.d
const method_3459 = () => {
    return new TerrainImpostorBInstanceImpl();
};
