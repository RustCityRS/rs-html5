import type { Model } from '../../../graphics/runetek5/model/Model';
import type { ModelRT7 } from '../../../graphics/runetek7/model/ModelRT7';
import type { GraphNode } from '../../../graphics/runetek7/scenegraph/GraphNode';
import type { class_60 } from '../../../unidentified/class_60';
import type { ObjType } from '../../../game/runetek5/config/objtype/ObjType';

import type { HitmarksAndHeadbars } from '../../../game/runetek5/scene/entities/HitmarksAndHeadbars';
import { Packet } from '../../../bytepacking/Packet';
import { MapConstants } from '../../../constants/MapConstants';
import { ModeWhere } from '../../../constants/ModeWhere';
import { SoundShape } from '../../../game/runetek5/audio/SoundShape';
import { SoundSystem } from '../../../game/runetek5/audio/SoundSystem';
import { SoundType } from '../../../game/runetek5/audio/SoundType';
import { SubBussType } from '../../../game/runetek5/audio/SubBussType';
import { Js5ConfigGroup_ } from '../../../game/runetek5/config/Js5ConfigGroup';
import { ObjTypeCustomisation } from '../../../game/runetek5/config/objtype/ObjTypeCustomisation';
import { BaseVarType } from '../../../game/runetek5/config/vartype/BaseVarType';
import { VarDomainType } from '../../../game/runetek5/config/vartype/constants/VarDomainType';
import { MoveSpeed } from '../../../game/runetek5/movement/MoveSpeed';
import { PlayerModel } from '../../../game/runetek5/player/PlayerModel';
import { EntityType } from '../../../game/runetek5/scene/EntityType';
import { AnimationDependencies } from '../../../game/runetek5/scene/entities/AnimationDependencies';
import { EntityChatLine } from '../../../game/runetek5/scene/entities/EntityChatLine';
import { ChatType } from '../../../game/shared/framework/chat/ChatType';
import { ReflectionManager } from '../../../graphics/runetek7/reflection/ReflectionManager';
import { AngleConversion } from '../../../math/conversion/AngleConversion';
import { AABB } from '../../../math/primitives/AABB';
import { class_1 } from '../../../unidentified/class_1';
import { PublicChatMode } from '../../chat/PublicChatMode';
import { HardCodedSprites } from '../../draw/HardCodedSprites';
import { UpdateMask } from '../../network/UpdateMask';
import { PathingEntity } from './PathingEntity';

// Candidate method: _nva = getHeadIcons
// Candidate method: _nvd = setHeadIcons

// 789 obf: bootstrap.cbf.c
const field_5293 = false;
// 789 obf: bootstrap.cbf.b
const field_5294 = 50;
const PlayerEntityBase: new (
    ...args: ConstructorParameters<typeof PathingEntity>
) => Omit<
    PathingEntity,
    | 'method_1713'
    | 'method_1728'
    | 'method_1727'
    | 'method_1743'
    | 'method_1559'
    | 'method_1558'
    | 'method_1561'
    | 'method_1560'
    | 'method_1563'
    | 'method_1566'
    | 'method_1414'
    | 'method_1714'
    | 'method_1430'
    | 'method_1740'
    | 'method_1772'
> = PathingEntity;
// 789 obf: bootstrap.cbf
export class PlayerEntity extends PlayerEntityBase {
    // 789 obf: bootstrap.cbf._uju
    field_1792: {
        method_1552: (
            arg0: { method_1821: () => unknown[]; field_1793: unknown; field_1794: unknown },
            arg1: ({ field_1561: number; field_1562: number } | undefined)[],
            arg2: unknown[],
            arg3: number[],
            arg4: boolean,
            arg5: number
        ) => void;
        method_1559: (arg0: unknown) => { method_1005: () => unknown };
        method_1551: (arg0: boolean) => boolean;
        method_1558: () => Model | null;
        method_1561: (arg0: unknown) => ModelRT7 | null | undefined;
        method_1560: () => Model | null;
        method_1563: (arg0: unknown) => void;
        method_1566: () => void;
    } | null;
    // 789 obf: bootstrap.cbf._ujv
    field_1795: boolean;
    // 789 obf: bootstrap.cbf._ujx
    field_1796: boolean;
    // 789 obf: bootstrap.cbf._ujz
    field_1797: boolean;
    // 789 obf: bootstrap.cbf._krl
    team: number;
    // 789 obf: bootstrap.cbf._uka
    field_1798: number;
    // 789 obf: bootstrap.cbf._ukb
    field_1799: number;
    // 789 obf: bootstrap.cbf._ukc
    field_1800: number;
    // 789 obf: bootstrap.cbf._uke
    field_1801: number;
    // 789 obf: bootstrap.cbf._ukg
    field_1802: boolean;
    // 789 obf: bootstrap.cbf._ukh
    field_1803: number;
    // 789 obf: bootstrap.cbf._ukj
    field_1804: number;
    // 789 obf: bootstrap.cbf._ukl
    field_1805: number;
    // 789 obf: bootstrap.cbf._ukm
    field_1806: number;
    // 789 obf: bootstrap.cbf._uko
    field_1807: number;
    // 789 obf: bootstrap.cbf._ukp
    field_1808: number;
    // 789 obf: bootstrap.cbf._ukq
    field_1809: number;
    // 789 obf: bootstrap.cbf._uks
    field_1810: boolean;
    // 789 obf: bootstrap.cbf._uku
    field_1811: number;
    // 789 obf: bootstrap.cbf._ukv
    field_1812: Float32Array;
    // 789 obf: bootstrap.cbf._ukx
    field_1813: Float32Array;
    // 789 obf: bootstrap.cbf._ukz
    field_1814: (null | undefined)[];

