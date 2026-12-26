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
) => Omit<ClientLayer, 'drawComponent' | 'method_1463' | 'updateContent'> = ClientLayer;

// 858 obf: bootstrap.bfk
export class ClientComponentMinimap extends ClientComponentMinimapBase {
    // 858 obf: bootstrap.bfk._xoh
    field_1996!: {
        method_2361: (arg0: number, arg1: number) => void;
        method_2359: () => void;
        mainDraw: (
            arg0: unknown,
            arg1: CoordFine,
            arg2: number,
            arg3: number,
            arg4: unknown
        ) => { getWidth: () => number; getHeight: () => number };
        field_1990: number;
    };
    // 858 obf: bootstrap.bfk._xol
    field_1997!: CoordFine;

    // 858 obf: bootstrap.bfk.<init>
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

    // 858 obf: bootstrap.bfk._dyi
    drawComponent(
        this: ClientComponentMinimap,
        arg0: typeof InterfaceManager,
        arg1: {
            // 858 obf: bootstrap._cox
            field_1995: typeof MinimapOverlay;
            // 858 obf: bootstrap._bg
            field_33: {
                field_930: {
                    method_979: (arg0: unknown, arg1: unknown, arg2: number, arg3: number, arg4: number, arg5: boolean) => void;
                    method_486: () => void;
                    method_882: (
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
                pushViewportClipping: () => void;
                popViewportClipping: () => void;
            };
            // 858 obf: bootstrap._ib
            configProvider: unknown;
            // 858 obf: bootstrap._bxu
            field_1434: { getGraphicsDefaults: () => { method_2185: () => unknown } };
            // 858 obf: bootstrap._cmi
            sceneManager: typeof SceneManager;
            // 858 obf: bootstrap._cpb
            mainLogicManager: typeof MainLogicManager;
        },
        arg2: number,
        arg3: number
    ): void | undefined {
        if (!arg1.field_1995.method_2405()) {
            arg1.field_33.field_930.method_979(arg2, arg3, this.getCurrentWidth(), this.getCurrentHeight(), 255, false);
            return;
        }
        arg1.field_33.field_930.method_486();
        arg1.field_33.pushViewportClipping();
        if (this.field_1996 === undefined) {
            (this.field_1996 as
                | {
                      method_2361: (arg0: number, arg1: number) => void;
                      method_2359: () => void;
                      mainDraw: (
                          arg0: unknown,
                          arg1: CoordFine,
                          arg2: number,
                          arg3: number,
                          arg4: unknown
                      ) => { getWidth: () => unknown; getHeight: () => unknown };
                      field_1990: number;
                  }
                | MiniMap) = (MiniMap as ((arg0: unknown) => MiniMap) & typeof MiniMap)({
                field_33: arg1.field_33,
                configProvider: arg1.configProvider,
                field_1975: this.getCurrentWidth(),
                field_1976: this.getCurrentHeight(),
                field_1998: null,
                field_1977: arg1.field_1434.getGraphicsDefaults().method_2185()
            });
            this.field_1997 = CoordFine();
        } else {
            this.field_1996.method_2361(this.getCurrentWidth(), this.getCurrentHeight());
        }
        if (arg0.method_2409()) {
            this.field_1996.method_2359();
        }
        const var1 = arg1.sceneManager.getActiveWorld();
        if (var1 === null || arg1.mainLogicManager.method_2350(this.field_1997) === null) {
            return;
        }
        const var2 = this.field_1996.mainDraw(var1, this.field_1997, -arg1.mainLogicManager.method_2257(), 1, arg1.field_1995.method_2406);
        arg1.field_33.popViewportClipping();
        arg1.field_33.field_930.method_882(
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

    // 858 obf: bootstrap.bfk._bw
    method_1463(): boolean {
        return true;
    }

    // 858 obf: bootstrap.bfk._hoq
    updateContent(
        this: ClientComponentMinimap,
        arg0: typeof InterfaceManager,
        arg1: {
            // 858 obf: bootstrap._cox
            field_1995: typeof MinimapOverlay;
            // 858 obf: bootstrap._cof
            miniMenu: typeof MiniMenu;
            // 858 obf: bootstrap._cpb
            mainLogicManager: typeof MainLogicManager;

            // 858 obf: bootstrap._cll
            getUserDetails: () => { getPlayer: () => { method_1868: () => number; getNode: () => unknown } };
        },
        arg2: number,
        arg3: number,
        arg4: boolean,
        arg5: {
            // 858 obf: bootstrap.x
            x: number;
            // 858 obf: bootstrap.y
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
        if (this.field_1996 === undefined) {
            return;
        }
        if (arg1.field_1995.method_2407()) {
            return;
        }
        if (arg4 && !arg1.miniMenu.isOpen()) {
            let var1 = arg5.x - arg2;
            let var2 = arg5.y - arg3;
            var1 -= this.getCurrentWidth() / 2;
            var2 -= this.getCurrentHeight() / 2;
            const var3 = -arg1.mainLogicManager.method_2257();
            const var4 = -Math.sin(var3);
            const var5 = Math.cos(var3);
            const var6 = var2 * var4 + var1 * var5;
            const var7 = var2 * var5 - var1 * var4;
            let var8 = 0;
            let var9 = 0;
            const var10 = arg1.getUserDetails().getPlayer();
            if (var10 !== undefined) {
                const var11 = ((var10.method_1868() - 1) * MapConstants.FINE_PER_TILE) / 2;
                const var12 = (var10.getNode() as { getWorldTranslation: () => number[] }).getWorldTranslation();
                var8 = Math.floor((var12[0] - var11) / MapConstants.FINE_PER_TILE + var6 / this.field_1996.field_1990);
                var9 = Math.floor((var12[2] - var11) / MapConstants.FINE_PER_TILE - var7 / this.field_1996.field_1990);
            }
            if (arg0.method_2213() && (arg0.method_2410() & TargetMask.GROUND) !== 0) {
            } else {
                arg1.miniMenu.method_2408(var8, var9, MiniMenuActionType.INTERFACE);
            }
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
