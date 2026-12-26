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
) => Omit<ClientLayer, 'drawComponent' | 'method_2175' | 'method_2176'> = ClientLayer;

// Candidate method: _hpg = updateContent

// 855 obf: bootstrap.bie
export class ClientComponentMinimap extends ClientComponentMinimapBase {
    // 855 obf: bootstrap.bie._xpf
    field_3450!: {
        method_3198: (arg0: number, arg1: number) => void;
        method_3196: () => void;
        mainDraw: (
            arg0: unknown,
            arg1: CoordFine,
            arg2: number,
            arg3: number,
            arg4: unknown
        ) => { getWidth: () => number; getHeight: () => number };
        field_3429: number;
    };
    // 855 obf: bootstrap.bie._xph
    field_3451!: CoordFine;

    // 855 obf: bootstrap.bie.<init>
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

    // 855 obf: bootstrap.bie._dxt
    drawComponent(
        this: ClientComponentMinimap,
        arg0: typeof InterfaceManager,
        arg1: {
            // 855 obf: bootstrap._cno
            field_1580: typeof MinimapOverlay;
            // 855 obf: bootstrap._bi
            field_129: {
                field_1107: {
                    method_469: (arg0: unknown, arg1: unknown, arg2: number, arg3: number, arg4: number, arg5: boolean) => void;
                    method_485: () => void;
                    method_478: (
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
                method_1083: () => void;
                method_1085: () => void;
            };
            // 855 obf: bootstrap._il
            field_1634: unknown;
            // 855 obf: bootstrap._bwq
            field_1322: { getGraphicsDefaults: () => { method_3243: () => unknown } };
            // 855 obf: bootstrap._ckv
            sceneManager: typeof SceneManager;
            // 855 obf: bootstrap._cnr
            field_2774: typeof MainLogicManager;
        },
        arg2: number,
        arg3: number
    ): void | undefined {
        if (!arg1.field_1580.method_3241()) {
            arg1.field_129.field_1107.method_469(arg2, arg3, this.getCurrentWidth(), this.getCurrentHeight(), 255, false);
            return;
        }
        arg1.field_129.field_1107.method_485();
        arg1.field_129.method_1083();
        if (this.field_3450 === undefined) {
            (this.field_3450 as
                | {
                      method_3198: (arg0: number, arg1: number) => void;
                      method_3196: () => void;
                      mainDraw: (
                          arg0: unknown,
                          arg1: CoordFine,
                          arg2: number,
                          arg3: number,
                          arg4: unknown
                      ) => { getWidth: () => unknown; getHeight: () => unknown };
                      field_3429: number;
                  }
                | MiniMap) = (MiniMap as ((arg0: unknown) => MiniMap) & typeof MiniMap)({
                field_129: arg1.field_129,
                field_1634: arg1.field_1634,
                field_3413: this.getCurrentWidth(),
                field_3414: this.getCurrentHeight(),
                field_3452: null,
                field_3415: arg1.field_1322.getGraphicsDefaults().method_3243()
            });
            this.field_3451 = CoordFine();
        } else {
            this.field_3450.method_3198(this.getCurrentWidth(), this.getCurrentHeight());
        }
        if (arg0.method_3245()) {
            this.field_3450.method_3196();
        }
        const var1 = arg1.sceneManager.method_1323();
        if (var1 === null || arg1.field_2774.method_2409(this.field_3451) === null) {
            return;
        }
        const var2 = this.field_3450.mainDraw(var1, this.field_3451, -arg1.field_2774.method_2218(), 1, arg1.field_1580.method_3242);
        arg1.field_129.method_1085();
        arg1.field_129.field_1107.method_478(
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

    // 855 obf: bootstrap.bie._bx
    method_2175(): boolean {
        return true;
    }

    // 855 obf: bootstrap.bie._hpg
    method_2176(
        this: ClientComponentMinimap,
        arg0: typeof InterfaceManager,
        arg1: {
            // 855 obf: bootstrap._cno
            field_1580: typeof MinimapOverlay;
            // 855 obf: bootstrap._cmy
            field_1582: typeof MiniMenu;
            // 855 obf: bootstrap._cnr
            field_2774: typeof MainLogicManager;

            // 855 obf: bootstrap._cka
            method_1149: () => { method_1150: () => { method_1318: () => number; method_1336: () => unknown } };
        },
        arg2: number,
        arg3: number,
        arg4: boolean,
        arg5: {
            // 855 obf: bootstrap.x
            x: number;
            // 855 obf: bootstrap.y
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
        if (this.field_3450 === undefined) {
            return;
        }
        if (arg1.field_1580.method_3244()) {
            return;
        }
        if (arg4 && !arg1.field_1582.isOpen()) {
            let var1 = arg5.x - arg2;
            let var2 = arg5.y - arg3;
            var1 -= this.getCurrentWidth() / 2;
            var2 -= this.getCurrentHeight() / 2;
            const var3 = -arg1.field_2774.method_2218();
            const var4 = -Math.sin(var3);
            const var5 = Math.cos(var3);
            const var6 = var2 * var4 + var1 * var5;
            const var7 = var2 * var5 - var1 * var4;
            let var8 = 0;
            let var9 = 0;
            const var10 = arg1.method_1149().method_1150();
            if (var10 !== undefined) {
                const var11 = ((var10.method_1318() - 1) * MapConstants.field_1418) / 2;
                const var12 = (var10.method_1336() as { method_1335: () => number[] }).method_1335();
                var8 = Math.floor((var12[0] - var11) / MapConstants.field_1418 + var6 / this.field_3450.field_3429);
                var9 = Math.floor((var12[2] - var11) / MapConstants.field_1418 - var7 / this.field_3450.field_3429);
            }
            if (arg0.method_1163() && (arg0.method_1164() & TargetMask.field_1114) !== 0) {
            } else {
                arg1.field_1582.method_1381(var8, var9, MiniMenuActionType.field_1335);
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
