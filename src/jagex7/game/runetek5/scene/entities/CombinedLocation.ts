import { BrowserRuntime } from '../../../../core/platform/BrowserRuntime';
import type { CoordFine } from '../../../shared/movement/CoordFine';

import type { DrawableQueueManager } from '../../../../graphics/runetek7/renderer/DrawableQueueManager';
import { MapConstants } from '../../../../constants/MapConstants';
import { mat3_ } from '../../../../glMatrix/mat3';
import { mat4 } from '../../../../glMatrix/mat4';
import { quat4 } from '../../../../glMatrix/quat4';
import { vec3 } from '../../../../glMatrix/vec3';
import { AlphaMode } from '../../../../graphics/runetek7/constants/AlphaMode';
import { RenderPassType } from '../../../../graphics/runetek7/constants/RenderPassType';
import { EffectId } from '../../../../graphics/runetek7/effects/EffectId';
import { EffectManager } from '../../../../graphics/runetek7/effects/EffectManager';
import { PointLightList } from '../../../../graphics/runetek7/lighting/PointLightList';
import { ParticleSystem } from '../../../../graphics/runetek7/particles/ParticleSystem';
import { ReflectionManager } from '../../../../graphics/runetek7/reflection/ReflectionManager';
import { DrawableSortFlags } from '../../../../graphics/runetek7/renderer/DrawableSortFlags';
import { GraphNode } from '../../../../graphics/runetek7/scenegraph/GraphNode';
import { AABB } from '../../../../math/primitives/AABB';
import { SoundSystem } from '../../audio/SoundSystem';
import { SoundType } from '../../audio/SoundType';
import { SubBussType } from '../../audio/SubBussType';
import { LODLevel } from '../../lod/LODLevel';
import { Entity } from '../Entity';
import { EntityType } from '../EntityType';
import { LinkMapConstants } from '../LinkMapConstants';
import { CombinedLocationSection } from './CombinedLocationSection';

// Candidate method: _doz = intersectLine
// Candidate method: _jf = gatherDrawCommands
// Candidate method: _jl = destroy