    // 789 obf: bootstrap.cbf.<init>
    constructor(arg0: {
        // 789 obf: bootstrap._frx
        field_235: number;
        // 789 mapped synthetic member
        node: GraphNode;
        // 789 mapped synthetic member
        parent: unknown;
        // 789 obf: bootstrap._ctl
        world: unknown;
        // 789 mapped synthetic member
        level: number;
        // 789 obf: bootstrap._hk
        field_1481: unknown;
        // 789 mapped synthetic member
        slotID: number;
    }) {
        arg0.field_235 = EntityType.field_1665;
        super(arg0);
        this.field_1792 = null;
        this.field_1795 = false;
        this.field_1796 = false;
        this.field_1797 = false;
        this.team = 0;
        this.field_1798 = -1;
        this.field_1799 = -1;
        this.field_1800 = -1;
        this.field_1801 = -1;
        this.field_1802 = false;
        this.field_1803 = 0;
        this.field_1804 = 0;
        this.field_1805 = 255;
        this.field_1806 = 0;
        this.field_1807 = 0;
        this.field_1808 = -1;
        this.field_1809 = 0;
        this.field_1810 = false;
        this.field_1811 = 8;
        this.field_1812 = new Float32Array(this.field_1811);
        for (let var1 = 0; var1 < this.field_1812.length; var1++) {
            this.field_1812[var1] = -1;
        }
        this.field_1813 = new Float32Array(this.field_1811);
        for (let var2 = 0; var2 < this.field_1813.length; var2++) {
            this.field_1813[var2] = -1;
        }
        this.field_1814 = new Array<null | undefined>(this.field_1811);
    }

    // 789 obf: bootstrap.cbf._ulb
    method_1808(): unknown {
        return this.field_1792;
    }

    // 789 obf: bootstrap.cbf._hfk
    method_1713(): number {
        return -this.method_1712() - 1;
    }

    // 789 obf: bootstrap.cbf._uld
    method_1809(): boolean {
        return this.field_1795;
    }

    // 789 obf: bootstrap.cbf._ulf
    method_1728(): boolean {
        return this.field_1796;
    }

    // 789 obf: bootstrap.cbf._ulh
    method_1727(): boolean {
        return this.field_1797;
    }

    // 789 obf: bootstrap.cbf._ktu
    method_1810(): number {
        return this.team;
    }

    // 789 obf: bootstrap.cbf._ulj
    method_1811(): number {
        return this.field_1806;
    }

    // 789 obf: bootstrap.cbf._ull
    method_1812(): number {
        return this.field_1807;
    }

    // 789 obf: bootstrap.cbf._uln
    method_1813(): number {
        return this.field_1808;
    }

    // 789 obf: bootstrap.cbf._ulp
    method_1814(): number {
        return this.field_1809;
    }

    // 789 obf: bootstrap.cbf._nuv
    method_1679(): unknown {
        return VarDomainType.field_1665;
    }

    // 789 obf: bootstrap.cbf._nva
    method_1743(): (null | undefined)[] {
        for (let var1 = 0; var1 < this.field_1814.length; var1++) {
            if (this.field_1812[var1] === -1) {
                this.field_1814[var1] = undefined;
                continue;
            }
            let var2: unknown[] | undefined = undefined;
            var2 = HardCodedSprites.method_1482(this.field_1813[var1], true)!;
            if (var2 === null) {
                this.field_1814[var1] = null;
            } else if (var2 === undefined) {
                this.field_1814[var1] = undefined;
            } else {
                this.field_1814[var1] = var2[this.field_1812[var1]] as null | undefined;
            }
        }
        return this.field_1814;
    }

    // 789 obf: bootstrap.cbf._ulr
    method_1792(): boolean {
        return this.field_1810;
    }

    // 789 obf: bootstrap.cbf._nwd
    method_1815(arg0: string, arg1: number, arg2: number): void {
        this.method_1737(
            new EntityChatLine({
                text: arg0,
                field_1478: arg1,
                field_1479: arg2,
                field_1480:
                    Date.now() +
                    1e3 *
                        (
                            this.field_1481.field_1482.getGraphicsDefaults() as { method_1783: () => unknown } & {
                                method_1822: () => number;
                            }
                        ).method_1822(),
                field_1481: this.field_1481
            })
        );
    }

    // 789 obf: bootstrap.cbf._uls
    method_1790(): boolean {
        const var1 = (this.field_1481 as typeof this.field_1481 & { field_1815: unknown }).field_1815;
        const var2 = (this.field_1481 as typeof this.field_1481 & { field_1816: { method_1823: () => number } }).field_1816.method_1823();
        if (var2 === PublicChatMode.field_1747 || var2 === PublicChatMode.field_1749 || (var2 === PublicChatMode.field_1748 && (var1 as { method_1824: (arg0: unknown) => boolean }).method_1824(this.method_1716()))) {
            return false;
        }
        return true;
    }

    // 789 obf: bootstrap.cbf._ltu
    method_1665(): void {
        this.method_1749();
    }

