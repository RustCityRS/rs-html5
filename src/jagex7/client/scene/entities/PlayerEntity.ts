import type { Model } from '../../../graphics/runetek5/model/Model';
import type { ModelRT7 } from '../../../graphics/runetek7/model/ModelRT7';
import type { GraphNode } from '../../../graphics/runetek7/scenegraph/GraphNode';
import type { class_44 } from '../../../unidentified/class_44';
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
import { class_8 } from '../../../unidentified/class_8';
import { PublicChatMode } from '../../chat/PublicChatMode';
import { HardCodedSprites } from '../../draw/HardCodedSprites';
import { UpdateMask } from '../../network/UpdateMask';
import { PathingEntity } from './PathingEntity';

// Candidate method: _oiq = getHeadIcons
// Candidate method: _oiv = setHeadIcons

// 831 obf: bootstrap.bme.c
const field_5538 = false;
// 831 obf: bootstrap.bme.b
const field_5539 = 50;
const PlayerEntityBase: new (
    ...args: ConstructorParameters<typeof PathingEntity>
) => Omit<
    PathingEntity,
    | 'method_1735'
    | 'method_1754'
    | 'method_1753'
    | 'method_1769'
    | 'method_1736'
    | 'method_1586'
    | 'method_1737'
    | 'method_1588'
    | 'method_1738'
    | 'method_1739'
    | 'method_1369'
    | 'method_1740'
    | 'method_1673'
    | 'method_1766'
    | 'method_1798'
> = PathingEntity;
// 831 obf: bootstrap.bme
export class PlayerEntity extends PlayerEntityBase {
    // 831 obf: bootstrap.bme._vjr
    field_2303: {
        method_1836: (
            arg0: { method_1866: () => unknown[]; field_2304: unknown; field_2305: unknown },
            arg1: ({ field_2193: number; field_2194: number } | undefined)[],
            arg2: unknown[],
            arg3: number[],
            arg4: boolean,
            arg5: number
        ) => void;
        method_1736: (arg0: unknown) => { method_1024: () => unknown };
        method_1835: (arg0: boolean) => boolean;
        method_1586: () => Model | null;
        method_1737: (arg0: unknown) => ModelRT7 | null | undefined;
        method_1588: () => Model | null;
        method_1738: (arg0: unknown) => void;
        method_1739: () => void;
    } | null;
    // 831 obf: bootstrap.bme._vjs
    field_2306: boolean;
    // 831 obf: bootstrap.bme._vjt
    field_2307: boolean;
    // 831 obf: bootstrap.bme._vju
    field_2308: number;
    // 831 obf: bootstrap.bme._dyq
    team: number;
    // 831 obf: bootstrap.bme._vjw
    field_2309: number;
    // 831 obf: bootstrap.bme._vjx
    field_2310: number;
    // 831 obf: bootstrap.bme._vjy
    field_2311: number;
    // 831 obf: bootstrap.bme._vka
    field_2312: number;
    // 831 obf: bootstrap.bme._vkb
    field_2313: boolean;
    // 831 obf: bootstrap.bme._vkc
    field_2314: number;
    // 831 obf: bootstrap.bme._vke
    field_2315: number;
    // 831 obf: bootstrap.bme._vkg
    field_2316: number;
    // 831 obf: bootstrap.bme._vki
    field_2317: number;
    // 831 obf: bootstrap.bme._vkj
    field_2318: number;
    // 831 obf: bootstrap.bme._vkl
    field_2319: number;
    // 831 obf: bootstrap.bme._vkn
    field_2320: number;
    // 831 obf: bootstrap.bme._vko
    field_2321: boolean;
    // 831 obf: bootstrap.bme._vkq
    field_2322: number;
    // 831 obf: bootstrap.bme._vks
    headIconIDs: Float32Array;
    // 831 obf: bootstrap.bme._vku
    headIconSubIDs: Float32Array;
    // 831 obf: bootstrap.bme._vkv
    headIconSprites: (null | undefined)[];
    // 831 obf: bootstrap.bme._vkx
    field_2323: unknown;

    // 831 obf: bootstrap.bme.<init>
    constructor(arg0: {
        // 831 obf: bootstrap._fwc
        field_1020: number;
        // 831 mapped synthetic member
        node: GraphNode;
        // 831 mapped synthetic member
        parent: unknown;
        // 831 obf: bootstrap._cut
        world: unknown;
        // 831 mapped synthetic member
        level: number;
        // 831 obf: bootstrap._hn
        field_2118: unknown;
        // 831 mapped synthetic member
        slotID: number;
    }) {
        arg0.field_1020 = EntityType.field_295;
        super(arg0);
        this.field_2303 = null;
        this.field_2306 = false;
        this.field_2307 = false;
        this.field_2308 = PlayerGroupMembershipStatus.field_2120;
        this.team = 0;
        this.field_2309 = -1;
        this.field_2310 = -1;
        this.field_2311 = -1;
        this.field_2312 = -1;
        this.field_2313 = false;
        this.field_2314 = 0;
        this.field_2315 = 0;
        this.field_2316 = 255;
        this.field_2317 = 0;
        this.field_2318 = 0;
        this.field_2319 = -1;
        this.field_2320 = 0;
        this.field_2321 = false;
        this.field_2322 = 8;
        this.headIconIDs = new Float32Array(this.field_2322);
        for (let var1 = 0; var1 < this.headIconIDs.length; var1++) {
            this.headIconIDs[var1] = -1;
        }
        this.headIconSubIDs = new Float32Array(this.field_2322);
        for (let var2 = 0; var2 < this.headIconSubIDs.length; var2++) {
            this.headIconSubIDs[var2] = -1;
        }
        this.headIconSprites = new Array<null | undefined>(this.field_2322);
        this.field_2323 = undefined;
    }