// 854 obf: bootstrap.nj.g
const field_5435 = vec3.create();
// 854 obf: bootstrap.nj.a
const field_5436 = AABB(new Float32Array(3), new Float32Array(3));
// 854 obf: bootstrap.nj.e
const field_5437 = quat4.create();
// 854 obf: bootstrap.nj.d
const field_5438 = [0, 1, 0];
// 854 obf: bootstrap.nj.c
const field_5439 = mat4.create();
// 854 obf: bootstrap.nj.b
const field_5440 = 1;
// 854 obf: bootstrap.nj.i
const field_5441 = 2;
// 854 obf: bootstrap.nj.j
const field_5442 = 4;
// 854 obf: bootstrap.nj
export class CombinedLocation {
    // 854 obf: bootstrap.nj._jtb
    field_1740: unknown;
    // 854 obf: bootstrap.nj._jsz
    field_1741: unknown;
    // 854 obf: bootstrap.nj._hgk
    field_1742: unknown;
    // 854 obf: bootstrap.nj._dtw
    field_1581: unknown;
    // 854 obf: bootstrap.nj._bra
    field_770: Float32Array;
    // 854 obf: bootstrap.nj._bzq
    patchData: unknown;
    // 854 obf: bootstrap.nj._jsq
    field_1743:
        | {
              field_1744: unknown;
              field_1507: unknown;
              field_1745: unknown;
              field_918: number;
              field_1746: unknown;
              field_48: { translate: (arg0: unknown) => void; transform: (arg0: Float32Array) => void };
              field_1747: unknown;
              angle: number;
              level: unknown;
              field_1748: unknown;
              field_1749: unknown;
              field_1579: unknown;
              field_1580: unknown;
              field_1581: unknown;
              field_1582: unknown;
              entity: CombinedLocationSection;
              field_1695: number;
          }[]
        | undefined;
    // 854 obf: bootstrap.nj._jsr
    field_1750!: number[];
    // 854 obf: bootstrap.nj._jss
    field_1751: boolean;
    // 854 obf: bootstrap.nj._jsu
    field_1752: boolean;
    // 854 obf: bootstrap.nj._jsv
    field_1753: boolean;
    // 854 obf: bootstrap.nj._fsd
    field_1715: boolean;
    // 854 obf: bootstrap.nj._jtd
    field_1754: {
        field_1755: unknown;
        field_1756: number;
        field_1757: unknown;
        field_1758: unknown;
        field_1759: unknown;
        field_1760: unknown;
        field_1761: unknown;
        field_1762: unknown;
        field_1763: unknown;
        field_1764: unknown;
    }[];
    // 854 obf: bootstrap.nj._jte
    field_1765: {
        bgsound_random: number[];
        field_1756: number;
        field_1757: unknown;
        field_1758: unknown;
        field_1759: unknown;
        field_1760: unknown;
        field_1761: unknown;
        field_1762: unknown;
        field_1763: unknown;
        field_1764: unknown;
        bgsound_mindelay: number;
        bgsound_maxdelay: number;
    }[];
    // 854 obf: bootstrap.nj._jtf
    field_1766: number[];
    // 854 obf: bootstrap.nj._nv
    renderModel: {
        method_315: () => void;
        method_129: () => void;
        method_89: () => Float32Array;
        method_910: () => unknown;
        method_128: () => void;
        method_612: (
            arg0: DrawableQueueManager,
            arg1: unknown,
            arg2: unknown,
            arg3: unknown,
            arg4: Float32Array,
            arg5: null,
            arg6: boolean,
            arg7: number,
            arg8: Float32Array | undefined,
            arg9: boolean,
            arg10: undefined
        ) => void;
        method_934: (arg0: ParticleSystem | undefined, arg1: unknown, arg2: number | undefined, arg3: undefined) => void;
        method_755: (
            arg0: unknown,
            arg1: unknown,
            arg2: unknown,
            arg3: Float32Array,
            arg4: null,
            arg5: boolean,
            arg6: unknown,
            arg7: number | undefined,
            arg8: boolean,
            arg9: undefined
        ) => void;
    } | null;
    // 854 obf: bootstrap.nj._bzs
    field_1711: number;
    // 854 obf: bootstrap.nj._brb
    field_771: Float32Array | undefined;
    // 854 obf: bootstrap.nj._jsw
    field_1673: ParticleSystem | undefined;
    // 854 obf: bootstrap.nj._fsk
    lightSources: PointLightList | undefined;
    // 854 obf: bootstrap.nj._fsl
    field_1719: boolean;
    // 854 obf: bootstrap.nj._jsx
    field_1767: unknown;
    // 854 obf: bootstrap.bui._fui
    method_300!: typeof Entity.prototype.method_300;
    // 854 obf: bootstrap.bui._ftn
    field_435!: number;
    // 854 obf: bootstrap.bui._cku
    world!: {
        method_1489: () => { method_1490: (arg0: number, arg1: number) => boolean };
        method_1491: () => { method_1492: (arg0: number, arg1: number, arg2: number, arg3: boolean, arg4: unknown) => number };
    } | null;
    // 854 obf: bootstrap.bui._fue
    method_1079!: typeof Entity.prototype.method_1079;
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

