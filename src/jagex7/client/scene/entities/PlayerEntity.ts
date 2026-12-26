import type { Model } from '../../../graphics/runetek5/model/Model';
import type { ModelRT7 } from '../../../graphics/runetek7/model/ModelRT7';
import type { GraphNode } from '../../../graphics/runetek7/scenegraph/GraphNode';
import type { class_73 } from '../../../unidentified/class_73';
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
import { class_15 } from '../../../unidentified/class_15';
import { PublicChatMode } from '../../chat/PublicChatMode';
import { HardCodedSprites } from '../../draw/HardCodedSprites';
import { UpdateMask } from '../../network/UpdateMask';
import { PathingEntity } from './PathingEntity';

// 783 obf: bootstrap.bbl.c
const field_5582 = false;
// 783 obf: bootstrap.bbl.b
const field_5583 = 50;
const PlayerEntityBase: new (
    ...args: ConstructorParameters<typeof PathingEntity>
) => Omit<
    PathingEntity,
    | 'method_196'
    | 'method_2387'
    | 'method_2287'
    | 'method_2285'
    | 'method_1888'
    | 'method_1887'
    | 'method_1890'
    | 'method_1889'
    | 'method_2374'
    | 'method_2375'
    | 'method_1648'
    | '_not'
    | 'method_1664'
    | 'method_2397'
    | 'method_2426'
> = PathingEntity;
// 783 obf: bootstrap.bbl
export class PlayerEntity extends PlayerEntityBase {
    // 783 obf: bootstrap.bbl._tza
    field_2975: {
        method_2462: (
            arg0: { method_2491: () => unknown[]; field_2976: unknown; field_2977: unknown },
            arg1: ({ field_2883: number; field_2884: number } | undefined)[],
            arg2: unknown[],
            arg3: number[],
            arg4: boolean,
            arg5: number
        ) => void;
        method_1888: (arg0: unknown) => { method_1287: () => unknown };
        method_2461: (arg0: boolean) => boolean;
        method_1887: () => Model | null;
        method_1890: (arg0: unknown) => ModelRT7 | null | undefined;
        method_1889: () => Model | null;
        method_2374: (arg0: unknown) => void;
        method_2375: () => void;
    } | null;
    // 783 obf: bootstrap.bbl._tzb
    field_2978: boolean;
    // 783 obf: bootstrap.bbl._tzd
    field_2979: boolean;
    // 783 obf: bootstrap.bbl._tzf
    field_2980: boolean;
    // 783 obf: bootstrap.bbl._kns
    field_2981: number;
    // 783 obf: bootstrap.bbl._tzg
    field_2982: number;
    // 783 obf: bootstrap.bbl._tzh
    field_2983: number;
    // 783 obf: bootstrap.bbl._tzi
    field_2984: number;
    // 783 obf: bootstrap.bbl._tzj
    field_2985: number;
    // 783 obf: bootstrap.bbl._tzl
    field_2986: boolean;
    // 783 obf: bootstrap.bbl._tzm
    field_2987: number;
    // 783 obf: bootstrap.bbl._tzo
    field_2988: number;
    // 783 obf: bootstrap.bbl._tzq
    field_2989: number;
    // 783 obf: bootstrap.bbl._tzr
    field_2990: number;
    // 783 obf: bootstrap.bbl._tzs
    field_2991: number;
    // 783 obf: bootstrap.bbl._tzu
    field_2992: number;
    // 783 obf: bootstrap.bbl._tzv
    field_2993: number;
    // 783 obf: bootstrap.bbl._tzw
    field_2994: boolean;
    // 783 obf: bootstrap.bbl._tzy
    field_2995: number;
    // 783 obf: bootstrap.bbl._tzz
    field_2996: number;
    // 783 obf: bootstrap.bbl._uaa
    field_2997: (null | undefined)[];

    // 783 obf: bootstrap.bbl.<init>
    constructor(arg0: {
        // 783 obf: bootstrap._fpn
        field_83: number;
        // 783 mapped synthetic member
        node: GraphNode;
        // 783 mapped synthetic member
        parent: unknown;
        // 783 obf: bootstrap._csr
        world: unknown;
        // 783 mapped synthetic member
        level: number;
        // 783 obf: bootstrap._hk
        field_2814: unknown;
        // 783 mapped synthetic member
        slotID: number;
    }) {
        arg0.field_83 = EntityType.field_1812;
        super(arg0);
        this.field_2975 = null;
        this.field_2978 = false;
        this.field_2979 = false;
        this.field_2980 = false;
        this.field_2981 = 0;
        this.field_2982 = -1;
        this.field_2983 = -1;
        this.field_2984 = -1;
        this.field_2985 = -1;
        this.field_2986 = false;
        this.field_2987 = 0;
        this.field_2988 = 0;
        this.field_2989 = 255;
        this.field_2990 = 0;
        this.field_2991 = 0;
        this.field_2992 = -1;
        this.field_2993 = 0;
        this.field_2994 = false;
        this.field_2995 = -1;
        this.field_2996 = -1;
        this.field_2997 = [undefined, undefined];
    }

