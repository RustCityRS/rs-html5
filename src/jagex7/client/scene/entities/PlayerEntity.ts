import type { Model } from '../../../graphics/runetek5/model/Model';
import type { ModelRT7 } from '../../../graphics/runetek7/model/ModelRT7';
import type { GraphNode } from '../../../graphics/runetek7/scenegraph/GraphNode';
import type { class_65 } from '../../../unidentified/class_65';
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
import { PlayerGroupMembershipStatus } from '../../../game/runetek5/group/PlayerGroupMembershipStatus';
import { MoveSpeed } from '../../../game/runetek5/movement/MoveSpeed';
import { PlayerModel } from '../../../game/runetek5/player/PlayerModel';
import { EntityType } from '../../../game/runetek5/scene/EntityType';
import { AnimationDependencies } from '../../../game/runetek5/scene/entities/AnimationDependencies';
import { EntityChatLine } from '../../../game/runetek5/scene/entities/EntityChatLine';
import { ChatType } from '../../../game/shared/framework/chat/ChatType';
import { ReflectionManager } from '../../../graphics/runetek7/reflection/ReflectionManager';
import { AngleConversion } from '../../../math/conversion/AngleConversion';
import { AABB } from '../../../math/primitives/AABB';
import { class_129 } from '../../../unidentified/class_129';
import { PublicChatMode } from '../../chat/PublicChatMode';
import { HardCodedSprites } from '../../draw/HardCodedSprites';
import { UpdateMask } from '../../network/UpdateMask';
import { PathingEntity } from './PathingEntity';

// Candidate method: _ocy = getHeadIcons
// Candidate method: _odc = setHeadIcons

// 822 obf: bootstrap.hh.c
const field_5429 = false;
// 822 obf: bootstrap.hh.b
const field_5430 = 50;
const PlayerEntityBase: new (
    ...args: ConstructorParameters<typeof PathingEntity>
) => Omit<
    PathingEntity,
    | 'method_1738'
    | 'method_1753'
    | 'method_1752'
    | 'method_1768'
    | 'method_1579'
    | 'method_1111'
    | 'method_1580'
    | 'method_1113'
    | 'method_1582'
    | 'method_1585'
    | 'method_1178'
    | 'method_1739'
    | 'method_1666'
    | 'method_1765'
    | 'method_1797'
> = PathingEntity;
// 822 obf: bootstrap.hh
export class PlayerEntity extends PlayerEntityBase {
    // 822 obf: bootstrap.hh._uzl
    field_1798: {
        method_1573: (
            arg0: { method_1851: () => unknown[]; field_1799: unknown; field_1800: unknown },
            arg1: ({ field_1094: number; field_1095: number } | undefined)[],
            arg2: unknown[],
            arg3: number[],
            arg4: boolean,
            arg5: number
        ) => void;
        method_1579: (arg0: unknown) => { method_939: () => unknown };
        method_1572: (arg0: boolean) => boolean;
        method_1111: () => Model | null;
        method_1580: (arg0: unknown) => ModelRT7 | null | undefined;
        method_1113: () => Model | null;
        method_1582: (arg0: unknown) => void;
        method_1585: () => void;
    } | null;
    // 822 obf: bootstrap.hh._uzn
    field_1801: boolean;
    // 822 obf: bootstrap.hh._uzp
    field_1802: boolean;
    // 822 obf: bootstrap.hh._uzq
    field_1803: number;
    // 822 obf: bootstrap.hh._dyk
    team: number;
    // 822 obf: bootstrap.hh._uzr
    field_1804: number;
    // 822 obf: bootstrap.hh._uzs
    field_1805: number;
    // 822 obf: bootstrap.hh._uzt
    field_1806: number;
    // 822 obf: bootstrap.hh._uzv
    field_1807: number;
    // 822 obf: bootstrap.hh._uzx
    field_1808: boolean;
    // 822 obf: bootstrap.hh._uzy
    field_1809: number;
    // 822 obf: bootstrap.hh._vaa
    field_1810: number;
    // 822 obf: bootstrap.hh._vac
    field_1811: number;
    // 822 obf: bootstrap.hh._vad
    field_1812: number;
    // 822 obf: bootstrap.hh._vae
    field_1813: number;
    // 822 obf: bootstrap.hh._vag
    field_1814: number;
    // 822 obf: bootstrap.hh._vah
    field_1815: number;
    // 822 obf: bootstrap.hh._vaj
    field_1816: boolean;
    // 822 obf: bootstrap.hh._vam
    field_1817: number;
    // 822 obf: bootstrap.hh._van
    headIconIDs: Float32Array;
    // 822 obf: bootstrap.hh._vao
    headIconSubIDs: Float32Array;
    // 822 obf: bootstrap.hh._vap
    headIconSprites: (null | undefined)[];
    // 822 obf: bootstrap.hh._vaq
    field_1818: unknown;