    // 854 obf: bootstrap.nj.<init>
    constructor(
        arg0: unknown,
        arg1: {
            // 854 obf: bootstrap._gyg
            method_854: (arg0: GraphNode) => void;
        },
        arg2: unknown,
        arg3: unknown,
        arg4: unknown,
        arg5: unknown,
        arg6: unknown,
        arg7: unknown,
        arg8: unknown,
        arg9: {
            field_1755: unknown;
            field_1756: number;
            field_1757: unknown;
            field_1758: unknown;
            field_1759: unknown;
            field_1760: unknown;
            field_1761: unknown;
            field_1762: unknown;
            field_1763: unknown;
            field_1764: unknown;
        }[],
        arg10: {
            bgsound_random: number[];
            field_1756: number;
            field_1757: unknown;
            field_1758: unknown;
            field_1759: unknown;
            field_1760: unknown;
            field_1761: unknown;
            field_1762: unknown;
            field_1763: unknown;
            field_1764: unknown;
            bgsound_mindelay: number;
            bgsound_maxdelay: number;
        }[],
        arg11: unknown,
        arg12: unknown,
        arg13: unknown
    );
    // 854 obf: bootstrap.nj.<init>
    constructor(
        arg0: unknown,
        arg1: {
            // 854 obf: bootstrap._gyg
            method_854: (arg0: GraphNode) => void;
        },
        arg2: unknown,
        arg3: unknown,
        arg4: unknown,
        arg5: unknown,
        arg6: unknown,
        arg7: unknown,
        arg8: typeof CombinedLocation.prototype.renderModel,
        arg9: {
            field_1755: unknown;
            field_1756: number;
            field_1757: unknown;
            field_1758: unknown;
            field_1759: unknown;
            field_1760: unknown;
            field_1761: unknown;
            field_1762: unknown;
            field_1763: unknown;
            field_1764: unknown;
        }[],
        arg10: {
            bgsound_random: number[];
            field_1756: number;
            field_1757: unknown;
            field_1758: unknown;
            field_1759: unknown;
            field_1760: unknown;
            field_1761: unknown;
            field_1762: unknown;
            field_1763: unknown;
            field_1764: unknown;
            bgsound_mindelay: number;
            bgsound_maxdelay: number;
        }[],
        arg11: unknown,
        arg12: unknown,
        arg13: typeof CombinedLocation.prototype.field_1743
    ) {
        this.field_770 = mat3_.create();
        this.patchData = undefined;
        this.field_1743 = undefined;
        (this.field_1750 as number[] | Record<number, number>) = {};
        this.field_1751 = false;
        this.field_1752 = false;
        this.field_1753 = false;
        this.field_1715 = false;

        this.renderModel = null;
        this.field_1711 = 0;
        this.field_771 = new Float32Array(4);
        this.field_1673 = undefined;
        this.lightSources = undefined;
        this.field_1719 = false;
        this.field_1767 = undefined;
        if (arg0 === undefined || arg1 === undefined || arg2 === undefined || arg3 === undefined || arg4 === undefined || arg5 === undefined || arg6 === undefined || arg7 === undefined || arg8 === undefined || arg9 === undefined) {
            throw new Error('1324 ');
        }

        (
            BrowserRuntime.method_16 as (
                arg0: CombinedLocation,
                arg1_2: typeof Entity,
                arg2_2: typeof arg1,
                arg3_2: typeof arg2,
                arg4: typeof arg3,
                arg5: number,
                arg6: number
            ) => void
        )(this, Entity, arg1, arg2, arg3, EntityType.field_1047, -1);
        this.field_1741 = arg4;
        this.field_1740 = arg5;
        this.field_1742 = arg6;
        this.field_1581 = arg7;
        if (arg11 !== undefined) {
            this.lightSources = new (PointLightList as (new (arg0: typeof arg11) => PointLightList) & typeof PointLightList)(arg11);
        }
        this.renderModel = arg8;
        this.renderModel!.method_315();
        this.renderModel!.method_129();
        this.patchData = arg12;
        this.field_1743 = arg13;
        this.field_1754 = arg9;
        this.field_1765 = arg10;
        this.field_1766 = new Array<number>(arg10.length);
        for (let var1 = 0; var1 < this.field_1766.length; var1++) {
            this.field_1766[var1] = 0;
        }
        for (let var2 = 0; var2 < this.field_1743!.length; var2++) {
            const var3 = this.field_1743![var2];
            this.field_1750[var3.field_918] = 0;
            if (!var3.field_1746) {
                var3.field_48.translate((this.method_1079() as { method_1488: () => unknown }).method_1488());
                continue;
            }
            vec3.set(var3.field_1747 as unknown[], field_5435);
            (vec3.method_25 as ((arg0: typeof field_5435) => number[]) & typeof vec3.method_25)(field_5435);
            var3.field_48.translate(field_5435);
            quat4.method_705(field_5438, (-var3.angle * Math.PI) / 2, field_5437);
            quat4.method_38(field_5437, field_5439);
            var3.field_48.transform(field_5439);
            const var4 = new GraphNode();
            arg1.method_854(var4);
            const var5 = new (
                CombinedLocationSection as (new (
                    arg0: typeof var4,
                    arg1: CombinedLocation,
                    arg2: typeof arg3,
                    arg3_2: number,
                    arg4: unknown,
                    arg5: unknown,
                    arg6: unknown,
                    arg7: unknown,
                    arg8: number,
                    arg9: unknown,
                    arg10: unknown,
                    arg11: { translate: (arg0: unknown) => void; transform: (arg0: Float32Array) => void }
                ) => CombinedLocationSection) &
                    typeof CombinedLocationSection
            )(
                var4,
                this,
                arg3,
                var3.level as number,
                var3.field_1748,
                var3.field_1749,
                var3.field_1579,
                var3.field_1580,
                var3.angle,
                var3.field_1581,
                var3.field_1582,
                var3.field_48
            );
            var3.entity = var5;
            var4.method_1705((var3.angle * Math.PI) / 2);
            var4.method_1766(var3.field_1747);
            var4.method_1761(var5);
        }
        this.method_1458(AABB(this.renderModel!.method_89()));
        this.method_1459(true);
        if (this.renderModel!.method_910() !== undefined) {
            if (this.field_1673 === undefined) {
                this.field_1673 = new ParticleSystem({ field_261: arg0 });
            }
        } else if (this.field_1673 !== undefined) {
            (this.field_1673 as { method_302: () => void }).method_302();
            this.field_1673 = undefined;
        }

        this.field_1711 = Date.now();
        this.field_771[3] = -1;
    }