    // 831 obf: bootstrap.bme._vky
    method_1852(): unknown {
        return this.field_2303;
    }

    // 831 obf: bootstrap.bme._hlm
    method_1735(): number {
        return -this.method_1734() - 1;
    }

    // 831 obf: bootstrap.bme._vkz
    method_1853(): boolean {
        return this.field_2306;
    }

    // 831 obf: bootstrap.bme._vla
    method_1754(): boolean {
        return this.field_2307;
    }

    // 831 obf: bootstrap.bme._vlb
    method_1753(): number {
        return this.field_2308;
    }

    // 831 obf: bootstrap.bme._led
    method_1854(): number {
        return this.team;
    }

    // 831 obf: bootstrap.bme._vlc
    method_1855(): number {
        return this.field_2317;
    }

    // 831 obf: bootstrap.bme._vld
    method_1856(): number {
        return this.field_2318;
    }

    // 831 obf: bootstrap.bme._vle
    method_1857(): number {
        return this.field_2319;
    }

    // 831 obf: bootstrap.bme._vlg
    method_1858(): number {
        return this.field_2320;
    }

    // 831 obf: bootstrap.bme._oil
    method_1621(): unknown {
        return VarDomainType.field_295;
    }

    // 831 obf: bootstrap.bme._vli
    method_1859(): unknown {
        return this.field_2323;
    }

