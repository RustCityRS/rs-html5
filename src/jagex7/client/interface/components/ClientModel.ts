import type { GameStateManager } from '../../GameStateManager';
import type { PlayerList } from '../../scene/PlayerList';
import type { Packet } from '../../../bytepacking/Packet';
import { MapConstants } from '../../../constants/MapConstants';
import { StringTools } from '../../../core/stringtools/StringTools';
import { ComponentModelType } from '../../../game/runetek5/config/iftype/ComponentModelType';
import { IfModel } from '../../../game/runetek5/config/iftype/components/IfModel';
import { mat3_ } from '../../../glMatrix/mat3';
import { mat4 } from '../../../glMatrix/mat4';
import { vec3 } from '../../../glMatrix/vec3';
import { EffectState } from '../../../graphics/runetek7/effects/EffectState';
import { ViewCamera } from '../../../graphics/view/ViewCamera';
import { ViewTransforms } from '../../../graphics/view/ViewTransforms';
import { AngleConversion } from '../../../math/conversion/AngleConversion';
import { AABB } from '../../../math/primitives/AABB';

// 858 obf: bootstrap.bji.h
const field_4354 = new ViewTransforms(mat4.create(), mat4.create(), vec3.create(), vec3.create());
// 858 obf: bootstrap.bji.e
const field_4355 = vec3.create();
// 858 obf: bootstrap.bji.a
const field_4356 = new ViewCamera();
// 858 obf: bootstrap.bji.c
const field_4357 = mat3_.identity();
// 858 obf: bootstrap.bji.i
const field_4358 = mat4.create();
// 858 obf: bootstrap.bji.g
const field_4359 = mat4.identity();
// 858 obf: bootstrap.bji.b
let field_4360: EffectState | undefined = undefined;
// 858 obf: bootstrap.bji
export class ClientModel extends IfModel {
    // 858 obf: bootstrap.bji.<init>
    constructor(
        arg0: unknown,
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: number,
        arg5: unknown,
        arg6: number,
        arg7: Packet,
        arg8: unknown,
        arg9: unknown,
        arg10: number
    ) {
        super(arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9, arg10);
    }

    // 858 obf: bootstrap.bji._dye
    method_1813(
        arg0: {
            // 858 obf: bootstrap._bg
            field_33: unknown;
            // 858 obf: bootstrap._bi
            js5ResourceProvider: unknown;
        },
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: number[],
        arg5: unknown,
        arg6?: unknown
    ): void {
        {
            if (field_4360 === undefined) {
                field_4360 = (
                    EffectState as ((arg0: {
                        // 858 obf: bootstrap._bg
                        field_33: unknown;
                        // 858 obf: bootstrap._bi
                        js5ResourceProvider: unknown;
                    }) => EffectState) &
                        typeof EffectState
                )({
                    field_33: arg0.field_33,
                    js5ResourceProvider: arg0.js5ResourceProvider
                });
                (field_4360.method_437 as ((arg0: number[], arg1: number) => void) & typeof field_4360.method_437)([0, 0, 0, 0], 0);
            }
            (field_4360.method_438 as ((arg0: number[], arg1: number) => void) & typeof field_4360.method_438)(
                [arg1 * arg4[0], arg1 * arg4[1], arg1 * arg4[2]],
                0
            );
            (field_4360.method_439 as ((arg0: number[], arg1: number) => void) & typeof field_4360.method_439)(
                [arg2 * arg4[0], arg2 * arg4[1], arg2 * arg4[2]],
                0
            );
            (field_4360.method_440 as ((arg0: number[], arg1: number) => void) & typeof field_4360.method_440)(
                [arg3 * arg4[0], arg3 * arg4[1], arg3 * arg4[2]],
                0
            );
            (field_4360.method_441 as ((arg0: typeof arg5, arg1: number) => void) & typeof field_4360.method_441)(arg5, 0);
        }
    }

    // 858 obf: bootstrap.bji._dyg
    method_1814(): void {
        field_4360 = undefined;
    }