    // 854 obf: bootstrap.nj._jl
    method_302(): void {
        this.renderModel!.method_128();
        this.renderModel = null;
        this.method_1484();
        if (this.field_1673 !== undefined) {
            this.field_1673.method_302();
            this.field_1673 = undefined;
        }
    }

    // 854 obf: bootstrap.nj._jth
    method_1772(
        arg0: {
            // 854 obf: bootstrap._nrv
            field_918: number;
            // 854 obf: bootstrap._fau
            entity?: CombinedLocationSection;
        },
        arg1: number
    ): void {
        if ((this.field_1750[arg0.field_918] & arg1) === 0) {
            this.field_1750[arg0.field_918] |= arg1;
            if (arg0.entity !== undefined) {
                if ((arg1 & field_5442) !== 0) {
                    arg0.entity.method_1548();
                } else if ((arg1 & ~field_5442) !== 0) {
                    arg0.entity.hide();
                }
            }
        }
    }

    // 854 obf: bootstrap.nj._jtj
    method_1773(
        arg0: {
            // 854 obf: bootstrap._nrv
            field_918: number;
            // 854 obf: bootstrap._fau
            entity?: CombinedLocationSection;
        },
        arg1: number
    ): void {
        if ((this.field_1750[arg0.field_918] & arg1) !== 0) {
            this.field_1750[arg0.field_918] &= ~arg1;
            if (arg0.entity !== undefined) {
                if ((arg1 & field_5442) !== 0) {
                    arg0.entity.method_1549();
                } else if ((arg1 & ~field_5442) !== 0) {
                    arg0.entity.method_1547();
                }
            }
        }
    }

    // 854 obf: bootstrap.nj._jtk
    method_1774(arg0: number, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown): boolean {
        for (let var1 = 0; var1 < this.field_1743!.length; var1++) {
            const var2 = this.field_1743![var1];
            if (!var2.field_1746) {
                continue;
            }
            if (!var2.entity.method_1551() && (arg0 === -1 || var2.field_1695 === arg0) && var2.level === arg1 && var2.field_1748 === arg2 && var2.field_1749 === arg3 && var2.field_1580 === arg4) {
                this.method_1772(var2, field_5440);
                this.field_1751 = true;
                return true;
            }
        }
        return false;
    }

    // 854 obf: bootstrap.nj._jtm
    method_1775(arg0: number, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown): CombinedLocationSection | undefined {
        this.field_1751 = false;
        let var1: CombinedLocationSection | undefined = undefined;
        for (let var2 = 0; var2 < this.field_1743!.length; var2++) {
            const var3 = this.field_1743![var2];
            if (!var3.field_1746) {
                continue;
            }
            if (var3.entity.method_1551() && (arg0 === -1 || var3.field_1695 === arg0) && var3.level === arg1 && var3.field_1748 === arg2 && var3.field_1749 === arg3 && var3.field_1580 === arg4) {
                if ((this.field_1750[var3.field_918] & field_5440) === field_5440) {
                    this.method_1773(var3, field_5440);
                    var1 = var3.entity;
                }
            } else if ((this.field_1750[var3.field_918] & field_5440) === field_5440) {
                this.field_1751 = true;
            }
        }
        return var1;
    }

