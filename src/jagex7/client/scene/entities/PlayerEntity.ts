import type { Model } from '../../../graphics/runetek5/model/Model';
import type { ModelRT7 } from '../../../graphics/runetek7/model/ModelRT7';
import type { GraphNode } from '../../../graphics/runetek7/scenegraph/GraphNode';
import type { class_84 } from '../../../unidentified/class_84';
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
import { class_136 } from '../../../unidentified/class_136';
import { PublicChatMode } from '../../chat/PublicChatMode';
import { HardCodedSprites } from '../../draw/HardCodedSprites';
import { UpdateMask } from '../../network/UpdateMask';
import { PathingEntity } from './PathingEntity';

// 780 obf: bootstrap.tn.c
const field_5917 = false;
// 780 obf: bootstrap.tn.b
const field_5918 = 50;
const PlayerEntityBase: new (
    ...args: ConstructorParameters<typeof PathingEntity>
) => Omit<
    PathingEntity,
    | 'method_1687'
    | 'method_3000'
    | 'method_2999'
    | 'method_3012'
    | 'method_2064'
    | 'method_2038'
    | 'method_2065'
    | 'method_2040'
    | 'method_2066'
    | 'method_2067'
    | 'method_1348'
    | 'method_2990'
    | 'method_1430'
    | 'method_3010'
    | 'method_3039'
> = PathingEntity;
// 780 obf: bootstrap.tn
export class PlayerEntity extends PlayerEntityBase {
    // 780 obf: bootstrap.tn._txq
    field_3548: {
        method_2058: (
            arg0: { method_3222: () => unknown[]; field_3549: unknown; field_3550: unknown },
            arg1: ({ field_2720: number; field_2721: number } | undefined)[],
            arg2: unknown[],
            arg3: number[],
            arg4: boolean,
            arg5: number
        ) => void;
        method_2064: (arg0: unknown) => { method_1058: () => unknown };
        method_2057: (arg0: boolean) => boolean;
        method_2038: () => Model | null;
        method_2065: (arg0: unknown) => ModelRT7 | null | undefined;
        method_2040: () => Model | null;
        method_2066: (arg0: unknown) => void;
        method_2067: () => void;
    } | null;
    // 780 obf: bootstrap.tn._txr
    field_3551: boolean;
    // 780 obf: bootstrap.tn._txs
    field_3552: boolean;
    // 780 obf: bootstrap.tn._txt
    field_3553: boolean;
    // 780 obf: bootstrap.tn._knw
    field_2697: number;
    // 780 obf: bootstrap.tn._txv
    field_3554: number;
    // 780 obf: bootstrap.tn._txx
    field_3555: number;
    // 780 obf: bootstrap.tn._txy
    field_3556: number;
    // 780 obf: bootstrap.tn._tya
    field_3557: number;
    // 780 obf: bootstrap.tn._tyc
    field_3558: boolean;
    // 780 obf: bootstrap.tn._tyd
    field_3559: number;
    // 780 obf: bootstrap.tn._tye
    field_3560: number;
    // 780 obf: bootstrap.tn._tyf
    field_3561: number;
    // 780 obf: bootstrap.tn._tyg
    field_3562: number;
    // 780 obf: bootstrap.tn._tyh
    field_3563: number;
    // 780 obf: bootstrap.tn._tyj
    field_3564: number;
    // 780 obf: bootstrap.tn._tyk
    field_3565: number;
    // 780 obf: bootstrap.tn._tym
    field_3566: boolean;
    // 780 obf: bootstrap.tn._tyo
    field_3567: number;
    // 780 obf: bootstrap.tn._typ
    field_3568: number;
    // 780 obf: bootstrap.tn._tyq
    field_3569: (null | undefined)[];

    // 780 obf: bootstrap.tn.<init>
    constructor(arg0: {
        // 780 obf: bootstrap._fpm
        field_855: number;
        // 780 mapped synthetic member
        node: GraphNode;
        // 780 mapped synthetic member
        parent: unknown;
        // 780 obf: bootstrap._csx
        world: unknown;
        // 780 mapped synthetic member
        level: number;
        // 780 obf: bootstrap._hd
        field_1457: unknown;
        // 780 mapped synthetic member
        slotID: number;
    }) {
        arg0.field_855 = EntityType.field_1440;
        super(arg0);
        this.field_3548 = null;
        this.field_3551 = false;
        this.field_3552 = false;
        this.field_3553 = false;
        this.field_2697 = 0;
        this.field_3554 = -1;
        this.field_3555 = -1;
        this.field_3556 = -1;
        this.field_3557 = -1;
        this.field_3558 = false;
        this.field_3559 = 0;
        this.field_3560 = 0;
        this.field_3561 = 255;
        this.field_3562 = 0;
        this.field_3563 = 0;
        this.field_3564 = -1;
        this.field_3565 = 0;
        this.field_3566 = false;
        this.field_3567 = -1;
        this.field_3568 = -1;
        this.field_3569 = [undefined, undefined];
    }

