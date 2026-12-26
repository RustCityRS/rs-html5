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

// 789 obf: bootstrap.brv.b
type TerrainImpostorBInstance = TerrainImpostorBInstanceImpl;

// 789 obf: bootstrap.brv.c
const field_6116 = mat4.method_369();
// 789 obf: bootstrap.brv
export class TerrainImpostor {
    // 789 obf: bootstrap.brv._bj
    field_259:
        | {
              gl: WebGLRenderingContext;
              setBlendState: (arg0: boolean) => void;
              bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;
              field_854: number;
              method_865: () => void;
              method_866: (arg0: number) => void;
              method_511: () => void;
          }
        | undefined;
    // 789 obf: bootstrap.brv._ctn
    squareX: number | undefined;
    // 789 obf: bootstrap.brv._ctp
    squareZ: number | undefined;
    // 789 obf: bootstrap.brv.texture
    texture: { method_178: () => unknown } | undefined;
    // 789 obf: bootstrap.brv._ctl
    world:
        | {
              method_1903: () => {
                  method_1858: (
                      arg0:
                          | {
                                gl: unknown;
                                setBlendState: unknown;
                                bindTexture: unknown;
                                field_854: unknown;
                                method_865: unknown;
                                method_866: unknown;
                                method_511: unknown;
                            }
                          | undefined
                  ) => { texture: unknown; field_1875: number; field_1876: number };
              };
          }
        | undefined;
    // 789 obf: bootstrap.brv._ctr
    field_3698: WebGLBuffer | null | undefined;
    // 789 obf: bootstrap.brv._cts
    field_3699: number;
    // 789 obf: bootstrap.lc._fsu
    method_165!: typeof Entity.prototype.method_165;
    // 789 obf: bootstrap.lc._frx
    field_235!: number;
    // 789 obf: bootstrap.lc._jk
    method_1430!: typeof Entity.prototype.method_1430;
    // 789 obf: bootstrap.lc._ja
    method_1413!: typeof Entity.prototype.method_1413;
    // 789 obf: bootstrap.lc._fvl
    method_1429!: typeof Entity.prototype.method_1429;
    // 789 obf: bootstrap.lc._fsp
    method_1266!: () => GraphNode;
    // 789 obf: bootstrap.lc._fsr
    method_435!: typeof Entity.prototype.method_435;
    // 789 obf: bootstrap.lc._fss
    method_1392!: typeof Entity.prototype.method_1392;
    // 789 obf: bootstrap.lc._fsv
    method_1393!: typeof Entity.prototype.method_1393;
    // 789 obf: bootstrap.lc._fsx
    method_1394!: typeof Entity.prototype.method_1394;
    // 789 obf: bootstrap.lc._fsy
    method_1395!: typeof Entity.prototype.method_1395;
    // 789 obf: bootstrap.lc._fsz
    method_1396!: typeof Entity.prototype.method_1396;
    // 789 obf: bootstrap.lc._ftb
    method_1397!: typeof Entity.prototype.method_1397;
    // 789 obf: bootstrap.lc._ftd
    method_1398!: typeof Entity.prototype.method_1398;
    // 789 obf: bootstrap.lc._ftf
    method_1399!: typeof Entity.prototype.method_1399;
    // 789 obf: bootstrap.lc._fth
    method_1400!: typeof Entity.prototype.method_1400;
    // 789 obf: bootstrap.lc._fti
    method_1401!: typeof Entity.prototype.method_1401;
    // 789 obf: bootstrap.lc._ftk
    method_1402!: typeof Entity.prototype.method_1402;
    // 789 obf: bootstrap.lc._ftm
    method_1403!: typeof Entity.prototype.method_1403;
    // 789 obf: bootstrap.lc._fto
    method_1404!: typeof Entity.prototype.method_1404;
    // 789 obf: bootstrap.lc._ftq
    method_1005!: typeof Entity.prototype.method_1005;
    // 789 obf: bootstrap.lc._fts
    method_1405!: typeof Entity.prototype.method_1405;
    // 789 obf: bootstrap.lc._ftt
    method_1391!: typeof Entity.prototype.method_1391;
    // 789 obf: bootstrap.lc._ftu
    method_1406!: typeof Entity.prototype.method_1406;
    // 789 obf: bootstrap.lc._ftw
    method_1407!: typeof Entity.prototype.method_1407;
    // 789 obf: bootstrap.lc._ftx
    method_1408!: typeof Entity.prototype.method_1408;
    // 789 obf: bootstrap.lc._ftz
    method_1409!: typeof Entity.prototype.method_1409;
    // 789 obf: bootstrap.lc._fua
    method_1410!: typeof Entity.prototype.method_1410;
    // 789 obf: bootstrap.lc._bct
    method_573!: typeof Entity.prototype.method_573;
    // 789 obf: bootstrap.lc.getWorldPosition
    getWorldPosition!: typeof Entity.prototype.getWorldPosition;
    // 789 obf: bootstrap.lc._fuc
    method_1411!: typeof Entity.prototype.method_1411;
    // 789 obf: bootstrap.lc._fue
    method_1412!: typeof Entity.prototype.method_1412;
    // 789 obf: bootstrap.lc._fuf
    method_1415!: typeof Entity.prototype.method_1415;
    // 789 obf: bootstrap.lc._fui
    method_1416!: typeof Entity.prototype.method_1416;
    // 789 obf: bootstrap.lc._fuk
    method_1417!: typeof Entity.prototype.method_1417;
    // 789 obf: bootstrap.lc._fum
    method_1418!: typeof Entity.prototype.method_1418;
    // 789 obf: bootstrap.lc._fun
    method_1419!: typeof Entity.prototype.method_1419;
    // 789 obf: bootstrap.lc._fup
    method_1420!: typeof Entity.prototype.method_1420;
    // 789 obf: bootstrap.lc._fut
    method_1421!: typeof Entity.prototype.method_1421;
    // 789 obf: bootstrap.lc._fuu
    method_1422!: typeof Entity.prototype.method_1422;
    // 789 obf: bootstrap.lc._fuw
    method_1423!: typeof Entity.prototype.method_1423;
    // 789 obf: bootstrap.lc._fux
    method_1424!: typeof Entity.prototype.method_1424;
    // 789 obf: bootstrap.lc._fvd
    method_1425!: typeof Entity.prototype.method_1425;
    // 789 obf: bootstrap.lc._fvf
    method_1426!: typeof Entity.prototype.method_1426;
    // 789 obf: bootstrap.lc._fvh
    method_1427!: typeof Entity.prototype.method_1427;
    // 789 obf: bootstrap.lc._fvj
    method_1428!: typeof Entity.prototype.method_1428;
    // 789 obf: bootstrap.lc._fvn
    method_1431!: typeof Entity.prototype.method_1431;
    // 789 obf: bootstrap.lc._fvp
    method_1432!: typeof Entity.prototype.method_1432;
    // 789 obf: bootstrap.lc._fvr
    method_1433!: typeof Entity.prototype.method_1433;
    // 789 obf: bootstrap.lc._fvt
    method_1434!: typeof Entity.prototype.method_1434;
    // 789 obf: bootstrap.lc.node
    node!: {
        method_1005: () => { getHeight: () => number };
        method_1405: (arg0: Float32Array<ArrayBufferLike>) => void;
        method_422: (arg0: unknown) => void;
        method_1435: () => Float32Array<ArrayBufferLike>;
    } | null;
    // 789 obf: bootstrap.lc.parent
    parent!: { method_1404: unknown } | null;
    // 789 obf: bootstrap.lc._fry
    field_1407!: number;
    // 789 obf: bootstrap.lc._frz
    field_1408: { field_1409: unknown; field_1410: unknown }[] | undefined;
    // 789 obf: bootstrap.lc.level
    level!: number;
    // 789 obf: bootstrap.lc._fqy
    field_1411: unknown;
    // 789 obf: bootstrap.lc._fsa
    field_1412!: number;
    // 789 obf: bootstrap.lc._fsb
    field_1413!: number;
    // 789 obf: bootstrap.lc._fsd
    field_1414!: boolean;
    // 789 obf: bootstrap.lc._fse
    field_1415: unknown;
    // 789 obf: bootstrap.lc._fsf
    field_1416!: boolean;
    // 789 obf: bootstrap.lc._fsh
    field_1417!: number;
    // 789 obf: bootstrap.lc._fuh
    field_1418: unknown;
    // 789 obf: bootstrap.lc._fsj
    field_1419!: boolean;
    // 789 obf: bootstrap.lc._fsl
    field_1420!: boolean;
    // 789 obf: bootstrap.lc._fsn
    field_1421!: boolean;

