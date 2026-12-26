import type { SceneManager } from '../../../game/runetek5/scene/SceneManager';
import type { MinimapOverlay } from '../../draw/MinimapOverlay';
import type { MainLogicManager } from '../../logic/MainLogicManager';
import type { MiniMenu } from '../../minimenu/MiniMenu';

import type { Packet } from '../../../bytepacking/Packet';
import type { InterfaceManager } from '../InterfaceManager';
import { MapConstants } from '../../../constants/MapConstants';
import { TargetMask } from '../../../game/runetek5/config/iftype/componentproperties/TargetMask';
import { MiniMap } from '../../../game/runetek5/scene/minimap/MiniMap';
import { CoordFine } from '../../../game/shared/movement/CoordFine';
import { MiniMenuActionType } from '../../minimenu/MiniMenuActionType';
import { ClientLayer } from './ClientLayer';

const ClientComponentMinimapBase: new (
    ...args: ConstructorParameters<typeof ClientLayer>
) => Omit<ClientLayer, 'method_20' | 'method_21' | 'method_22'> = ClientLayer;

// Candidate method: _eaz = drawComponent

// 822 obf: bootstrap.bcb
export class ClientComponentMinimap extends ClientComponentMinimapBase {
    // 822 obf: bootstrap.bcb._xal
    field_3390!: {
        method_2380: (arg0: number, arg1: number) => void;
        method_2378: () => void;
        mainDraw: (
            arg0: unknown,
            arg1: CoordFine,
            arg2: number,
            arg3: number,
            arg4: unknown
        ) => { getWidth: () => number; getHeight: () => number };
        field_2910: number;
    };
    // 822 obf: bootstrap.bcb._xan
    field_3391!: CoordFine;

    // 822 obf: bootstrap.bcb.<init>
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

    // 822 obf: bootstrap.bcb._eaz
    method_20(
        this: ClientComponentMinimap,
        arg0: typeof InterfaceManager,
        arg1: {
            // 822 obf: bootstrap._cnz
            field_3353: typeof MinimapOverlay;
            // 822 obf: bootstrap._bi
            field_236: {
                field_844: {
                    method_1206: (arg0: unknown, arg1: unknown, arg2: number, arg3: number, arg4: number, arg5: boolean) => void;
                    method_601: () => void;
                    method_762: (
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
                method_786: () => void;
                method_787: () => void;
            };
            // 822 obf: bootstrap._ir
            field_1488: unknown;
            // 822 obf: bootstrap._bwx
            field_1612: { getGraphicsDefaults: () => { method_2338: () => unknown } };
            // 822 obf: bootstrap._cla
            sceneManager: typeof SceneManager;
            // 822 obf: bootstrap._coc
            field_1653: typeof MainLogicManager;
        },
        arg2: number,
        arg3: number
    ): void | undefined {
        if (!arg1.field_3353.method_2972()) {
            arg1.field_236.field_844.method_1206(arg2, arg3, this.getCurrentWidth(), this.getCurrentHeight(), 255, false);
            return;
        }
        arg1.field_236.field_844.method_601();
        arg1.field_236.method_786();
        if (this.field_3390 === undefined) {
            (this.field_3390 as
                | {
                      method_2380: (arg0: number, arg1: number) => void;
                      method_2378: () => void;
                      mainDraw: (
                          arg0: unknown,
                          arg1: CoordFine,
                          arg2: number,
                          arg3: number,
                          arg4: unknown
                      ) => { getWidth: () => unknown; getHeight: () => unknown };
                      field_2910: number;
                  }
                | MiniMap) = (MiniMap as ((arg0: unknown) => MiniMap) & typeof MiniMap)({
                field_236: arg1.field_236,
                field_1488: arg1.field_1488,
                field_2894: this.getCurrentWidth(),
                field_2895: this.getCurrentHeight(),
                field_3392: null,
                field_2896: arg1.field_1612.getGraphicsDefaults().method_2338()
            });
            this.field_3391 = CoordFine();
        } else {
            this.field_3390.method_2380(this.getCurrentWidth(), this.getCurrentHeight());
        }
        if (arg0.method_3066()) {
            this.field_3390.method_2378();
        }
        const var1 = arg1.sceneManager.method_1810();
        if (var1 === null || arg1.field_1653.method_3064(this.field_3391) === null) {
            return;
        }
        const var2 = this.field_3390.mainDraw(var1, this.field_3391, -arg1.field_1653.method_2527(), 1, arg1.field_3353.method_2977);
        arg1.field_236.method_787();
        arg1.field_236.field_844.method_762(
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

    // 822 obf: bootstrap.bcb._bv
    method_21(): boolean {
        return true;
    }

    // 822 obf: bootstrap.bcb._hop
    method_22(
        this: ClientComponentMinimap,
        arg0: typeof InterfaceManager,
        arg1: {
            // 822 obf: bootstrap._cnz
            field_3353: typeof MinimapOverlay;
            // 822 obf: bootstrap._cng
            field_3362: typeof MiniMenu;
            // 822 obf: bootstrap._coc
            field_1653: typeof MainLogicManager;

            // 822 obf: bootstrap._cke
            method_1809: () => { method_1608: () => { method_1749: () => number; method_1355: () => unknown } };
        },
        arg2: number,
        arg3: number,
        arg4: boolean,
        arg5: {
            // 822 obf: bootstrap.x
            x: number;
            // 822 obf: bootstrap.y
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
        if (this.field_3390 === undefined) {
            return;
        }
        if (arg1.field_3353.method_2973()) {
            return;
        }
        if (arg4 && !arg1.field_3362.isOpen()) {
            let var1 = arg5.x - arg2;
            let var2 = arg5.y - arg3;
            var1 -= this.getCurrentWidth() / 2;
            var2 -= this.getCurrentHeight() / 2;
            const var3 = -arg1.field_1653.method_2527();
            const var4 = -Math.sin(var3);
            const var5 = Math.cos(var3);
            const var6 = var2 * var4 + var1 * var5;
            const var7 = var2 * var5 - var1 * var4;
            let var8 = 0;
            let var9 = 0;
            const var10 = arg1.method_1809().method_1608();
            if (var10 !== undefined) {
                const var11 = ((var10.method_1749() - 1) * MapConstants.field_1133) / 2;
                const var12 = (var10.method_1355() as { method_1671: () => number[] }).method_1671();
                var8 = Math.floor((var12[0] - var11) / MapConstants.field_1133 + var6 / this.field_3390.field_2910);
                var9 = Math.floor((var12[2] - var11) / MapConstants.field_1133 - var7 / this.field_3390.field_2910);
            }
            if (arg0.method_2996() && (arg0.method_2997() & TargetMask.field_3351) !== 0) {
            } else {
                arg1.field_3362.method_3065(var8, var9, MiniMenuActionType.field_3262);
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