    // 780 obf: bootstrap.tn._tys
    method_2426(): unknown {
        return this.field_3548;
    }

    // 780 obf: bootstrap.tn._hdh
    method_1687(): number {
        return -this.method_1524() - 1;
    }

    // 780 obf: bootstrap.tn._tyu
    method_3092(): boolean {
        return this.field_3551;
    }

    // 780 obf: bootstrap.tn._tyv
    method_3000(): boolean {
        return this.field_3552;
    }

    // 780 obf: bootstrap.tn._tyw
    method_2999(): boolean {
        return this.field_3553;
    }

    // 780 obf: bootstrap.tn._kqb
    method_2009(): number {
        return this.field_2697;
    }

    // 780 obf: bootstrap.tn._tyy
    method_3214(): number {
        return this.field_3562;
    }

    // 780 obf: bootstrap.tn._tyz
    method_3215(): number {
        return this.field_3563;
    }

    // 780 obf: bootstrap.tn._tza
    method_3216(): number {
        return this.field_3564;
    }

    // 780 obf: bootstrap.tn._tzc
    method_3217(): number {
        return this.field_3565;
    }

    // 780 obf: bootstrap.tn._nnt
    method_2985(): unknown {
        return VarDomainType.field_1440;
    }

    // 780 obf: bootstrap.tn._nnv
    method_3012(): (null | undefined)[] {
        if (this.field_3567 !== -1) {
            const var1: unknown[] = HardCodedSprites.method_2586(
                HardCodedSprites.field_3032.field_3040 as {
                    field_1060: { field_465: unknown; width: unknown; height: unknown }[] | null;
                    field_327: unknown;
                }
            )!;
            if (var1 === null) {
                this.field_3569[0] = null;
            } else {
                this.field_3569[0] = var1[this.field_3567] as null | undefined;
            }
        }
        if (this.field_3568 !== -1) {
            const var2: unknown[] = HardCodedSprites.method_2586(
                HardCodedSprites.field_3032.field_3041 as {
                    field_1060: { field_465: unknown; width: unknown; height: unknown }[] | null;
                    field_327: unknown;
                }
            )!;
            if (var2 === null) {
                this.field_3569[1] = null;
            } else {
                this.field_3569[1] = var2[this.field_3568] as null | undefined;
            }
        }
        return this.field_3569;
    }

    // 780 obf: bootstrap.tn._tze
    method_3048(): boolean {
        return this.field_3566;
    }

    // 780 obf: bootstrap.tn._nov
    method_3077(arg0: string, arg1: number, arg2: number): void {
        this.method_3009(
            new EntityChatLine({
                text: arg0,
                field_3223: arg1,
                field_3303: arg2,
                field_3304:
                    Date.now() +
                    1e3 *
                        (
                            this.field_1457.field_1459.getGraphicsDefaults() as { method_3046: () => unknown } & {
                                method_3223: () => number;
                            }
                        ).method_3223(),
                field_1457: this.field_1457
            })
        );
    }

    // 780 obf: bootstrap.tn._tzg
    method_3047(): boolean {
        const var1 = (this.field_1457 as typeof this.field_1457 & { field_3137: unknown }).field_3137;
        const var2 = (this.field_1457 as typeof this.field_1457 & { field_3136: { method_3150: () => number } }).field_3136.method_3150();
        if (var2 === PublicChatMode.field_3481 || var2 === PublicChatMode.field_3543 || (var2 === PublicChatMode.field_3542 && (var1 as { method_3224: (arg0: unknown) => boolean }).method_3224(this.method_2485()))) {
            return false;
        }
        return true;
    }

    // 780 obf: bootstrap.tn._lpj
    method_2951(): void {
        this.method_3018();
    }