    // 854 obf: bootstrap.nj._jtn
    method_1776(
        arg0: CoordFine,
        arg1: {
            // 854 obf: bootstrap._gxi
            field_1468: ArrayLike<number>;
        }
    ): void {
        this.field_1751 = false;
        for (let var1 = 0; var1 < this.field_1743!.length; var1++) {
            const var2 = this.field_1743![var1];
            if (!var2.field_1746) {
                continue;
            }
            (var2.entity.method_1079() as { method_48: (arg0: Float32Array<ArrayBufferLike>) => void }).method_48(field_5435);
            if (field_5435[0] >= arg0.field_1468[0] && field_5435[0] <= arg1.field_1468[0] && field_5435[2] >= arg0.field_1468[2] && field_5435[2] <= arg1.field_1468[2] && var2.level === arg0.level) {
                this.method_1773(var2, field_5440);
            } else if ((this.field_1750[var2.field_918] & field_5440) === field_5440) {
                this.field_1751 = true;
            }
        }
    }

    // 854 obf: bootstrap.nj._jtp
    method_1777(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown): CombinedLocationSection | undefined {
        for (let var1 = 0; var1 < this.field_1743!.length; var1++) {
            const var2 = this.field_1743![var1];
            if (!var2.field_1746) {
                continue;
            }
            if (var2.level === arg0 && var2.field_1748 === arg1 && var2.field_1749 === arg2 && var2.field_1580 === arg3) {
                return var2.entity;
            }
        }
        return undefined;
    }

    // 854 obf: bootstrap.nj._jtr
    method_1778(): void {
        for (let var1 = 0; var1 < this.field_1743!.length; var1++) {
            if (this.field_1743![var1].field_1744) {
                this.method_1772(this.field_1743![var1], field_5441);
            }
        }
        this.field_1752 = true;
    }

    // 854 obf: bootstrap.nj._jtt
    method_1779(): void {
        for (let var1 = 0; var1 < this.field_1743!.length; var1++) {
            if (this.field_1743![var1].field_1744) {
                this.method_1773(this.field_1743![var1], field_5441);
            }
        }
        this.field_1752 = false;
    }

    // 854 obf: bootstrap.nj._ftm
    method_1674(
        arg0: unknown,
        arg1: number[] | Float32Array<ArrayBufferLike>,
        arg2: unknown,
        arg3: unknown,
        arg4: unknown,
        arg5: unknown
    ): void {
        mat4.method_43(arg1, this.field_770);
        const var1 = arg5;
        if (var1 !== MapConstants.field_91 || this.field_1753) {
            for (let var2 = 0; var2 < this.field_1743!.length; var2++) {
                if (this.field_1743![var2].field_1507 !== undefined) {
                    if (LinkMapConstants.method_1753(this.field_1743![var2].field_1745, this.field_1743![var2].field_1507, var1)) {
                        this.method_1772(this.field_1743![var2], field_5442);
                        this.field_1753 = true;
                    } else {
                        this.method_1773(this.field_1743![var2], field_5442);
                    }
                }
            }
            if (var1 === MapConstants.field_91) {
                this.field_1753 = false;
            }
        }
        this.field_1767 = undefined;
        if (this.field_1751 || this.field_1752 || this.field_1753) {
            this.field_1767 = this.field_1750;
        }
    }