    // 822 obf: bootstrap.hh.<init>
    constructor(arg0: {
        // 822 obf: bootstrap._fvf
        field_234: number;
        // 822 mapped synthetic member
        node: GraphNode;
        // 822 mapped synthetic member
        parent: unknown;
        // 822 obf: bootstrap._cue
        world: unknown;
        // 822 mapped synthetic member
        level: number;
        // 822 obf: bootstrap._hn
        field_1611: unknown;
        // 822 mapped synthetic member
        slotID: number;
    }) {
        arg0.field_234 = EntityType.field_1548;
        super(arg0);
        this.field_1798 = null;
        this.field_1801 = false;
        this.field_1802 = false;
        this.field_1803 = PlayerGroupMembershipStatus.field_1636;
        this.team = 0;
        this.field_1804 = -1;
        this.field_1805 = -1;
        this.field_1806 = -1;
        this.field_1807 = -1;
        this.field_1808 = false;
        this.field_1809 = 0;
        this.field_1810 = 0;
        this.field_1811 = 255;
        this.field_1812 = 0;
        this.field_1813 = 0;
        this.field_1814 = -1;
        this.field_1815 = 0;
        this.field_1816 = false;
        this.field_1817 = 8;
        this.headIconIDs = new Float32Array(this.field_1817);
        for (let var1 = 0; var1 < this.headIconIDs.length; var1++) {
            this.headIconIDs[var1] = -1;
        }
        this.headIconSubIDs = new Float32Array(this.field_1817);
        for (let var2 = 0; var2 < this.headIconSubIDs.length; var2++) {
            this.headIconSubIDs[var2] = -1;
        }
        this.headIconSprites = new Array<null | undefined>(this.field_1817);
        this.field_1818 = undefined;
    }

    // 822 obf: bootstrap.hh._vas
    method_1837(): unknown {
        return this.field_1798;
    }

    // 822 obf: bootstrap.hh._hjj
    method_1738(): number {
        return -this.method_1737() - 1;
    }

    // 822 obf: bootstrap.hh._vat
    method_1838(): boolean {
        return this.field_1801;
    }

    // 822 obf: bootstrap.hh._vau
    method_1753(): boolean {
        return this.field_1802;
    }

    // 822 obf: bootstrap.hh._vaw
    method_1752(): number {
        return this.field_1803;
    }

    // 822 obf: bootstrap.hh._kyg
    method_1839(): number {
        return this.team;
    }

    // 822 obf: bootstrap.hh._vax
    method_1840(): number {
        return this.field_1812;
    }

    // 822 obf: bootstrap.hh._vaz
    method_1841(): number {
        return this.field_1813;
    }

    // 822 obf: bootstrap.hh._vbb
    method_1842(): number {
        return this.field_1814;
    }

    // 822 obf: bootstrap.hh._vbd
    method_1843(): number {
        return this.field_1815;
    }

    // 822 obf: bootstrap.hh._ocu
    method_1705(): unknown {
        return VarDomainType.field_1548;
    }

    // 822 obf: bootstrap.hh._vbe
    method_1844(): unknown {
        return this.field_1818;
    }

    // 822 obf: bootstrap.hh._ocy
    method_1768(): (null | undefined)[] {
        for (let var1 = 0; var1 < this.headIconSprites.length; var1++) {
            if (this.headIconIDs[var1] === -1) {
                this.headIconSprites[var1] = undefined;
                continue;
            }
            let var2: unknown[] | undefined = undefined;
            var2 = HardCodedSprites.method_1835(this.headIconSubIDs[var1], true)!;
            if (var2 === null) {
                this.headIconSprites[var1] = null;
            } else if (var2 === undefined) {
                this.headIconSprites[var1] = undefined;
            } else {
                this.headIconSprites[var1] = var2[this.headIconIDs[var1]] as null | undefined;
            }
        }
        return this.headIconSprites;
    }

    // 822 obf: bootstrap.hh._vbf
    method_1817(): boolean {
        return this.field_1816;
    }

    // 822 obf: bootstrap.hh._odz
    method_1845(arg0: string, arg1: number, arg2: number): void {
        this.method_1762(
            new EntityChatLine({
                text: arg0,
                field_1608: arg1,
                field_1609: arg2,
                field_1610:
                    Date.now() +
                    1e3 *
                        (
                            this.field_1611.field_1612.getGraphicsDefaults() as { method_1808: () => unknown } & {
                                method_1852: () => number;
                            }
                        ).method_1852(),
                field_1611: this.field_1611
            })
        );
    }

    // 822 obf: bootstrap.hh._vbg
    method_1815(): boolean {
        const var1 = (this.field_1611 as typeof this.field_1611 & { field_1819: unknown }).field_1819;
        const var2 = (this.field_1611 as typeof this.field_1611 & { field_1820: { method_1853: () => number } }).field_1820.method_1853();
        if (var2 === PublicChatMode.field_1760 || var2 === PublicChatMode.field_1792 || (var2 === PublicChatMode.field_1791 && (var1 as { method_1854: (arg0: unknown) => boolean }).method_1854(this.method_1741()))) {
            return false;
        }
        return true;
    }

    // 822 obf: bootstrap.hh._lyz
    method_1552(): void {
        this.method_1774();
    }