    // 780 obf: bootstrap.tn._tzh
    method_3218(arg0: Packet): boolean;
    method_3218(this: PlayerEntity, arg0: Packet): boolean {
        arg0.setPos(0);
        const var1 = arg0.g1();
        const var2 = var1 & 1;
        const var3 = this.field_3558;
        this.field_3558 = (var1 & 2) !== 0;
        const var4 = (var1 & 4) !== 0;
        const var5 = this.method_2179();
        this.method_3024(((var1 >> 3) & 7) + 1);
        const var6 = (var1 & 64) !== 0;
        const var7 = (var1 & 128) !== 0;
        if (var6) {
            this.method_2993(arg0.method_315(true));
        } else {
            (this.method_2993 as ((arg0: undefined) => void) & typeof this.method_2993)(undefined);
        }
        if (var7) {
            this.method_2994(arg0.method_315(true));
        } else {
            this.method_2994(undefined);
        }
        const var8 = arg0.method_70();
        const var9 = arg0.method_70();
        this.method_3221(var8, var9);
        this.field_3566 = arg0.method_70() === 1;
        if ((this.field_1457 as typeof this.field_1457 & { clientParameters: { field_2006: { value: unknown } } }).clientParameters.field_2006.value === ModeWhere.field_555 && (this.field_1457.method_1523() as { method_1481: () => unknown } & { method_2680: () => number }).method_2680() >= 2) {
            this.field_3566 = false;
        }
        if (!this.method_3219(arg0, var2)) {
            return false;
        }
        this.method_2991(arg0.method_315());
        this.method_2992(this.getDisplayName());
        if (this === this.field_1457.method_1523().method_1481()) {
            (this.field_1457.method_1523() as { method_1481: () => unknown } & { method_2991: (arg0: unknown) => void }).method_2991(
                this.getDisplayName()
            );
        }
        this.method_3220();
        this.field_3562 = arg0.g1();
        if (var4) {
            this.field_3565 = arg0.method_69();
            if (this.field_3565 === 65535) {
                this.field_3565 = -1;
            }
            this.field_3563 = this.field_3562;
            this.field_3564 = -1;
        } else {
            this.field_3565 = 0;
            this.field_3563 = arg0.g1();
            this.field_3564 = arg0.g1();
            if (this.field_3564 === 255) {
                this.field_3564 = -1;
            }
        }
        this.field_3559 = arg0.g1();
        if (this.field_3559 != 0) {
            this.field_3554 = arg0.method_69();
            this.field_3555 = arg0.method_69();
            this.field_3556 = arg0.method_69();
            this.field_3557 = arg0.method_69();
            this.field_3561 = arg0.g1();
        }
        return true;
    }

    // 780 obf: bootstrap.tn._tzi
    method_3219(arg0: Packet, arg1: number): boolean {
        let var1 = -1;
        this.field_2697 = 0;
        const var2 = (
            this.field_1457.field_1459 as { method_1480: () => number; getGraphicsDefaults: () => { method_3046: () => unknown } } & {
                method_3225: () => class_84;
            }
        ).method_3225();
        const var3 = var2.method_3222();
        const var4 = new Array<{ field_2720: number } | { field_2721: number } | undefined>((var3 as { length: number }).length);
        const var5 = new Array<ObjTypeCustomisation | undefined>((var3 as { length: number }).length);
        const var6 = new Array<ObjType | undefined>((var3 as { length: number }).length);
        for (let var7 = 0; var7 < (var3 as { length: number }).length; var7++) {
            if ((var3 as unknown[])[var7] !== var2.field_3549) {
                const var8 = arg0.g1();
                if (var8 === 0) {
                    var4[var7] = undefined;
                    continue;
                }
                const var9 = arg0.g1();
                let var10 = (var8 << 8) + var9;
                if (var7 === 0 && var10 === 65535) {
                    var1 = arg0.gSmart2or4null();
                    this.field_2697 = arg0.g1();
                    break;
                }
                if (var10 >= 16384) {
                    var10 = var10 - 16384;
                    var4[var7] = { field_2720: var10 };
                    const var11 = this.field_1457.field_1427.method_1446(Js5ConfigGroup_.field_337.field_327, var10);
                    if (var11 === null) {
                        return false;
                    }
                    var6[var7] = var11;
                    const var12 = var11.method_2009();
                    if (var12 !== 0) {
                        this.field_2697 = var12;
                    }
                    continue;
                }
                var4[var7] = {
                    field_2721: var10 - 256
                };
            }
        }
        if (var1 === -1) {
            const var13 = arg0.method_69();
            let var14 = 0;
            for (let var15 = 0; var15 < (var3 as { length: number }).length; var15++) {
                if ((var3 as unknown[])[var15] !== var2.field_3550) {
                    continue;
                }
                if ((var13 & (1 << var14)) !== 0) {
                    var5[var15] = new ObjTypeCustomisation({
                        field_3541: var6[var15],
                        field_3570: var4[var15],
                        packet: arg0
                    });
                }
                var14++;
            }
        }
        const var16 = new Array<number>(10);
        const var17 = (
            this.field_1457.field_1459.getGraphicsDefaults() as { method_3046: () => unknown } & { method_2055: () => unknown }
        ).method_2055();
        for (let var18 = 0; var18 < 10; var18++) {
            let var19 = arg0.g1();
            if ((var17 as { length: number }).length < 1 || var19 < 0 || var19 >= (var17 as { length: number }[][])[var18][0].length) {
                var19 = 0;
            }
            var16[var18] = var19;
        }
        this.method_3013(arg0.method_69());
        if (this.field_3548 === null) {
            (this.field_3548 as typeof this.field_3548 | PlayerModel) = (
                PlayerModel as ((arg0: {
                    js5ResourceProvider: unknown;
                    field_1427: { method_1446: (arg0: number, arg1: number) => unknown };
                    field_1458: unknown;
                    field_2727: { method_3046: () => unknown };
                }) => PlayerModel) &
                    typeof PlayerModel
            )({
                js5ResourceProvider: (this.field_1457 as typeof this.field_1457 & { js5ResourceProvider: unknown }).js5ResourceProvider,
                field_1427: this.field_1457.field_1427,
                field_1458: this.field_1457.field_1458,
                field_2727: this.field_1457.field_1459.getGraphicsDefaults()
            });
        }
        (
            this.field_3548!.method_2058 as (
                arg0: typeof var2,
                arg1: typeof var4,
                arg2: typeof var5,
                arg3: typeof var16,
                arg4: boolean,
                arg5: number
            ) => void
        )(var2, var4, var5, var16, arg1 === 1, var1);
        if (var1 !== -1) {
            const var20 = this.field_1457.field_1427.method_1446(Js5ConfigGroup_.field_336.field_327, var1);
            if (var20 === null) {
                return false;
            }
            this.method_3024((var20 as typeof var20 & { method_2179: () => number }).method_2179());
        }
        const var21 = (this.method_2179() * MapConstants.field_937) / 2;
        const var22 = (this.method_2179() * MapConstants.field_937) / 2;
        this.method_1406(AABB(new Float32Array([-var21, 0, -var22]), new Float32Array([var21, MapConstants.field_950, var22])));
        this.method_2951();
        return true;
    }