    // 854 obf: bootstrap.nj._jh
    method_1467(
        arg0: unknown,
        arg1: number[] | Float32Array<ArrayBufferLike>,
        arg2: unknown,
        arg3: unknown,
        arg4: unknown
    ): void | undefined;
    method_1467(
        this: CombinedLocation,
        arg0: unknown,
        arg1: number[] | Float32Array<ArrayBufferLike>,
        arg2: unknown,
        arg3: unknown,
        arg4: unknown
    ): void | undefined {
        if (this.method_1468(arg0)) {
            for (let var1 = 0; var1 < this.field_1765.length; var1++) {
                --this.field_1766[var1];
            }
            mat4.method_43(arg1, this.field_770);
            if (this.field_771 !== undefined && this.field_771[3] < 0) {
                this.field_771[3] = (Date.now() - this.field_1711) / 1e3 - 1;
                if (this.field_771[3] >= 0) {
                    this.field_771 = undefined;
                }
            }
            this.method_1466();
            this.method_1470(true);
        } else if (!this.method_1469()) {
            return;
        }

        if (ReflectionManager.method_344()) {
            if (this.field_1581) {
                this.method_1472(false);
                return;
            }
            if (!this.field_1715) {
                this.field_1715 = (this.method_1450() as { method_1712: (arg0: CombinedLocation) => boolean }).method_1712(this);
            }
            if (!this.method_1473()) {
                this.method_1472(false);
                return;
            }
        }
        const var2 = EffectManager.method_703();
        const var3 = var2!.method_126(EffectId.field_87);
        if (var3) {
            const var4 = var2!.method_608(EffectId.field_87);
            if (!this.field_1742 || this.method_1452() > LODLevel.field_458 || var4.method_655() < var4.field_736) {
                this.method_1472(false);
                return;
            }
        }
        const var5 = var2!.method_126(EffectId.field_86);
        if (var5) {
            if (!this.field_1742) {
                this.method_1472(false);
                return;
            }
        }
        const var6 = var2!.method_126(EffectId.field_98);
        if (var6) {
            if (!this.field_1742) {
                this.method_1472(false);
                return;
            }
        }
        const var7 = var2!.method_608(EffectId.field_85);
        this.field_1719 = this.lightSources !== undefined && var7.isEnabled() && !var3;
        if (this.field_1719) {
            const var8 = this.lightSources!.getRecents();
            for (let var9 = 0; var9 < var8.length; var9++) {
                (var8[var9] as { method_87: (arg0: unknown, arg1: boolean) => void }).method_87(arg4, false);
            }
        }
        let var10 = MapConstants.field_91;
        if (!var3 && !ReflectionManager.method_344()) {
            var10 = (this.method_1450() as { method_1780: () => number }).method_1780();
        }
        if (var10 !== MapConstants.field_91 || this.field_1753) {
            for (let var11 = 0; var11 < this.field_1743!.length; var11++) {
                if (this.field_1743![var11].field_1507 !== undefined) {
                    if (LinkMapConstants.method_1753(this.field_1743![var11].field_1745, this.field_1743![var11].field_1507, var10)) {
                        this.method_1772(this.field_1743![var11], field_5442);
                        this.field_1753 = true;
                    } else {
                        this.method_1773(this.field_1743![var11], field_5442);
                    }
                }
            }
            if (var10 === MapConstants.field_91) {
                this.field_1753 = false;
            }
        }
        this.field_1767 = undefined;
        if (this.field_1751 || this.field_1752 || this.field_1753) {
            this.field_1767 = this.field_1750;
        }
        this.method_1472(true);
    }

    // 854 obf: bootstrap.nj._jk
    method_1466(): void | undefined {
        if (this.field_771 !== undefined && this.field_771[3] < 0) {
            this.method_1465(DrawableSortFlags.field_1502);
            return;
        }
        let var1 = 0;
        if (this.field_1740) {
            var1 |= DrawableSortFlags.field_1501;
        }
        if (this.field_1741) {
            var1 |= DrawableSortFlags.field_1499;
        }
        if (this.field_1673 !== undefined) {
            var1 |= DrawableSortFlags.field_1501;
        }
        this.method_1465(var1);
    }

    // 854 obf: bootstrap.nj._doz
    method_74(
        arg0: unknown,
        arg1: unknown,
        arg2: {
            // 854 obf: bootstrap._lsx
            field_1739: unknown;
        }
    ): boolean;

    // 854 obf: bootstrap.nj._doz
    method_74(
        arg0: unknown,
        arg1: unknown,
        arg2: {
            // 854 obf: bootstrap._lsx
            field_1739: unknown;
        }
    ): unknown {
        const var1 = arg2.field_1739;
        let var2 = (this.method_1079() as { method_1561: () => unknown }).method_1561();
        const var3 = (var2 as { method_74: (arg0: unknown, arg1: unknown) => unknown }).method_74(arg0, arg1);
        if (!var3 || var1 === undefined) {
            return var3;
        }
        for (let var4 = 0; var4 < this.field_1743!.length; var4++) {
            const var5 = this.field_1743![var4];
            if (var5.field_1507 === undefined || var1! > var5.field_1507!) {
                continue;
            }
            if (var5.entity !== undefined) {
                var2 = (var5.entity.method_1079() as { method_1561: () => unknown }).method_1561();
            } else {
                var2 = var5.field_48;
            }
            if ((var2 as { method_74: (arg0: unknown, arg1: unknown) => unknown }).method_74(arg0, arg1)) {
                return true;
            }
        }
        return false;
    }