    // 822 obf: bootstrap.hh._vbi
    method_1846(arg0: Packet): boolean;
    method_1846(this: PlayerEntity, arg0: Packet): boolean {
        arg0.setPos(0);
        const var1 = arg0.g1();
        const var2 = var1 & 1;
        const var3 = this.field_1808;
        this.field_1808 = (var1 & 2) !== 0;
        const var4 = (var1 & 4) !== 0;
        const var5 = this.method_1749();
        this.method_1780(((var1 >> 3) & 7) + 1);
        const var6 = (var1 & 64) !== 0;
        const var7 = (var1 & 128) !== 0;
        if (var6) {
            this.method_1743(arg0.method_841(true));
        } else {
            (this.method_1743 as ((arg0: undefined) => void) & typeof this.method_1743)(undefined);
        }
        if (var7) {
            this.method_1744(arg0.method_841(true));
        } else {
            this.method_1744(undefined);
        }
        this.field_1816 = arg0.method_131() === 1;
        if ((this.field_1611 as typeof this.field_1611 & { clientParameters: { field_1821: { value: unknown } } }).clientParameters.field_1821.value === ModeWhere.field_1298 && (this.field_1611.method_1809() as { method_1608: () => unknown } & { method_1855: () => number }).method_1855() >= 2) {
            this.field_1816 = false;
        }
        if (!this.method_1848(arg0, var2)) {
            return false;
        }
        this.method_1740(arg0.method_841());
        this.method_1742(this.getDisplayName());
        if (this === this.field_1611.method_1809().method_1608()) {
            (this.field_1611.method_1809() as { method_1608: () => unknown } & { method_1740: (arg0: unknown) => void }).method_1740(
                this.getDisplayName()
            );
        }
        this.method_1849();
        this.field_1812 = arg0.g1();
        if (var4) {
            this.field_1815 = arg0.method_116();
            if (this.field_1815 === 65535) {
                this.field_1815 = -1;
            }
            this.field_1813 = this.field_1812;
            this.field_1814 = -1;
        } else {
            this.field_1815 = 0;
            this.field_1813 = arg0.g1();
            this.field_1814 = arg0.g1();
            if (this.field_1814 === 255) {
                this.field_1814 = -1;
            }
        }
        this.field_1809 = arg0.g1();
        if (this.field_1809 != 0) {
            this.field_1804 = arg0.method_116();
            this.field_1805 = arg0.method_116();
            this.field_1806 = arg0.method_116();
            this.field_1807 = arg0.method_116();
            this.field_1811 = arg0.g1();
        } else {
            this.field_1804 = -1;
            this.field_1805 = -1;
            this.field_1806 = -1;
            this.field_1807 = -1;
            this.field_1811 = -1;
        }
        return true;
    }

    // 822 obf: bootstrap.hh._odc
    method_1847(arg0: Packet): void {
        arg0.setPos(0);
        const var1 = arg0.g1();
        for (let var2 = 0; var2 < this.headIconSprites.length; var2++) {
            if ((var1 & (1 << var2)) != 0) {
                this.headIconIDs[var2] = arg0.g1();
                this.headIconSubIDs[var2] = arg0.method_116();
            } else {
                this.headIconIDs[var2] = -1;
                this.headIconSubIDs[var2] = -1;
            }
        }
    }