    // 780 obf: bootstrap.tn._tzl
    method_3220(): void {
        this.field_3551 = (
            this.field_1457 as typeof this.field_1457 & { field_3137: { method_3224: (arg0: unknown) => boolean } }
        ).field_3137.method_3224(this.method_2485());
    }

    // 780 obf: bootstrap.tn._tzo
    method_3221(arg0: number, arg1: number): void {
        if (arg0 === -1) {
            this.field_3569[0] = undefined;
        }
        this.field_3567 = arg0;
        if (arg1 === -1) {
            this.field_3569[1] = undefined;
        }
        this.field_3568 = arg1;
    }

    // 780 obf: bootstrap.tn._nos
    method_2064(): { method_1058: () => unknown } | null {
        if (this.field_3548 === null) {
            return null;
        }
        const var1 = this.field_3548.method_2064(this.field_1457.field_266);
        if (this.field_3548.method_2057(true) && var1 !== null && var1.method_1058() !== null) {
            this.method_1406(AABB(var1.method_1058() as Float32Array<ArrayBufferLike>));
        }
        return var1;
    }

    // 780 obf: bootstrap.tn._jxo
    method_2038(): Model | null {
        if (this.field_3548 === null) {
            return null;
        }
        return this.field_3548.method_2038();
    }

    // 780 obf: bootstrap.tn._nou
    method_2065(): ModelRT7 | null | undefined {
        if (this.field_3548 === null) {
            return null;
        }
        return this.field_3548.method_2065(this.field_1457.field_266);
    }

    // 780 obf: bootstrap.tn._jxr
    method_2040(): Model | null {
        if (this.field_3548 === null) {
            return null;
        }
        return this.field_3548.method_2040();
    }

    // 780 obf: bootstrap.tn._pcw
    method_2066(arg0: unknown): void {
        this.field_3548!.method_2066(arg0);
    }

    // 780 obf: bootstrap.tn._pcx
    method_2067(): void {
        this.field_3548!.method_2067();
    }

    // 780 obf: bootstrap.tn._il
    method_1348(arg0: unknown, arg1: Float32Array, arg2: unknown, arg3: unknown, arg4: number): undefined;
    method_1348(this: PlayerEntity, arg0: unknown, arg1: Float32Array, arg2: unknown, arg3: unknown, arg4: number): undefined {
        this.method_3023(arg0, arg1, arg2, arg3, arg4);
        if (!this.method_1418()) {
            return;
        }
        if (ReflectionManager.method_949()) {
            if (!this.field_3347) {
                this.field_3347 = (this.method_1398() as { method_3082: (arg0: PlayerEntity) => boolean }).method_3082(this);
            }
            if (!this.method_1420()) {
                this.method_1419(false);
                return;
            }
        }
    }

    // 780 obf: bootstrap.tn._noy
    method_3078(arg0: Packet): number {
        let var1 = arg0.g1();
        if ((var1 & UpdateMask.field_3362) !== 0) {
            var1 += arg0.g1() << 8;
        }
        if ((var1 & UpdateMask.field_3370) !== 0) {
            var1 += arg0.g1() << 16;
        }
        return var1;
    }