    // 789 obf: bootstrap.cbf._ult
    method_1816(arg0: Packet): boolean;
    method_1816(this: PlayerEntity, arg0: Packet): boolean {
        arg0.setPos(0);
        const var1 = arg0.g1();
        const var2 = var1 & 1;
        const var3 = this.field_1802;
        this.field_1802 = (var1 & 2) !== 0;
        const var4 = (var1 & 4) !== 0;
        const var5 = this.method_1724();
        this.method_1755(((var1 >> 3) & 7) + 1);
        const var6 = (var1 & 64) !== 0;
        const var7 = (var1 & 128) !== 0;
        if (var6) {
            this.method_1718(arg0.method_305(true));
        } else {
            (this.method_1718 as ((arg0: undefined) => void) & typeof this.method_1718)(undefined);
        }
        if (var7) {
            this.method_1719(arg0.method_305(true));
        } else {
            this.method_1719(undefined);
        }
        this.field_1810 = arg0.method_48() === 1;
        if ((this.field_1481 as typeof this.field_1481 & { clientParameters: { field_1817: { value: unknown } } }).clientParameters.field_1817.value === ModeWhere.field_1174 && (this.field_1481.method_1784() as { method_1629: () => unknown } & { method_1825: () => number }).method_1825() >= 2) {
            this.field_1810 = false;
        }
        if (!this.method_1818(arg0, var2)) {
            return false;
        }
        this.method_1715(arg0.method_305());
        this.method_1717(this.getDisplayName());
        if (this === this.field_1481.method_1784().method_1629()) {
            (this.field_1481.method_1784() as { method_1629: () => unknown } & { method_1715: (arg0: unknown) => void }).method_1715(
                this.getDisplayName()
            );
        }
        this.method_1819();
        this.field_1806 = arg0.g1();
        if (var4) {
            this.field_1809 = arg0.method_46();
            if (this.field_1809 === 65535) {
                this.field_1809 = -1;
            }
            this.field_1807 = this.field_1806;
            this.field_1808 = -1;
        } else {
            this.field_1809 = 0;
            this.field_1807 = arg0.g1();
            this.field_1808 = arg0.g1();
            if (this.field_1808 === 255) {
                this.field_1808 = -1;
            }
        }
        this.field_1803 = arg0.g1();
        if (this.field_1803 != 0) {
            this.field_1798 = arg0.method_46();
            this.field_1799 = arg0.method_46();
            this.field_1800 = arg0.method_46();
            this.field_1801 = arg0.method_46();
            this.field_1805 = arg0.g1();
        } else {
            this.field_1798 = -1;
            this.field_1799 = -1;
            this.field_1800 = -1;
            this.field_1801 = -1;
            this.field_1805 = -1;
        }
        return true;
    }

    // 789 obf: bootstrap.cbf._nvd
    method_1817(arg0: Packet): void {
        arg0.setPos(0);
        const var1 = arg0.g1();
        for (let var2 = 0; var2 < this.field_1814.length; var2++) {
            if ((var1 & (1 << var2)) != 0) {
                this.field_1812[var2] = arg0.g1();
                this.field_1813[var2] = arg0.method_46();
            } else {
                this.field_1812[var2] = -1;
                this.field_1813[var2] = -1;
            }
        }
    }

    // 789 obf: bootstrap.cbf._ulu
    method_1818(arg0: Packet, arg1: number): boolean {
        let var1 = -1;
        this.team = 0;
        const var2 = (
            this.field_1481.field_1482 as { method_1492: () => number; getGraphicsDefaults: () => { method_1783: () => unknown } } & {
                method_1826: () => class_60;
            }
        ).method_1826();
        const var3 = var2.method_1821();
        const var4 = new Array<{ field_1561: number } | { field_1562: number } | undefined>((var3 as { length: number }).length);
        const var5 = new Array<ObjTypeCustomisation | undefined>((var3 as { length: number }).length);
        const var6 = new Array<ObjType | undefined>((var3 as { length: number }).length);
        for (let var7 = 0; var7 < (var3 as { length: number }).length; var7++) {
            if ((var3 as unknown[])[var7] !== var2.field_1793) {
                const var8 = arg0.g1();
                if (var8 === 0) {
                    var4[var7] = undefined;
                    continue;
                }
                const var9 = arg0.g1();
                let var10 = (var8 << 8) + var9;
                if (var7 === 0 && var10 === 65535) {
                    var1 = arg0.gSmart2or4null();
                    this.team = arg0.g1();
                    break;
                }
                if (var10 >= 16384) {
                    var10 = var10 - 16384;
                    var4[var7] = { field_1561: var10 };
                    const var11 = this.field_1481.field_1523.method_1493(Js5ConfigGroup_.field_490.field_480, var10);
                    if (var11 === null) {
                        return false;
                    }
                    var6[var7] = var11;
                    const var12 = var11.method_1810();
                    if (var12 !== 0) {
                        this.team = var12;
                    }
                    continue;
                }
                var4[var7] = {
                    field_1562: var10 - 256
                };
            }
        }
        if (var1 === -1) {
            const var13 = arg0.method_46();
            let var14 = 0;
            for (let var15 = 0; var15 < (var3 as { length: number }).length; var15++) {
                if ((var3 as unknown[])[var15] !== var2.field_1794) {
                    continue;
                }
                if ((var13 & (1 << var14)) !== 0) {
                    var5[var15] = new ObjTypeCustomisation({
                        field_1619: var6[var15],
                        field_1818: var4[var15],
                        packet: arg0
                    });
                }
                var14++;
            }
        }
        const var16 = new Array<number>(10);
        const var17 = (
            this.field_1481.field_1482.getGraphicsDefaults() as { method_1783: () => unknown } & { method_1549: () => unknown }
        ).method_1549();
        for (let var18 = 0; var18 < 10; var18++) {
            let var19 = arg0.g1();
            if ((var17 as { length: number }).length < 1 || var19 < 0 || var19 >= (var17 as { length: number }[][])[var18][0].length) {
                var19 = 0;
            }
            var16[var18] = var19;
        }
        this.method_1744(arg0.method_46());
        if (this.field_1792 === null) {
            (this.field_1792 as typeof this.field_1792 | PlayerModel) = (
                PlayerModel as ((arg0: {
                    js5ResourceProvider: unknown;
                    field_1523: { method_1493: (arg0: number, arg1: number) => unknown };
                    field_1585: unknown;
                    field_1584: { method_1783: () => unknown };
                }) => PlayerModel) &
                    typeof PlayerModel
            )({
                js5ResourceProvider: (this.field_1481 as typeof this.field_1481 & { js5ResourceProvider: unknown }).js5ResourceProvider,
                field_1523: this.field_1481.field_1523,
                field_1585: this.field_1481.field_1585,
                field_1584: this.field_1481.field_1482.getGraphicsDefaults()
            });
        }
        (
            this.field_1792!.method_1552 as (
                arg0: typeof var2,
                arg1: typeof var4,
                arg2: typeof var5,
                arg3: typeof var16,
                arg4: boolean,
                arg5: number
            ) => void
        )(var2, var4, var5, var16, arg1 === 1, var1);
        if (var1 !== -1) {
            const var20 = this.field_1481.field_1523.method_1493(Js5ConfigGroup_.field_489.field_480, var1);
            if (var20 === null) {
                return false;
            }
            this.method_1755((var20 as typeof var20 & { method_1724: () => number }).method_1724());
        }
        const var21 = (this.method_1724() * MapConstants.field_101) / 2;
        const var22 = (this.method_1724() * MapConstants.field_101) / 2;
        this.method_1405(AABB(new Float32Array([-var21, 0, -var22]), new Float32Array([var21, MapConstants.field_114, var22])));
        this.method_1665();
        return true;
    }