    // 854 obf: bootstrap.nj._jf
    method_612(arg0: DrawableQueueManager, arg1: unknown, arg2: unknown, arg3: unknown, arg4?: number): void {
        const var1 = EffectManager.method_703();
        const var2 = var1!.method_126(EffectId.field_87);
        const var3 = var1!.method_608(EffectId.field_85);
        const var4 = (this.method_1450() as { method_1711: () => number }).method_1711();
        const var5 = this.method_1452() >= LODLevel.field_458;
        if (this.field_1719) {
            (var3 as { method_597: (arg0: PointLightList | undefined) => void }).method_597(this.lightSources);
        }
        arg0.setDrawGathering(RenderPassType.field_86, this.field_1742);
        arg0.setDrawGathering(RenderPassType.field_98, this.field_1742);
        (
            this.renderModel!.method_612 as (
                arg0_2: typeof arg0,
                arg1_2: typeof arg3,
                arg2_2: typeof arg1,
                arg3_2: typeof arg2,
                arg4: Float32Array<ArrayBufferLike>,
                arg5: null,
                arg6: boolean,
                arg7: number,
                arg8: Float32Array<ArrayBufferLike> | undefined,
                arg9: boolean,
                arg10: unknown
            ) => void
        )(arg0, arg3, arg1, arg2, this.field_770, null, var5, arg4!, this.field_771, this.method_1446() >= var4, this.field_1767);
        if (this.field_1673 !== undefined && !var2 && !ReflectionManager.method_344() && (arg4 === undefined || arg4 === AlphaMode.field_497)) {
            (this.renderModel!.method_934 as (arg0: ParticleSystem, arg1: typeof arg2, arg2_2: undefined, arg3: unknown) => void)(
                this.field_1673,
                arg2,
                undefined,
                this.field_1767
            );
            this.field_1673.method_612(arg0, arg1);
        }
        arg0.decreaseDrawCount(RenderPassType.field_98);
        arg0.decreaseDrawCount(RenderPassType.field_86);
        if (this.field_1719) {
            var3.method_598();
        }
    }

    // 854 obf: bootstrap.nj._bzw
    method_1673(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown): void {
        const var1 = true;
        const var2 = false;
        const var3 = false;
        (
            this.renderModel!.method_755 as (
                arg0_2: typeof arg2,
                arg1_2: typeof arg0,
                arg2_2: typeof arg1,
                arg3_2: Float32Array<ArrayBufferLike>,
                arg4: null,
                arg5: boolean,
                arg6: typeof arg3,
                arg7: undefined,
                arg8: boolean,
                arg9: unknown
            ) => void
        )(arg2, arg0, arg1, this.field_770, null, var1, arg3, undefined, var3, this.field_1767);
    }

    // 854 obf: bootstrap.nj._jg
    mainDraw(arg0: unknown, arg1: unknown, arg2: unknown, arg3?: number): void {
        const var1 = EffectManager.method_703();
        const var2 = var1!.method_126(EffectId.field_87);
        const var3 = var1!.method_608(EffectId.field_85);
        const var4 = (this.method_1450() as { method_1711: () => number }).method_1711();
        const var5 = this.method_1452() >= LODLevel.field_458;
        if (this.field_1719) {
            (var3 as { method_597: (arg0: PointLightList | undefined) => void }).method_597(this.lightSources);
        }
        (
            this.renderModel!.method_755 as (
                arg0_2: typeof arg2,
                arg1_2: typeof arg0,
                arg2_2: typeof arg1,
                arg3_2: Float32Array<ArrayBufferLike>,
                arg4: null,
                arg5: boolean,
                arg6: typeof arg3,
                arg7: Float32Array<ArrayBufferLike> | undefined,
                arg8: boolean,
                arg9: unknown
            ) => void
        )(arg2, arg0, arg1, this.field_770, null, var5, arg3, this.field_771, this.method_1446() >= var4, this.field_1767);
        if (this.field_1673 !== undefined && !var2 && !ReflectionManager.method_344() && (arg3 === undefined || arg3 === AlphaMode.field_497)) {
            (this.renderModel!.method_934 as (arg0: ParticleSystem, arg1_2: typeof arg1, arg2: undefined, arg3: unknown) => void)(
                this.field_1673,
                arg1,
                undefined,
                this.field_1767
            );
            (this.field_1673.mainDraw as ((arg0_2: typeof arg0) => void) & typeof this.field_1673.mainDraw)(arg0);
        }
        if (this.field_1719) {
            var3.method_598();
        }
    }

