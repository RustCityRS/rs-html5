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

// 854 obf: bootstrap.ed.b
type TerrainImpostorBInstance = TerrainImpostorBInstanceImpl;

// 854 obf: bootstrap.ed.c
const field_5336 = mat4.method_22();
// 854 obf: bootstrap.ed
export class TerrainImpostor {
    // 854 obf: bootstrap.ed._bi
    field_261:
        | {
              gl: WebGLRenderingContext;
              setBlendState: (arg0: boolean) => void;
              bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;
              field_443: number;
              method_731: () => void;
              method_732: (arg0: number) => void;
              method_326: () => void;
          }
        | undefined;
    // 854 obf: bootstrap.ed._cut
    squareX: number | undefined;
    // 854 obf: bootstrap.ed._cuv
    squareZ: number | undefined;
    // 854 obf: bootstrap.ed.texture
    texture: { method_130: () => unknown } | undefined;
    // 854 obf: bootstrap.ed._cku
    world:
        | {
              method_1498: () => {
                  method_1499: (
                      arg0:
                          | {
                                gl: unknown;
                                setBlendState: unknown;
                                bindTexture: unknown;
                                field_443: unknown;
                                method_731: unknown;
                                method_732: unknown;
                                method_326: unknown;
                            }
                          | undefined
                  ) => { texture: unknown; field_1520: number; field_1521: number };
              };
          }
        | undefined;
    // 854 obf: bootstrap.ed._cux
    field_1522: WebGLBuffer | null | undefined;
    // 854 obf: bootstrap.ed._cuy
    field_1523: number;
    // 854 obf: bootstrap.bui._fui
    method_300!: typeof Entity.prototype.method_300;
    // 854 obf: bootstrap.bui._ftn
    field_435!: number;
    // 854 obf: bootstrap.bui._fue
    method_1079!: () => GraphNode;
    // 854 obf: bootstrap.bui._fug
    method_778!: typeof Entity.prototype.method_778;
    // 854 obf: bootstrap.bui._fuh
    method_1445!: typeof Entity.prototype.method_1445;
    // 854 obf: bootstrap.bui._fuk
    method_1446!: typeof Entity.prototype.method_1446;
    // 854 obf: bootstrap.bui._ful
    method_1447!: typeof Entity.prototype.method_1447;
    // 854 obf: bootstrap.bui._fum
    method_1448!: typeof Entity.prototype.method_1448;
    // 854 obf: bootstrap.bui._fun
    method_1449!: typeof Entity.prototype.method_1449;
    // 854 obf: bootstrap.bui._fuo
    method_1450!: typeof Entity.prototype.method_1450;
    // 854 obf: bootstrap.bui._fuq
    method_1451!: typeof Entity.prototype.method_1451;
    // 854 obf: bootstrap.bui._fut
    method_1452!: typeof Entity.prototype.method_1452;
    // 854 obf: bootstrap.bui._fuv
    method_1453!: typeof Entity.prototype.method_1453;
    // 854 obf: bootstrap.bui._fuw
    method_1454!: typeof Entity.prototype.method_1454;
    // 854 obf: bootstrap.bui._fuy
    method_1455!: typeof Entity.prototype.method_1455;
    // 854 obf: bootstrap.bui._fuz
    method_1456!: typeof Entity.prototype.method_1456;
    // 854 obf: bootstrap.bui._fva
    method_1457!: typeof Entity.prototype.method_1457;
    // 854 obf: bootstrap.bui._fvc
    method_89!: typeof Entity.prototype.method_89;
    // 854 obf: bootstrap.bui._fvd
    method_1458!: typeof Entity.prototype.method_1458;
    // 854 obf: bootstrap.bui._fve
    method_989!: typeof Entity.prototype.method_989;
    // 854 obf: bootstrap.bui._fvg
    method_1459!: typeof Entity.prototype.method_1459;
    // 854 obf: bootstrap.bui._fvh
    method_1460!: typeof Entity.prototype.method_1460;
    // 854 obf: bootstrap.bui._fvj
    method_1461!: typeof Entity.prototype.method_1461;
    // 854 obf: bootstrap.bui._fvl
    method_1462!: typeof Entity.prototype.method_1462;
    // 854 obf: bootstrap.bui._fvm
    method_1463!: typeof Entity.prototype.method_1463;
    // 854 obf: bootstrap.bui._bdg
    method_828!: typeof Entity.prototype.method_828;
    // 854 obf: bootstrap.bui.getWorldPosition
    getWorldPosition!: typeof Entity.prototype.getWorldPosition;
    // 854 obf: bootstrap.bui._fvo
    method_1464!: typeof Entity.prototype.method_1464;
    // 854 obf: bootstrap.bui._fvp
    method_1465!: typeof Entity.prototype.method_1465;
    // 854 obf: bootstrap.bui._jk
    method_1466!: typeof Entity.prototype.method_1466;
    // 854 obf: bootstrap.bui._fvr
    method_1468!: typeof Entity.prototype.method_1468;
    // 854 obf: bootstrap.bui._fvu
    method_1469!: typeof Entity.prototype.method_1469;
    // 854 obf: bootstrap.bui._fvw
    method_1470!: typeof Entity.prototype.method_1470;
    // 854 obf: bootstrap.bui._fvy
    method_1471!: typeof Entity.prototype.method_1471;
    // 854 obf: bootstrap.bui._fwa
    method_1472!: typeof Entity.prototype.method_1472;
    // 854 obf: bootstrap.bui._fwb
    method_1473!: typeof Entity.prototype.method_1473;
    // 854 obf: bootstrap.bui._fwc
    method_1474!: typeof Entity.prototype.method_1474;
    // 854 obf: bootstrap.bui._fwe
    method_1475!: typeof Entity.prototype.method_1475;
    // 854 obf: bootstrap.bui._fwg
    method_1476!: typeof Entity.prototype.method_1476;
    // 854 obf: bootstrap.bui._fwh
    method_1477!: typeof Entity.prototype.method_1477;
    // 854 obf: bootstrap.bui._fwl
    method_1478!: typeof Entity.prototype.method_1478;
    // 854 obf: bootstrap.bui._fwn
    method_1479!: typeof Entity.prototype.method_1479;
    // 854 obf: bootstrap.bui._fwp
    method_1480!: typeof Entity.prototype.method_1480;
    // 854 obf: bootstrap.bui._fwr
    method_1481!: typeof Entity.prototype.method_1481;
    // 854 obf: bootstrap.bui._fwt
    method_1482!: typeof Entity.prototype.method_1482;
    // 854 obf: bootstrap.bui._jr
    method_1483!: typeof Entity.prototype.method_1483;
    // 854 obf: bootstrap.bui._fwu
    method_1484!: typeof Entity.prototype.method_1484;
    // 854 obf: bootstrap.bui._fww
    method_1485!: typeof Entity.prototype.method_1485;
    // 854 obf: bootstrap.bui._fwy
    method_1486!: typeof Entity.prototype.method_1486;
    // 854 obf: bootstrap.bui._fxa
    method_1487!: typeof Entity.prototype.method_1487;
    // 854 obf: bootstrap.bui.node
    node!: {
        method_89: () => { getHeight: () => number };
        method_1458: (arg0: Float32Array<ArrayBufferLike>) => void;
        method_48: (arg0: unknown) => void;
        method_1488: () => Float32Array<ArrayBufferLike>;
    } | null;
    // 854 obf: bootstrap.bui.parent
    parent!: { method_1457: unknown } | null;
    // 854 obf: bootstrap.bui._ftp
    field_1503!: number;
    // 854 obf: bootstrap.bui._ftq
    field_1504: { field_1505: unknown; field_1506: unknown }[] | undefined;
    // 854 obf: bootstrap.bui.level
    level!: number;
    // 854 obf: bootstrap.bui._fso
    field_1507: unknown;
    // 854 obf: bootstrap.bui._ftr
    field_1508!: number;
    // 854 obf: bootstrap.bui._ftt
    field_1509!: number;
    // 854 obf: bootstrap.bui._ftv
    field_1510!: boolean;
    // 854 obf: bootstrap.bui._ftw
    field_1511: unknown;
    // 854 obf: bootstrap.bui._ftx
    field_1512!: boolean;
    // 854 obf: bootstrap.bui._ftz
    field_1513!: number;
    // 854 obf: bootstrap.bui._fvs
    field_1514: unknown;
    // 854 obf: bootstrap.bui._fua
    field_1515!: boolean;
    // 854 obf: bootstrap.bui._fub
    field_1516!: boolean;
    // 854 obf: bootstrap.bui._fud
    field_1517!: boolean;