    // 789 obf: bootstrap.cbf._uma
    method_1819(): void {
        this.field_1795 = (
            this.field_1481 as typeof this.field_1481 & { field_1815: { method_1824: (arg0: unknown) => boolean } }
        ).field_1815.method_1824(this.method_1716());
    }

    // 789 obf: bootstrap.cbf._nwa
    method_1559(): { method_1005: () => unknown } | null {
        if (this.field_1792 === null) {
            return null;
        }
        const var1 = this.field_1792.method_1559(this.field_1481.field_259);
        if (this.field_1792.method_1551(true) && var1 !== null && var1.method_1005() !== null) {
            this.method_1405(AABB(var1.method_1005() as Float32Array<ArrayBufferLike>));
        }
        return var1;
    }

    // 789 obf: bootstrap.cbf._kas
    method_1558(): Model | null {
        if (this.field_1792 === null) {
            return null;
        }
        return this.field_1792.method_1558();
    }

    // 789 obf: bootstrap.cbf._nwc
    method_1561(): ModelRT7 | null | undefined {
        if (this.field_1792 === null) {
            return null;
        }
        return this.field_1792.method_1561(this.field_1481.field_259);
    }

    // 789 obf: bootstrap.cbf._kaw
    method_1560(): Model | null {
        if (this.field_1792 === null) {
            return null;
        }
        return this.field_1792.method_1560();
    }

    // 789 obf: bootstrap.cbf._pjs
    method_1563(arg0: unknown): void {
        this.field_1792!.method_1563(arg0);
    }

    // 789 obf: bootstrap.cbf._pjt
    method_1566(): void {
        this.field_1792!.method_1566();
    }

    // 789 obf: bootstrap.cbf._iv
    method_1414(arg0: unknown, arg1: Float32Array, arg2: unknown, arg3: unknown, arg4: number): undefined;
    method_1414(this: PlayerEntity, arg0: unknown, arg1: Float32Array, arg2: unknown, arg3: unknown, arg4: number): undefined {
        this.method_1754(arg0, arg1, arg2, arg3, arg4);
        if (!this.method_1418()) {
            return;
        }
        if (ReflectionManager.method_802()) {
            if (!this.field_1744) {
                this.field_1744 = (this.method_1397() as { method_1827: (arg0: PlayerEntity) => boolean }).method_1827(this);
            }
            if (!this.method_1420()) {
                this.method_1419(false);
                return;
            }
        }
    }

    // 789 obf: bootstrap.cbf._nwe
    method_1820(arg0: Packet): number {
        let var1 = arg0.g1();
        if ((var1 & UpdateMask.field_1435) !== 0) {
            var1 += arg0.g1() << 8;
        }
        if ((var1 & UpdateMask.field_1443) !== 0) {
            var1 += arg0.g1() << 16;
        }
        return var1;
    }

