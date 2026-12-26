import type { MinimapOverlay } from '../client/draw/MinimapOverlay';
import type { MainLogicManager } from '../client/logic/MainLogicManager';
import type { MiniMenu } from '../client/minimenu/MiniMenu';
import type { SceneManager } from '../game/runetek5/scene/SceneManager';

import type { Packet } from '../bytepacking/Packet';
import type { InterfaceManager } from '../client/interface/InterfaceManager';
import { ClientLayer } from '../client/interface/components/ClientLayer';
import { MiniMenuActionType } from '../client/minimenu/MiniMenuActionType';
import { MapConstants } from '../constants/MapConstants';
import { MiniMap } from '../game/runetek5/scene/minimap/MiniMap';
import { CoordFine } from '../game/shared/movement/CoordFine';

const class_3Base: new (
    ...args: ConstructorParameters<typeof ClientLayer>
) => Omit<ClientLayer, 'method_1761' | 'method_1762' | 'method_1763'> = ClientLayer;

// 780 obf: bootstrap.bad
export class class_3 extends class_3Base {
    // 780 obf: bootstrap.bad._vty
    field_3127!: {
        method_2615: (arg0: number, arg1: number) => void;
        method_2613: () => void;
        mainDraw: (
            arg0: unknown,
            arg1: CoordFine,
            arg2: number,
            arg3: number,
            arg4: unknown
        ) => { getWidth: () => number; getHeight: () => number };
        field_3073: number;
    };
    // 780 obf: bootstrap.bad._vuc
    field_3128!: CoordFine;

    // 780 obf: bootstrap.bad.<init>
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

    // 780 obf: bootstrap.bad._dxf
    method_1761(
        this: class_3,
        arg0: typeof InterfaceManager,
        arg1: {
            // 780 obf: bootstrap._cne
            field_3126: typeof MinimapOverlay;
            // 780 obf: bootstrap._bk
            field_266: {
                field_927: {
                    method_1217: (arg0: unknown, arg1: unknown, arg2: number, arg3: number, arg4: number, arg5: boolean) => void;
                    method_768: () => void;
                    method_228: (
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
                method_769: () => void;
                method_770: () => void;
            };
            // 780 obf: bootstrap._ib
            field_1427: unknown;
            // 780 obf: bootstrap._ckk
            sceneManager: typeof SceneManager;
            // 780 obf: bootstrap._cnh
            field_1689: typeof MainLogicManager;
        },
        arg2: number,
        arg3: number
    ): void | undefined {
        if (!arg1.field_3126.method_2690()) {
            arg1.field_266.field_927.method_1217(arg2, arg3, this.getCurrentWidth(), this.getCurrentHeight(), 255, false);
            return;
        }
        arg1.field_266.field_927.method_768();
        arg1.field_266.method_769();
        if (this.field_3127 === undefined) {
            (this.field_3127 as
                | {
                      method_2615: (arg0: number, arg1: number) => void;
                      method_2613: () => void;
                      mainDraw: (
                          arg0: unknown,
                          arg1: CoordFine,
                          arg2: number,
                          arg3: number,
                          arg4: unknown
                      ) => { getWidth: () => unknown; getHeight: () => unknown };
                      field_3073: number;
                  }
                | MiniMap) = (MiniMap as ((arg0: unknown) => MiniMap) & typeof MiniMap)({
                field_266: arg1.field_266,
                field_1427: arg1.field_1427,
                field_3064: this.getCurrentWidth(),
                field_3065: this.getCurrentHeight(),
                field_3129: null
            });
            this.field_3128 = CoordFine();
        } else {
            this.field_3127.method_2615(this.getCurrentWidth(), this.getCurrentHeight());
        }
        if (arg0.method_2694()) {
            this.field_3127.method_2613();
        }
        const var1 = arg1.sceneManager.method_1518();
        if (var1 === null || arg1.field_1689.method_2657(this.field_3128) === null) {
            return;
        }
        const var2 = this.field_3127.mainDraw(var1, this.field_3128, -arg1.field_1689.method_2337(), 1, arg1.field_3126.method_2691);
        arg1.field_266.method_770();
        arg1.field_266.field_927.method_228(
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

    // 780 obf: bootstrap.bad._bz
    method_1762(): boolean {
        return true;
    }

    // 780 obf: bootstrap.bad._hiy
    method_1763(
        this: class_3,
        arg0: typeof InterfaceManager,
        arg1: {
            // 780 obf: bootstrap._cne
            field_3126: typeof MinimapOverlay;
            // 780 obf: bootstrap._ckq
            field_3047: typeof MiniMenu;
            // 780 obf: bootstrap._cnh
            field_1689: typeof MainLogicManager;

            // 780 obf: bootstrap._cjq
            method_1523: () => { method_1481: () => { method_2179: () => number; method_1100: () => unknown } };
        },
        arg2: number,
        arg3: number,
        arg4: boolean,
        arg5: {
            // 780 obf: bootstrap.x
            x: number;
            // 780 obf: bootstrap.y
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
        if (this.field_3127 === undefined) {
            return;
        }
        if (arg1.field_3126.method_2692()) {
            return;
        }
        if (arg4 && !arg1.field_3047.isOpen()) {
            let var1 = arg5.x - arg2;
            let var2 = arg5.y - arg3;
            var1 -= this.getCurrentWidth() / 2;
            var2 -= this.getCurrentHeight() / 2;
            const var3 = -arg1.field_1689.method_2337();
            const var4 = -Math.sin(var3);
            const var5 = Math.cos(var3);
            const var6 = var2 * var4 + var1 * var5;
            const var7 = var2 * var5 - var1 * var4;
            let var8 = 0;
            let var9 = 0;
            const var10 = arg1.method_1523().method_1481();
            if (var10 !== undefined) {
                const var11 = ((var10.method_2179() - 1) * MapConstants.field_937) / 2;
                const var12 = (var10.method_1100() as { method_1435: () => number[] }).method_1435();
                var8 = Math.floor((var12[0] - var11) / MapConstants.field_937 + var6 / this.field_3127.field_3073);
                var9 = Math.floor((var12[2] - var11) / MapConstants.field_937 - var7 / this.field_3127.field_3073);
            }
            if (arg0.method_2695() && (arg0.method_2696() & (globalThis as typeof globalThis & { TargetMask: { field_3061: number } }).TargetMask.field_3061) !== 0) {
            } else {
                arg1.field_3047.method_2693(var8, var9, MiniMenuActionType.field_2208);
            }
        }
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_10', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
