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
) => Omit<ClientLayer, 'method_2307' | 'method_2308' | 'method_2309'> = ClientLayer;

// Candidate method: _ebc = drawComponent

// 831 obf: bootstrap.dm
export class ClientComponentMinimap extends ClientComponentMinimapBase {
    // 831 obf: bootstrap.dm._xks
    field_4229!: {
        method_2866: (arg0: number, arg1: number) => void;
        method_2864: () => void;
        mainDraw: (
            arg0: unknown,
            arg1: CoordFine,
            arg2: number,
            arg3: number,
            arg4: unknown
        ) => { getWidth: () => number; getHeight: () => number };
        field_3464: number;
    };
    // 831 obf: bootstrap.dm._xkv
    field_4230!: CoordFine;

    // 831 obf: bootstrap.dm.<init>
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

    // 831 obf: bootstrap.dm._ebc
    method_2307(
        this: ClientComponentMinimap,
        arg0: typeof InterfaceManager,
        arg1: {
            // 831 obf: bootstrap._cou
            field_4078: typeof MinimapOverlay;
            // 831 obf: bootstrap._bh
            field_936: {
                field_1543: {
                    method_1063: (arg0: unknown, arg1: unknown, arg2: number, arg3: number, arg4: number, arg5: boolean) => void;
                    method_844: () => void;
                    method_1072: (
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
                method_1112: () => void;
                method_1114: () => void;
            };
            // 831 obf: bootstrap._il
            field_1946: unknown;
            // 831 obf: bootstrap._bxs
            field_2119: { getGraphicsDefaults: () => { method_3858: () => unknown } };
            // 831 obf: bootstrap._clu
            sceneManager: typeof SceneManager;
            // 831 obf: bootstrap._coy
            field_2255: typeof MainLogicManager;
        },
        arg2: number,
        arg3: number
    ): void | undefined {
        if (!arg1.field_4078.method_3251()) {
            arg1.field_936.field_1543.method_1063(arg2, arg3, this.getCurrentWidth(), this.getCurrentHeight(), 255, false);
            return;
        }
        arg1.field_936.field_1543.method_844();
        arg1.field_936.method_1112();
        if (this.field_4229 === undefined) {
            (this.field_4229 as
                | {
                      method_2866: (arg0: number, arg1: number) => void;
                      method_2864: () => void;
                      mainDraw: (
                          arg0: unknown,
                          arg1: CoordFine,
                          arg2: number,
                          arg3: number,
                          arg4: unknown
                      ) => { getWidth: () => unknown; getHeight: () => unknown };
                      field_3464: number;
                  }
                | MiniMap) = (MiniMap as ((arg0: unknown) => MiniMap) & typeof MiniMap)({
                field_936: arg1.field_936,
                field_1946: arg1.field_1946,
                field_3455: this.getCurrentWidth(),
                field_3456: this.getCurrentHeight(),
                field_4231: null,
                field_3457: arg1.field_2119.getGraphicsDefaults().method_3858()
            });
            this.field_4230 = CoordFine();
        } else {
            this.field_4229.method_2866(this.getCurrentWidth(), this.getCurrentHeight());
        }
        if (arg0.method_3927()) {
            this.field_4229.method_2864();
        }
        const var1 = arg1.sceneManager.method_1811();
        if (var1 === null || arg1.field_2255.method_3079(this.field_4230) === null) {
            return;
        }
        const var2 = this.field_4229.mainDraw(var1, this.field_4230, -arg1.field_2255.method_2996(), 1, arg1.field_4078.method_3256);
        arg1.field_936.method_1114();
        arg1.field_936.field_1543.method_1072(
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

    // 831 obf: bootstrap.dm._bx
    method_2308(): boolean {
        return true;
    }

    // 831 obf: bootstrap.dm._hqm
    method_2309(
        this: ClientComponentMinimap,
        arg0: typeof InterfaceManager,
        arg1: {
            // 831 obf: bootstrap._cou
            field_4078: typeof MinimapOverlay;
            // 831 obf: bootstrap._cnx
            field_3685: typeof MiniMenu;
            // 831 obf: bootstrap._coy
            field_2255: typeof MainLogicManager;

            // 831 obf: bootstrap._clb
            method_1810: () => { method_1690: () => { method_1750: () => number; method_1290: () => unknown } };
        },
        arg2: number,
        arg3: number,
        arg4: boolean,
        arg5: {
            // 831 obf: bootstrap.x
            x: number;
            // 831 obf: bootstrap.y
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
        if (this.field_4229 === undefined) {
            return;
        }
        if (arg1.field_4078.method_3252()) {
            return;
        }
        if (arg4 && !arg1.field_3685.isOpen()) {
            let var1 = arg5.x - arg2;
            let var2 = arg5.y - arg3;
            var1 -= this.getCurrentWidth() / 2;
            var2 -= this.getCurrentHeight() / 2;
            const var3 = -arg1.field_2255.method_2996();
            const var4 = -Math.sin(var3);
            const var5 = Math.cos(var3);
            const var6 = var2 * var4 + var1 * var5;
            const var7 = var2 * var5 - var1 * var4;
            let var8 = 0;
            let var9 = 0;
            const var10 = arg1.method_1810().method_1690();
            if (var10 !== undefined) {
                const var11 = ((var10.method_1750() - 1) * MapConstants.field_912) / 2;
                const var12 = (var10.method_1290() as { method_1678: () => number[] }).method_1678();
                var8 = Math.floor((var12[0] - var11) / MapConstants.field_912 + var6 / this.field_4229.field_3464);
                var9 = Math.floor((var12[2] - var11) / MapConstants.field_912 - var7 / this.field_4229.field_3464);
            }
            if (arg0.method_2359() && (arg0.method_3723() & TargetMask.field_4077) !== 0) {
            } else {
                arg1.field_3685.method_3759(var8, var9, MiniMenuActionType.field_289);
            }
        }
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_62', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
