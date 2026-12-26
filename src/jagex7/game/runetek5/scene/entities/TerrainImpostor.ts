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

// 780 obf: bootstrap.bsc.b
type TerrainImpostorBInstance = TerrainImpostorBInstanceImpl;

// 780 obf: bootstrap.bsc.c
const field_6347 = mat4.method_22();
// 780 obf: bootstrap.bsc
export class TerrainImpostor {
    // 780 obf: bootstrap.bsc._bk
    field_266:
        | {
              gl: WebGLRenderingContext;
              setBlendState: (arg0: boolean) => void;
              bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;
              field_1068: number;
              method_986: () => void;
              method_987: (arg0: number) => void;
              method_571: () => void;
          }
        | undefined;
    // 780 obf: bootstrap.bsc._csz
    squareX: number | undefined;
    // 780 obf: bootstrap.bsc._ctb
    squareZ: number | undefined;
    // 780 obf: bootstrap.bsc.texture
    texture: { method_573: () => unknown } | undefined;
    // 780 obf: bootstrap.bsc._csx
    world:
        | {
              method_2424: () => {
                  method_2425: (
                      arg0:
                          | {
                                gl: unknown;
                                setBlendState: unknown;
                                bindTexture: unknown;
                                field_1068: unknown;
                                method_986: unknown;
                                method_987: unknown;
                                method_571: unknown;
                            }
                          | undefined
                  ) => { texture: unknown; field_3205: number; field_3206: number };
              };
          }
        | undefined;
    // 780 obf: bootstrap.bsc._ctc
    field_3903: WebGLBuffer | null | undefined;
    // 780 obf: bootstrap.bsc._ctd
    field_3904: number;
    // 780 obf: bootstrap.kf._fql
    method_604!: typeof Entity.prototype.method_604;
    // 780 obf: bootstrap.kf._fpm
    field_855!: number;
    // 780 obf: bootstrap.kf._fsx
    method_1429!: typeof Entity.prototype.method_1429;
    // 780 obf: bootstrap.kf._jb
    method_1430!: typeof Entity.prototype.method_1430;
    // 780 obf: bootstrap.kf._io
    method_1414!: typeof Entity.prototype.method_1414;
    // 780 obf: bootstrap.kf._fqg
    method_1100!: () => GraphNode;
    // 780 obf: bootstrap.kf._fqi
    method_1090!: typeof Entity.prototype.method_1090;
    // 780 obf: bootstrap.kf._fqk
    method_1393!: typeof Entity.prototype.method_1393;
    // 780 obf: bootstrap.kf._fqn
    method_1394!: typeof Entity.prototype.method_1394;
    // 780 obf: bootstrap.kf._fqo
    method_1395!: typeof Entity.prototype.method_1395;
    // 780 obf: bootstrap.kf._fqq
    method_1396!: typeof Entity.prototype.method_1396;
    // 780 obf: bootstrap.kf._fqs
    method_1397!: typeof Entity.prototype.method_1397;
    // 780 obf: bootstrap.kf._fqu
    method_1398!: typeof Entity.prototype.method_1398;
    // 780 obf: bootstrap.kf._fqv
    method_1399!: typeof Entity.prototype.method_1399;
    // 780 obf: bootstrap.kf._fqw
    method_1400!: typeof Entity.prototype.method_1400;
    // 780 obf: bootstrap.kf._fqx
    method_1401!: typeof Entity.prototype.method_1401;
    // 780 obf: bootstrap.kf._fqy
    method_1402!: typeof Entity.prototype.method_1402;
    // 780 obf: bootstrap.kf._fqz
    method_1403!: typeof Entity.prototype.method_1403;
    // 780 obf: bootstrap.kf._fra
    method_1404!: typeof Entity.prototype.method_1404;
    // 780 obf: bootstrap.kf._frc
    method_1405!: typeof Entity.prototype.method_1405;
    // 780 obf: bootstrap.kf._frd
    method_1058!: typeof Entity.prototype.method_1058;
    // 780 obf: bootstrap.kf._fre
    method_1406!: typeof Entity.prototype.method_1406;
    // 780 obf: bootstrap.kf._frg
    method_1359!: typeof Entity.prototype.method_1359;
    // 780 obf: bootstrap.kf._frh
    method_1407!: typeof Entity.prototype.method_1407;
    // 780 obf: bootstrap.kf._frj
    method_1408!: typeof Entity.prototype.method_1408;
    // 780 obf: bootstrap.kf._frl
    method_1409!: typeof Entity.prototype.method_1409;
    // 780 obf: bootstrap.kf._frn
    method_1410!: typeof Entity.prototype.method_1410;
    // 780 obf: bootstrap.kf._fro
    method_1411!: typeof Entity.prototype.method_1411;
    // 780 obf: bootstrap.kf._bdj
    method_842!: typeof Entity.prototype.method_842;
    // 780 obf: bootstrap.kf.getWorldPosition
    getWorldPosition!: typeof Entity.prototype.getWorldPosition;
    // 780 obf: bootstrap.kf._frq
    method_1412!: typeof Entity.prototype.method_1412;
    // 780 obf: bootstrap.kf._frs
    method_1413!: typeof Entity.prototype.method_1413;
    // 780 obf: bootstrap.kf._frt
    method_1415!: typeof Entity.prototype.method_1415;
    // 780 obf: bootstrap.kf._frx
    method_1416!: typeof Entity.prototype.method_1416;
    // 780 obf: bootstrap.kf._frz
    method_1417!: typeof Entity.prototype.method_1417;
    // 780 obf: bootstrap.kf._fsb
    method_1418!: typeof Entity.prototype.method_1418;
    // 780 obf: bootstrap.kf._fsd
    method_1419!: typeof Entity.prototype.method_1419;
    // 780 obf: bootstrap.kf._fsf
    method_1420!: typeof Entity.prototype.method_1420;
    // 780 obf: bootstrap.kf._fsh
    method_1421!: typeof Entity.prototype.method_1421;
    // 780 obf: bootstrap.kf._fsj
    method_1422!: typeof Entity.prototype.method_1422;
    // 780 obf: bootstrap.kf._fsk
    method_1423!: typeof Entity.prototype.method_1423;
    // 780 obf: bootstrap.kf._fsm
    method_1424!: typeof Entity.prototype.method_1424;
    // 780 obf: bootstrap.kf._fsr
    method_1425!: typeof Entity.prototype.method_1425;
    // 780 obf: bootstrap.kf._fst
    method_1426!: typeof Entity.prototype.method_1426;
    // 780 obf: bootstrap.kf._fsv
    method_1427!: typeof Entity.prototype.method_1427;
    // 780 obf: bootstrap.kf._fsw
    method_1428!: typeof Entity.prototype.method_1428;
    // 780 obf: bootstrap.kf._fsz
    method_1431!: typeof Entity.prototype.method_1431;
    // 780 obf: bootstrap.kf._ftb
    method_1432!: typeof Entity.prototype.method_1432;
    // 780 obf: bootstrap.kf._fte
    method_1433!: typeof Entity.prototype.method_1433;
    // 780 obf: bootstrap.kf._ftg
    method_1434!: typeof Entity.prototype.method_1434;
    // 780 obf: bootstrap.kf.node
    node!: {
        method_1058: () => { getHeight: () => number };
        method_1406: (arg0: Float32Array<ArrayBufferLike>) => void;
        method_46: (arg0: unknown) => void;
        method_1435: () => Float32Array<ArrayBufferLike>;
    } | null;
    // 780 obf: bootstrap.kf.parent
    parent!: { method_1405: unknown } | null;
    // 780 obf: bootstrap.kf._fpo
    field_1393!: number;
    // 780 obf: bootstrap.kf._fpq
    field_1394: { field_1395: unknown; field_1396: unknown }[] | undefined;
    // 780 obf: bootstrap.kf.level
    level!: number;
    // 780 obf: bootstrap.kf._fon
    field_1397: unknown;
    // 780 obf: bootstrap.kf._fpt
    field_1398!: number;
    // 780 obf: bootstrap.kf._fpv
    field_1399!: number;
    // 780 obf: bootstrap.kf._fpx
    field_1400!: boolean;
    // 780 obf: bootstrap.kf._fpz
    field_1401: unknown;
    // 780 obf: bootstrap.kf._fqa
    field_1402!: boolean;
    // 780 obf: bootstrap.kf._fqb
    field_1403!: number;
    // 780 obf: bootstrap.kf._frv
    field_1404: unknown;
    // 780 obf: bootstrap.kf._fqd
    field_1405!: boolean;
    // 780 obf: bootstrap.kf._fqe
    field_1406!: boolean;
    // 780 obf: bootstrap.kf._fqf
    field_1407!: boolean;