    // 854 obf: bootstrap.nj._jr
    method_1483(): void;
    method_1483(this: CombinedLocation): void {
        let var1:
            | {
                  // 854 obf: bootstrap._qin
                  method_1048: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => void;

                  // 854 obf: bootstrap.start
                  start: () => void;
              }
            | undefined;

        this.method_1485();
        for (let var2 = 0; var2 < this.field_1754.length; var2++) {
            const var3 = this.field_1754[var2];
            if (this.method_1486(var3.field_1755)) {
                continue;
            }
            (var1 as
                | {
                      // 854 obf: bootstrap._qin
                      method_1048: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => void;

                      // 854 obf: bootstrap.start
                      start: () => void;
                  }
                | { method_1025: () => number }
                | undefined) = (
                SoundSystem.method_1438 as ((
                    arg0: number,
                    arg1: number,
                    arg2: number,
                    arg3: number,
                    arg4: number,
                    arg5: CombinedLocation,
                    arg6: unknown,
                    arg7: { field_1377: number; maxDistance: number },
                    arg8: unknown,
                    arg9: number
                ) => { method_1025: () => number } | undefined) &
                    typeof SoundSystem.method_1438
            )(
                SoundType.field_1451,
                var3.field_1755 as number,
                -1,
                var3.field_1756,
                SubBussType.field_1142,
                this,
                var3.field_1757,
                {
                    field_1377: 0,
                    maxDistance: (var3.field_1758 as number) + (var3.field_1759 as number)
                },
                var3.field_1760,
                this.method_1446()
            );
            if (var1 !== undefined) {
                var1.method_1048(var3.field_1761, var3.field_1762, var3.field_1763, var3.field_1764);
                var1.start();
                this.method_1487(var1, var3.field_1755);
            }
        }
        for (let var4 = 0; var4 < this.field_1765.length; var4++) {
            const var5 = this.field_1765[var4];
            if (var5 === undefined || this.field_1766[var4] > 0) {
                continue;
            }
            const var6 = this.field_1765[var4].bgsound_random;
            if (var6 !== undefined && var6.length > 0) {
                let var7 = true;
                for (let var8 = 0; var8 < var6.length; var8++) {
                    if (this.method_1486(var6[var8])) {
                        var7 = false;
                        break;
                    }
                }
                if (var7) {
                    const var9 = var6[Math.floor(Math.random() * var6.length)];
                    if (var9 >= 0) {
                        (var1 as
                            | {
                                  // 854 obf: bootstrap._qin
                                  method_1048: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => void;

                                  // 854 obf: bootstrap.start
                                  start: () => void;
                              }
                            | { method_1025: () => number }
                            | undefined) = (
                            SoundSystem.method_1438 as ((
                                arg0: number,
                                arg1: number,
                                arg2: number,
                                arg3: number,
                                arg4: number,
                                arg5: CombinedLocation,
                                arg6: number,
                                arg7: { field_1377: number; maxDistance: number },
                                arg8: unknown,
                                arg9: number
                            ) => { method_1025: () => number } | undefined) &
                                typeof SoundSystem.method_1438
                        )(
                            SoundType.field_1452,
                            var9,
                            0,
                            var5.field_1756,
                            SubBussType.field_1141,
                            this,
                            var5.field_1757 as number,
                            {
                                field_1377: 0,
                                maxDistance: (var5.field_1758 as number) + (var5.field_1759 as number)
                            },
                            var5.field_1760,
                            this.method_1446()
                        );
                        if (var1 !== undefined) {
                            var1.method_1048(var5.field_1761, var5.field_1762, var5.field_1763, var5.field_1764);
                            var1.start();
                            this.method_1487(var1, var9);
                            const var10 = var5.bgsound_mindelay;
                            const var11 = var5.bgsound_maxdelay;
                            this.field_1766[var4] = Math.floor(var10 + Math.random() * (var11 - var10));
                        }
                    }
                }
            }
        }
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