    // 780 obf: bootstrap.tn._npa
    method_2990(
        arg0: Packet,
        arg1?: {
            // 780 obf: bootstrap._tzp
            field_3544: number;
            // 780 obf: bootstrap._hq
            field_1428: AnimationDependencies;
            // 780 obf: bootstrap._tzr
            field_3545: Packet | undefined;
            // 780 obf: bootstrap._tzt
            field_3546: Packet;
            // 780 obf: bootstrap._tzu
            field_3547: Packet;
        }
    ): unknown;
    method_2990(
        this: PlayerEntity,
        arg0: Packet,
        arg1?: {
            // 780 obf: bootstrap._tzp
            field_3544: number;
            // 780 obf: bootstrap._hq
            field_1428: AnimationDependencies;
            // 780 obf: bootstrap._tzr
            field_3545: Packet | undefined;
            // 780 obf: bootstrap._tzt
            field_3546: Packet;
            // 780 obf: bootstrap._tzu
            field_3547: Packet;
        }
    ): unknown {
        let var1: number | undefined = undefined;
        let var2 = undefined;
        let var3: typeof arg0 | Packet;

        let var5: number | string;

        let var6 = undefined;

        const var7 = this.method_1524();

        if (arg1 === undefined) {
            arg1 = {} as
                | {
                      // 780 obf: bootstrap._tzp
                      field_3544: number;
                      // 780 obf: bootstrap._hq
                      field_1428: AnimationDependencies;
                      // 780 obf: bootstrap._tzr
                      field_3545: Packet | undefined;
                      // 780 obf: bootstrap._tzt
                      field_3546: Packet;
                      // 780 obf: bootstrap._tzu
                      field_3547: Packet;
                  }
                | undefined;
            arg1!.field_3544 = this.method_3078(arg0);
            arg1!.field_1428 = new AnimationDependencies();
        }
        let var8 = arg1!.field_3544;
        let var9 = true;
        const var10 = arg1!.field_1428;
        if ((var8 & UpdateMask.field_3363) !== 0) {
            this.field_3553 = arg0.method_332() == 1;
            var8 ^= UpdateMask.field_3363;
        }
        if ((var8 & UpdateMask.field_3355) !== 0) {
            if (arg1!.field_3545 === undefined) {
                const var11 = arg0.method_332();
                arg1!.field_3545 = new Packet(var11);
                arg0.method_318(arg1!.field_3545.getData(), 0, var11);
            }
            if (!this.method_3218(arg1!.field_3545)) {
                arg1!.field_3545.setPos(0);
                var9 = false;
            } else {
                (
                    this.field_1457 as typeof this.field_1457 & { field_1460: { method_3226: (arg0: number, arg1: Packet) => void } }
                ).field_1460.method_3226(var7, arg1!.field_3545);
                arg1!.field_3545 = undefined;
                var8 ^= UpdateMask.field_3355;
            }
        }
        if ((var8 & UpdateMask.field_3356) !== 0) {
            const var12 = new Array<number>(MoveSpeed.field_1507);
            for (let var13 = 0; var13 < MoveSpeed.field_1507; var13++) {
                var12[var13] = arg0.gSmart2or4null();
            }
            const var14 = arg0.method_333();
            this.method_3041(var12, var14, var10);
            var8 ^= UpdateMask.field_3356;
        }
        if ((var8 & UpdateMask.field_3366) !== 0) {
            arg0.method_331();
            arg0.method_331();
            arg0.method_69();
            var8 ^= UpdateMask.field_3366;
        }
        if ((var8 & UpdateMask.field_3368) !== 0) {
            const var15 = arg0.method_334();
            const var16 = arg0.method_336();
            const var17 = arg0.method_70();
            const var18 = arg0.method_332();
            const var19 = arg0.method_340();
            const var20 = arg0.method_341();
            var8 ^= UpdateMask.field_3368;
        }
        if ((var8 & UpdateMask.field_3374) !== 0) {
            let var21: boolean = true;

            if (arg1!.field_3546 === undefined) {
                var1 = arg0.method_321();
                var2 = arg0.getPos();
                var3 = arg0;
            } else {
                var3 = arg1!.field_3546;
            }
            const var22: Record<string, unknown> = {};
            const var23: {
                // 780 obf: bootstrap.call
                call: (arg0: Packet, arg1: unknown, arg2: number, arg3: number | undefined) => void;
            } = var3.method_318;
            const var24 = var3.g1.call(var3);
            for (let var25 = 0; var25 < var24; var25++) {
                const var4: {
                    // 780 obf: bootstrap.decode
                    decode: (arg0: Packet) => unknown;
                } = BaseVarType.getByID(var3.g1())!;
                var5 = var3.method_69.call(var3);
                const var26: {
                    // 780 obf: bootstrap._irf
                    method_2192: () => { field_2543: unknown };
                } = (
                    this.field_1457.field_1427 as { method_1446: (arg0: number, arg1: number) => unknown } & {
                        method_1975: (
                            arg0: unknown,
                            arg1: number
                        ) => {
                            // 780 obf: bootstrap._irf
                            method_2192: () => { field_2543: unknown };
                        };
                    }
                ).method_1975(VarDomainType.field_1440, var5);
                if (var26 === null) {
                    if (arg1!.field_3547 === undefined) {
                        arg1!.field_3546 = new Packet(var1);
                        var3.setPos(var2 as number);
                        var23.call(var3, arg1!.field_3546.getData(), 0, var1);
                    }
                    arg1!.field_3546.setPos(0);
                    var21 = false;
                    var9 = false;
                    break;
                }
                if (var26 === undefined || var26.method_2192().field_2543 !== var4) {
                    throw new Error('1434 ');
                } else {
                    var6 = var4.decode(var3);
                }
                var22[var5] = var6;
            }
            if (var21) {
                const var27 = this.method_2996() as {
                    // 780 obf: bootstrap._mbo
                    method_2934: (arg0: number, arg1: undefined) => void;

                    // 780 obf: bootstrap.clear
                    clear: () => void;
                };
                for (var5 in var22) {
                    (
                        var27.method_2934 as ((arg0: string, arg1: undefined) => void) & typeof var27.method_2934 as ((
                            arg0: string,
                            arg1: unknown
                        ) => void) &
                            (((arg0: string, arg1: undefined) => void) & typeof var27.method_2934)
                    )(var5, var22[var5]);
                }
                var8 ^= UpdateMask.field_3374;
            }
        }
        if ((var8 & UpdateMask.field_3376) !== 0) {
            const var28: string = arg0.method_315();
            const var29 = arg0.g1();
            if ((var29 & 1) !== 0) {
                (
                    this.field_1457 as typeof this.field_1457 & {
                        field_3136: {
                            method_3149: (
                                arg0: number,
                                arg1: number,
                                arg2: string | undefined,
                                arg3: unknown,
                                arg4: unknown,
                                arg5: unknown
                            ) => void;
                        };
                    }
                ).field_3136.method_3149(
                    ChatType.field_3481,
                    var29,
                    this.method_2995(true),
                    this.method_2485(),
                    this.getDisplayName(),
                    var28
                );
            }
            this.method_3077(var28, 0, 0);
            var8 ^= UpdateMask.field_3376;
        }
        if ((var8 & UpdateMask.field_3361) !== 0) {
            this.method_3005(
                arg0.method_334(),
                arg0.method_70(),
                arg0.method_336(),
                arg0.method_336(),
                arg0.method_69(),
                arg0.method_340(),
                AngleConversion.method_1821(arg0.method_340())
            );
            var8 ^= UpdateMask.field_3361;
        }
        if ((var8 & UpdateMask.field_3358) !== 0) {
            const var30 = arg0.method_333();
            if (var30 > 0) {
                for (let var31 = 0; var31 < var30; var31++) {
                    let var32: number = -1;
                    let var33 = -1;
                    let var34 = -1;
                    let var35 = arg0.method_306();
                    if (var35 === 32767) {
                        var35 = arg0.method_306();
                        var33 = arg0.method_306();
                        var32 = arg0.method_306();
                        var34 = arg0.method_306();
                    } else if (var35 !== 32766) {
                        var33 = arg0.method_306();
                    } else {
                        var35 = -1;
                        var33 = arg0.method_332();
                    }

                    const var36 = arg0.method_306();
                    this.method_3006().method_2979(var35, var33, var32, var34, this.field_1457.field_1459.method_1480(), var36);
                }
            }
            const var37 = arg0.g1();
            if (var37 > 0) {
                for (let var38 = 0; var38 < var37; var38++) {
                    const var39 = arg0.method_306();
                    const var40 = arg0.method_306();
                    if (var40 !== 32767) {
                        const var41 = arg0.method_306();
                        const var42 = arg0.method_331();
                        const var43 = var40 > 0 ? arg0.method_332() : var42;
                        this.method_3006().method_2984({
                            id: var39,
                            field_3305: var41 + this.field_1457.field_1459.method_1480(),
                            field_3306: var42,
                            field_3307: var43,
                            duration: var40
                        });
                    } else {
                        this.method_3006().method_2983(var39);
                    }
                }
            }
            var8 ^= UpdateMask.field_3358;
        }
        if ((var8 & UpdateMask.field_3360) !== 0) {
            let var44 = arg0.method_340();
            if (var44 === 65535) {
                var44 = -1;
            }
            const var45 = arg0.method_361();
            let var46 = var45 >> 16;
            var46 <<= MapConstants.field_938;
            const var47 = var45 & 65535;
            const var48 = arg0.g1();
            const var49 = var48 & 7;
            let var50 = (var48 >> 3) & 15;
            if (var50 === 15) {
                var50 = -1;
            }
            const var51 = ((var48 >> 7) & 1) === 1;
            (
                this.field_1457 as typeof this.field_1457 & {
                    field_1694: {
                        method_3083: (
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
            ).field_1694.method_3083(var44, var46, var47, var49, var50, var51, this, 0, var10);
            var8 ^= UpdateMask.field_3360;
        }
        if ((var8 & UpdateMask.field_3372) !== 0) {
            this.field_3552 = arg0.method_331() == 1;
            var8 ^= UpdateMask.field_3372;
        }
        if ((var8 & UpdateMask.field_3371) !== 0) {
            arg0.method_332();
            arg0.method_69();
            arg0.method_342();
            arg0.method_340();
            var8 ^= UpdateMask.field_3371;
        }
        if ((var8 & UpdateMask.field_3367) !== 0) {
            let var52 = arg0.method_342();
            if (var52 === 65535) {
                var52 = -1;
            }
            const var53 = arg0.method_362();
            let var54 = var53 >> 16;
            var54 <<= MapConstants.field_938;
            const var55 = var53 & 65535;
            const var56 = arg0.method_332();
            const var57 = var56 & 7;
            let var58 = (var56 >> 3) & 15;
            if (var58 === 15) {
                var58 = -1;
            }
            const var59 = ((var56 >> 7) & 1) === 1;
            (
                this.field_1457 as typeof this.field_1457 & {
                    field_1694: {
                        method_3083: (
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
            ).field_1694.method_3083(var52, var54, var55, var57, var58, var59, this, 1, var10);
            var8 ^= UpdateMask.field_3367;
        }
        if ((var8 & UpdateMask.field_3375) !== 0) {
            let var60: boolean = true;

            if (arg1!.field_3547 === undefined) {
                var1 = arg0.method_321();
                var2 = arg0.getPos();
                var3 = arg0;
            } else {
                var3 = arg1!.field_3547;
            }
            const var61: Record<string, unknown> = {};
            const var62: {
                // 780 obf: bootstrap.call
                call: (arg0: Packet, arg1: unknown, arg2: number, arg3: number | undefined) => void;
            } = var3.method_318;
            const var63 = var3.g1.call(var3);
            for (let var64 = 0; var64 < var63; var64++) {
                const var4: {
                    // 780 obf: bootstrap.decode
                    decode: (arg0: Packet) => unknown;
                } = BaseVarType.getByID(var3.method_333())!;
                var5 = var3.method_69.call(var3);
                const var65: {
                    // 780 obf: bootstrap._irf
                    method_2192: () => { field_2543: unknown };
                } = (
                    this.field_1457.field_1427 as { method_1446: (arg0: number, arg1: number) => unknown } & {
                        method_1975: (
                            arg0: unknown,
                            arg1: number
                        ) => {
                            // 780 obf: bootstrap._irf
                            method_2192: () => { field_2543: unknown };
                        };
                    }
                ).method_1975(VarDomainType.field_1440, var5);
                if (var65 === null) {
                    if (arg1!.field_3547 === undefined) {
                        arg1!.field_3547 = new Packet(var1);
                        var3.setPos(var2 as number);
                        var62.call(var3, arg1!.field_3547.getData(), 0, var1);
                    }
                    arg1!.field_3547.setPos(0);
                    var60 = false;
                    var9 = false;
                    break;
                }
                if (var65 === undefined || var65.method_2192().field_2543 !== var4) {
                    throw new Error('1435 ');
                } else {
                    var6 = var4.decode(var3);
                }
                var61[var5] = var6;
            }
            if (var60) {
                const var66 = this.method_2996() as {
                    // 780 obf: bootstrap._mbo
                    method_2934: (arg0: number, arg1: undefined) => void;

                    // 780 obf: bootstrap.clear
                    clear: () => void;
                };
                var66.clear();
                for (var5 in var61) {
                    (
                        var66.method_2934 as ((arg0: string, arg1: undefined) => void) & typeof var66.method_2934 as ((
                            arg0: string,
                            arg1: unknown
                        ) => void) &
                            (((arg0: string, arg1: undefined) => void) & typeof var66.method_2934)
                    )(var5, var61[var5]);
                }
                var8 ^= UpdateMask.field_3375;
            }
        }
        if ((var8 & UpdateMask.field_3357) !== 0) {
            const var67 = arg0.method_69();
            if (var67 === 65535) {
                this.method_1834(undefined);
            } else if (var67 < 32768) {
                this.method_1835(var67);
            } else {
                this.method_1834(var67 - 32768);
            }

            var8 ^= UpdateMask.field_3357;
        }
        if ((var8 & UpdateMask.field_3359) !== 0) {
            const var68 = AngleConversion.method_1821(arg0.method_69());
            this.method_1838(var68);
            var8 ^= UpdateMask.field_3359;
        }
        if ((var8 & UpdateMask.field_3365) !== 0) {
            const var69: string = arg0.method_315();
            if (this === this.field_1457.method_1523().method_1481()) {
                (
                    this.field_1457 as typeof this.field_1457 & {
                        field_3136: {
                            method_3149: (
                                arg0: number,
                                arg1: number,
                                arg2: string | undefined,
                                arg3: unknown,
                                arg4: unknown,
                                arg5: unknown
                            ) => void;
                        };
                    }
                ).field_3136.method_3149(ChatType.field_3481, 0, this.method_2995(true), this.method_2485(), this.getDisplayName(), var69);
            }
            this.method_3077(var69, 0, 0);
            var8 ^= UpdateMask.field_3365;
        }
        if ((var8 & UpdateMask.field_3373) !== 0) {
            let var70 = arg0.method_341();
            if (var70 === 65535) {
                var70 = -1;
            }
            const var71 = arg0.method_363();
            let var72 = var71 >> 16;
            var72 <<= MapConstants.field_938;
            const var73 = var71 & 65535;
            const var74 = arg0.method_331();
            const var75 = var74 & 7;
            let var76 = (var74 >> 3) & 15;
            if (var76 === 15) {
                var76 = -1;
            }
            const var77 = ((var74 >> 7) & 1) === 1;
            (
                this.field_1457 as typeof this.field_1457 & {
                    field_1694: {
                        method_3083: (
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
            ).field_1694.method_3083(var70, var72, var73, var75, var76, var77, this, 3, var10);
            var8 ^= UpdateMask.field_3373;
        }
        if ((var8 & UpdateMask.field_3369) !== 0) {
            let var78 = arg0.method_69();
            if (var78 === 65535) {
                var78 = -1;
            }
            const var79 = arg0.method_363();
            let var80 = var79 >> 16;
            var80 <<= MapConstants.field_938;
            const var81 = var79 & 65535;
            const var82 = arg0.method_331();
            const var83 = var82 & 7;
            let var84 = (var82 >> 3) & 15;
            if (var84 === 15) {
                var84 = -1;
            }
            const var85 = ((var82 >> 7) & 1) === 1;
            (
                this.field_1457 as typeof this.field_1457 & {
                    field_1694: {
                        method_3083: (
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
            ).field_1694.method_3083(var78, var80, var81, var83, var84, var85, this, 2, var10);
            var8 ^= UpdateMask.field_3369;
        }
        if (var9) {
            return undefined;
        } else {
            arg1!.field_3544 = var8;
            return arg1;
        }
    }

    // 780 obf: bootstrap.tn._jb
    method_1430(): void;
    method_1430(this: PlayerEntity): void {
        const var1 = this.method_3015();
        if (var1 !== null) {
            const var2 = this.method_3007().method_2946();
            if (var2 !== null) {
                const var3 = var2.method_1464();
                let var4 = this.field_3556;
                if (var3 === -1 || var2.method_1467()) {
                    var4 = this.field_3554;
                } else if (var3 === (var1 as typeof var1 & { method_2207: () => unknown }).method_2207() || var3 === (var1 as typeof var1 & { method_2208: () => unknown }).method_2208() || var3 === (var1 as typeof var1 & { method_2209: () => unknown }).method_2209() || var3 === (var1 as typeof var1 & { method_2210: () => unknown }).method_2210()) {
                    var4 = this.field_3557;
                } else if (var3 === (var1 as typeof var1 & { method_2213: () => unknown }).method_2213() || var3 === (var1 as typeof var1 & { method_2214: () => unknown }).method_2214() || var3 === (var1 as typeof var1 & { method_2215: () => unknown }).method_2215() || var3 === (var1 as typeof var1 & { method_2216: () => unknown }).method_2216()) {
                    var4 = this.field_3555;
                }

                if (this.field_1393 === 0 && var4 >= 0) {
                    const var5 = (
                        SoundSystem.method_1389 as ((
                            arg0: number,
                            arg1: number,
                            arg2: number,
                            arg3: number,
                            arg4: number,
                            arg5: PlayerEntity,
                            arg6: number,
                            arg7: { field_1368: number; maxDistance: number },
                            arg8: number[],
                            arg9: number
                        ) => { method_1183: () => number } | undefined) &
                            typeof SoundSystem.method_1389
                    )(
                        SoundType.field_1171,
                        var4,
                        1,
                        this.field_3561,
                        SubBussType.field_1271,
                        this,
                        this.field_3559 + this.field_3560 > 0 ? SoundShape.field_1369 : SoundShape.field_1373,
                        {
                            field_1368: 1,
                            maxDistance: this.field_3559 + this.field_3560
                        },
                        (this.method_1100() as { method_1435: () => number[] }).method_1435(),
                        this.method_1394()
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

    // 780 obf: bootstrap.tn._npq
    method_3010(): number;
    method_3010(this: PlayerEntity): number {
        if (this.field_3566) {
            return (PathingEntity as typeof PathingEntity & { field_3096: number }).field_3096;
        }
        const var1 = this.field_1457.method_1523();
        if (var1 !== undefined && var1.method_1481() === this) {
            return 0x7fffffff;
        }
        let var2 = 0;
        if (!this.method_3011()) {
            var2++;
        }
        if (this.method_3006().method_2978()) {
            var2 += 2;
        }
        var2 += (5 - this.method_2179()) << 2;
        if (this.field_3553 || this.field_3552) {
            var2 += 512;
        } else {
            const var3 = (
                this.field_1457.field_1689 as { method_2647: (arg0: unknown) => void } & { method_2650: () => number }
            ).method_2650();
            if (var3 === class_136.field_3059) {
                var2 += 32;
            } else {
                var2 += 128;
            }
            var2 += 256;
        }
        return var2 + 1;
    }

    // 780 obf: bootstrap.tn._tzw
    method_3039(): boolean {
        if ((this.field_1457 as typeof this.field_1457 & { field_1460: { method_3227: () => number } }).field_1460.method_3227() > field_5918 && (this.field_1457.method_1523() as { method_1481: () => unknown } & { method_1524: () => number }).method_1524() !== this.method_1524() && this.field_3340.method_2939() === null) {
            const var1 = this.field_3340.method_1981();
            if (var1 !== null && var1.method_1467()) {
                return false;
            }
        }
        return true;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_10', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