    // 783 obf: bootstrap.bbl._uab
    method_2478(): unknown {
        return this.field_2975;
    }

    // 783 obf: bootstrap.bbl._hdc
    method_196(): number {
        return -this.method_2373() - 1;
    }

    // 783 obf: bootstrap.bbl._uac
    method_2479(): boolean {
        return this.field_2978;
    }

    // 783 obf: bootstrap.bbl._uae
    method_2387(): boolean {
        return this.field_2979;
    }

    // 783 obf: bootstrap.bbl._uag
    method_2287(): boolean {
        return this.field_2980;
    }

    // 783 obf: bootstrap.bbl._kpx
    method_2480(): number {
        return this.field_2981;
    }

    // 783 obf: bootstrap.bbl._uah
    method_2481(): number {
        return this.field_2990;
    }

    // 783 obf: bootstrap.bbl._uai
    method_2482(): number {
        return this.field_2991;
    }

    // 783 obf: bootstrap.bbl._uak
    method_2483(): number {
        return this.field_2992;
    }

    // 783 obf: bootstrap.bbl._uam
    method_2484(): number {
        return this.field_2993;
    }

    // 783 obf: bootstrap.bbl._nnq
    method_2325(): unknown {
        return VarDomainType.field_1812;
    }

    // 783 obf: bootstrap.bbl._nnr
    method_2285(): (null | undefined)[] {
        if (this.field_2995 !== -1) {
            const var1: unknown[] = HardCodedSprites.method_2169(
                HardCodedSprites.field_2635.field_2643 as {
                    field_948: { field_970: unknown; width: unknown; height: unknown }[] | null;
                    field_634: unknown;
                }
            )!;
            if (var1 === null) {
                this.field_2997[0] = null;
            } else {
                this.field_2997[0] = var1[this.field_2995] as null | undefined;
            }
        }
        if (this.field_2996 !== -1) {
            const var2: unknown[] = HardCodedSprites.method_2169(
                HardCodedSprites.field_2635.field_2644 as {
                    field_948: { field_970: unknown; width: unknown; height: unknown }[] | null;
                    field_634: unknown;
                }
            )!;
            if (var2 === null) {
                this.field_2997[1] = null;
            } else {
                this.field_2997[1] = var2[this.field_2996] as null | undefined;
            }
        }
        return this.field_2997;
    }

    // 783 obf: bootstrap.bbl._uan
    method_2284(): boolean {
        return this.field_2994;
    }

    // 783 obf: bootstrap.bbl._nop
    method_2485(arg0: string, arg1: number, arg2: number): void {
        this.method_2394(
            new EntityChatLine({
                text: arg0,
                field_2811: arg1,
                field_2812: arg2,
                field_2813:
                    Date.now() +
                    1e3 *
                        (
                            this.field_2814.field_1693.getGraphicsDefaults() as { method_1678: () => unknown } & {
                                method_2492: () => number;
                            }
                        ).method_2492(),
                field_2814: this.field_2814
            })
        );
    }

    // 783 obf: bootstrap.bbl._uap
    method_2440(): boolean {
        const var1 = (this.field_2814 as typeof this.field_2814 & { field_2998: unknown }).field_2998;
        const var2 = (this.field_2814 as typeof this.field_2814 & { field_2676: { method_2493: () => number } }).field_2676.method_2493();
        if (var2 === PublicChatMode.field_2874 || var2 === PublicChatMode.field_2876 || (var2 === PublicChatMode.field_2875 && (var1 as { method_2494: (arg0: unknown) => boolean }).method_2494(this.method_2377()))) {
            return false;
        }
        return true;
    }

    // 783 obf: bootstrap.bbl._los
    method_2067(): void {
        this.method_2404();
    }

