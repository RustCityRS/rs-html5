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

const class_180Base: new (
    ...args: ConstructorParameters<typeof ClientLayer>
) => Omit<ClientLayer, 'method_2626' | 'method_2627' | 'method_2628'> = ClientLayer;

// 789 obf: bootstrap.yn
export class class_180 extends class_180Base {
    // 789 obf: bootstrap.yn._wis
    field_3077!: {
        method_2056: (arg0: number, arg1: number) => void;
        method_2054: () => void;
        mainDraw: (
            arg0: unknown,
            arg1: CoordFine,
            arg2: number,
            arg3: number,
            arg4: unknown
        ) => { getWidth: () => number; getHeight: () => number };
        field_2217: number;
    };
    // 789 obf: bootstrap.yn._wiu
    field_3078!: CoordFine;

    // 789 obf: bootstrap.yn.<init>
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

    // 789 obf: bootstrap.yn._dyp
    method_2626(
        this: class_180,
        arg0: typeof InterfaceManager,
        arg1: {
            // 789 obf: bootstrap._cnm
            field_2372: typeof MinimapOverlay;
            // 789 obf: bootstrap._bj
            field_259: {
                field_928: {
                    method_1191: (arg0: unknown, arg1: unknown, arg2: number, arg3: number, arg4: number, arg5: boolean) => void;
                    method_870: () => void;
                    method_812: (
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
                method_927: () => void;
                method_928: () => void;
            };
            // 789 obf: bootstrap._ih
            field_1523: unknown;
            // 789 obf: bootstrap._ckr
            sceneManager: typeof SceneManager;
            // 789 obf: bootstrap._cnp
            field_1706: typeof MainLogicManager;
        },
        arg2: number,
        arg3: number
    ): void | undefined {
        if (!arg1.field_2372.method_2650()) {
            arg1.field_259.field_928.method_1191(arg2, arg3, this.getCurrentWidth(), this.getCurrentHeight(), 255, false);
            return;
        }
        arg1.field_259.field_928.method_870();
        arg1.field_259.method_927();
        if (this.field_3077 === undefined) {
            (this.field_3077 as
                | {
                      method_2056: (arg0: number, arg1: number) => void;
                      method_2054: () => void;
                      mainDraw: (
                          arg0: unknown,
                          arg1: CoordFine,
                          arg2: number,
                          arg3: number,
                          arg4: unknown
                      ) => { getWidth: () => unknown; getHeight: () => unknown };
                      field_2217: number;
                  }
                | MiniMap) = (MiniMap as ((arg0: unknown) => MiniMap) & typeof MiniMap)({
                field_259: arg1.field_259,
                field_1523: arg1.field_1523,
                field_2209: this.getCurrentWidth(),
                field_2210: this.getCurrentHeight(),
                field_3079: null
            });
            this.field_3078 = CoordFine();
        } else {
            this.field_3077.method_2056(this.getCurrentWidth(), this.getCurrentHeight());
        }
        if (arg0.method_2655()) {
            this.field_3077.method_2054();
        }
        const var1 = arg1.sceneManager.method_1785();
        if (var1 === null || arg1.field_1706.method_2652(this.field_3078) === null) {
            return;
        }
        const var2 = this.field_3077.mainDraw(var1, this.field_3078, -arg1.field_1706.method_2018(), 1, arg1.field_2372.method_2651);
        arg1.field_259.method_928();
        arg1.field_259.field_928.method_812(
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

    // 789 obf: bootstrap.yn._bw
    method_2627(): boolean {
        return true;
    }

    // 789 obf: bootstrap.yn._hkx
    method_2628(
        this: class_180,
        arg0: typeof InterfaceManager,
        arg1: {
            // 789 obf: bootstrap._cnm
            field_2372: typeof MinimapOverlay;
            // 789 obf: bootstrap._cmv
            field_3076: typeof MiniMenu;
            // 789 obf: bootstrap._cnp
            field_1706: typeof MainLogicManager;

            // 789 obf: bootstrap._ckb
            method_1784: () => { method_1629: () => { method_1724: () => number; method_1266: () => unknown } };
        },
        arg2: number,
        arg3: number,
        arg4: boolean,
        arg5: {
            // 789 obf: bootstrap.x
            x: number;
            // 789 obf: bootstrap.y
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
        if (this.field_3077 === undefined) {
            return;
        }
        if (arg1.field_2372.method_2653()) {
            return;
        }
        if (arg4 && !arg1.field_3076.isOpen()) {
            let var1 = arg5.x - arg2;
            let var2 = arg5.y - arg3;
            var1 -= this.getCurrentWidth() / 2;
            var2 -= this.getCurrentHeight() / 2;
            const var3 = -arg1.field_1706.method_2018();
            const var4 = -Math.sin(var3);
            const var5 = Math.cos(var3);
            const var6 = var2 * var4 + var1 * var5;
            const var7 = var2 * var5 - var1 * var4;
            let var8 = 0;
            let var9 = 0;
            const var10 = arg1.method_1784().method_1629();
            if (var10 !== undefined) {
                const var11 = ((var10.method_1724() - 1) * MapConstants.field_101) / 2;
                const var12 = (var10.method_1266() as { method_1435: () => number[] }).method_1435();
                var8 = Math.floor((var12[0] - var11) / MapConstants.field_101 + var6 / this.field_3077.field_2217);
                var9 = Math.floor((var12[2] - var11) / MapConstants.field_101 - var7 / this.field_3077.field_2217);
            }
            if (arg0.method_2656() && (arg0.method_2657() & TargetMask.field_3075) !== 0) {
            } else {
                arg1.field_3076.method_2654(var8, var9, MiniMenuActionType.field_3070);
            }
        }
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_67', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
