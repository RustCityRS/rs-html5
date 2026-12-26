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
) => Omit<ClientLayer, 'drawComponent' | 'method_2697' | 'method_2698'> = ClientLayer;

// Candidate method: _hou = updateContent

// 854 obf: bootstrap.lu
export class ClientComponentMinimap extends ClientComponentMinimapBase {
    // 854 obf: bootstrap.lu._xox
    field_3659!: {
        method_3329: (arg0: number, arg1: number) => void;
        method_3327: () => void;
        mainDraw: (
            arg0: unknown,
            arg1: CoordFine,
            arg2: number,
            arg3: number,
            arg4: unknown
        ) => { getWidth: () => number; getHeight: () => number };
        field_3658: number;
    };
    // 854 obf: bootstrap.lu._xpa
    field_3660!: CoordFine;

    // 854 obf: bootstrap.lu.<init>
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

    // 854 obf: bootstrap.lu._dyi
    drawComponent(
        this: ClientComponentMinimap,
        arg0: typeof InterfaceManager,
        arg1: {
            // 854 obf: bootstrap._com
            field_3561: typeof MinimapOverlay;
            // 854 obf: bootstrap._bi
            field_261: {
                field_1369: {
                    method_1244: (arg0: unknown, arg1: unknown, arg2: number, arg3: number, arg4: number, arg5: boolean) => void;
                    method_755: () => void;
                    method_1253: (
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
                method_1291: () => void;
                method_1293: () => void;
            };
            // 854 obf: bootstrap._iv
            field_1662: unknown;
            // 854 obf: bootstrap._bwz
            field_2329: { getGraphicsDefaults: () => { method_2950: () => unknown } };
            // 854 obf: bootstrap._clo
            sceneManager: typeof SceneManager;
            // 854 obf: bootstrap._coq
            field_2582: typeof MainLogicManager;
        },
        arg2: number,
        arg3: number
    ): void | undefined {
        if (!arg1.field_3561.method_2556()) {
            arg1.field_261.field_1369.method_1244(arg2, arg3, this.getCurrentWidth(), this.getCurrentHeight(), 255, false);
            return;
        }
        arg1.field_261.field_1369.method_755();
        arg1.field_261.method_1291();
        if (this.field_3659 === undefined) {
            (this.field_3659 as
                | {
                      method_3329: (arg0: number, arg1: number) => void;
                      method_3327: () => void;
                      mainDraw: (
                          arg0: unknown,
                          arg1: CoordFine,
                          arg2: number,
                          arg3: number,
                          arg4: unknown
                      ) => { getWidth: () => unknown; getHeight: () => unknown };
                      field_3658: number;
                  }
                | MiniMap) = (MiniMap as ((arg0: unknown) => MiniMap) & typeof MiniMap)({
                field_261: arg1.field_261,
                field_1662: arg1.field_1662,
                field_3650: this.getCurrentWidth(),
                field_3651: this.getCurrentHeight(),
                field_3661: null,
                field_3652: arg1.field_2329.getGraphicsDefaults().method_2950()
            });
            this.field_3660 = CoordFine();
        } else {
            this.field_3659.method_3329(this.getCurrentWidth(), this.getCurrentHeight());
        }
        if (arg0.method_3336()) {
            this.field_3659.method_3327();
        }
        const var1 = arg1.sceneManager.method_2308();
        if (var1 === null || arg1.field_2582.method_3333(this.field_3660) === null) {
            return;
        }
        const var2 = this.field_3659.mainDraw(var1, this.field_3660, -arg1.field_2582.method_3334(), 1, arg1.field_3561.method_2561);
        arg1.field_261.method_1293();
        arg1.field_261.field_1369.method_1253(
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

    // 854 obf: bootstrap.lu._bv
    method_2697(): boolean {
        return true;
    }

    // 854 obf: bootstrap.lu._hou
    method_2698(
        this: ClientComponentMinimap,
        arg0: typeof InterfaceManager,
        arg1: {
            // 854 obf: bootstrap._com
            field_3561: typeof MinimapOverlay;
            // 854 obf: bootstrap._cnw
            field_2344: typeof MiniMenu;
            // 854 obf: bootstrap._coq
            field_2582: typeof MainLogicManager;

            // 854 obf: bootstrap._ckq
            method_2311: () => { method_2315: () => { method_2043: () => number; method_1079: () => unknown } };
        },
        arg2: number,
        arg3: number,
        arg4: boolean,
        arg5: {
            // 854 obf: bootstrap.x
            x: number;
            // 854 obf: bootstrap.y
            y: number;
        },
        arg6?: unknown,
        arg7?: unknown,
        arg8?: unknown,
        arg9?: unknown,
        arg10?: unknown,
        arg11?: unknown,
        arg12?: unknown,
        arg13?: unknown
    ): undefined {
        if (this.field_3659 === undefined) {
            return;
        }
        if (arg1.field_3561.method_2557()) {
            return;
        }
        if (arg4 && !arg1.field_2344.isOpen()) {
            let var1 = arg5.x - arg2;
            let var2 = arg5.y - arg3;
            var1 -= this.getCurrentWidth() / 2;
            var2 -= this.getCurrentHeight() / 2;
            const var3 = -arg1.field_2582.method_3334();
            const var4 = -Math.sin(var3);
            const var5 = Math.cos(var3);
            const var6 = var2 * var4 + var1 * var5;
            const var7 = var2 * var5 - var1 * var4;
            let var8 = 0;
            let var9 = 0;
            const var10 = arg1.method_2311().method_2315();
            if (var10 !== undefined) {
                const var11 = ((var10.method_2043() - 1) * MapConstants.field_982) / 2;
                const var12 = (var10.method_1079() as { method_1488: () => number[] }).method_1488();
                var8 = Math.floor((var12[0] - var11) / MapConstants.field_982 + var6 / this.field_3659.field_3658);
                var9 = Math.floor((var12[2] - var11) / MapConstants.field_982 - var7 / this.field_3659.field_3658);
            }
            if (arg0.method_2779() && (arg0.method_3262() & TargetMask.field_3560) !== 0) {
            } else {
                arg1.field_2344.method_3335(var8, var9, MiniMenuActionType.field_1978);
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