    // 780 obf: bootstrap.bsc.<init>
    constructor(
        arg0: typeof TerrainImpostor.prototype.field_266,
        arg1: GraphNode,
        arg2: unknown,
        arg3: typeof TerrainImpostor.prototype.world,
        arg4: number,
        arg5: number
    ) {
        if (arg0 === undefined || arg1 === undefined || arg2 === undefined || arg3 === undefined || arg4 === undefined || arg5 === undefined) {
            throw new Error('690 ');
        }
        this.field_266 = undefined;
        this.squareX = undefined;
        this.squareZ = undefined;
        this.texture = undefined;
        this.world = undefined;
        this.field_3903 = undefined;
        this.field_3904 = 16;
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
        )(this, Entity, arg1, arg2, arg3, EntityType.field_1452, -1);
        this.field_266 = arg0;
        this.world = arg3;
        this.squareX = arg4;
        this.squareZ = arg5;
        this.method_1406(AABB(new Float32Array([0, -5, 0]), new Float32Array([MapConstants.field_949, 5, MapConstants.field_949])));
    }

    // 780 obf: bootstrap.bsc._iq
    method_607(): void {
        if (this.field_3903 !== undefined) {
            this.field_266!.gl.deleteBuffer(this.field_3903);
            this.field_3903 = undefined;
        }
    }

    // 780 obf: bootstrap.bsc._il
    method_1348(arg0?: unknown, arg1?: unknown, arg2?: unknown, arg3?: unknown, arg4?: unknown): void {
        if (this.field_3903 === undefined) {
            this.method_3653();
        }
        const var1 = this.field_3903 !== undefined;
        this.method_1417(var1);
        this.method_1419(var1);
        this.method_1413(DrawableSortFlags.field_1278);
    }

    // 780 obf: bootstrap.bsc._ctf
    method_3653(): undefined {
        const var1 = this.world!.method_2424().method_2425(this.field_266);
        if (var1 === undefined || var1 === null) {
            return;
        }
        this.texture = var1.texture as { method_573: () => unknown } | undefined;
        let var2: ArrayBuffer | undefined = new ArrayBuffer(this.field_3904 * 6);
        let var3: Uint16Array<ArrayBuffer> | undefined = new Uint16Array(var2);
        let var4: Float32Array<ArrayBuffer> | undefined = new Float32Array(var2);
        let var5 = 0;
        const var6 = this.squareX! * var1.field_3205;
        const var7 = this.squareZ! * var1.field_3206;
        const var8 = var6 + var1.field_3205;
        const var9 = var7 + var1.field_3206;
        const var10 = 0;
        const var11 = 0;
        const var12 = MapConstants.field_949;
        const var13 = MapConstants.field_949;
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
        this.field_3903 = this.field_266!.gl.createBuffer();
        this.field_266!.gl.bindBuffer(this.field_266!.gl.ARRAY_BUFFER, this.field_3903);
        this.field_266!.gl.bufferData(this.field_266!.gl.ARRAY_BUFFER, var2, this.field_266!.gl.STATIC_DRAW);
        var2 = undefined;
        var3 = undefined;
        var4 = undefined;
    }

    // 780 obf: bootstrap.bsc._ih
    method_707(arg0: DrawableQueueManager, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown): void;
    method_707(this: TerrainImpostor, arg0: DrawableQueueManager, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown): void {
        const var1 = DrawCommandPool.allocate(DrawCommandType.field_828, method_4939);
        (var1 as { drawEyeDepth: unknown }).drawEyeDepth = arg0.drawEyeDepth;
        (var1 as { field_3905: TerrainImpostor }).field_3905 = this;
        (var1 as { field_280: unknown }).field_280 = arg1;
        (var1 as { field_3742: unknown }).field_3742 = arg2;
        (var1 as { field_3906: unknown }).field_3906 = arg3;
        (var1 as { alphaMode: unknown }).alphaMode = arg4;
        arg0.append(var1);
    }

    // 780 obf: bootstrap.bsc._ij
    mainDraw(arg0: ViewTransforms, arg1: Float32Array | number[], arg2?: unknown, arg3?: unknown): void {
        this.field_266!.setBlendState(true);
        const var1 = ShaderManager.method_555(ShaderType.field_786.id, new EffectList([EffectType.field_288]));
        ShaderManager.method_564(var1, true);
        this.field_266!.gl.bindBuffer(this.field_266!.gl.ARRAY_BUFFER, this.field_3903!);
        const var2 = this.field_266!.bindTexture(TextureUnits.field_773, this.texture!.method_573(), this.field_266!.gl.TEXTURE_2D);
        this.field_266!.gl.uniform1i(var1.method_149(ShaderElement.field_80.id)!, var2);
        mat4.method_24(arg0.field_1135, arg1, field_6347);
        mat4.method_24(arg0.projectionMatrix, field_6347, field_6347);
        this.field_266!.gl.uniformMatrix4fv(var1.method_149(ShaderElement.field_63.id)!, false, field_6347);
        this.field_266!.gl.vertexAttribPointer(
            var1.method_151(ShaderElement.field_182.id),
            3,
            this.field_266!.gl.FLOAT,
            false,
            this.field_3904,
            0
        );
        this.field_266!.gl.vertexAttribPointer(
            var1.method_151(ShaderElement.field_189.id),
            2,
            this.field_266!.gl.SHORT,
            false,
            this.field_3904,
            12
        );
        this.field_266!.gl.drawArrays(this.field_266!.field_1068, 0, 6);
        this.field_266!.method_986();
        this.field_266!.method_987(2);
        this.field_266!.method_571();
    }
    static {
        Object.setPrototypeOf(this.prototype, Entity.prototype);
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_10', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
// 780 obf: bootstrap.bsc.b
class TerrainImpostorBInstanceImpl {
    // 780 obf: bootstrap.bsc.b._bqb
    shaderTypeID: number;
    // 780 obf: bootstrap.bsc.b._ctg
    field_3905: { mainDraw: (arg0: undefined, arg1: undefined, arg2: undefined, arg3: undefined) => void } | undefined;
    // 780 obf: bootstrap.bsc.b._bqh
    field_280: undefined;
    // 780 obf: bootstrap.bsc.b._cti
    field_3742: undefined;
    // 780 obf: bootstrap.bsc.b._ctj
    field_3906: undefined;
    // 780 obf: bootstrap.bsc.b._ctl
    alphaMode: undefined;
    // 780 obf: bootstrap.gi._duw
    field_793: unknown;
    // 780 obf: bootstrap.gi._brh
    drawEyeDepth!: number;
    // 780 obf: bootstrap.gi._fwm
    field_909!: boolean;
    // 780 obf: bootstrap.gi._ofu
    field_910!: number;
    // 780 obf: bootstrap.gi._fwn
    field_911!: boolean;

    // 780 obf: bootstrap.bsc.b.<init>
    constructor() {
        (BrowserRuntime.method_16 as (arg0: TerrainImpostorBInstance, arg1: typeof DrawCommand) => void)(this, DrawCommand);
        this.shaderTypeID = ShaderType.field_512.id;
        this.field_3905 = undefined;
        this.field_280 = undefined;
        this.field_3742 = undefined;
        this.field_3906 = undefined;
        this.alphaMode = undefined;
    }

    // 780 obf: bootstrap.bsc.b._bce
    execute(): void {
        this.field_3905!.mainDraw(this.field_280, this.field_3742, this.field_3906, this.alphaMode);
    }
    static {
        Object.setPrototypeOf(this.prototype, DrawCommand.prototype);
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_10', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}

// 780 obf: bootstrap.bsc.d
const method_4939 = () => {
    return new TerrainImpostorBInstanceImpl();
};
