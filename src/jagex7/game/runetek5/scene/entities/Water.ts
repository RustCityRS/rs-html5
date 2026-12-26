import { BrowserRuntime } from '../../../../core/platform/BrowserRuntime';
import type { GraphNode } from '../../../../graphics/runetek7/scenegraph/GraphNode';

import { mat3_ } from '../../../../glMatrix/mat3';
import { mat4 } from '../../../../glMatrix/mat4';
import { EffectId } from '../../../../graphics/runetek7/effects/EffectId';
import { EffectManager } from '../../../../graphics/runetek7/effects/EffectManager';
import { ReflectionManager } from '../../../../graphics/runetek7/reflection/ReflectionManager';
import { DrawableSortFlags } from '../../../../graphics/runetek7/renderer/DrawableSortFlags';
import { AABB } from '../../../../math/primitives/AABB';
import { Entity } from '../Entity';
import { EntityType } from '../EntityType';

// Candidate method: _jf = gatherDrawCommands

// 854 obf: bootstrap.so.b
const field_5466 = new Float32Array(3);
// 854 obf: bootstrap.so.d
const field_5467 = [0, 0, 0];
// 854 obf: bootstrap.so.a
const field_5468 = [0, 1, 0];
// 854 obf: bootstrap.so
export class Water {
    // 854 obf: bootstrap.so._bzq
    patchData:
        | {
              method_129: () => void;
              method_1889: () => { width: number; patchOrigin: number[]; length: number; rotation: Float32Array | number[] };
              method_128: () => void;
              method_612: (
                  arg0: unknown,
                  arg1: unknown,
                  arg2: unknown,
                  arg3: unknown,
                  arg4: Float32Array,
                  arg5: Float32Array | undefined
              ) => void;
              method_755: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: Float32Array, arg4: Float32Array | undefined) => void;
          }
        | undefined;
    // 854 obf: bootstrap.so._bra
    field_770: Float32Array;
    // 854 obf: bootstrap.so._bzs
    field_1711: number;
    // 854 obf: bootstrap.so._brb
    field_771: Float32Array | undefined;
    // 854 obf: bootstrap.bui._fue
    method_1079!: () => GraphNode;
    // 854 obf: bootstrap.bui._fug
    method_778!: typeof Entity.prototype.method_778;
    // 854 obf: bootstrap.bui._fuh
    method_1445!: typeof Entity.prototype.method_1445;
    // 854 obf: bootstrap.bui._fui
    method_300!: typeof Entity.prototype.method_300;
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
    // 854 obf: bootstrap.bui._ftn
    field_435!: number;
    // 854 obf: bootstrap.bui._ftp
    field_1503!: number;
    // 854 obf: bootstrap.bui._ftq
    field_1504: { field_1505: unknown; field_1506: unknown }[] | undefined;
    // 854 obf: bootstrap.bui.level
    level!: number;
    // 854 obf: bootstrap.bui._fso
    field_1507: unknown;
    // 854 obf: bootstrap.bui._cku
    world!: {
        method_1489: () => { method_1490: (arg0: number, arg1: number) => boolean };
        method_1491: () => { method_1492: (arg0: number, arg1: number, arg2: number, arg3: boolean, arg4: unknown) => number };
    } | null;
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

    // 854 obf: bootstrap.so.<init>
    constructor(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown);
    // 854 obf: bootstrap.so.<init>
    constructor(arg0?: GraphNode, arg1?: unknown, arg2?: unknown, arg3?: typeof Water.prototype.patchData) {
        this.patchData = undefined;
        this.field_770 = mat3_.create();
        this.field_1711 = 0;
        this.field_771 = new Float32Array(4);
        if (arg0 === undefined || arg1 === undefined || arg2 === undefined || arg3 === undefined) {
            throw new Error('1034 ');
        }

        BrowserRuntime.method_16(this, Entity, arg0, arg1, arg2, EntityType.field_378, -1);
        this.patchData = arg3;
        this.patchData.method_129();
        this.field_1711 = Date.now();
        this.field_771[3] = -1;
        const var1 = this.patchData.method_1889();
        const var2 = AABB(
            new Float32Array([-var1.width / 2, var1.patchOrigin[1], -var1.length / 2]),
            new Float32Array([var1.width / 2, var1.patchOrigin[1] + 1, var1.length / 2])
        );
        var2.transform(mat4.method_55(var1.rotation, field_5467));
        this.method_1458(var2);
    }

    // 854 obf: bootstrap.so._bzu
    method_1888(): unknown {
        return this.patchData;
    }

    // 854 obf: bootstrap.so._jl
    method_302(): void {
        if (this.patchData !== undefined) {
            this.patchData.method_128();
            this.patchData = undefined;
        }
    }

    // 854 obf: bootstrap.so._jh
    method_1467(
        arg0: unknown,
        arg1: number[] | Float32Array<ArrayBufferLike>,
        arg2?: unknown,
        arg3?: unknown,
        arg4?: unknown
    ): void | undefined;
    method_1467(
        this: Water,
        arg0: unknown,
        arg1: number[] | Float32Array<ArrayBufferLike>,
        arg2?: unknown,
        arg3?: unknown,
        arg4?: unknown
    ): void | undefined {
        if (this.method_1468(arg0)) {
            if ((this as Water & { waterPatches: unknown }).waterPatches === null) {
                this.method_1470(false);
                return;
            }
            if (this.field_771 !== undefined && this.field_771[3] < 0) {
                this.field_771[3] = (Date.now() - this.field_1711) / 1e3 - 1;
                if (this.field_771[3] >= 0) {
                    this.field_771 = undefined;
                }
            }
            mat4.method_43(arg1, this.field_770);
            this.method_1466();
            this.method_1470(true);
        } else if (!this.method_1469()) {
            return;
        }

        const var1 = EffectManager.method_703();
        if (var1!.method_126(EffectId.field_87)) {
            this.method_1472(false);
            return;
        }
        if (ReflectionManager.method_344()) {
            this.method_1472(false);
            return;
        }
        this.method_1472(true);
    }

    // 854 obf: bootstrap.so._jf
    method_612(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4?: unknown): void {
        this.patchData!.method_612(arg0, arg3, arg1, arg2, this.field_770, this.field_771);
    }

    // 854 obf: bootstrap.so._jg
    mainDraw(arg0: unknown, arg1: unknown, arg2: unknown, arg3?: unknown): void {
        this.patchData!.method_755(arg2, arg0, arg1, this.field_770, this.field_771);
    }

    // 854 obf: bootstrap.so._jk
    method_1466(): void {
        this.method_1465(DrawableSortFlags.field_1500);
    }

    // 854 obf: bootstrap.so._bzw
    method_1673(arg0: unknown, arg1: Float32Array | number[]): void {
        const var1 = this.patchData!.method_1889();
        const var2 = mat4.create();
        mat4.set(arg1, var2);
        var2[12] += var1.patchOrigin[0];
        var2[14] += var1.patchOrigin[2];
        this.patchData!.method_755(1, arg0, var2, this.field_770, undefined);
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