    // 822 obf: bootstrap.hh._vbj
    method_1848(arg0: Packet, arg1: number): boolean {
        let var1 = -1;
        this.team = 0;
        const var2 = (
            this.field_1611.field_1612 as { method_1681: () => number; getGraphicsDefaults: () => { method_1808: () => unknown } } & {
                method_1856: () => class_65;
            }
        ).method_1856();
        const var3 = var2.method_1851();
        const var4 = new Array<{ field_1094: number } | { field_1095: number } | undefined>((var3 as { length: number }).length);
        const var5 = new Array<ObjTypeCustomisation | undefined>((var3 as { length: number }).length);
        const var6 = new Array<ObjType | undefined>((var3 as { length: number }).length);
        for (let var7 = 0; var7 < (var3 as { length: number }).length; var7++) {
            if ((var3 as unknown[])[var7] !== var2.field_1799) {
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
                    var4[var7] = { field_1094: var10 };
                    const var11 = this.field_1611.field_1488.method_1505(Js5ConfigGroup_.field_624.field_614, var10);
                    if (var11 === null) {
                        return false;
                    }
                    var6[var7] = var11;
                    const var12 = var11.method_1839();
                    if (var12 !== 0) {
                        this.team = var12;
                    }
                    continue;
                }
                var4[var7] = {
                    field_1095: var10 - 256
                };
            }
        }
        if (var1 === -1) {
            const var13 = arg0.method_116();
            let var14 = 0;
            for (let var15 = 0; var15 < (var3 as { length: number }).length; var15++) {
                if ((var3 as unknown[])[var15] !== var2.field_1800) {
                    continue;
                }
                if ((var13 & (1 << var14)) !== 0) {
                    var5[var15] = new ObjTypeCustomisation({
                        field_1693: var6[var15],
                        field_1822: var4[var15],
                        packet: arg0
                    });
                }
                var14++;
            }
        }
        const var16 = new Array<number>(10);
        const var17 = (
            this.field_1611.field_1612.getGraphicsDefaults() as { method_1808: () => unknown } & { method_1570: () => unknown }
        ).method_1570();
        for (let var18 = 0; var18 < 10; var18++) {
            let var19 = arg0.g1();
            if ((var17 as { length: number }).length < 1 || var19 < 0 || var19 >= (var17 as { length: number }[][])[var18][0].length) {
                var19 = 0;
            }
            var16[var18] = var19;
        }
        this.method_1769(arg0.method_116());
        if (this.field_1798 === null) {
            (this.field_1798 as typeof this.field_1798 | PlayerModel) = (
                PlayerModel as ((arg0: {
                    js5ResourceProvider: unknown;
                    field_1488: { method_1505: (arg0: number, arg1: number) => unknown };
                    field_1503: unknown;
                    field_1560: { method_1808: () => unknown };
                }) => PlayerModel) &
                    typeof PlayerModel
            )({
                js5ResourceProvider: (this.field_1611 as typeof this.field_1611 & { js5ResourceProvider: unknown }).js5ResourceProvider,
                field_1488: this.field_1611.field_1488,
                field_1503: this.field_1611.field_1503,
                field_1560: this.field_1611.field_1612.getGraphicsDefaults()
            });
        }
        (
            this.field_1798!.method_1573 as (
                arg0: typeof var2,
                arg1: typeof var4,
                arg2: typeof var5,
                arg3: typeof var16,
                arg4: boolean,
                arg5: number
            ) => void
        )(var2, var4, var5, var16, arg1 === 1, var1);
        if (var1 !== -1) {
            const var20 = this.field_1611.field_1488.method_1505(Js5ConfigGroup_.field_623.field_614, var1);
            this.field_1818 = var20;
            if (var20 === null) {
                return false;
            }
            this.method_1780((var20 as typeof var20 & { method_1749: () => number }).method_1749());
        } else {
            this.field_1818 = undefined;
        }
        const var21 = (this.method_1749() * MapConstants.field_1133) / 2;
        const var22 = (this.method_1749() * MapConstants.field_1133) / 2;
        this.method_1642(AABB(new Float32Array([-var21, 0, -var22]), new Float32Array([var21, MapConstants.field_1146, var22])));
        this.method_1552();
        return true;
    }

    // 822 obf: bootstrap.hh._vbn
    method_1849(): void {
        this.field_1801 = (
            this.field_1611 as typeof this.field_1611 & { field_1819: { method_1854: (arg0: unknown) => boolean } }
        ).field_1819.method_1854(this.method_1741());
    }

    // 822 obf: bootstrap.hh._odu
    method_1579(): { method_939: () => unknown } | null {
        if (this.field_1798 === null) {
            return null;
        }
        const var1 = this.field_1798.method_1579(this.field_1611.field_236);
        if (this.field_1798.method_1572(true) && var1 !== null && var1.method_939() !== null) {
            this.method_1642(AABB(var1.method_939() as Float32Array<ArrayBufferLike>));
        }
        return var1;
    }

    // 822 obf: bootstrap.hh._kfh
    method_1111(): Model | null {
        if (this.field_1798 === null) {
            return null;
        }
        return this.field_1798.method_1111();
    }

    // 822 obf: bootstrap.hh._ody
    method_1580(): ModelRT7 | null | undefined {
        if (this.field_1798 === null) {
            return null;
        }
        return this.field_1798.method_1580(this.field_1611.field_236);
    }

    // 822 obf: bootstrap.hh._kfk
    method_1113(): Model | null {
        if (this.field_1798 === null) {
            return null;
        }
        return this.field_1798.method_1113();
    }

    // 822 obf: bootstrap.hh._prp
    method_1582(arg0: unknown): void {
        this.field_1798!.method_1582(arg0);
    }

    // 822 obf: bootstrap.hh._prq
    method_1585(): void {
        this.field_1798!.method_1585();
    }

    // 822 obf: bootstrap.hh._jh
    method_1178(arg0: unknown, arg1: Float32Array, arg2: unknown, arg3: unknown, arg4: number): undefined;
    method_1178(this: PlayerEntity, arg0: unknown, arg1: Float32Array, arg2: unknown, arg3: unknown, arg4: number): undefined {
        this.method_1779(arg0, arg1, arg2, arg3, arg4);
        if (!this.method_1654()) {
            return;
        }
        if (ReflectionManager.method_716()) {
            if (!this.field_1690) {
                this.field_1690 = (this.method_1634() as { method_1857: (arg0: PlayerEntity) => boolean }).method_1857(this);
            }
            if (!this.method_1656()) {
                this.method_1655(false);
                return;
            }
        }
    }

    // 822 obf: bootstrap.hh._oeb
    method_1850(arg0: Packet): number {
        let var1 = arg0.g1();
        if ((var1 & UpdateMask.field_1701) !== 0) {
            var1 += arg0.g1() << 8;
        }
        if ((var1 & UpdateMask.field_1709) !== 0) {
            var1 += arg0.g1() << 16;
        }
        return var1;
    }

    // 822 obf: bootstrap.hh._oec
    method_1739(
        arg0: Packet,
        arg1?: {
            // 822 obf: bootstrap._vbo
            field_1794: number;
            // 822 obf: bootstrap._hx
            field_1489: AnimationDependencies;
            // 822 obf: bootstrap._vbq
            field_1795: Packet;
            // 822 obf: bootstrap._vbr
            field_1796: Packet;
            // 822 obf: bootstrap._vbt
            field_1797: Packet | undefined;
        }
    ): unknown;
    method_1739(
        this: PlayerEntity,
        arg0: Packet,
        arg1?: {
            // 822 obf: bootstrap._vbo
            field_1794: number;
            // 822 obf: bootstrap._hx
            field_1489: AnimationDependencies;
            // 822 obf: bootstrap._vbq
            field_1795: Packet;
            // 822 obf: bootstrap._vbr
            field_1796: Packet;
            // 822 obf: bootstrap._vbt
            field_1797: Packet | undefined;
        }
    ): unknown {
        let var1: number | undefined = undefined;
        let var2 = undefined;
        let var3: typeof arg0 | Packet;

        let var5: number | string;

        let var6 = undefined;

        const var7 = this.method_1737();

        if (arg1 === undefined) {
            arg1 = {} as
                | {
                      // 822 obf: bootstrap._vbo
                      field_1794: number;
                      // 822 obf: bootstrap._hx
                      field_1489: AnimationDependencies;
                      // 822 obf: bootstrap._vbq
                      field_1795: Packet;
                      // 822 obf: bootstrap._vbr
                      field_1796: Packet;
                      // 822 obf: bootstrap._vbt
                      field_1797: Packet | undefined;
                  }
                | undefined;
            arg1!.field_1794 = this.method_1850(arg0);
            arg1!.field_1489 = new AnimationDependencies();
        }
        let var8 = arg1!.field_1794;
        let var9 = true;
        const var10 = arg1!.field_1489;
        if ((var8 & UpdateMask.field_1713) !== 0) {
            let var11: boolean = true;

            if (arg1!.field_1795 === undefined) {
                var1 = arg0.method_846();
                var2 = arg0.getPos();
                var3 = arg0;
            } else {
                var3 = arg1!.field_1795;
            }
            const var12: Record<string, unknown> = {};
            const var13: {
                // 822 obf: bootstrap.call
                call: (arg0: Packet, arg1: unknown, arg2: number, arg3: number | undefined) => void;
            } = var3.method_584;
            const var14 = var3.g1.call(var3);
            for (let var15 = 0; var15 < var14; var15++) {
                const var4: {
                    // 822 obf: bootstrap.decode
                    decode: (arg0: Packet) => unknown;
                } = BaseVarType.getByID(var3.g1())!;
                var5 = var3.method_116.call(var3);
                const var16: {
                    // 822 obf: bootstrap._iyl
                    method_1836: () => { field_1528: unknown };
                } = (
                    this.field_1611.field_1488 as { method_1505: (arg0: number, arg1: number) => unknown } & {
                        method_1858: (
                            arg0: unknown,
                            arg1: number
                        ) => {
                            // 822 obf: bootstrap._iyl
                            method_1836: () => { field_1528: unknown };
                        };
                    }
                ).method_1858(VarDomainType.field_1548, var5);
                if (var16 === null) {
                    if (arg1!.field_1796 === undefined) {
                        arg1!.field_1795 = new Packet(var1);
                        var3.setPos(var2 as number);
                        var13.call(var3, arg1!.field_1795.getData(), 0, var1);
                    }
                    arg1!.field_1795.setPos(0);
                    var11 = false;
                    var9 = false;
                    break;
                }
                if (var16 === undefined || var16.method_1836().field_1528 !== var4) {
                    throw new Error('1577 ');
                } else {
                    var6 = var4.decode(var3);
                }
                var12[var5] = var6;
            }
            if (var11) {
                const var17 = this.method_1746() as {
                    // 822 obf: bootstrap._mlb
                    method_1701: (arg0: number, arg1: undefined) => void;

                    // 822 obf: bootstrap.clear
                    clear: () => void;
                };
                for (var5 in var12) {
                    (
                        var17.method_1701 as ((arg0: string, arg1: undefined) => void) & typeof var17.method_1701 as ((
                            arg0: string,
                            arg1: unknown
                        ) => void) &
                            (((arg0: string, arg1: undefined) => void) & typeof var17.method_1701)
                    )(var5, var12[var5]);
                }
                var8 ^= UpdateMask.field_1713;
            }
        }
        if ((var8 & UpdateMask.field_1698) !== 0) {
            const var18 = AngleConversion.method_1603(arg0.method_116());
            this.method_1615(var18);
            var8 ^= UpdateMask.field_1698;
        }
        if ((var8 & UpdateMask.field_1707) !== 0) {
            const var19 = arg0.method_856();
            const var20 = new Packet(var19);
            arg0.method_898(var20.getData(), 0, var19);
            this.method_1847(var20);
            (
                this.field_1611 as typeof this.field_1611 & { field_1592: { method_1859: (arg0: number, arg1: Packet) => void } }
            ).field_1592.method_1859(var7, var20);
            var8 ^= UpdateMask.field_1707;
        }
        if ((var8 & UpdateMask.field_1706) !== 0) {
            let var21 = arg0.method_865();
            if (var21 === 65535) {
                var21 = -1;
            }
            const var22 = arg0.g4s();
            let var23 = var22 >> 16;
            var23 <<= MapConstants.field_1134;
            const var24 = var22 & 65535;
            const var25 = arg0.method_857();
            const var26 = ((var25 & 7) * Math.PI) / 4;
            let var27 = (var25 >> 3) & 15;
            if (var27 === 15) {
                var27 = -1;
            }
            const var28 = ((var25 >> 7) & 1) === 1;
            (
                this.field_1611 as typeof this.field_1611 & {
                    field_1823: {
                        method_1860: (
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
            ).field_1823.method_1860(var21, var23, var24, var26, var27, var28, this, 1, var10);
            var8 ^= UpdateMask.field_1706;
        }
        if ((var8 & UpdateMask.field_1704) !== 0) {
            const var29: string = arg0.method_841();
            if (this === this.field_1611.method_1809().method_1608()) {
                (
                    this.field_1611 as typeof this.field_1611 & {
                        field_1820: {
                            method_1861: (
                                arg0: number,
                                arg1: number,
                                arg2: string | undefined,
                                arg3: unknown,
                                arg4: unknown,
                                arg5: unknown
                            ) => void;
                        };
                    }
                ).field_1820.method_1861(ChatType.field_1760, 0, this.method_1745(true), this.method_1741(), this.getDisplayName(), var29);
            }
            this.method_1845(var29, 0, 0);
            var8 ^= UpdateMask.field_1704;
        }
        if ((var8 & UpdateMask.field_1716) !== 0) {
            const var30 = arg0.method_131();
            const var31 = arg0.method_860();
            const var32 = arg0.method_861();
            const var33 = arg0.g1();
            const var34 = arg0.method_867();
            const var35 = arg0.method_867();
            var8 ^= UpdateMask.field_1716;
        }
        if ((var8 & UpdateMask.field_1700) !== 0) {
            this.method_1758(
                arg0.method_861(),
                arg0.method_131(),
                arg0.method_859(),
                arg0.method_859(),
                arg0.method_867(),
                arg0.method_866(),
                AngleConversion.method_1603(arg0.method_866())
            );
            var8 ^= UpdateMask.field_1700;
        }
        if ((var8 & UpdateMask.field_1717) !== 0) {
            let var36 = arg0.method_116();
            if (var36 === 65535) {
                var36 = -1;
            }
            const var37 = arg0.method_888();
            let var38 = var37 >> 16;
            var38 <<= MapConstants.field_1134;
            const var39 = var37 & 65535;
            const var40 = arg0.method_857();
            const var41 = ((var40 & 7) * Math.PI) / 4;
            let var42 = (var40 >> 3) & 15;
            if (var42 === 15) {
                var42 = -1;
            }
            const var43 = ((var40 >> 7) & 1) === 1;
            (
                this.field_1611 as typeof this.field_1611 & {
                    field_1823: {
                        method_1860: (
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
            ).field_1823.method_1860(var36, var38, var39, var41, var42, var43, this, 4, var10);
            var8 ^= UpdateMask.field_1717;
        }
        if ((var8 & UpdateMask.field_1715) !== 0) {
            const var44: string = arg0.method_841();
            const var45 = arg0.method_856();
            if ((var45 & 1) !== 0) {
                (
                    this.field_1611 as typeof this.field_1611 & {
                        field_1820: {
                            method_1861: (
                                arg0: number,
                                arg1: unknown,
                                arg2: string | undefined,
                                arg3: unknown,
                                arg4: unknown,
                                arg5: unknown
                            ) => void;
                        };
                    }
                ).field_1820.method_1861(
                    ChatType.field_1760,
                    var45,
                    this.method_1745(true),
                    this.method_1741(),
                    this.getDisplayName(),
                    var44
                );
            }
            this.method_1845(var44, 0, 0);
            var8 ^= UpdateMask.field_1715;
        }
        if ((var8 & UpdateMask.field_1714) !== 0) {
            let var46: boolean = true;

            if (arg1!.field_1796 === undefined) {
                var1 = arg0.method_846();
                var2 = arg0.getPos();
                var3 = arg0;
            } else {
                var3 = arg1!.field_1796;
            }
            const var47: Record<string, unknown> = {};
            const var48: {
                // 822 obf: bootstrap.call
                call: (arg0: Packet, arg1: unknown, arg2: number, arg3: number | undefined) => void;
            } = var3.method_584;
            const var49 = var3.g1.call(var3);
            for (let var50 = 0; var50 < var49; var50++) {
                const var4: {
                    // 822 obf: bootstrap.decode
                    decode: (arg0: Packet) => unknown;
                } = BaseVarType.getByID(var3.method_856())!;
                var5 = var3.method_116.call(var3);
                const var51: {
                    // 822 obf: bootstrap._iyl
                    method_1836: () => { field_1528: unknown };
                } = (
                    this.field_1611.field_1488 as { method_1505: (arg0: number, arg1: number) => unknown } & {
                        method_1858: (
                            arg0: unknown,
                            arg1: number
                        ) => {
                            // 822 obf: bootstrap._iyl
                            method_1836: () => { field_1528: unknown };
                        };
                    }
                ).method_1858(VarDomainType.field_1548, var5);
                if (var51 === null) {
                    if (arg1!.field_1796 === undefined) {
                        arg1!.field_1796 = new Packet(var1);
                        var3.setPos(var2 as number);
                        var48.call(var3, arg1!.field_1796.getData(), 0, var1);
                    }
                    arg1!.field_1796.setPos(0);
                    var46 = false;
                    var9 = false;
                    break;
                }
                if (var51 === undefined || var51.method_1836().field_1528 !== var4) {
                    throw new Error('1578 ');
                } else {
                    var6 = var4.decode(var3);
                }
                var47[var5] = var6;
            }
            if (var46) {
                const var52 = this.method_1746() as {
                    // 822 obf: bootstrap._mlb
                    method_1701: (arg0: number, arg1: undefined) => void;

                    // 822 obf: bootstrap.clear
                    clear: () => void;
                };
                var52.clear();
                for (var5 in var47) {
                    (
                        var52.method_1701 as ((arg0: string, arg1: undefined) => void) & typeof var52.method_1701 as ((
                            arg0: string,
                            arg1: unknown
                        ) => void) &
                            (((arg0: string, arg1: undefined) => void) & typeof var52.method_1701)
                    )(var5, var47[var5]);
                }
                var8 ^= UpdateMask.field_1714;
            }
        }
        if ((var8 & UpdateMask.field_1712) !== 0) {
            let var53 = arg0.method_867();
            if (var53 === 65535) {
                var53 = -1;
            }
            const var54 = arg0.method_887();
            let var55 = var54 >> 16;
            var55 <<= MapConstants.field_1134;
            const var56 = var54 & 65535;
            const var57 = arg0.method_858();
            const var58 = ((var57 & 7) * Math.PI) / 4;
            let var59 = (var57 >> 3) & 15;
            if (var59 === 15) {
                var59 = -1;
            }
            const var60 = ((var57 >> 7) & 1) === 1;
            (
                this.field_1611 as typeof this.field_1611 & {
                    field_1823: {
                        method_1860: (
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
            ).field_1823.method_1860(var53, var55, var56, var58, var59, var60, this, 3, var10);
            var8 ^= UpdateMask.field_1712;
        }
        if ((var8 & UpdateMask.field_1705) !== 0) {
            arg0.g1();
            arg0.method_858();
            arg0.method_116();
            var8 ^= UpdateMask.field_1705;
        }
        if ((var8 & UpdateMask.field_1711) !== 0) {
            this.field_1802 = arg0.method_856() == 1;
            var8 ^= UpdateMask.field_1711;
        }
        if ((var8 & UpdateMask.field_1697) !== 0) {
            const var61 = arg0.method_858();
            if (var61 > 0) {
                for (let var62 = 0; var62 < var61; var62++) {
                    let var63: number = -1;
                    let var64 = -1;
                    let var65 = -1;
                    let var66 = arg0.method_833();
                    if (var66 === 32767) {
                        var66 = arg0.method_833();
                        var64 = arg0.method_833();
                        var63 = arg0.method_833();
                        var65 = arg0.method_833();
                    } else if (var66 !== 32766) {
                        var64 = arg0.method_833();
                    } else {
                        var66 = -1;
                        var64 = arg0.method_858();
                    }

                    const var67 = arg0.method_833();
                    this.method_1759().method_1688(var66, var64, var63, var65, this.field_1611.field_1612.method_1681(), var67);
                }
            }
            const var68 = arg0.method_856();
            if (var68 > 0) {
                for (let var69 = 0; var69 < var68; var69++) {
                    const var70 = arg0.method_833();
                    const var71 = arg0.method_833();
                    if (var71 !== 32767) {
                        const var72 = arg0.method_833();
                        const var73 = arg0.method_858();
                        const var74 = var71 > 0 ? arg0.method_858() : var73;
                        this.method_1759().method_1693({
                            id: var70,
                            field_1345: var72 + this.field_1611.field_1612.method_1681(),
                            field_1593: var73,
                            field_1594: var74,
                            duration: var71
                        });
                    } else {
                        this.method_1759().method_1692(var70);
                    }
                }
            }
            var8 ^= UpdateMask.field_1697;
        }
        if ((var8 & UpdateMask.field_1702) !== 0) {
            this.field_1803 = arg0.method_858();
            var8 ^= UpdateMask.field_1702;
        }
        if ((var8 & UpdateMask.field_1696) !== 0) {
            const var75 = arg0.method_867();
            if (var75 === 65535) {
                this.method_1611(undefined);
            } else if (var75 < 32768) {
                this.method_1612(var75);
            } else {
                this.method_1611(var75 - 32768);
            }

            var8 ^= UpdateMask.field_1696;
        }
        if ((var8 & UpdateMask.field_1708) !== 0) {
            let var76 = arg0.method_865();
            if (var76 === 65535) {
                var76 = -1;
            }
            const var77 = arg0.method_886();
            let var78 = var77 >> 16;
            var78 <<= MapConstants.field_1134;
            const var79 = var77 & 65535;
            const var80 = arg0.method_857();
            const var81 = ((var80 & 7) * Math.PI) / 4;
            let var82 = (var80 >> 3) & 15;
            if (var82 === 15) {
                var82 = -1;
            }
            const var83 = ((var80 >> 7) & 1) === 1;
            (
                this.field_1611 as typeof this.field_1611 & {
                    field_1823: {
                        method_1860: (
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
            ).field_1823.method_1860(var76, var78, var79, var81, var82, var83, this, 2, var10);
            var8 ^= UpdateMask.field_1708;
        }
        if ((var8 & UpdateMask.field_1699) !== 0) {
            let var84 = arg0.method_116();
            if (var84 === 65535) {
                var84 = -1;
            }
            const var85 = arg0.method_886();
            let var86 = var85 >> 16;
            var86 <<= MapConstants.field_1134;
            const var87 = var85 & 65535;
            const var88 = arg0.g1();
            const var89 = ((var88 & 7) * Math.PI) / 4;
            let var90 = (var88 >> 3) & 15;
            if (var90 === 15) {
                var90 = -1;
            }
            const var91 = ((var88 >> 7) & 1) === 1;
            (
                this.field_1611 as typeof this.field_1611 & {
                    field_1823: {
                        method_1860: (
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
            ).field_1823.method_1860(var84, var86, var87, var89, var90, var91, this, 0, var10);
            var8 ^= UpdateMask.field_1699;
        }
        if ((var8 & UpdateMask.field_1710) !== 0) {
            arg0.method_856();
            arg0.method_866();
            arg0.method_865();
            arg0.method_116();
            var8 ^= UpdateMask.field_1710;
        }
        if ((var8 & UpdateMask.field_1694) !== 0) {
            if (arg1!.field_1797 === undefined) {
                const var92 = arg0.g1();
                arg1!.field_1797 = new Packet(var92);
                arg0.method_898(arg1!.field_1797.getData(), 0, var92);
            }
            if (!this.method_1846(arg1!.field_1797)) {
                arg1!.field_1797.setPos(0);
                var9 = false;
            } else {
                (
                    this.field_1611 as typeof this.field_1611 & { field_1592: { method_1862: (arg0: number, arg1: Packet) => void } }
                ).field_1592.method_1862(var7, arg1!.field_1797);
                arg1!.field_1797 = undefined;
                var8 ^= UpdateMask.field_1694;
            }
        }
        if ((var8 & UpdateMask.field_1695) !== 0) {
            const var93 = new Array<number>(MoveSpeed.field_1649);
            for (let var94 = 0; var94 < MoveSpeed.field_1649; var94++) {
                var93[var94] = arg0.gSmart2or4null();
            }
            const var95 = arg0.g1();
            this.method_1799(var93, var95, var10);
            var8 ^= UpdateMask.field_1695;
        }
        if (var9) {
            return undefined;
        } else {
            arg1!.field_1794 = var8;
            return arg1;
        }
    }

    // 822 obf: bootstrap.hh._jr
    method_1666(): void;
    method_1666(this: PlayerEntity): void {
        const var1 = this.method_1771();
        if (var1 !== null) {
            const var2 = this.method_1760().method_1548();
            if (var2 !== null) {
                const var3 = var2.method_1523();
                let var4 = this.field_1806;
                if (var3 === -1 || var2.method_1526()) {
                    var4 = this.field_1804;
                } else if (var3 === (var1 as typeof var1 & { method_1722: () => unknown }).method_1722() || var3 === (var1 as typeof var1 & { method_1723: () => unknown }).method_1723() || var3 === (var1 as typeof var1 & { method_1724: () => unknown }).method_1724() || var3 === (var1 as typeof var1 & { method_1725: () => unknown }).method_1725()) {
                    var4 = this.field_1807;
                } else if (var3 === (var1 as typeof var1 & { method_1726: () => unknown }).method_1726() || var3 === (var1 as typeof var1 & { method_1727: () => unknown }).method_1727() || var3 === (var1 as typeof var1 & { method_1728: () => unknown }).method_1728() || var3 === (var1 as typeof var1 & { method_1729: () => unknown }).method_1729()) {
                    var4 = this.field_1805;
                }

                if (this.field_1613 === 0 && var4 >= 0) {
                    const var5 = (
                        SoundSystem.method_1498 as ((
                            arg0: number,
                            arg1: number,
                            arg2: number,
                            arg3: number,
                            arg4: number,
                            arg5: PlayerEntity,
                            arg6: number,
                            arg7: { field_1413: number; maxDistance: number },
                            arg8: number[],
                            arg9: number
                        ) => { method_1294: () => number } | undefined) &
                            typeof SoundSystem.method_1498
                    )(
                        SoundType.field_1448,
                        var4,
                        1,
                        this.field_1811,
                        SubBussType.field_1441,
                        this,
                        this.field_1809 + this.field_1810 > 0 ? SoundShape.field_1427 : SoundShape.field_1431,
                        {
                            field_1413: 1,
                            maxDistance: this.field_1809 + this.field_1810
                        },
                        (this.method_1355() as { method_1671: () => number[] }).method_1671(),
                        this.method_1630()
                    );
                    if (var5 !== undefined) {
                        (var5 as typeof var5 & { start: () => void }).start();
                        (this.method_1670 as ((arg0: unknown) => void) & typeof this.method_1670)(var5);
                    }
                }
            }
        }
        this.method_1668();
    }

    // 822 obf: bootstrap.hh._oeq
    method_1765(): number;
    method_1765(this: PlayerEntity): number {
        if (this.field_1816) {
            return (PathingEntity as typeof PathingEntity & { field_1651: number }).field_1651;
        }
        const var1 = this.field_1611.method_1809();
        if (var1 !== undefined && var1.method_1608() === this) {
            return 0x7fffffff;
        }
        let var2 = 0;
        if (!this.method_1766()) {
            var2++;
        }
        if (this.method_1759().method_1687()) {
            var2 += 2;
        }
        var2 += (5 - this.method_1749()) << 2;
        if (this.field_1803 !== PlayerGroupMembershipStatus.field_1636 || this.field_1802) {
            var2 += 512;
        } else {
            const var3 = (
                this.field_1611.field_1653 as { method_1812: (arg0: unknown) => void } & { method_1863: () => number }
            ).method_1863();
            if (var3 === class_129.field_42) {
                var2 += 32;
            } else {
                var2 += 128;
            }
            var2 += 256;
        }
        return var2 + 1;
    }

    // 822 obf: bootstrap.hh._vbu
    method_1797(): boolean {
        if ((this.field_1611 as typeof this.field_1611 & { field_1592: { method_1864: () => number } }).field_1592.method_1864() > field_5430 && (this.field_1611.method_1809() as { method_1608: () => unknown } & { method_1737: () => number }).method_1737() !== this.method_1737() && this.field_1683.method_1541() === null) {
            const var1 = this.field_1683.method_1537();
            if (var1 !== null && var1.method_1526()) {
                return false;
            }
        }
        return true;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_5', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