    // 783 obf: bootstrap.bbl._uaq
    method_2486(arg0: Packet): boolean;
    method_2486(this: PlayerEntity, arg0: Packet): boolean {
        arg0.setPos(0);
        const var1 = arg0.g1();
        const var2 = var1 & 1;
        const var3 = this.field_2986;
        this.field_2986 = (var1 & 2) !== 0;
        const var4 = (var1 & 4) !== 0;
        const var5 = this.method_1862();
        this.method_2410(((var1 >> 3) & 7) + 1);
        const var6 = (var1 & 64) !== 0;
        const var7 = (var1 & 128) !== 0;
        if (var6) {
            this.method_2379(arg0.method_190(true));
        } else {
            (this.method_2379 as ((arg0: undefined) => void) & typeof this.method_2379)(undefined);
        }
        if (var7) {
            this.method_2380(arg0.method_190(true));
        } else {
            this.method_2380(undefined);
        }
        const var8 = arg0.method_189();
        const var9 = arg0.method_189();
        this.method_2489(var8, var9);
        this.field_2994 = arg0.method_189() === 1;
        if ((this.field_2814 as typeof this.field_2814 & { clientParameters: { field_2268: { value: unknown } } }).clientParameters.field_2268.value === ModeWhere.field_552 && (this.field_2814.method_1744() as { method_1748: () => unknown } & { method_2249: () => number }).method_2249() >= 2) {
            this.field_2994 = false;
        }
        if (!this.method_2487(arg0, var2)) {
            return false;
        }
        this.method_2376(arg0.method_190());
        this.method_2378(this.getDisplayName());
        if (this === this.field_2814.method_1744().method_1748()) {
            (this.field_2814.method_1744() as { method_1748: () => unknown } & { method_2376: (arg0: unknown) => void }).method_2376(
                this.getDisplayName()
            );
        }
        this.method_2488();
        this.field_2990 = arg0.g1();
        if (var4) {
            this.field_2993 = arg0.method_171();
            if (this.field_2993 === 65535) {
                this.field_2993 = -1;
            }
            this.field_2991 = this.field_2990;
            this.field_2992 = -1;
        } else {
            this.field_2993 = 0;
            this.field_2991 = arg0.g1();
            this.field_2992 = arg0.g1();
            if (this.field_2992 === 255) {
                this.field_2992 = -1;
            }
        }
        this.field_2987 = arg0.g1();
        if (this.field_2987 != 0) {
            this.field_2982 = arg0.method_171();
            this.field_2983 = arg0.method_171();
            this.field_2984 = arg0.method_171();
            this.field_2985 = arg0.method_171();
            this.field_2989 = arg0.g1();
        }
        return true;
    }

    // 783 obf: bootstrap.bbl._uat
    method_2487(arg0: Packet, arg1: number): boolean {
        let var1 = -1;
        this.field_2981 = 0;
        const var2 = (
            this.field_2814.field_1693 as { method_1746: () => number; getGraphicsDefaults: () => { method_1678: () => unknown } } & {
                method_2495: () => class_73;
            }
        ).method_2495();
        const var3 = var2.method_2491();
        const var4 = new Array<{ field_2883: number } | { field_2884: number } | undefined>((var3 as { length: number }).length);
        const var5 = new Array<ObjTypeCustomisation | undefined>((var3 as { length: number }).length);
        const var6 = new Array<ObjType | undefined>((var3 as { length: number }).length);
        for (let var7 = 0; var7 < (var3 as { length: number }).length; var7++) {
            if ((var3 as unknown[])[var7] !== var2.field_2976) {
                const var8 = arg0.g1();
                if (var8 === 0) {
                    var4[var7] = undefined;
                    continue;
                }
                const var9 = arg0.g1();
                let var10 = (var8 << 8) + var9;
                if (var7 === 0 && var10 === 65535) {
                    var1 = arg0.gSmart2or4null();
                    this.field_2981 = arg0.g1();
                    break;
                }
                if (var10 >= 16384) {
                    var10 = var10 - 16384;
                    var4[var7] = { field_2883: var10 };
                    const var11 = this.field_2814.field_2052.method_2019(Js5ConfigGroup_.field_1126.field_634, var10);
                    if (var11 === null) {
                        return false;
                    }
                    var6[var7] = var11;
                    const var12 = var11.method_2480();
                    if (var12 !== 0) {
                        this.field_2981 = var12;
                    }
                    continue;
                }
                var4[var7] = {
                    field_2884: var10 - 256
                };
            }
        }
        if (var1 === -1) {
            const var13 = arg0.method_171();
            let var14 = 0;
            for (let var15 = 0; var15 < (var3 as { length: number }).length; var15++) {
                if ((var3 as unknown[])[var15] !== var2.field_2977) {
                    continue;
                }
                if ((var13 & (1 << var14)) !== 0) {
                    var5[var15] = new ObjTypeCustomisation({
                        field_2887: var6[var15],
                        field_2999: var4[var15],
                        packet: arg0
                    });
                }
                var14++;
            }
        }
        const var16 = new Array<number>(10);
        const var17 = (
            this.field_2814.field_1693.getGraphicsDefaults() as { method_1678: () => unknown } & { method_2459: () => unknown }
        ).method_2459();
        for (let var18 = 0; var18 < 10; var18++) {
            let var19 = arg0.g1();
            if ((var17 as { length: number }).length < 1 || var19 < 0 || var19 >= (var17 as { length: number }[][])[var18][0].length) {
                var19 = 0;
            }
            var16[var18] = var19;
        }
        this.method_2399(arg0.method_171());
        if (this.field_2975 === null) {
            (this.field_2975 as typeof this.field_2975 | PlayerModel) = (
                PlayerModel as ((arg0: {
                    js5ResourceProvider: unknown;
                    field_2052: { method_2019: (arg0: number, arg1: number) => unknown };
                    field_2517: unknown;
                    field_2920: { method_1678: () => unknown };
                }) => PlayerModel) &
                    typeof PlayerModel
            )({
                js5ResourceProvider: (this.field_2814 as typeof this.field_2814 & { js5ResourceProvider: unknown }).js5ResourceProvider,
                field_2052: this.field_2814.field_2052,
                field_2517: this.field_2814.field_2517,
                field_2920: this.field_2814.field_1693.getGraphicsDefaults()
            });
        }
        (
            this.field_2975!.method_2462 as (
                arg0: typeof var2,
                arg1: typeof var4,
                arg2: typeof var5,
                arg3: typeof var16,
                arg4: boolean,
                arg5: number
            ) => void
        )(var2, var4, var5, var16, arg1 === 1, var1);
        if (var1 !== -1) {
            const var20 = this.field_2814.field_2052.method_2019(Js5ConfigGroup_.field_1125.field_634, var1);
            if (var20 === null) {
                return false;
            }
            this.method_2410((var20 as typeof var20 & { method_1862: () => number }).method_1862());
        }
        const var21 = (this.method_1862() * MapConstants.field_1586) / 2;
        const var22 = (this.method_1862() * MapConstants.field_1586) / 2;
        this.method_1437(AABB(new Float32Array([-var21, 0, -var22]), new Float32Array([var21, MapConstants.field_1599, var22])));
        this.method_2067();
        return true;
    }