    // 789 obf: bootstrap.brv.<init>
    constructor(
        arg0: typeof TerrainImpostor.prototype.field_259,
        arg1: GraphNode,
        arg2: unknown,
        arg3: typeof TerrainImpostor.prototype.world,
        arg4: number,
        arg5: number
    ) {
        if (arg0 === undefined || arg1 === undefined || arg2 === undefined || arg3 === undefined || arg4 === undefined || arg5 === undefined) {
            throw new Error('504 ');
        }
        this.field_259 = undefined;
        this.squareX = undefined;
        this.squareZ = undefined;
        this.texture = undefined;
        this.world = undefined;
        this.field_3698 = undefined;
        this.field_3699 = 16;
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
        )(this, Entity, arg1, arg2, arg3, EntityType.field_1677, -1);
        this.field_259 = arg0;
        this.world = arg3;
        this.squareX = arg4;
        this.squareZ = arg5;
        this.method_1405(AABB(new Float32Array([0, -5, 0]), new Float32Array([MapConstants.field_113, 5, MapConstants.field_113])));
    }

    // 789 obf: bootstrap.brv._jc
    method_135(): void {
        if (this.field_3698 !== undefined) {
            this.field_259!.gl.deleteBuffer(this.field_3698);
            this.field_3698 = undefined;
        }
    }

    // 789 obf: bootstrap.brv._iv
    method_1414(arg0?: unknown, arg1?: unknown, arg2?: unknown, arg3?: unknown, arg4?: unknown): void {
        if (this.field_3698 === undefined) {
            this.method_3339();
        }
        const var1 = this.field_3698 !== undefined;
        this.method_1417(var1);
        this.method_1419(var1);
        this.method_1412(DrawableSortFlags.field_1555);
    }

    // 789 obf: bootstrap.brv._ctt
    method_3339(): undefined {
        const var1 = this.world!.method_1903().method_1858(this.field_259);
        if (var1 === undefined || var1 === null) {
            return;
        }
        this.texture = var1.texture as { method_178: () => unknown } | undefined;
        let var2: ArrayBuffer | undefined = new ArrayBuffer(this.field_3699 * 6);
        let var3: Uint16Array<ArrayBuffer> | undefined = new Uint16Array(var2);
        let var4: Float32Array<ArrayBuffer> | undefined = new Float32Array(var2);
        let var5 = 0;
        const var6 = this.squareX! * var1.field_1875;
        const var7 = this.squareZ! * var1.field_1876;
        const var8 = var6 + var1.field_1875;
        const var9 = var7 + var1.field_1876;
        const var10 = 0;
        const var11 = 0;
        const var12 = MapConstants.field_113;
        const var13 = MapConstants.field_113;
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
        this.field_3698 = this.field_259!.gl.createBuffer();
        this.field_259!.gl.bindBuffer(this.field_259!.gl.ARRAY_BUFFER, this.field_3698);
        this.field_259!.gl.bufferData(this.field_259!.gl.ARRAY_BUFFER, var2, this.field_259!.gl.STATIC_DRAW);
        var2 = undefined;
        var3 = undefined;
        var4 = undefined;
    }

    // 789 obf: bootstrap.brv._ir
    method_647(arg0: DrawableQueueManager, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown): void;
    method_647(this: TerrainImpostor, arg0: DrawableQueueManager, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown): void {
        const var1 = DrawCommandPool.allocate(DrawCommandType.field_726, method_4770);
        (var1 as { drawEyeDepth: unknown }).drawEyeDepth = arg0.drawEyeDepth;
        (var1 as { field_3700: TerrainImpostor }).field_3700 = this;
        (var1 as { field_699: unknown }).field_699 = arg1;
        (var1 as { field_3550: unknown }).field_3550 = arg2;
        (var1 as { field_3551: unknown }).field_3551 = arg3;
        (var1 as { alphaMode: unknown }).alphaMode = arg4;
        arg0.append(var1);
    }

    // 789 obf: bootstrap.brv._it
    mainDraw(arg0: ViewTransforms, arg1: Float32Array | number[], arg2?: unknown, arg3?: unknown): void {
        this.field_259!.setBlendState(true);
        const var1 = ShaderManager.getShader(ShaderType.field_680.id, new EffectList([EffectType.field_597]));
        ShaderManager.method_507(var1, true);
        this.field_259!.gl.bindBuffer(this.field_259!.gl.ARRAY_BUFFER, this.field_3698!);
        const var2 = this.field_259!.bindTexture(TextureUnits.field_246, this.texture!.method_178(), this.field_259!.gl.TEXTURE_2D);
        this.field_259!.gl.uniform1i(var1.method_488(ShaderElement.field_357.id)!, var2);
        mat4.method_371(arg0.field_943, arg1, field_6116);
        mat4.method_371(arg0.projectionMatrix, field_6116, field_6116);
        this.field_259!.gl.uniformMatrix4fv(var1.method_488(ShaderElement.field_340.id)!, false, field_6116);
        this.field_259!.gl.vertexAttribPointer(
            var1.method_490(ShaderElement.field_459.id),
            3,
            this.field_259!.gl.FLOAT,
            false,
            this.field_3699,
            0
        );
        this.field_259!.gl.vertexAttribPointer(
            var1.method_490(ShaderElement.field_466.id),
            2,
            this.field_259!.gl.SHORT,
            false,
            this.field_3699,
            12
        );
        this.field_259!.gl.drawArrays(this.field_259!.field_854, 0, 6);
        this.field_259!.method_865();
        this.field_259!.method_866(2);
        this.field_259!.method_511();
    }
    static {
        Object.setPrototypeOf(this.prototype, Entity.prototype);
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_67', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
// 789 obf: bootstrap.brv.b
class TerrainImpostorBInstanceImpl {
    // 789 obf: bootstrap.brv.b._bqh
    shaderTypeID: number;
    // 789 obf: bootstrap.brv.b._ctv
    field_3700: { mainDraw: (arg0: undefined, arg1: undefined, arg2: undefined, arg3: undefined) => void } | undefined;
    // 789 obf: bootstrap.brv.b._bqo
    field_699: undefined;
    // 789 obf: bootstrap.brv.b._ctw
    field_3550: undefined;
    // 789 obf: bootstrap.brv.b._cty
    field_3551: undefined;
    // 789 obf: bootstrap.brv.b._cua
    alphaMode: undefined;
    // 789 obf: bootstrap.bqf._dvk
    field_703: unknown;
    // 789 obf: bootstrap.bqf._brj
    drawEyeDepth!: number;
    // 789 obf: bootstrap.bqf._fzd
    field_737!: boolean;
    // 789 obf: bootstrap.bqf._olo
    field_738!: number;
    // 789 obf: bootstrap.bqf._fzf
    field_739!: boolean;

    // 789 obf: bootstrap.brv.b.<init>
    constructor() {
        (BrowserRuntime.method_36 as (arg0: TerrainImpostorBInstance, arg1: typeof DrawCommand) => void)(this, DrawCommand);
        this.shaderTypeID = ShaderType.field_665.id;
        this.field_3700 = undefined;
        this.field_699 = undefined;
        this.field_3550 = undefined;
        this.field_3551 = undefined;
        this.alphaMode = undefined;
    }

    // 789 obf: bootstrap.brv.b._bbn
    execute(): void {
        this.field_3700!.mainDraw(this.field_699, this.field_3550, this.field_3551, this.alphaMode);
    }
    static {
        Object.setPrototypeOf(this.prototype, DrawCommand.prototype);
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_67', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}

// 789 obf: bootstrap.brv.d
const method_4770 = () => {
    return new TerrainImpostorBInstanceImpl();
};