    // 789 obf: bootstrap.cbf._nwg
    method_1714(
        arg0: Packet,
        arg1?: {
            // 789 obf: bootstrap._umc
            field_1788: number;
            // 789 obf: bootstrap._hw
            field_1545: AnimationDependencies;
            // 789 obf: bootstrap._umd
            field_1789: Packet;
            // 789 obf: bootstrap._umh
            field_1790: Packet;
            // 789 obf: bootstrap._umf
            field_1791: Packet | undefined;
        }
    ): unknown;
    method_1714(
        this: PlayerEntity,
        arg0: Packet,
        arg1?: {
            // 789 obf: bootstrap._umc
            field_1788: number;
            // 789 obf: bootstrap._hw
            field_1545: AnimationDependencies;
            // 789 obf: bootstrap._umd
            field_1789: Packet;
            // 789 obf: bootstrap._umh
            field_1790: Packet;
            // 789 obf: bootstrap._umf
            field_1791: Packet | undefined;
        }
    ): unknown {
        let var1: number | undefined = undefined;
        let var2 = undefined;
        let var3: typeof arg0 | Packet;

        let var5: number | string;

        let var6 = undefined;

        const var7 = this.method_1712();

        if (arg1 === undefined) {
            arg1 = {} as
                | {
                      // 789 obf: bootstrap._umc
                      field_1788: number;
                      // 789 obf: bootstrap._hw
                      field_1545: AnimationDependencies;
                      // 789 obf: bootstrap._umd
                      field_1789: Packet;
                      // 789 obf: bootstrap._umh
                      field_1790: Packet;
                      // 789 obf: bootstrap._umf
                      field_1791: Packet | undefined;
                  }
                | undefined;
            arg1!.field_1788 = this.method_1820(arg0);
            arg1!.field_1545 = new AnimationDependencies();
        }
        let var8 = arg1!.field_1788;
        let var9 = true;
        const var10 = arg1!.field_1545;
        if ((var8 & UpdateMask.field_1432) !== 0) {
            const var11 = AngleConversion.method_1577(arg0.method_332());
            this.method_1636(var11);
            var8 ^= UpdateMask.field_1432;
        }
        if ((var8 & UpdateMask.field_1450) !== 0) {
            const var12 = arg0.method_325();
            const var13 = arg0.method_326();
            const var14 = arg0.method_324();
            const var15 = arg0.method_322();
            const var16 = arg0.method_330();
            const var17 = arg0.method_332();
            var8 ^= UpdateMask.field_1450;
        }
        if ((var8 & UpdateMask.field_1430) !== 0) {
            const var18 = arg0.method_332();
            if (var18 === 65535) {
                this.method_1632(undefined);
            } else if (var18 < 32768) {
                this.method_1633(var18);
            } else {
                this.method_1632(var18 - 32768);
            }

            var8 ^= UpdateMask.field_1430;
        }
        if ((var8 & UpdateMask.field_1436) !== 0) {
            this.field_1797 = arg0.method_321() == 1;
            var8 ^= UpdateMask.field_1436;
        }
        if ((var8 & UpdateMask.field_1446) !== 0) {
            let var19 = arg0.method_331();
            if (var19 === 65535) {
                var19 = -1;
            }
            const var20 = arg0.method_352();
            let var21 = var20 >> 16;
            var21 <<= MapConstants.field_102;
            const var22 = var20 & 65535;
            const var23 = arg0.method_323();
            const var24 = ((var23 & 7) * Math.PI) / 4;
            let var25 = (var23 >> 3) & 15;
            if (var25 === 15) {
                var25 = -1;
            }
            const var26 = ((var23 >> 7) & 1) === 1;
            (
                this.field_1481 as typeof this.field_1481 & {
                    field_1819: {
                        method_1828: (
                            arg0: number,
                            arg1: number,
                            arg2: number,
                            arg3: number,
                            arg4: number,
                            arg5: boolean,
                            arg6: PlayerEntity,
                            arg7: number,
                            arg8: AnimationDependencies
                        ) => void;
                    };
                }
            ).field_1819.method_1828(var19, var21, var22, var24, var25, var26, this, 3, var10);
            var8 ^= UpdateMask.field_1446;
        }
        if ((var8 & UpdateMask.field_1447) !== 0) {
            let var27: boolean = true;

            if (arg1!.field_1789 === undefined) {
                var1 = arg0.method_311();
                var2 = arg0.getPos();
                var3 = arg0;
            } else {
                var3 = arg1!.field_1789;
            }
            const var28: Record<number, unknown> = {};
            const var29: {
                // 789 obf: bootstrap.call
                call: (arg0: Packet, arg1: unknown, arg2: number, arg3: number | undefined) => void;
            } = var3.method_308;
            const var30 = var3.g1.call(var3);
            for (let var31 = 0; var31 < var30; var31++) {
                const var4: {
                    // 789 obf: bootstrap.decode
                    decode: (arg0: Packet) => unknown;
                } = BaseVarType.getByID(var3.method_323())!;
                var5 = var3.method_46.call(var3);
                const var32: {
                    // 789 obf: bootstrap._itg
                    method_1807: () => { field_1599: unknown };
                } = (
                    this.field_1481.field_1523 as { method_1493: (arg0: number, arg1: number) => unknown } & {
                        method_1829: (
                            arg0: unknown,
                            arg1: number
                        ) => {
                            // 789 obf: bootstrap._itg
                            method_1807: () => { field_1599: unknown };
                        };
                    }
                ).method_1829(VarDomainType.field_1665, var5);
                if (var32 === null) {
                    if (arg1!.field_1790 === undefined) {
                        arg1!.field_1789 = new Packet(var1);
                        var3.setPos(var2 as number);
                        var29.call(var3, arg1!.field_1789.getData(), 0, var1);
                    }
                    arg1!.field_1789.setPos(0);
                    var27 = false;
                    var9 = false;
                    break;
                }
                if (var32 === undefined || var32.method_1807().field_1599 !== var4) {
                    throw new Error('1260 ');
                } else {
                    var6 = var4.decode(var3);
                }
                var28[var5] = var6;
            }
            if (var27) {
                const var33 = this.method_1721() as {
                    // 789 obf: bootstrap._mfy
                    method_1646: (arg0: number, arg1: undefined) => void;

                    // 789 obf: bootstrap.clear
                    clear: () => void;
                };
                for (var5 in var28) {
                    (
                        var33.method_1646 as ((arg0: string, arg1: undefined) => void) & typeof var33.method_1646 as ((
                            arg0: string,
                            arg1: unknown
                        ) => void) &
                            (((arg0: string, arg1: undefined) => void) & typeof var33.method_1646)
                    )(var5, var28[var5]);
                }
                var8 ^= UpdateMask.field_1447;
            }
        }
        if ((var8 & UpdateMask.field_1438) !== 0) {
            const var34: string = arg0.method_305();
            if (this === this.field_1481.method_1784().method_1629()) {
                (
                    this.field_1481 as typeof this.field_1481 & {
                        field_1816: {
                            method_1830: (
                                arg0: number,
                                arg1: number,
                                arg2: string | undefined,
                                arg3: unknown,
                                arg4: unknown,
                                arg5: unknown
                            ) => void;
                        };
                    }
                ).field_1816.method_1830(ChatType.field_1747, 0, this.method_1720(true), this.method_1716(), this.getDisplayName(), var34);
            }
            this.method_1815(var34, 0, 0);
            var8 ^= UpdateMask.field_1438;
        }
        if ((var8 & UpdateMask.field_1433) !== 0) {
            let var35 = arg0.method_330();
            if (var35 === 65535) {
                var35 = -1;
            }
            const var36 = arg0.method_352();
            let var37 = var36 >> 16;
            var37 <<= MapConstants.field_102;
            const var38 = var36 & 65535;
            const var39 = arg0.g1();
            const var40 = ((var39 & 7) * Math.PI) / 4;
            let var41 = (var39 >> 3) & 15;
            if (var41 === 15) {
                var41 = -1;
            }
            const var42 = ((var39 >> 7) & 1) === 1;
            (
                this.field_1481 as typeof this.field_1481 & {
                    field_1819: {
                        method_1828: (
                            arg0: number,
                            arg1: number,
                            arg2: number,
                            arg3: number,
                            arg4: number,
                            arg5: boolean,
                            arg6: PlayerEntity,
                            arg7: number,
                            arg8: AnimationDependencies
                        ) => void;
                    };
                }
            ).field_1819.method_1828(var35, var37, var38, var40, var41, var42, this, 0, var10);
            var8 ^= UpdateMask.field_1433;
        }
        if ((var8 & UpdateMask.field_1434) !== 0) {
            this.method_1733(
                arg0.method_324(),
                arg0.method_48(),
                arg0.method_326(),
                arg0.method_48(),
                arg0.method_331(),
                arg0.method_331(),
                AngleConversion.method_1577(arg0.method_330())
            );
            var8 ^= UpdateMask.field_1434;
        }
        if ((var8 & UpdateMask.field_1439) !== 0) {
            arg0.method_322();
            arg0.method_321();
            arg0.method_331();
            var8 ^= UpdateMask.field_1439;
        }
        if ((var8 & UpdateMask.field_1429) !== 0) {
            const var43 = new Array<number>(MoveSpeed.field_1427);
            for (let var44 = 0; var44 < MoveSpeed.field_1427; var44++) {
                var43[var44] = arg0.gSmart2or4null();
            }
            const var45 = arg0.method_322();
            this.method_1774(var43, var45, var10);
            var8 ^= UpdateMask.field_1429;
        }
        if ((var8 & UpdateMask.field_1449) !== 0) {
            const var46: string = arg0.method_305();
            const var47 = arg0.method_322();
            if ((var47 & 1) !== 0) {
                (
                    this.field_1481 as typeof this.field_1481 & {
                        field_1816: {
                            method_1830: (
                                arg0: number,
                                arg1: unknown,
                                arg2: string | undefined,
                                arg3: unknown,
                                arg4: unknown,
                                arg5: unknown
                            ) => void;
                        };
                    }
                ).field_1816.method_1830(
                    ChatType.field_1747,
                    var47,
                    this.method_1720(true),
                    this.method_1716(),
                    this.getDisplayName(),
                    var46
                );
            }
            this.method_1815(var46, 0, 0);
            var8 ^= UpdateMask.field_1449;
        }
        if ((var8 & UpdateMask.field_1428) !== 0) {
            if (arg1!.field_1791 === undefined) {
                const var48 = arg0.method_321();
                arg1!.field_1791 = new Packet(var48);
                arg0.method_363(arg1!.field_1791.getData(), 0, var48);
            }
            if (!this.method_1816(arg1!.field_1791)) {
                arg1!.field_1791.setPos(0);
                var9 = false;
            } else {
                (
                    this.field_1481 as typeof this.field_1481 & { field_1663: { method_1831: (arg0: number, arg1: Packet) => void } }
                ).field_1663.method_1831(var7, arg1!.field_1791);
                arg1!.field_1791 = undefined;
                var8 ^= UpdateMask.field_1428;
            }
        }
        if ((var8 & UpdateMask.field_1444) !== 0) {
            arg0.method_321();
            arg0.method_331();
            arg0.method_332();
            arg0.method_330();
            var8 ^= UpdateMask.field_1444;
        }
        if ((var8 & UpdateMask.field_1441) !== 0) {
            const var49 = arg0.method_321();
            const var50 = new Packet(var49);
            arg0.method_365(var50.getData(), 0, var49);
            this.method_1817(var50);
            (
                this.field_1481 as typeof this.field_1481 & { field_1663: { method_1832: (arg0: number, arg1: Packet) => void } }
            ).field_1663.method_1832(var7, var50);
            var8 ^= UpdateMask.field_1441;
        }
        if ((var8 & UpdateMask.field_1442) !== 0) {
            let var51 = arg0.method_331();
            if (var51 === 65535) {
                var51 = -1;
            }
            const var52 = arg0.method_351();
            let var53 = var52 >> 16;
            var53 <<= MapConstants.field_102;
            const var54 = var52 & 65535;
            const var55 = arg0.method_322();
            const var56 = ((var55 & 7) * Math.PI) / 4;
            let var57 = (var55 >> 3) & 15;
            if (var57 === 15) {
                var57 = -1;
            }
            const var58 = ((var55 >> 7) & 1) === 1;
            (
                this.field_1481 as typeof this.field_1481 & {
                    field_1819: {
                        method_1828: (
                            arg0: number,
                            arg1: number,
                            arg2: number,
                            arg3: number,
                            arg4: number,
                            arg5: boolean,
                            arg6: PlayerEntity,
                            arg7: number,
                            arg8: AnimationDependencies
                        ) => void;
                    };
                }
            ).field_1819.method_1828(var51, var53, var54, var56, var57, var58, this, 2, var10);
            var8 ^= UpdateMask.field_1442;
        }
        if ((var8 & UpdateMask.field_1448) !== 0) {
            let var59: boolean = true;

            if (arg1!.field_1790 === undefined) {
                var1 = arg0.method_311();
                var2 = arg0.getPos();
                var3 = arg0;
            } else {
                var3 = arg1!.field_1790;
            }
            const var60: Record<number, unknown> = {};
            const var61: {
                // 789 obf: bootstrap.call
                call: (arg0: Packet, arg1: unknown, arg2: number, arg3: number | undefined) => void;
            } = var3.method_308;
            const var62 = var3.g1.call(var3);
            for (let var63 = 0; var63 < var62; var63++) {
                const var4: {
                    // 789 obf: bootstrap.decode
                    decode: (arg0: Packet) => unknown;
                } = BaseVarType.getByID(var3.method_322())!;
                var5 = var3.method_46.call(var3);
                const var64: {
                    // 789 obf: bootstrap._itg
                    method_1807: () => { field_1599: unknown };
                } = (
                    this.field_1481.field_1523 as { method_1493: (arg0: number, arg1: number) => unknown } & {
                        method_1829: (
                            arg0: unknown,
                            arg1: number
                        ) => {
                            // 789 obf: bootstrap._itg
                            method_1807: () => { field_1599: unknown };
                        };
                    }
                ).method_1829(VarDomainType.field_1665, var5);
                if (var64 === null) {
                    if (arg1!.field_1790 === undefined) {
                        arg1!.field_1790 = new Packet(var1);
                        var3.setPos(var2 as number);
                        var61.call(var3, arg1!.field_1790.getData(), 0, var1);
                    }
                    arg1!.field_1790.setPos(0);
                    var59 = false;
                    var9 = false;
                    break;
                }
                if (var64 === undefined || var64.method_1807().field_1599 !== var4) {
                    throw new Error('1261 ');
                } else {
                    var6 = var4.decode(var3);
                }
                var60[var5] = var6;
            }
            if (var59) {
                const var65 = this.method_1721() as {
                    // 789 obf: bootstrap._mfy
                    method_1646: (arg0: number, arg1: undefined) => void;

                    // 789 obf: bootstrap.clear
                    clear: () => void;
                };
                var65.clear();
                for (var5 in var60) {
                    (
                        var65.method_1646 as ((arg0: string, arg1: undefined) => void) & typeof var65.method_1646 as ((
                            arg0: string,
                            arg1: unknown
                        ) => void) &
                            (((arg0: string, arg1: undefined) => void) & typeof var65.method_1646)
                    )(var5, var60[var5]);
                }
                var8 ^= UpdateMask.field_1448;
            }
        }
        if ((var8 & UpdateMask.field_1431) !== 0) {
            const var66 = arg0.method_323();
            if (var66 > 0) {
                for (let var67 = 0; var67 < var66; var67++) {
                    let var68: number = -1;
                    let var69 = -1;
                    let var70 = -1;
                    let var71 = arg0.method_296();
                    if (var71 === 32767) {
                        var71 = arg0.method_296();
                        var69 = arg0.method_296();
                        var68 = arg0.method_296();
                        var70 = arg0.method_296();
                    } else if (var71 !== 32766) {
                        var69 = arg0.method_296();
                    } else {
                        var71 = -1;
                        var69 = arg0.method_321();
                    }

                    const var72 = arg0.method_296();
                    this.method_1734().method_1500(var71, var69, var68, var70, this.field_1481.field_1482.method_1492(), var72);
                }
            }
            const var73 = arg0.g1();
            if (var73 > 0) {
                for (let var74 = 0; var74 < var73; var74++) {
                    const var75 = arg0.method_296();
                    const var76 = arg0.method_296();
                    if (var76 !== 32767) {
                        const var77 = arg0.method_296();
                        const var78 = arg0.method_323();
                        const var79 = var76 > 0 ? arg0.method_321() : var78;
                        this.method_1734().method_1505({
                            id: var75,
                            field_1318: var77 + this.field_1481.field_1482.method_1492(),
                            field_1521: var78,
                            field_1522: var79,
                            duration: var76
                        });
                    } else {
                        this.method_1734().method_1504(var75);
                    }
                }
            }
            var8 ^= UpdateMask.field_1431;
        }
        if ((var8 & UpdateMask.field_1445) !== 0) {
            this.field_1796 = arg0.g1() == 1;
            var8 ^= UpdateMask.field_1445;
        }
        if ((var8 & UpdateMask.field_1440) !== 0) {
            let var80 = arg0.method_330();
            if (var80 === 65535) {
                var80 = -1;
            }
            const var81 = arg0.method_352();
            let var82 = var81 >> 16;
            var82 <<= MapConstants.field_102;
            const var83 = var81 & 65535;
            const var84 = arg0.method_321();
            const var85 = ((var84 & 7) * Math.PI) / 4;
            let var86 = (var84 >> 3) & 15;
            if (var86 === 15) {
                var86 = -1;
            }
            const var87 = ((var84 >> 7) & 1) === 1;
            (
                this.field_1481 as typeof this.field_1481 & {
                    field_1819: {
                        method_1828: (
                            arg0: number,
                            arg1: number,
                            arg2: number,
                            arg3: number,
                            arg4: number,
                            arg5: boolean,
                            arg6: PlayerEntity,
                            arg7: number,
                            arg8: AnimationDependencies
                        ) => void;
                    };
                }
            ).field_1819.method_1828(var80, var82, var83, var85, var86, var87, this, 1, var10);
            var8 ^= UpdateMask.field_1440;
        }
        if (var9) {
            return undefined;
        } else {
            arg1!.field_1788 = var8;
            return arg1;
        }
    }