    // 854 obf: bootstrap.ed.<init>
    constructor(
        arg0: typeof TerrainImpostor.prototype.field_261,
        arg1: GraphNode,
        arg2: unknown,
        arg3: typeof TerrainImpostor.prototype.world,
        arg4: number,
        arg5: number
    ) {
        if (arg0 === undefined || arg1 === undefined || arg2 === undefined || arg3 === undefined || arg4 === undefined || arg5 === undefined) {
            throw new Error('1059 ');
        }
        this.field_261 = undefined;
        this.squareX = undefined;
        this.squareZ = undefined;
        this.texture = undefined;
        this.world = undefined;
        this.field_1522 = undefined;
        this.field_1523 = 16;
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
        )(this, Entity, arg1, arg2, arg3, EntityType.field_1055, -1);
        this.field_261 = arg0;
        this.world = arg3;
        this.squareX = arg4;
        this.squareZ = arg5;
        this.method_1458(AABB(new Float32Array([0, -5, 0]), new Float32Array([MapConstants.field_994, 5, MapConstants.field_994])));
    }

    // 854 obf: bootstrap.ed._jl
    method_302(): void {
        if (this.field_1522 !== undefined) {
            this.field_261!.gl.deleteBuffer(this.field_1522);
            this.field_1522 = undefined;
        }
    }

    // 854 obf: bootstrap.ed._jh
    method_1467(arg0?: unknown, arg1?: unknown, arg2?: unknown, arg3?: unknown, arg4?: unknown): void {
        if (this.field_1522 === undefined) {
            this.method_1497();
        }
        const var1 = this.field_1522 !== undefined;
        this.method_1470(var1);
        this.method_1472(var1);
        this.method_1465(DrawableSortFlags.field_1499);
    }

    // 854 obf: bootstrap.ed._cuz
    method_1497(): undefined {
        const var1 = this.world!.method_1498().method_1499(this.field_261);
        if (var1 === undefined || var1 === null) {
            return;
        }
        this.texture = var1.texture as { method_130: () => unknown } | undefined;
        let var2: ArrayBuffer | undefined = new ArrayBuffer(this.field_1523 * 6);
        let var3: Uint16Array<ArrayBuffer> | undefined = new Uint16Array(var2);
        let var4: Float32Array<ArrayBuffer> | undefined = new Float32Array(var2);
        let var5 = 0;
        const var6 = this.squareX! * var1.field_1520;
        const var7 = this.squareZ! * var1.field_1521;
        const var8 = var6 + var1.field_1520;
        const var9 = var7 + var1.field_1521;
        const var10 = 0;
        const var11 = 0;
        const var12 = MapConstants.field_994;
        const var13 = MapConstants.field_994;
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
        this.field_1522 = this.field_261!.gl.createBuffer();
        this.field_261!.gl.bindBuffer(this.field_261!.gl.ARRAY_BUFFER, this.field_1522);
        this.field_261!.gl.bufferData(this.field_261!.gl.ARRAY_BUFFER, var2, this.field_261!.gl.STATIC_DRAW);
        var2 = undefined;
        var3 = undefined;
        var4 = undefined;
    }

    // 854 obf: bootstrap.ed._jf
    method_612(arg0: DrawableQueueManager, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown): void;
    method_612(this: TerrainImpostor, arg0: DrawableQueueManager, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown): void {
        const var1 = DrawCommandPool.allocate(DrawCommandType.field_718, method_4616);
        (var1 as { drawEyeDepth: unknown }).drawEyeDepth = arg0.drawEyeDepth;
        (var1 as { field_1524: TerrainImpostor }).field_1524 = this;
        (var1 as { field_413: unknown }).field_413 = arg1;
        (var1 as { field_1525: unknown }).field_1525 = arg2;
        (var1 as { field_1526: unknown }).field_1526 = arg3;
        (var1 as { alphaMode: unknown }).alphaMode = arg4;
        arg0.append(var1);
    }

    // 854 obf: bootstrap.ed._jg
    mainDraw(arg0: ViewTransforms, arg1: Float32Array | number[], arg2?: unknown, arg3?: unknown): void {
        this.field_261!.setBlendState(true);
        const var1 = ShaderManager.method_259(ShaderType.field_392.id, new EffectList([EffectType.field_309]));
        ShaderManager.method_288(var1, true);
        this.field_261!.gl.bindBuffer(this.field_261!.gl.ARRAY_BUFFER, this.field_1522!);
        const var2 = this.field_261!.bindTexture(TextureUnits.field_249, this.texture!.method_130(), this.field_261!.gl.TEXTURE_2D);
        this.field_261!.gl.uniform1i(var1.method_274(ShaderElement.field_118.id)!, var2);
        mat4.method_24(arg0.viewMatrix, arg1, field_5336);
        mat4.method_24(arg0.projectionMatrix, field_5336, field_5336);
        this.field_261!.gl.uniformMatrix4fv(var1.method_274(ShaderElement.field_101.id)!, false, field_5336);
        this.field_261!.gl.vertexAttribPointer(
            var1.method_276(ShaderElement.field_220.id),
            3,
            this.field_261!.gl.FLOAT,
            false,
            this.field_1523,
            0
        );
        this.field_261!.gl.vertexAttribPointer(
            var1.method_276(ShaderElement.field_227.id),
            2,
            this.field_261!.gl.SHORT,
            false,
            this.field_1523,
            12
        );
        this.field_261!.gl.drawArrays(this.field_261!.field_443, 0, 6);
        this.field_261!.method_731();
        this.field_261!.method_732(2);
        this.field_261!.method_326();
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
// 854 obf: bootstrap.ed.b
class TerrainImpostorBInstanceImpl {
    // 854 obf: bootstrap.ed.b._bqp
    shaderTypeID: number;
    // 854 obf: bootstrap.ed.b._cvb
    field_1524: { mainDraw: (arg0: undefined, arg1: undefined, arg2: undefined, arg3: undefined) => void } | undefined;
    // 854 obf: bootstrap.ed.b._bqw
    field_413: undefined;
    // 854 obf: bootstrap.ed.b._cvc
    field_1525: undefined;
    // 854 obf: bootstrap.ed.b._cve
    field_1526: undefined;
    // 854 obf: bootstrap.ed.b._cvg
    alphaMode: undefined;
    // 854 obf: bootstrap.yl._duv
    field_399: unknown;
    // 854 obf: bootstrap.yl._brv
    drawEyeDepth!: number;
    // 854 obf: bootstrap.yl._gaj
    field_711!: boolean;
    // 854 obf: bootstrap.yl._ozw
    field_712!: number;
    // 854 obf: bootstrap.yl._gak
    field_713!: boolean;

    // 854 obf: bootstrap.ed.b.<init>
    constructor() {
        (BrowserRuntime.method_16 as (arg0: TerrainImpostorBInstance, arg1: typeof DrawCommand) => void)(this, DrawCommand);
        this.shaderTypeID = ShaderType.field_377.id;
        this.field_1524 = undefined;
        this.field_413 = undefined;
        this.field_1525 = undefined;
        this.field_1526 = undefined;
        this.alphaMode = undefined;
    }

    // 854 obf: bootstrap.ed.b._bcb
    execute(): void {
        this.field_1524!.mainDraw(this.field_413, this.field_1525, this.field_1526, this.alphaMode);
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

// 854 obf: bootstrap.ed.d
const method_4616 = () => {
    return new TerrainImpostorBInstanceImpl();
};