    // 858 obf: bootstrap.bji._dyi
    override drawComponent(
        this: ClientModel,
        arg0: {
            // 858 obf: bootstrap._ovq
            method_2419: (arg0: number, arg1: number, arg2: EffectState | undefined) => void;

            // 858 obf: bootstrap._ovr
            method_2420: () => { width: number; height: number; field_317: number; field_316: unknown; texture: unknown };
        },
        arg1: {
            // 858 obf: bootstrap._bg
            field_33: {
                clipRectRight: number;
                cliprectLeft: number;
                clipRectBottom: number;
                clipRectTop: number;
                field_930: {
                    method_486: () => void;
                    method_880: (
                        arg0: number,
                        arg1: number,
                        arg2: number,
                        arg3: number,
                        arg4: number,
                        arg5: number,
                        arg6: number,
                        arg7: unknown,
                        arg8: number,
                        arg9: unknown,
                        arg10: boolean
                    ) => void;
                };
                disableDepth: () => void;
                disableDepthMask: () => void;
                enableDepth: () => void;
            };
            // 858 obf: bootstrap._bi
            js5ResourceProvider: unknown;

            // 858 obf: bootstrap._cll
            getUserDetails: () =>
                { getPlayer: () => { method_1633: () => unknown }; getSlotID: () => number } | { getPlayer: () => unknown };

            // 858 obf: bootstrap._clo
            method_2421: (arg0: number) => unknown;
            // 858 obf: bootstrap._cod
            playerList: typeof PlayerList;
            // 858 obf: bootstrap._cmc
            field_1194: unknown;
            // 858 obf: bootstrap._cml
            inventoryManager: unknown;
            // 858 obf: bootstrap._bxu
            field_1434: typeof GameStateManager;
        },
        arg2: number,
        arg3: number
    ): undefined {
        let var1:
            | {
                  // 858 obf: bootstrap._wma
                  method_1860: () => string;

                  // 858 obf: bootstrap._vmg
                  method_1633: () => unknown;
              }
            | undefined = undefined;

        {
            if (field_4360 === undefined) {
                field_4360 = (EffectState as ((arg0: unknown) => EffectState) & typeof EffectState)({
                    field_33: arg1.field_33,
                    js5ResourceProvider: arg1.js5ResourceProvider
                });
                (field_4360.method_437 as ((arg0: number[], arg1: number) => void) & typeof field_4360.method_437)([0, 0, 0, 0], 0);
                (field_4360.method_438 as ((arg0: number[], arg1: number) => void) & typeof field_4360.method_438)([1, 1, 1], 0);
                (field_4360.method_439 as ((arg0: number[], arg1: number) => void) & typeof field_4360.method_439)([1, 1, 1], 0);
                (field_4360.method_441 as ((arg0: number[], arg1: number) => void) & typeof field_4360.method_441)([-50, 10, -50], 0);
            }
            let var2 = undefined;
            const var3 = arg1.getUserDetails();
            if (var3 !== undefined) {
                const var4 = var3.getPlayer();
                if (var4 !== undefined) {
                    var2 = (var4 as typeof var4 & { method_1633: () => unknown }).method_1633();
                }
            }
            const var5 = this.method_566();
            if (var5 === ComponentModelType.PLAYER_BODY || var5 === ComponentModelType.PLAYER_HEAD || var5 === ComponentModelType.PLAYER_HEAD_IGNORE_WORN) {
                if (this.method_1713() === -1) {
                    var1 = arg1.getUserDetails().getPlayer() as
                        | {
                              // 858 obf: bootstrap._wma
                              method_1860: () => string;

                              // 858 obf: bootstrap._vmg
                              method_1633: () => unknown;
                          }
                        | undefined;
                } else if (this.method_1713() < -1) {
                    var1 = arg1.method_2421(this.method_1713()) as
                        | {
                              // 858 obf: bootstrap._wma
                              method_1860: () => string;

                              // 858 obf: bootstrap._vmg
                              method_1633: () => unknown;
                          }
                        | undefined;
                } else {
                    var1 = arg1.playerList.getPlayer(this.method_1713()) as
                        | {
                              // 858 obf: bootstrap._wma
                              method_1860: () => string;

                              // 858 obf: bootstrap._vmg
                              method_1633: () => unknown;
                          }
                        | undefined;
                    if (var3 === undefined || (this.method_1713() !== (var3 as typeof var3 & { getSlotID: () => number }).getSlotID() && StringTools.hash32(var1!.method_1860()) !== this.method_1715())) {
                        return;
                    }
                }

                if (var1 === undefined || var1 === null) {
                    return;
                }
                var2 = var1.method_1633();
            }
            const var6 = (
                this.method_1600 as ((arg0: unknown, arg1: unknown, arg2: unknown, arg3: typeof var1, arg4: unknown) => unknown) &
                    typeof this.method_1600
            )(arg1.field_33, arg1.field_1194, arg1.inventoryManager, var1, arg1.field_1434.method_1634());
            if (var6 === null || var6 === undefined) {
                return;
            }
            let var7 = 0;
            if (this.method_1550() !== -1) {
                var7 = +(var6 as typeof var6 & { getAABB: () => { getMaxPoint: () => number[] } }).getAABB().getMaxPoint()[1] >> 1;
            }
            let var8 = 512;
            let var9 = 512;
            if (this.method_1722() > 0) {
                var8 = (this.getCurrentWidth() << 9) / this.method_1722();
            }
            if (this.method_1724() > 0) {
                var9 = (this.getCurrentHeight() << 9) / this.method_1724();
            }
            const var10 = arg1.field_33.clipRectRight - arg1.field_33.cliprectLeft;
            const var11 = arg1.field_33.clipRectBottom - arg1.field_33.clipRectTop;
            let var12 = arg2 + Math.floor(this.getCurrentWidth() / 2) - arg1.field_33.cliprectLeft;
            let var13 = arg3 + Math.floor(this.getCurrentHeight() / 2) - arg1.field_33.clipRectTop;
            const var14 = this.method_1720();
            if (!this.method_1739()) {
                var12 += (var14[0] * var8) >> 9;
                var13 += (var14[1] * var9) >> 9;
            }
            let var15 = this.method_1718();
            if (!this.method_1739()) {
                var15 <<= MapConstants.TILE_BITS_SCALE;
            }
            arg1.field_33.field_930.method_486();
            arg1.field_33.disableDepth();
            arg0.method_2419(var10, var11, field_4360);
            if (this.method_1728()) {
                arg1.field_33.disableDepthMask();
            }
            const var16 = this.method_1717();
            if (this.method_1739()) {
                mat4.translate(field_4359, var14, field_4358);
                mat4.rotateX(field_4358, AngleConversion.method_1384(var16[0]));
                mat4.rotateY(field_4358, AngleConversion.method_1384(var16[1]));
                mat4.rotateZ(field_4358, AngleConversion.method_1384(var16[2]));
            } else {
                const var17 = this.method_1744();
                const var18 = var17[1] << MapConstants.TILE_BITS_SCALE;
                field_4355[0] = var17[0] << MapConstants.TILE_BITS_SCALE;
                field_4355[1] = -(var18 + var7);
                field_4355[2] = var18;
                mat4.rotateX(field_4359, -AngleConversion.method_1385(var16[0]), field_4358);
                mat4.translate(field_4358, field_4355);
                mat4.rotateY(field_4358, AngleConversion.method_1385(var16[1]));
                mat4.rotateZ(field_4358, AngleConversion.method_1385(var16[2]));
                field_4358[14] += var15;
            }
            const var19 = AABB((var6 as typeof var6 & { getAABB: () => Float32Array<ArrayBufferLike> }).getAABB());
            var19.transform(field_4358);
            let var20 = (var19 as { getMinPoint: () => Float32Array }).getMinPoint()[2];
            let var21 = (var19 as { getMaxPoint: () => Float32Array }).getMaxPoint()[2];
            var21 += this.method_1718();
            var20 -= this.method_1718();
            if (this.method_1726()) {
                mat4.method_150(var12, var13, var8, var9, var20, var21, var10, var11, var15, field_4354.projectionMatrix);
            } else {
                mat4.method_149(var12, var13, var8, var9, var20, var21, var10, var11, field_4354.projectionMatrix);
            }
            field_4356.getViewMatrix(field_4354.viewMatrix);
            field_4356.method_915(field_4354.field_856);
            field_4354.method_827();
            (
                (var6 as typeof var6 & { method_486: unknown }).method_486 as (
                    arg0: unknown,
                    arg1: typeof field_4354,
                    arg2: typeof field_4358,
                    arg3: typeof field_4357,
                    arg4: unknown,
                    arg5: boolean,
                    arg6: undefined
                ) => boolean | undefined
            )(
                arg1.field_1434.method_1634(),
                field_4354,
                field_4358,
                field_4357,
                this.method_1250(arg1.field_1434.method_1634()),
                false,
                undefined
            );
            this.method_1251(field_4358, field_4354);
            arg1.field_33.enableDepth();
            const var22 = arg0.method_2420();
            arg1.field_33.field_930.method_880(
                arg1.field_33.cliprectLeft,
                arg1.field_33.clipRectTop,
                var22.width,
                var22.height,
                0xffffffff,
                0,
                1 - var22.field_317,
                var22.field_316,
                1,
                var22.texture,
                false
            );
            arg1.field_33.field_930.method_486();
        }
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_9', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