    // 789 obf: bootstrap.cbf._jk
    method_1430(): void;
    method_1430(this: PlayerEntity): void {
        const var1 = this.method_1746();
        if (var1 !== null) {
            const var2 = this.method_1735().method_1660();
            if (var2 !== null) {
                const var3 = var2.method_1531();
                let var4 = this.field_1800;
                if (var3 === -1 || var2.method_1534()) {
                    var4 = this.field_1798;
                } else if (var3 === (var1 as typeof var1 & { method_1697: () => unknown }).method_1697() || var3 === (var1 as typeof var1 & { method_1698: () => unknown }).method_1698() || var3 === (var1 as typeof var1 & { method_1699: () => unknown }).method_1699() || var3 === (var1 as typeof var1 & { method_1700: () => unknown }).method_1700()) {
                    var4 = this.field_1801;
                } else if (var3 === (var1 as typeof var1 & { method_1701: () => unknown }).method_1701() || var3 === (var1 as typeof var1 & { method_1702: () => unknown }).method_1702() || var3 === (var1 as typeof var1 & { method_1703: () => unknown }).method_1703() || var3 === (var1 as typeof var1 & { method_1704: () => unknown }).method_1704()) {
                    var4 = this.field_1799;
                }

                if (this.field_1407 === 0 && var4 >= 0) {
                    const var5 = (
                        SoundSystem.method_1384 as ((
                            arg0: number,
                            arg1: number,
                            arg2: number,
                            arg3: number,
                            arg4: number,
                            arg5: PlayerEntity,
                            arg6: number,
                            arg7: { field_1342: number; maxDistance: number },
                            arg8: number[],
                            arg9: number
                        ) => { method_1206: () => number } | undefined) &
                            typeof SoundSystem.method_1384
                    )(
                        SoundType.field_1363,
                        var4,
                        1,
                        this.field_1805,
                        SubBussType.field_1332,
                        this,
                        this.field_1803 + this.field_1804 > 0 ? SoundShape.field_1162 : SoundShape.field_1166,
                        {
                            field_1342: 1,
                            maxDistance: this.field_1803 + this.field_1804
                        },
                        (this.method_1266() as { method_1435: () => number[] }).method_1435(),
                        this.method_1393()
                    );
                    if (var5 !== undefined) {
                        (var5 as typeof var5 & { start: () => void }).start();
                        (this.method_1434 as ((arg0: unknown) => void) & typeof this.method_1434)(var5);
                    }
                }
            }
        }
        this.method_1432();
    }