    // 831 obf: bootstrap.bme._oiq
    method_1769(): (null | undefined)[] {
        for (let var1 = 0; var1 < this.headIconSprites.length; var1++) {
            if (this.headIconIDs[var1] === -1) {
                this.headIconSprites[var1] = undefined;
                continue;
            }
            let var2: unknown[] | undefined = undefined;
            var2 = HardCodedSprites.method_1701(this.headIconSubIDs[var1], true)!;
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

    // 831 obf: bootstrap.bme._vlk
    method_1818(): boolean {
        return this.field_2321;
    }

    // 831 obf: bootstrap.bme._ojy
    method_1860(arg0: string, arg1: number, arg2: number): void {
        this.method_1763(
            new EntityChatLine({
                text: arg0,
                field_2115: arg1,
                field_2116: arg2,
                field_2117:
                    Date.now() +
                    1e3 *
                        (
                            this.field_2118.field_2119.getGraphicsDefaults() as { method_1809: () => unknown } & {
                                method_1867: () => number;
                            }
                        ).method_1867(),
                field_2118: this.field_2118
            })
        );
    }

    // 831 obf: bootstrap.bme._vll
    method_1816(): boolean {
        const var1 = (this.field_2118 as typeof this.field_2118 & { field_2324: unknown }).field_2324;
        const var2 = (this.field_2118 as typeof this.field_2118 & { field_2325: { method_1868: () => number } }).field_2325.method_1868();
        if (var2 === PublicChatMode.field_1574 || var2 === PublicChatMode.field_2079 || (var2 === PublicChatMode.field_2078 && (var1 as { method_1869: (arg0: unknown) => boolean }).method_1869(this.method_1742()))) {
            return false;
        }
        return true;
    }

    // 831 obf: bootstrap.bme._mfk
    method_1531(): void {
        this.method_1775();
    }

    // 831 obf: bootstrap.bme._vln
    method_1861(arg0: Packet): boolean;
    method_1861(this: PlayerEntity, arg0: Packet): boolean {
        arg0.setPos(0);
        const var1 = arg0.g1();
        const var2 = var1 & 1;
        const var3 = this.field_2313;
        this.field_2313 = (var1 & 2) !== 0;
        const var4 = (var1 & 4) !== 0;
        const var5 = this.method_1750();
        this.method_1781(((var1 >> 3) & 7) + 1);
        const var6 = (var1 & 64) !== 0;
        const var7 = (var1 & 128) !== 0;
        if (var6) {
            this.method_1744(arg0.method_241(true));
        } else {
            (this.method_1744 as ((arg0: undefined) => void) & typeof this.method_1744)(undefined);
        }
        if (var7) {
            this.method_1745(arg0.method_241(true));
        } else {
            this.method_1745(undefined);
        }
        this.field_2321 = arg0.method_225() === 1;
        if ((this.field_2118 as typeof this.field_2118 & { clientParameters: { field_2326: { value: unknown } } }).clientParameters.field_2326.value === ModeWhere.field_368 && (this.field_2118.method_1810() as { method_1690: () => unknown } & { method_1870: () => number }).method_1870() >= 2) {
            this.field_2321 = false;
        }
        if (!this.method_1863(arg0, var2)) {
            return false;
        }
        this.method_1741(arg0.method_241());
        this.method_1743(this.getDisplayName());
        if (this === this.field_2118.method_1810().method_1690()) {
            (this.field_2118.method_1810() as { method_1690: () => unknown } & { method_1741: (arg0: unknown) => void }).method_1741(
                this.getDisplayName()
            );
        }
        this.method_1864();
        this.field_2317 = arg0.g1();
        if (var4) {
            this.field_2320 = arg0.method_226();
            if (this.field_2320 === 65535) {
                this.field_2320 = -1;
            }
            this.field_2318 = this.field_2317;
            this.field_2319 = -1;
        } else {
            this.field_2320 = 0;
            this.field_2318 = arg0.g1();
            this.field_2319 = arg0.g1();
            if (this.field_2319 === 255) {
                this.field_2319 = -1;
            }
        }
        this.field_2314 = arg0.g1();
        if (this.field_2314 != 0) {
            this.field_2309 = arg0.method_226();
            this.field_2310 = arg0.method_226();
            this.field_2311 = arg0.method_226();
            this.field_2312 = arg0.method_226();
            this.field_2316 = arg0.g1();
        } else {
            this.field_2309 = -1;
            this.field_2310 = -1;
            this.field_2311 = -1;
            this.field_2312 = -1;
            this.field_2316 = -1;
        }
        return true;
    }

    // 831 obf: bootstrap.bme._oiv
    method_1862(arg0: Packet): void {
        arg0.setPos(0);
        const var1 = arg0.g1();
        for (let var2 = 0; var2 < this.headIconSprites.length; var2++) {
            if ((var1 & (1 << var2)) != 0) {
                this.headIconIDs[var2] = arg0.g1();
                this.headIconSubIDs[var2] = arg0.method_226();
            } else {
                this.headIconIDs[var2] = -1;
                this.headIconSubIDs[var2] = -1;
            }
        }
    }

    // 831 obf: bootstrap.bme._vlo
    method_1863(arg0: Packet, arg1: number): boolean {
        let var1 = -1;
        this.team = 0;
        const var2 = (
            this.field_2118.field_2119 as { method_1607: () => number; getGraphicsDefaults: () => { method_1809: () => unknown } } & {
                method_1871: () => class_44;
            }
        ).method_1871();
        const var3 = var2.method_1866();
        const var4 = new Array<{ field_2193: number } | { field_2194: number } | undefined>((var3 as { length: number }).length);
        const var5 = new Array<ObjTypeCustomisation | undefined>((var3 as { length: number }).length);
        const var6 = new Array<ObjType | undefined>((var3 as { length: number }).length);
        for (let var7 = 0; var7 < (var3 as { length: number }).length; var7++) {
            if ((var3 as unknown[])[var7] !== var2.field_2304) {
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
                    var4[var7] = { field_2193: var10 };
                    const var11 = this.field_2118.field_1946.method_1483(Js5ConfigGroup_.field_1277.field_1267, var10);
                    if (var11 === null) {
                        return false;
                    }
                    var6[var7] = var11;
                    const var12 = var11.method_1854();
                    if (var12 !== 0) {
                        this.team = var12;
                    }
                    continue;
                }
                var4[var7] = {
                    field_2194: var10 - 256
                };
            }
        }
        if (var1 === -1) {
            const var13 = arg0.method_226();
            let var14 = 0;
            for (let var15 = 0; var15 < (var3 as { length: number }).length; var15++) {
                if ((var3 as unknown[])[var15] !== var2.field_2305) {
                    continue;
                }
                if ((var13 & (1 << var14)) !== 0) {
                    var5[var15] = new ObjTypeCustomisation({
                        field_909: var6[var15],
                        field_2327: var4[var15],
                        packet: arg0
                    });
                }
                var14++;
            }
        }
        const var16 = new Array<number>(10);
        const var17 = (
            this.field_2118.field_2119.getGraphicsDefaults() as { method_1809: () => unknown } & { method_1833: () => unknown }
        ).method_1833();
        for (let var18 = 0; var18 < 10; var18++) {
            let var19 = arg0.g1();
            if ((var17 as { length: number }).length < 1 || var19 < 0 || var19 >= (var17 as { length: number }[][])[var18][0].length) {
                var19 = 0;
            }
            var16[var18] = var19;
        }
        this.method_1770(arg0.method_226());
        if (this.field_2303 === null) {
            (this.field_2303 as typeof this.field_2303 | PlayerModel) = (
                PlayerModel as ((arg0: {
                    js5ResourceProvider: unknown;
                    field_1946: { method_1483: (arg0: number, arg1: number) => unknown };
                    field_1973: unknown;
                    field_2298: { method_1809: () => unknown };
                }) => PlayerModel) &
                    typeof PlayerModel
            )({
                js5ResourceProvider: (this.field_2118 as typeof this.field_2118 & { js5ResourceProvider: unknown }).js5ResourceProvider,
                field_1946: this.field_2118.field_1946,
                field_1973: this.field_2118.field_1973,
                field_2298: this.field_2118.field_2119.getGraphicsDefaults()
            });
        }
        (
            this.field_2303!.method_1836 as (
                arg0: typeof var2,
                arg1: typeof var4,
                arg2: typeof var5,
                arg3: typeof var16,
                arg4: boolean,
                arg5: number
            ) => void
        )(var2, var4, var5, var16, arg1 === 1, var1);
        if (var1 !== -1) {
            const var20 = this.field_2118.field_1946.method_1483(Js5ConfigGroup_.field_1276.field_1267, var1);
            this.field_2323 = var20;
            if (var20 === null) {
                return false;
            }
            this.method_1781((var20 as typeof var20 & { method_1750: () => number }).method_1750());
        } else {
            this.field_2323 = undefined;
        }
        const var21 = (this.method_1750() * MapConstants.field_912) / 2;
        const var22 = (this.method_1750() * MapConstants.field_912) / 2;
        this.method_1649(AABB(new Float32Array([-var21, 0, -var22]), new Float32Array([var21, MapConstants.field_925, var22])));
        this.method_1531();
        return true;
    }

    // 831 obf: bootstrap.bme._vlu
    method_1864(): void {
        this.field_2306 = (
            this.field_2118 as typeof this.field_2118 & { field_2324: { method_1869: (arg0: unknown) => boolean } }
        ).field_2324.method_1869(this.method_1742());
    }

    // 831 obf: bootstrap.bme._ojt
    method_1736(): { method_1024: () => unknown } | null {
        if (this.field_2303 === null) {
            return null;
        }
        const var1 = this.field_2303.method_1736(this.field_2118.field_936);
        if (this.field_2303.method_1835(true) && var1 !== null && var1.method_1024() !== null) {
            this.method_1649(AABB(var1.method_1024() as Float32Array<ArrayBufferLike>));
        }
        return var1;
    }

    // 831 obf: bootstrap.bme._klj
    method_1586(): Model | null {
        if (this.field_2303 === null) {
            return null;
        }
        return this.field_2303.method_1586();
    }

    // 831 obf: bootstrap.bme._ojx
    method_1737(): ModelRT7 | null | undefined {
        if (this.field_2303 === null) {
            return null;
        }
        return this.field_2303.method_1737(this.field_2118.field_936);
    }

    // 831 obf: bootstrap.bme._kln
    method_1588(): Model | null {
        if (this.field_2303 === null) {
            return null;
        }
        return this.field_2303.method_1588();
    }

    // 831 obf: bootstrap.bme._pyz
    method_1738(arg0: unknown): void {
        this.field_2303!.method_1738(arg0);
    }

    // 831 obf: bootstrap.bme._pzb
    method_1739(): void {
        this.field_2303!.method_1739();
    }

    // 831 obf: bootstrap.bme._ja
    method_1369(arg0: unknown, arg1: Float32Array, arg2: unknown, arg3: unknown, arg4: number): undefined;
    method_1369(this: PlayerEntity, arg0: unknown, arg1: Float32Array, arg2: unknown, arg3: unknown, arg4: number): undefined {
        this.method_1780(arg0, arg1, arg2, arg3, arg4);
        if (!this.method_1661()) {
            return;
        }
        if (ReflectionManager.method_914()) {
            if (!this.field_2292) {
                this.field_2292 = (this.method_1641() as { method_1872: (arg0: PlayerEntity) => boolean }).method_1872(this);
            }
            if (!this.method_1663()) {
                this.method_1662(false);
                return;
            }
        }
    }

    // 831 obf: bootstrap.bme._oka
    method_1865(arg0: Packet): number {
        let var1 = arg0.g1();
        if ((var1 & UpdateMask.field_2204) !== 0) {
            var1 += arg0.g1() << 8;
        }
        if ((var1 & UpdateMask.field_2212) !== 0) {
            var1 += arg0.g1() << 16;
        }
        return var1;
    }

    // 831 obf: bootstrap.bme._okc
    method_1740(
        arg0: Packet,
        arg1?: {
            // 831 obf: bootstrap._vlv
            field_2299: number;
            // 831 obf: bootstrap._hz
            field_1947: AnimationDependencies;
            // 831 obf: bootstrap._vlx
            field_2300: Packet;
            // 831 obf: bootstrap._vly
            field_2301: Packet;
            // 831 obf: bootstrap._vlz
            field_2302: Packet | undefined;
        }
    ): unknown;
    method_1740(
        this: PlayerEntity,
        arg0: Packet,
        arg1?: {
            // 831 obf: bootstrap._vlv
            field_2299: number;
            // 831 obf: bootstrap._hz
            field_1947: AnimationDependencies;
            // 831 obf: bootstrap._vlx
            field_2300: Packet;
            // 831 obf: bootstrap._vly
            field_2301: Packet;
            // 831 obf: bootstrap._vlz
            field_2302: Packet | undefined;
        }
    ): unknown {
        let var1: number | undefined = undefined;
        let var2 = undefined;
        let var3: typeof arg0 | Packet;

        let var5: number | string;

        let var6 = undefined;

        const var7 = this.method_1734();

        if (arg1 === undefined) {
            arg1 = {} as
                | {
                      // 831 obf: bootstrap._vlv
                      field_2299: number;
                      // 831 obf: bootstrap._hz
                      field_1947: AnimationDependencies;
                      // 831 obf: bootstrap._vlx
                      field_2300: Packet;
                      // 831 obf: bootstrap._vly
                      field_2301: Packet;
                      // 831 obf: bootstrap._vlz
                      field_2302: Packet | undefined;
                  }
                | undefined;
            arg1!.field_2299 = this.method_1865(arg0);
            arg1!.field_1947 = new AnimationDependencies();
        }
        let var8 = arg1!.field_2299;
        let var9 = true;
        const var10 = arg1!.field_1947;
        if ((var8 & UpdateMask.field_2202) !== 0) {
            let var11 = arg0.method_266();
            if (var11 === 65535) {
                var11 = -1;
            }
            const var12 = arg0.g4s();
            let var13 = var12 >> 16;
            var13 <<= MapConstants.field_913;
            const var14 = var12 & 65535;
            const var15 = arg0.method_257();
            const var16 = ((var15 & 7) * Math.PI) / 4;
            let var17 = (var15 >> 3) & 15;
            if (var17 === 15) {
                var17 = -1;
            }
            const var18 = ((var15 >> 7) & 1) === 1;
            (
                this.field_2118 as typeof this.field_2118 & {
                    field_2328: {
                        method_1873: (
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
            ).field_2328.method_1873(var11, var13, var14, var16, var17, var18, this, 0, var10);
            var8 ^= UpdateMask.field_2202;
        }
        if ((var8 & UpdateMask.field_2213) !== 0) {
            arg0.method_258();
            arg0.method_226();
            arg0.method_266();
            arg0.method_268();
            var8 ^= UpdateMask.field_2213;
        }
        if ((var8 & UpdateMask.field_2200) !== 0) {
            const var19 = arg0.method_259();
            if (var19 > 0) {
                for (let var20 = 0; var20 < var19; var20++) {
                    let var21: number = -1;
                    let var22 = -1;
                    let var23 = -1;
                    let var24 = arg0.method_232();
                    if (var24 === 32767) {
                        var24 = arg0.method_232();
                        var22 = arg0.method_232();
                        var21 = arg0.method_232();
                        var23 = arg0.method_232();
                    } else if (var24 !== 32766) {
                        var22 = arg0.method_232();
                    } else {
                        var24 = -1;
                        var22 = arg0.method_257();
                    }

                    const var25 = arg0.method_232();
                    this.method_1760().method_1614(var24, var22, var21, var23, this.field_2118.field_2119.method_1607(), var25);
                }
            }
            const var26 = arg0.g1();
            if (var26 > 0) {
                for (let var27 = 0; var27 < var26; var27++) {
                    const var28 = arg0.method_232();
                    const var29 = arg0.method_232();
                    if (var29 !== 32767) {
                        const var30 = arg0.method_232();
                        const var31 = arg0.method_258();
                        const var32 = var29 > 0 ? arg0.method_259() : var31;
                        this.method_1760().method_1619({
                            id: var28,
                            field_1748: var30 + this.field_2118.field_2119.method_1607(),
                            field_2145: var31,
                            field_2146: var32,
                            duration: var29
                        });
                    } else {
                        this.method_1760().method_1618(var28);
                    }
                }
            }
            var8 ^= UpdateMask.field_2200;
        }
        if ((var8 & UpdateMask.field_2218) !== 0) {
            const var33: string = arg0.method_241();
            const var34 = arg0.g1();
            if ((var34 & 1) !== 0) {
                (
                    this.field_2118 as typeof this.field_2118 & {
                        field_2325: {
                            method_1874: (
                                arg0: number,
                                arg1: number,
                                arg2: string | undefined,
                                arg3: unknown,
                                arg4: unknown,
                                arg5: unknown
                            ) => void;
                        };
                    }
                ).field_2325.method_1874(
                    ChatType.field_1574,
                    var34,
                    this.method_1746(true),
                    this.method_1742(),
                    this.getDisplayName(),
                    var33
                );
            }
            this.method_1860(var33, 0, 0);
            var8 ^= UpdateMask.field_2218;
        }
        if ((var8 & UpdateMask.field_2201) !== 0) {
            const var35 = AngleConversion.method_1630(arg0.method_266());
            this.method_1697(var35);
            var8 ^= UpdateMask.field_2201;
        }
        if ((var8 & UpdateMask.field_2205) !== 0) {
            this.field_2308 = arg0.method_258();
            var8 ^= UpdateMask.field_2205;
        }
        if ((var8 & UpdateMask.field_2199) !== 0) {
            const var36 = arg0.method_226();
            if (var36 === 65535) {
                this.method_1693(undefined);
            } else if (var36 < 32768) {
                this.method_1694(var36);
            } else {
                this.method_1693(var36 - 32768);
            }

            var8 ^= UpdateMask.field_2199;
        }
        if ((var8 & UpdateMask.field_2216) !== 0) {
            let var37: boolean = true;

            if (arg1!.field_2300 === undefined) {
                var1 = arg0.method_247();
                var2 = arg0.getPos();
                var3 = arg0;
            } else {
                var3 = arg1!.field_2300;
            }
            const var38: Record<string, unknown> = {};
            const var39: {
                // 831 obf: bootstrap.call
                call: (arg0: Packet, arg1: unknown, arg2: number, arg3: number | undefined) => void;
            } = var3.method_244;
            const var40 = var3.g1.call(var3);
            for (let var41 = 0; var41 < var40; var41++) {
                const var4: {
                    // 831 obf: bootstrap.decode
                    decode: (arg0: Packet) => unknown;
                } = BaseVarType.getByID(var3.method_257())!;
                var5 = var3.method_226.call(var3);
                const var42: {
                    // 831 obf: bootstrap._jeh
                    method_1851: () => { field_1998: unknown };
                } = (
                    this.field_2118.field_1946 as { method_1483: (arg0: number, arg1: number) => unknown } & {
                        method_1875: (
                            arg0: unknown,
                            arg1: number
                        ) => {
                            // 831 obf: bootstrap._jeh
                            method_1851: () => { field_1998: unknown };
                        };
                    }
                ).method_1875(VarDomainType.field_295, var5);
                if (var42 === null) {
                    if (arg1!.field_2301 === undefined) {
                        arg1!.field_2300 = new Packet(var1);
                        var3.setPos(var2 as number);
                        var39.call(var3, arg1!.field_2300.getData(), 0, var1);
                    }
                    arg1!.field_2300.setPos(0);
                    var37 = false;
                    var9 = false;
                    break;
                }
                if (var42 === undefined || var42.method_1851().field_1998 !== var4) {
                    throw new Error('839 ');
                } else {
                    var6 = var4.decode(var3);
                }
                var38[var5] = var6;
            }
            if (var37) {
                const var43 = this.method_1747() as {
                    // 831 obf: bootstrap._mrm
                    method_1597: (arg0: number, arg1: undefined) => void;

                    // 831 obf: bootstrap.clear
                    clear: () => void;
                };
                for (var5 in var38) {
                    (
                        var43.method_1597 as ((arg0: string, arg1: undefined) => void) & typeof var43.method_1597 as ((
                            arg0: string,
                            arg1: unknown
                        ) => void) &
                            (((arg0: string, arg1: undefined) => void) & typeof var43.method_1597)
                    )(var5, var38[var5]);
                }
                var8 ^= UpdateMask.field_2216;
            }
        }
        if ((var8 & UpdateMask.field_2207) !== 0) {
            const var44: string = arg0.method_241();
            if (this === this.field_2118.method_1810().method_1690()) {
                (
                    this.field_2118 as typeof this.field_2118 & {
                        field_2325: {
                            method_1874: (
                                arg0: number,
                                arg1: number,
                                arg2: string | undefined,
                                arg3: unknown,
                                arg4: unknown,
                                arg5: unknown
                            ) => void;
                        };
                    }
                ).field_2325.method_1874(ChatType.field_1574, 0, this.method_1746(true), this.method_1742(), this.getDisplayName(), var44);
            }
            this.method_1860(var44, 0, 0);
            var8 ^= UpdateMask.field_2207;
        }
        if ((var8 & UpdateMask.field_2217) !== 0) {
            let var45: boolean = true;

            if (arg1!.field_2301 === undefined) {
                var1 = arg0.method_247();
                var2 = arg0.getPos();
                var3 = arg0;
            } else {
                var3 = arg1!.field_2301;
            }
            const var46: Record<string, unknown> = {};
            const var47: {
                // 831 obf: bootstrap.call
                call: (arg0: Packet, arg1: unknown, arg2: number, arg3: number | undefined) => void;
            } = var3.method_244;
            const var48 = var3.g1.call(var3);
            for (let var49 = 0; var49 < var48; var49++) {
                const var4: {
                    // 831 obf: bootstrap.decode
                    decode: (arg0: Packet) => unknown;
                } = BaseVarType.getByID(var3.method_258())!;
                var5 = var3.method_226.call(var3);
                const var50: {
                    // 831 obf: bootstrap._jeh
                    method_1851: () => { field_1998: unknown };
                } = (
                    this.field_2118.field_1946 as { method_1483: (arg0: number, arg1: number) => unknown } & {
                        method_1875: (
                            arg0: unknown,
                            arg1: number
                        ) => {
                            // 831 obf: bootstrap._jeh
                            method_1851: () => { field_1998: unknown };
                        };
                    }
                ).method_1875(VarDomainType.field_295, var5);
                if (var50 === null) {
                    if (arg1!.field_2301 === undefined) {
                        arg1!.field_2301 = new Packet(var1);
                        var3.setPos(var2 as number);
                        var47.call(var3, arg1!.field_2301.getData(), 0, var1);
                    }
                    arg1!.field_2301.setPos(0);
                    var45 = false;
                    var9 = false;
                    break;
                }
                if (var50 === undefined || var50.method_1851().field_1998 !== var4) {
                    throw new Error('840 ');
                } else {
                    var6 = var4.decode(var3);
                }
                var46[var5] = var6;
            }
            if (var45) {
                const var51 = this.method_1747() as {
                    // 831 obf: bootstrap._mrm
                    method_1597: (arg0: number, arg1: undefined) => void;

                    // 831 obf: bootstrap.clear
                    clear: () => void;
                };
                var51.clear();
                for (var5 in var46) {
                    (
                        var51.method_1597 as ((arg0: string, arg1: undefined) => void) & typeof var51.method_1597 as ((
                            arg0: string,
                            arg1: unknown
                        ) => void) &
                            (((arg0: string, arg1: undefined) => void) & typeof var51.method_1597)
                    )(var5, var46[var5]);
                }
                var8 ^= UpdateMask.field_2217;
            }
        }
        if ((var8 & UpdateMask.field_2198) !== 0) {
            const var52 = new Array<number>(MoveSpeed.field_103);
            for (let var53 = 0; var53 < MoveSpeed.field_103; var53++) {
                var52[var53] = arg0.gSmart2or4null();
            }
            const var54 = arg0.g1();
            this.method_1800(var52, var54, var10);
            var8 ^= UpdateMask.field_2198;
        }
        if ((var8 & UpdateMask.field_2210) !== 0) {
            const var55 = arg0.method_258();
            const var56 = new Packet(var55);
            arg0.method_300(var56.getData(), 0, var55);
            this.method_1862(var56);
            (
                this.field_2118 as typeof this.field_2118 & { field_2178: { method_1876: (arg0: number, arg1: Packet) => void } }
            ).field_2178.method_1876(var7, var56);
            var8 ^= UpdateMask.field_2210;
        }
        if ((var8 & UpdateMask.field_2203) !== 0) {
            this.method_1759(
                arg0.method_261(),
                arg0.method_260(),
                arg0.method_261(),
                arg0.method_261(),
                arg0.method_267(),
                arg0.method_266(),
                AngleConversion.method_1630(arg0.method_268())
            );
            var8 ^= UpdateMask.field_2203;
        }
        if ((var8 & UpdateMask.field_2209) !== 0) {
            let var57 = arg0.method_267();
            if (var57 === 65535) {
                var57 = -1;
            }
            const var58 = arg0.method_289();
            let var59 = var58 >> 16;
            var59 <<= MapConstants.field_913;
            const var60 = var58 & 65535;
            const var61 = arg0.method_257();
            const var62 = ((var61 & 7) * Math.PI) / 4;
            let var63 = (var61 >> 3) & 15;
            if (var63 === 15) {
                var63 = -1;
            }
            const var64 = ((var61 >> 7) & 1) === 1;
            (
                this.field_2118 as typeof this.field_2118 & {
                    field_2328: {
                        method_1873: (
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
            ).field_2328.method_1873(var57, var59, var60, var62, var63, var64, this, 1, var10);
            var8 ^= UpdateMask.field_2209;
        }
        if ((var8 & UpdateMask.field_2197) !== 0) {
            if (arg1!.field_2302 === undefined) {
                const var65 = arg0.method_259();
                arg1!.field_2302 = new Packet(var65);
                arg0.method_299(arg1!.field_2302.getData(), 0, var65);
            }
            if (!this.method_1861(arg1!.field_2302)) {
                arg1!.field_2302.setPos(0);
                var9 = false;
            } else {
                (
                    this.field_2118 as typeof this.field_2118 & { field_2178: { method_1877: (arg0: number, arg1: Packet) => void } }
                ).field_2178.method_1877(var7, arg1!.field_2302);
                arg1!.field_2302 = undefined;
                var8 ^= UpdateMask.field_2197;
            }
        }
        if ((var8 & UpdateMask.field_2211) !== 0) {
            let var66 = arg0.method_268();
            if (var66 === 65535) {
                var66 = -1;
            }
            const var67 = arg0.g4s();
            let var68 = var67 >> 16;
            var68 <<= MapConstants.field_913;
            const var69 = var67 & 65535;
            const var70 = arg0.method_257();
            const var71 = ((var70 & 7) * Math.PI) / 4;
            let var72 = (var70 >> 3) & 15;
            if (var72 === 15) {
                var72 = -1;
            }
            const var73 = ((var70 >> 7) & 1) === 1;
            (
                this.field_2118 as typeof this.field_2118 & {
                    field_2328: {
                        method_1873: (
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
            ).field_2328.method_1873(var66, var68, var69, var71, var72, var73, this, 2, var10);
            var8 ^= UpdateMask.field_2211;
        }
        if ((var8 & UpdateMask.field_2220) !== 0) {
            let var74 = arg0.method_266();
            if (var74 === 65535) {
                var74 = -1;
            }
            const var75 = arg0.method_288();
            let var76 = var75 >> 16;
            var76 <<= MapConstants.field_913;
            const var77 = var75 & 65535;
            const var78 = arg0.method_259();
            const var79 = ((var78 & 7) * Math.PI) / 4;
            let var80 = (var78 >> 3) & 15;
            if (var80 === 15) {
                var80 = -1;
            }
            const var81 = ((var78 >> 7) & 1) === 1;
            (
                this.field_2118 as typeof this.field_2118 & {
                    field_2328: {
                        method_1873: (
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
            ).field_2328.method_1873(var74, var76, var77, var79, var80, var81, this, 4, var10);
            var8 ^= UpdateMask.field_2220;
        }
        if ((var8 & UpdateMask.field_2219) !== 0) {
            const var82 = arg0.method_261();
            const var83 = arg0.method_225();
            const var84 = arg0.method_262();
            const var85 = arg0.method_258();
            const var86 = arg0.method_267();
            const var87 = arg0.method_226();
            var8 ^= UpdateMask.field_2219;
        }
        if ((var8 & UpdateMask.field_2215) !== 0) {
            let var88 = arg0.method_267();
            if (var88 === 65535) {
                var88 = -1;
            }
            const var89 = arg0.method_289();
            let var90 = var89 >> 16;
            var90 <<= MapConstants.field_913;
            const var91 = var89 & 65535;
            const var92 = arg0.g1();
            const var93 = ((var92 & 7) * Math.PI) / 4;
            let var94 = (var92 >> 3) & 15;
            if (var94 === 15) {
                var94 = -1;
            }
            const var95 = ((var92 >> 7) & 1) === 1;
            (
                this.field_2118 as typeof this.field_2118 & {
                    field_2328: {
                        method_1873: (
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
            ).field_2328.method_1873(var88, var90, var91, var93, var94, var95, this, 3, var10);
            var8 ^= UpdateMask.field_2215;
        }
        if ((var8 & UpdateMask.field_2214) !== 0) {
            this.field_2307 = arg0.method_259() == 1;
            var8 ^= UpdateMask.field_2214;
        }
        if ((var8 & UpdateMask.field_2208) !== 0) {
            arg0.method_259();
            arg0.method_257();
            arg0.method_226();
            var8 ^= UpdateMask.field_2208;
        }
        if (var9) {
            return undefined;
        } else {
            arg1!.field_2299 = var8;
            return arg1;
        }
    }

    // 831 obf: bootstrap.bme._jm
    method_1673(): void;
    method_1673(this: PlayerEntity): void {
        const var1 = this.method_1772();
        if (var1 !== null) {
            const var2 = this.method_1761().method_1527();
            if (var2 !== null) {
                const var3 = var2.method_1501();
                let var4 = this.field_2311;
                if (var3 === -1 || var2.method_1504()) {
                    var4 = this.field_2309;
                } else if (var3 === (var1 as typeof var1 & { method_1719: () => unknown }).method_1719() || var3 === (var1 as typeof var1 & { method_1720: () => unknown }).method_1720() || var3 === (var1 as typeof var1 & { method_1721: () => unknown }).method_1721() || var3 === (var1 as typeof var1 & { method_1722: () => unknown }).method_1722()) {
                    var4 = this.field_2312;
                } else if (var3 === (var1 as typeof var1 & { method_1723: () => unknown }).method_1723() || var3 === (var1 as typeof var1 & { method_1724: () => unknown }).method_1724() || var3 === (var1 as typeof var1 & { method_1725: () => unknown }).method_1725() || var3 === (var1 as typeof var1 & { method_1726: () => unknown }).method_1726()) {
                    var4 = this.field_2310;
                }

                if (this.field_2156 === 0 && var4 >= 0) {
                    const var5 = (
                        SoundSystem.method_1478 as ((
                            arg0: number,
                            arg1: number,
                            arg2: number,
                            arg3: number,
                            arg4: number,
                            arg5: PlayerEntity,
                            arg6: number,
                            arg7: { field_1759: number; maxDistance: number },
                            arg8: number[],
                            arg9: number
                        ) => { method_1210: () => number } | undefined) &
                            typeof SoundSystem.method_1478
                    )(
                        SoundType.field_1693,
                        var4,
                        1,
                        this.field_2316,
                        SubBussType.field_1912,
                        this,
                        this.field_2314 + this.field_2315 > 0 ? SoundShape.field_1851 : SoundShape.field_1855,
                        {
                            field_1759: 1,
                            maxDistance: this.field_2314 + this.field_2315
                        },
                        (this.method_1290() as { method_1678: () => number[] }).method_1678(),
                        this.method_1637()
                    );
                    if (var5 !== undefined) {
                        (var5 as typeof var5 & { start: () => void }).start();
                        (this.method_1677 as ((arg0: unknown) => void) & typeof this.method_1677)(var5);
                    }
                }
            }
        }
        this.method_1675();
    }

    // 831 obf: bootstrap.bme._okq
    method_1766(): number;
    method_1766(this: PlayerEntity): number {
        if (this.field_2321) {
            return (PathingEntity as typeof PathingEntity & { field_2253: number }).field_2253;
        }
        const var1 = this.field_2118.method_1810();
        if (var1 !== undefined && var1.method_1690() === this) {
            return 0x7fffffff;
        }
        let var2 = 0;
        if (!this.method_1767()) {
            var2++;
        }
        if (this.method_1760().method_1613()) {
            var2 += 2;
        }
        var2 += (5 - this.method_1750()) << 2;
        if (this.field_2308 !== PlayerGroupMembershipStatus.field_2120 || this.field_2307) {
            var2 += 512;
        } else {
            const var3 = (
                this.field_2118.field_2255 as { method_1813: (arg0: unknown) => void } & { method_1878: () => number }
            ).method_1878();
            if (var3 === class_8.field_2251) {
                var2 += 32;
            } else {
                var2 += 128;
            }
            var2 += 256;
        }
        return var2 + 1;
    }

    // 831 obf: bootstrap.bme._vmb
    method_1798(): boolean {
        if ((this.field_2118 as typeof this.field_2118 & { field_2178: { method_1879: () => number } }).field_2178.method_1879() > field_5539 && (this.field_2118.method_1810() as { method_1690: () => unknown } & { method_1734: () => number }).method_1734() !== this.method_1734() && this.field_2285.method_1520() === null) {
            const var1 = this.field_2285.method_1516();
            if (var1 !== null && var1.method_1504()) {
                return false;
            }
        }
        return true;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_62', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