    // 783 obf: bootstrap.bbl._uay
    method_2488(): void {
        this.field_2978 = (
            this.field_2814 as typeof this.field_2814 & { field_2998: { method_2494: (arg0: unknown) => boolean } }
        ).field_2998.method_2494(this.method_2377());
    }

    // 783 obf: bootstrap.bbl._uba
    method_2489(arg0: number, arg1: number): void {
        if (arg0 === -1) {
            this.field_2997[0] = undefined;
        }
        this.field_2995 = arg0;
        if (arg1 === -1) {
            this.field_2997[1] = undefined;
        }
        this.field_2996 = arg1;
    }

    // 783 obf: bootstrap.bbl._nom
    method_1888(): { method_1287: () => unknown } | null {
        if (this.field_2975 === null) {
            return null;
        }
        const var1 = this.field_2975.method_1888(this.field_2814.field_159);
        if (this.field_2975.method_2461(true) && var1 !== null && var1.method_1287() !== null) {
            this.method_1437(AABB(var1.method_1287() as Float32Array<ArrayBufferLike>));
        }
        return var1;
    }

    // 783 obf: bootstrap.bbl._jyb
    method_1887(): Model | null {
        if (this.field_2975 === null) {
            return null;
        }
        return this.field_2975.method_1887();
    }

    // 783 obf: bootstrap.bbl._noo
    method_1890(): ModelRT7 | null | undefined {
        if (this.field_2975 === null) {
            return null;
        }
        return this.field_2975.method_1890(this.field_2814.field_159);
    }

    // 783 obf: bootstrap.bbl._jye
    method_1889(): Model | null {
        if (this.field_2975 === null) {
            return null;
        }
        return this.field_2975.method_1889();
    }

    // 783 obf: bootstrap.bbl._pce
    method_2374(arg0: unknown): void {
        this.field_2975!.method_2374(arg0);
    }

    // 783 obf: bootstrap.bbl._pcg
    method_2375(): void {
        this.field_2975!.method_2375();
    }

    // 783 obf: bootstrap.bbl._ir
    method_1648(arg0: unknown, arg1: Float32Array, arg2: unknown, arg3: unknown, arg4: number): undefined;
    method_1648(this: PlayerEntity, arg0: unknown, arg1: Float32Array, arg2: unknown, arg3: unknown, arg4: number): undefined {
        this.method_2409(arg0, arg1, arg2, arg3, arg4);
        if (!this.method_1652()) {
            return;
        }
        if (ReflectionManager.method_943()) {
            if (!this.field_2354) {
                this.field_2354 = (this.method_1632() as { method_2010: (arg0: PlayerEntity) => boolean }).method_2010(this);
            }
            if (!this.method_1654()) {
                this.method_1653(false);
                return;
            }
        }
    }

    // 783 obf: bootstrap.bbl._nor
    method_2490(arg0: Packet): number {
        let var1 = arg0.g1();
        if ((var1 & UpdateMask.field_2928) !== 0) {
            var1 += arg0.g1() << 8;
        }
        if ((var1 & UpdateMask.field_2936) !== 0) {
            var1 += arg0.g1() << 16;
        }
        return var1;
    }