    // 789 obf: bootstrap.cbf._nwu
    method_1740(): number;
    method_1740(this: PlayerEntity): number {
        if (this.field_1810) {
            return (PathingEntity as typeof PathingEntity & { field_1704: number }).field_1704;
        }
        const var1 = this.field_1481.method_1784();
        if (var1 !== undefined && var1.method_1629() === this) {
            return 0x7fffffff;
        }
        let var2 = 0;
        if (!this.method_1741()) {
            var2++;
        }
        if (this.method_1734().method_1499()) {
            var2 += 2;
        }
        var2 += (5 - this.method_1724()) << 2;
        if (this.field_1797 || this.field_1796) {
            var2 += 512;
        } else {
            const var3 = (
                this.field_1481.field_1706 as { method_1787: (arg0: unknown) => void } & { method_1833: () => number }
            ).method_1833();
            if (var3 === class_1.field_1750) {
                var2 += 32;
            } else {
                var2 += 128;
            }
            var2 += 256;
        }
        return var2 + 1;
    }

    // 789 obf: bootstrap.cbf._umi
    method_1772(): boolean {
        if ((this.field_1481 as typeof this.field_1481 & { field_1663: { method_1834: () => number } }).field_1663.method_1834() > field_5294 && (this.field_1481.method_1784() as { method_1629: () => unknown } & { method_1712: () => number }).method_1712() !== this.method_1712() && this.field_1737.method_1653() === null) {
            const var1 = this.field_1737.method_1649();
            if (var1 !== null && var1.method_1534()) {
                return false;
            }
        }
        return true;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_67', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
