import type { MinimapOverlay } from '../client/draw/MinimapOverlay';
import type { MainLogicManager } from '../client/logic/MainLogicManager';
import type { MiniMenu } from '../client/minimenu/MiniMenu';
import type { SceneManager } from '../game/runetek5/scene/SceneManager';

import type { Packet } from '../bytepacking/Packet';
import type { InterfaceManager } from '../client/interface/InterfaceManager';
import { ClientLayer } from '../client/interface/components/ClientLayer';
import { MiniMenuActionType } from '../client/minimenu/MiniMenuActionType';
import { MapConstants } from '../constants/MapConstants';
import { TargetMask } from '../game/runetek5/config/iftype/componentproperties/TargetMask';
import { MiniMap } from '../game/runetek5/scene/minimap/MiniMap';
import { CoordFine } from '../game/shared/movement/CoordFine';

const class_4Base: new (
    ...args: ConstructorParameters<typeof ClientLayer>
) => Omit<ClientLayer, 'method_274' | 'method_275' | 'method_276'> = ClientLayer;

// 783 obf: bootstrap.bbb
export class class_4 extends class_4Base {
    // 783 obf: bootstrap.bbb._vuy
    field_3739!: {
        method_3387: (arg0: number, arg1: number) => void;
        method_3385: () => void;
        mainDraw: (
            arg0: unknown,
            arg1: CoordFine,
            arg2: number,
            arg3: number,
            arg4: unknown
        ) => { getWidth: () => number; getHeight: () => number };
        field_3662: number;
    };
    // 783 obf: bootstrap.bbb._vvb
    field_3740!: CoordFine;

    // 783 obf: bootstrap.bbb.<init>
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

    // 783 obf: bootstrap.bbb._dwm
    method_274(
        this: class_4,
        arg0: typeof InterfaceManager,
        arg1: {
            // 783 obf: bootstrap._cmr
            field_3051: typeof MinimapOverlay;
            // 783 obf: bootstrap._bh
            field_159: {
                field_215: {
                    method_35: (arg0: unknown, arg1: unknown, arg2: number, arg3: number, arg4: number, arg5: boolean) => void;
                    method_1120: () => void;
                    method_771: (
                        arg0: unknown,
                        arg1: unknown,
                        arg2: number,
                        arg3: number,
                        arg4: number,
                        arg5: number,
                        arg6: number,
                        arg7: number,
                        arg8: number,
                        arg9: { getWidth: () => unknown; getHeight: () => unknown },
                        arg10: boolean
                    ) => void;
                };
                method_1147: () => void;
                method_1148: () => void;
            };
            // 783 obf: bootstrap._ie
            field_2052: unknown;
            // 783 obf: bootstrap._cjz
            sceneManager: typeof SceneManager;
            // 783 obf: bootstrap._cmu
            field_1691: typeof MainLogicManager;
        },
        arg2: number,
        arg3: number
    ): void | undefined {
        if (!arg1.field_3051.method_3441()) {
            arg1.field_159.field_215.method_35(arg2, arg3, this.getCurrentWidth(), this.getCurrentHeight(), 255, false);
            return;
        }
        arg1.field_159.field_215.method_1120();
        arg1.field_159.method_1147();
        if (this.field_3739 === undefined) {
            (this.field_3739 as
                | {
                      method_3387: (arg0: number, arg1: number) => void;
                      method_3385: () => void;
                      mainDraw: (
                          arg0: unknown,
                          arg1: CoordFine,
                          arg2: number,
                          arg3: number,
                          arg4: unknown
                      ) => { getWidth: () => unknown; getHeight: () => unknown };
                      field_3662: number;
                  }
                | MiniMap) = (MiniMap as ((arg0: unknown) => MiniMap) & typeof MiniMap)({
                field_159: arg1.field_159,
                field_2052: arg1.field_2052,
                field_3652: this.getCurrentWidth(),
                field_3653: this.getCurrentHeight(),
                field_3741: null
            });
            this.field_3740 = CoordFine();
        } else {
            this.field_3739.method_3387(this.getCurrentWidth(), this.getCurrentHeight());
        }
        if (arg0.method_3564()) {
            this.field_3739.method_3385();
        }
        const var1 = arg1.sceneManager.method_1745();
        if (var1 === null || arg1.field_1691.method_3558(this.field_3740) === null) {
            return;
        }
        const var2 = this.field_3739.mainDraw(var1, this.field_3740, -arg1.field_1691.method_3525(), 1, arg1.field_3051.method_3445);
        arg1.field_159.method_1148();
        arg1.field_159.field_215.method_771(
            arg2,
            arg3,
            arg2 + var2.getWidth(),
            arg3 + var2.getHeight(),
            0xffffffff,
            0,
            0,
            1,
            1,
            var2,
            false
        );
    }

    // 783 obf: bootstrap.bbb._bu
    method_275(): boolean {
        return true;
    }

    // 783 obf: bootstrap.bbb._hij
    method_276(
        this: class_4,
        arg0: typeof InterfaceManager,
        arg1: {
            // 783 obf: bootstrap._cmr
            field_3051: typeof MinimapOverlay;
            // 783 obf: bootstrap._ckf
            field_2703: typeof MiniMenu;
            // 783 obf: bootstrap._cmu
            field_1691: typeof MainLogicManager;

            // 783 obf: bootstrap._cjd
            method_1744: () => { method_1748: () => { method_1862: () => number; method_1337: () => unknown } };
        },
        arg2: number,
        arg3: number,
        arg4: boolean,
        arg5: {
            // 783 obf: bootstrap.x
            x: number;
            // 783 obf: bootstrap.y
            y: number;
        },
        arg6?: unknown,
        arg7?: unknown,
        arg8?: unknown,
        arg9?: unknown,
        arg10?: unknown,
        arg11?: unknown,
        arg12?: unknown
    ): undefined {
        if (this.field_3739 === undefined) {
            return;
        }
        if (arg1.field_3051.method_3442()) {
            return;
        }
        if (arg4 && !arg1.field_2703.isOpen()) {
            let var1 = arg5.x - arg2;
            let var2 = arg5.y - arg3;
            var1 -= this.getCurrentWidth() / 2;
            var2 -= this.getCurrentHeight() / 2;
            const var3 = -arg1.field_1691.method_3525();
            const var4 = -Math.sin(var3);
            const var5 = Math.cos(var3);
            const var6 = var2 * var4 + var1 * var5;
            const var7 = var2 * var5 - var1 * var4;
            let var8 = 0;
            let var9 = 0;
            const var10 = arg1.method_1744().method_1748();
            if (var10 !== undefined) {
                const var11 = ((var10.method_1862() - 1) * MapConstants.field_1586) / 2;
                const var12 = (var10.method_1337() as { method_1432: () => number[] }).method_1432();
                var8 = Math.floor((var12[0] - var11) / MapConstants.field_1586 + var6 / this.field_3739.field_3662);
                var9 = Math.floor((var12[2] - var11) / MapConstants.field_1586 - var7 / this.field_3739.field_3662);
            }
            if (arg0.method_2601() && (arg0.method_2602() & TargetMask.field_3049) !== 0) {
            } else {
                arg1.field_2703.method_3563(var8, var9, MiniMenuActionType.field_2746);
            }
        }
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_5', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