    // 783 obf: bootstrap.bbl._not
    _not(
        arg0: Packet,
        arg1?: {
            // 783 obf: bootstrap._ubb
            field_2971: number;
            // 783 obf: bootstrap._hv
            field_2507: AnimationDependencies;
            // 783 obf: bootstrap._ubd
            field_2972: Packet;
            // 783 obf: bootstrap._ubh
            field_2973: Packet;
            // 783 obf: bootstrap._ubf
            field_2974: Packet | undefined;
        }
    ): unknown;
    _not(
        this: PlayerEntity,
        arg0: Packet,
        arg1?: {
            // 783 obf: bootstrap._ubb
            field_2971: number;
            // 783 obf: bootstrap._hv
            field_2507: AnimationDependencies;
            // 783 obf: bootstrap._ubd
            field_2972: Packet;
            // 783 obf: bootstrap._ubh
            field_2973: Packet;
            // 783 obf: bootstrap._ubf
            field_2974: Packet | undefined;
        }
    ): unknown {
        let var1: number | undefined = undefined;
        let var2 = undefined;
        let var3: typeof arg0 | Packet;

        let var5: number | string;

        let var6 = undefined;

        const var7 = this.method_2373();

        if (arg1 === undefined) {
            arg1 = {} as
                | {
                      // 783 obf: bootstrap._ubb
                      field_2971: number;
                      // 783 obf: bootstrap._hv
                      field_2507: AnimationDependencies;
                      // 783 obf: bootstrap._ubd
                      field_2972: Packet;
                      // 783 obf: bootstrap._ubh
                      field_2973: Packet;
                      // 783 obf: bootstrap._ubf
                      field_2974: Packet | undefined;
                  }
                | undefined;
            arg1!.field_2971 = this.method_2490(arg0);
            arg1!.field_2507 = new AnimationDependencies();
        }
        let var8 = arg1!.field_2971;
        let var9 = true;
        const var10 = arg1!.field_2507;
        if ((var8 & UpdateMask.field_2923) !== 0) {
            const var11 = arg0.method_171();
            if (var11 === 65535) {
                this.method_2337(undefined);
            } else if (var11 < 32768) {
                this.method_2338(var11);
            } else {
                this.method_2337(var11 - 32768);
            }

            var8 ^= UpdateMask.field_2923;
        }
        if ((var8 & UpdateMask.field_2940) !== 0) {
            let var12: boolean = true;

            if (arg1!.field_2972 === undefined) {
                var1 = arg0.method_488();
                var2 = arg0.getPos();
                var3 = arg0;
            } else {
                var3 = arg1!.field_2972;
            }
            const var13: Record<string, unknown> = {};
            const var14: {
                // 783 obf: bootstrap.call
                call: (arg0: Packet, arg1: unknown, arg2: number, arg3: number | undefined) => void;
            } = var3.method_485;
            const var15 = var3.g1.call(var3);
            for (let var16 = 0; var16 < var15; var16++) {
                const var4: {
                    // 783 obf: bootstrap.decode
                    decode: (arg0: Packet) => unknown;
                } = BaseVarType.getByID(var3.method_498())!;
                var5 = var3.method_171.call(var3);
                const var17: {
                    // 783 obf: bootstrap._ira
                    method_2477: () => { field_1792: unknown };
                } = (
                    this.field_2814.field_2052 as { method_2019: (arg0: number, arg1: number) => unknown } & {
                        method_1884: (
                            arg0: unknown,
                            arg1: number
                        ) => {
                            // 783 obf: bootstrap._ira
                            method_2477: () => { field_1792: unknown };
                        };
                    }
                ).method_1884(VarDomainType.field_1812, var5);
                if (var17 === null) {
                    if (arg1!.field_2973 === undefined) {
                        arg1!.field_2972 = new Packet(var1);
                        var3.setPos(var2 as number);
                        var14.call(var3, arg1!.field_2972.getData(), 0, var1);
                    }
                    arg1!.field_2972.setPos(0);
                    var12 = false;
                    var9 = false;
                    break;
                }
                if (var17 === undefined || var17.method_2477().field_1792 !== var4) {
                    throw new Error('1719 ');
                } else {
                    var6 = var4.decode(var3);
                }
                var13[var5] = var6;
            }
            if (var12) {
                const var18 = this.method_2382() as {
                    // 783 obf: bootstrap._may
                    method_1918: (arg0: number, arg1: undefined) => void;

                    // 783 obf: bootstrap.clear
                    clear: () => void;
                };
                for (var5 in var13) {
                    (
                        var18.method_1918 as ((arg0: string, arg1: undefined) => void) & typeof var18.method_1918 as ((
                            arg0: string,
                            arg1: unknown
                        ) => void) &
                            (((arg0: string, arg1: undefined) => void) & typeof var18.method_1918)
                    )(var5, var13[var5]);
                }
                var8 ^= UpdateMask.field_2940;
            }
        }
        if ((var8 & UpdateMask.field_2921) !== 0) {
            if (arg1!.field_2974 === undefined) {
                const var19 = arg0.g1();
                arg1!.field_2974 = new Packet(var19);
                arg0.method_542(arg1!.field_2974.getData(), 0, var19);
            }
            if (!this.method_2486(arg1!.field_2974)) {
                arg1!.field_2974.setPos(0);
                var9 = false;
            } else {
                (
                    this.field_2814 as typeof this.field_2814 & { field_2702: { method_2496: (arg0: number, arg1: Packet) => void } }
                ).field_2702.method_2496(var7, arg1!.field_2974);
                arg1!.field_2974 = undefined;
                var8 ^= UpdateMask.field_2921;
            }
        }
        if ((var8 & UpdateMask.field_2924) !== 0) {
            const var20 = arg0.method_500();
            if (var20 > 0) {
                for (let var21 = 0; var21 < var20; var21++) {
                    let var22: number = -1;
                    let var23 = -1;
                    let var24 = -1;
                    let var25 = arg0.method_473();
                    if (var25 === 32767) {
                        var25 = arg0.method_473();
                        var23 = arg0.method_473();
                        var22 = arg0.method_473();
                        var24 = arg0.method_473();
                    } else if (var25 !== 32766) {
                        var23 = arg0.method_473();
                    } else {
                        var25 = -1;
                        var23 = arg0.method_500();
                    }

                    const var26 = arg0.method_473();
                    this.method_2286().method_2319(var25, var23, var22, var24, this.field_2814.field_1693.method_1746(), var26);
                }
            }
            const var27 = arg0.method_498();
            if (var27 > 0) {
                for (let var28 = 0; var28 < var27; var28++) {
                    const var29 = arg0.method_473();
                    const var30 = arg0.method_473();
                    if (var30 !== 32767) {
                        const var31 = arg0.method_473();
                        const var32 = arg0.method_498();
                        const var33 = var30 > 0 ? arg0.g1() : var32;
                        this.method_2286().method_2324({
                            id: var29,
                            field_1439: var31 + this.field_2814.field_1693.method_1746(),
                            field_2816: var32,
                            field_2817: var33,
                            duration: var30
                        });
                    } else {
                        this.method_2286().method_2323(var29);
                    }
                }
            }
            var8 ^= UpdateMask.field_2924;
        }
        if ((var8 & UpdateMask.field_2925) !== 0) {
            const var34 = AngleConversion.method_1326(arg0.method_507());
            this.method_2341(var34);
            var8 ^= UpdateMask.field_2925;
        }
        if ((var8 & UpdateMask.field_2933) !== 0) {
            let var35 = arg0.method_171();
            if (var35 === 65535) {
                var35 = -1;
            }
            const var36 = arg0.method_529();
            let var37 = var36 >> 16;
            var37 <<= MapConstants.field_1587;
            const var38 = var36 & 65535;
            const var39 = arg0.method_499();
            const var40 = ((var39 & 7) * Math.PI) / 4;
            let var41 = (var39 >> 3) & 15;
            if (var41 === 15) {
                var41 = -1;
            }
            const var42 = ((var39 >> 7) & 1) === 1;
            (
                this.field_2814 as typeof this.field_2814 & {
                    field_3000: {
                        method_2497: (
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
            ).field_3000.method_2497(var35, var37, var38, var40, var41, var42, this, 1, var10);
            var8 ^= UpdateMask.field_2933;
        }
        if ((var8 & UpdateMask.field_2922) !== 0) {
            const var43 = new Array<number>(MoveSpeed.field_1743);
            for (let var44 = 0; var44 < MoveSpeed.field_1743; var44++) {
                var43[var44] = arg0.gSmart2or4null();
            }
            const var45 = arg0.method_498();
            this.method_2428(var43, var45, var10);
            var8 ^= UpdateMask.field_2922;
        }
        if ((var8 & UpdateMask.field_2927) !== 0) {
            this.method_2392(
                arg0.method_501(),
                arg0.method_189(),
                arg0.method_501(),
                arg0.method_501(),
                arg0.method_508(),
                arg0.method_509(),
                AngleConversion.method_1326(arg0.method_508())
            );
            var8 ^= UpdateMask.field_2927;
        }
        if ((var8 & UpdateMask.field_2934) !== 0) {
            const var46 = arg0.method_503();
            const var47 = arg0.method_501();
            const var48 = arg0.method_503();
            const var49 = arg0.g1();
            const var50 = arg0.method_171();
            const var51 = arg0.method_508();
            var8 ^= UpdateMask.field_2934;
        }
        if ((var8 & UpdateMask.field_2932) !== 0) {
            arg0.g1();
            arg0.method_500();
            arg0.method_509();
            var8 ^= UpdateMask.field_2932;
        }
        if ((var8 & UpdateMask.field_2937) !== 0) {
            arg0.method_498();
            arg0.method_508();
            arg0.method_171();
            arg0.method_509();
            var8 ^= UpdateMask.field_2937;
        }
        if ((var8 & UpdateMask.field_2935) !== 0) {
            let var52 = arg0.method_509();
            if (var52 === 65535) {
                var52 = -1;
            }
            const var53 = arg0.method_530();
            let var54 = var53 >> 16;
            var54 <<= MapConstants.field_1587;
            const var55 = var53 & 65535;
            const var56 = arg0.method_500();
            const var57 = ((var56 & 7) * Math.PI) / 4;
            let var58 = (var56 >> 3) & 15;
            if (var58 === 15) {
                var58 = -1;
            }
            const var59 = ((var56 >> 7) & 1) === 1;
            (
                this.field_2814 as typeof this.field_2814 & {
                    field_3000: {
                        method_2497: (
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
            ).field_3000.method_2497(var52, var54, var55, var57, var58, var59, this, 2, var10);
            var8 ^= UpdateMask.field_2935;
        }
        if ((var8 & UpdateMask.field_2931) !== 0) {
            const var60: string = arg0.method_190();
            if (this === this.field_2814.method_1744().method_1748()) {
                (
                    this.field_2814 as typeof this.field_2814 & {
                        field_2676: {
                            method_2498: (
                                arg0: number,
                                arg1: number,
                                arg2: string | undefined,
                                arg3: unknown,
                                arg4: unknown,
                                arg5: unknown
                            ) => void;
                        };
                    }
                ).field_2676.method_2498(ChatType.field_2874, 0, this.method_2381(true), this.method_2377(), this.getDisplayName(), var60);
            }
            this.method_2485(var60, 0, 0);
            var8 ^= UpdateMask.field_2931;
        }
        if ((var8 & UpdateMask.field_2938) !== 0) {
            this.field_2979 = arg0.g1() == 1;
            var8 ^= UpdateMask.field_2938;
        }
        if ((var8 & UpdateMask.field_2926) !== 0) {
            let var61 = arg0.method_509();
            if (var61 === 65535) {
                var61 = -1;
            }
            const var62 = arg0.g4s();
            let var63 = var62 >> 16;
            var63 <<= MapConstants.field_1587;
            const var64 = var62 & 65535;
            const var65 = arg0.g1();
            const var66 = ((var65 & 7) * Math.PI) / 4;
            let var67 = (var65 >> 3) & 15;
            if (var67 === 15) {
                var67 = -1;
            }
            const var68 = ((var65 >> 7) & 1) === 1;
            (
                this.field_2814 as typeof this.field_2814 & {
                    field_3000: {
                        method_2497: (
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
            ).field_3000.method_2497(var61, var63, var64, var66, var67, var68, this, 0, var10);
            var8 ^= UpdateMask.field_2926;
        }
        if ((var8 & UpdateMask.field_2942) !== 0) {
            const var69: string = arg0.method_190();
            const var70 = arg0.method_500();
            if ((var70 & 1) !== 0) {
                (
                    this.field_2814 as typeof this.field_2814 & {
                        field_2676: {
                            method_2498: (
                                arg0: number,
                                arg1: unknown,
                                arg2: string | undefined,
                                arg3: unknown,
                                arg4: unknown,
                                arg5: unknown
                            ) => void;
                        };
                    }
                ).field_2676.method_2498(
                    ChatType.field_2874,
                    var70,
                    this.method_2381(true),
                    this.method_2377(),
                    this.getDisplayName(),
                    var69
                );
            }
            this.method_2485(var69, 0, 0);
            var8 ^= UpdateMask.field_2942;
        }
        if ((var8 & UpdateMask.field_2941) !== 0) {
            let var71: boolean = true;

            if (arg1!.field_2973 === undefined) {
                var1 = arg0.method_488();
                var2 = arg0.getPos();
                var3 = arg0;
            } else {
                var3 = arg1!.field_2973;
            }
            const var72: Record<string, unknown> = {};
            const var73: {
                // 783 obf: bootstrap.call
                call: (arg0: Packet, arg1: unknown, arg2: number, arg3: number | undefined) => void;
            } = var3.method_485;
            const var74 = var3.g1.call(var3);
            for (let var75 = 0; var75 < var74; var75++) {
                const var4: {
                    // 783 obf: bootstrap.decode
                    decode: (arg0: Packet) => unknown;
                } = BaseVarType.getByID(var3.method_498())!;
                var5 = var3.method_171.call(var3);
                const var76: {
                    // 783 obf: bootstrap._ira
                    method_2477: () => { field_1792: unknown };
                } = (
                    this.field_2814.field_2052 as { method_2019: (arg0: number, arg1: number) => unknown } & {
                        method_1884: (
                            arg0: unknown,
                            arg1: number
                        ) => {
                            // 783 obf: bootstrap._ira
                            method_2477: () => { field_1792: unknown };
                        };
                    }
                ).method_1884(VarDomainType.field_1812, var5);
                if (var76 === null) {
                    if (arg1!.field_2973 === undefined) {
                        arg1!.field_2973 = new Packet(var1);
                        var3.setPos(var2 as number);
                        var73.call(var3, arg1!.field_2973.getData(), 0, var1);
                    }
                    arg1!.field_2973.setPos(0);
                    var71 = false;
                    var9 = false;
                    break;
                }
                if (var76 === undefined || var76.method_2477().field_1792 !== var4) {
                    throw new Error('1720 ');
                } else {
                    var6 = var4.decode(var3);
                }
                var72[var5] = var6;
            }
            if (var71) {
                const var77 = this.method_2382() as {
                    // 783 obf: bootstrap._may
                    method_1918: (arg0: number, arg1: undefined) => void;

                    // 783 obf: bootstrap.clear
                    clear: () => void;
                };
                var77.clear();
                for (var5 in var72) {
                    (
                        var77.method_1918 as ((arg0: string, arg1: undefined) => void) & typeof var77.method_1918 as ((
                            arg0: string,
                            arg1: unknown
                        ) => void) &
                            (((arg0: string, arg1: undefined) => void) & typeof var77.method_1918)
                    )(var5, var72[var5]);
                }
                var8 ^= UpdateMask.field_2941;
            }
        }
        if ((var8 & UpdateMask.field_2929) !== 0) {
            this.field_2980 = arg0.g1() == 1;
            var8 ^= UpdateMask.field_2929;
        }
        if ((var8 & UpdateMask.field_2939) !== 0) {
            let var78 = arg0.method_507();
            if (var78 === 65535) {
                var78 = -1;
            }
            const var79 = arg0.g4s();
            let var80 = var79 >> 16;
            var80 <<= MapConstants.field_1587;
            const var81 = var79 & 65535;
            const var82 = arg0.g1();
            const var83 = ((var82 & 7) * Math.PI) / 4;
            let var84 = (var82 >> 3) & 15;
            if (var84 === 15) {
                var84 = -1;
            }
            const var85 = ((var82 >> 7) & 1) === 1;
            (
                this.field_2814 as typeof this.field_2814 & {
                    field_3000: {
                        method_2497: (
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
            ).field_3000.method_2497(var78, var80, var81, var83, var84, var85, this, 3, var10);
            var8 ^= UpdateMask.field_2939;
        }
        if (var9) {
            return undefined;
        } else {
            arg1!.field_2971 = var8;
            return arg1;
        }
    }

    // 783 obf: bootstrap.bbl._je
    method_1664(): void;
    method_1664(this: PlayerEntity): void {
        const var1 = this.method_2401();
        if (var1 !== null) {
            const var2 = this.method_2393().method_2062();
            if (var2 !== null) {
                const var3 = var2.method_2037();
                let var4 = this.field_2984;
                if (var3 === -1 || var2.method_2040()) {
                    var4 = this.field_2982;
                } else if (var3 === (var1 as typeof var1 & { method_2358: () => unknown }).method_2358() || var3 === (var1 as typeof var1 & { method_2359: () => unknown }).method_2359() || var3 === (var1 as typeof var1 & { method_2360: () => unknown }).method_2360() || var3 === (var1 as typeof var1 & { method_2361: () => unknown }).method_2361()) {
                    var4 = this.field_2985;
                } else if (var3 === (var1 as typeof var1 & { method_2362: () => unknown }).method_2362() || var3 === (var1 as typeof var1 & { method_2363: () => unknown }).method_2363() || var3 === (var1 as typeof var1 & { method_2364: () => unknown }).method_2364() || var3 === (var1 as typeof var1 & { method_2365: () => unknown }).method_2365()) {
                    var4 = this.field_2983;
                }

                if (this.field_1659 === 0 && var4 >= 0) {
                    const var5 = (
                        SoundSystem.method_1624 as ((
                            arg0: number,
                            arg1: number,
                            arg2: number,
                            arg3: number,
                            arg4: number,
                            arg5: PlayerEntity,
                            arg6: number,
                            arg7: { field_1489: number; maxDistance: number },
                            arg8: number[],
                            arg9: number
                        ) => { method_1396: () => number } | undefined) &
                            typeof SoundSystem.method_1624
                    )(
                        SoundType.field_1475,
                        var4,
                        1,
                        this.field_2989,
                        SubBussType.field_1457,
                        this,
                        this.field_2987 + this.field_2988 > 0 ? SoundShape.field_1560 : SoundShape.field_1564,
                        {
                            field_1489: 1,
                            maxDistance: this.field_2987 + this.field_2988
                        },
                        (this.method_1337() as { method_1432: () => number[] }).method_1432(),
                        this.method_1628()
                    );
                    if (var5 !== undefined) {
                        (var5 as typeof var5 & { start: () => void }).start();
                        (this.method_1668 as ((arg0: unknown) => void) & typeof this.method_1668)(var5);
                    }
                }
            }
        }
        this.method_1666();
    }

    // 783 obf: bootstrap.bbl._npj
    method_2397(): number;
    method_2397(this: PlayerEntity): number {
        if (this.field_2994) {
            return (PathingEntity as typeof PathingEntity & { field_2838: number }).field_2838;
        }
        const var1 = this.field_2814.method_1744();
        if (var1 !== undefined && var1.method_1748() === this) {
            return 0x7fffffff;
        }
        let var2 = 0;
        if (!this.method_2282()) {
            var2++;
        }
        if (this.method_2286().method_2295()) {
            var2 += 2;
        }
        var2 += (5 - this.method_1862()) << 2;
        if (this.field_2980 || this.field_2979) {
            var2 += 512;
        } else {
            const var3 = (
                this.field_2814.field_1691 as { method_1701: (arg0: unknown) => void } & { method_2499: () => number }
            ).method_2499();
            if (var3 === class_15.field_2969) {
                var2 += 32;
            } else {
                var2 += 128;
            }
            var2 += 256;
        }
        return var2 + 1;
    }

    // 783 obf: bootstrap.bbl._ubj
    method_2426(): boolean {
        if ((this.field_2814 as typeof this.field_2814 & { field_2702: { method_2500: () => number } }).field_2702.method_2500() > field_5583 && (this.field_2814.method_1744() as { method_1748: () => unknown } & { method_2373: () => number }).method_2373() !== this.method_2373() && this.field_2581.method_2055() === null) {
            const var1 = this.field_2581.method_2051();
            if (var1 !== null && var1.method_2040()) {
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
