import { BrowserRuntime } from '../../../core/platform/BrowserRuntime';
import type { InterfaceManager } from '../InterfaceManager';

import type { Packet } from '../../../bytepacking/Packet';
import { Layer } from '../../../game/runetek5/config/iftype/components/Layer';

// 855 obf: bootstrap.pj
export interface ClientLayer extends Layer {
    // 855 obf: bootstrap.pj._dxt
    drawComponent(arg0: typeof InterfaceManager, arg1: unknown, arg2: number, arg3: number): void;
}

// 855 obf: bootstrap.pj

// 855 obf: bootstrap.pj.<init>
// 855 obf: bootstrap.pj
export const ClientLayer = function ClientLayerInitializer(
    this: ClientLayer,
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
): void {
    BrowserRuntime.method_16(this, Layer, arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9, arg10);
} as {
    // 855 obf: bootstrap.pj.<init>
    new (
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
    ): ClientLayer;

    // 855 obf: bootstrap.pj.<init>
    (
        this: ClientLayer,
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
    ): void;
    // 855 obf: bootstrap.pj.prototype
    prototype: Pick<ClientLayer, 'drawComponent'>;
};
BrowserRuntime.method_15(Layer, ClientLayer);
// 855 obf: bootstrap.pj
class ClientLayerMethods {
    // 855 obf: bootstrap.pj._dxt
    drawComponent(
        this: ClientLayer,
        arg0: {
            // 855 obf: bootstrap._owr
            method_2842: (
                arg0: unknown[] | null,
                arg1: number,
                arg2: number,
                arg3: number,
                arg4: number,
                arg5: number,
                arg6: number
            ) => void;

            // 855 obf: bootstrap._owq
            method_2843: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number, arg6: number) => void;
        },
        arg1: unknown,
        arg2: number,
        arg3: number
    ): void {
        const var1 = arg2 - this.method_2173();
        const var2 = arg3 - this.method_2174();
        const var3 = this.getStaticChildrenWithOptionalRenderOrder();
        if (var3 !== null) {
            (
                arg0.method_2842 as ((
                    arg0: typeof var3,
                    arg1: number,
                    arg2: number,
                    arg3: number,
                    arg4: number,
                    arg5: number,
                    arg6: number
                ) => void) &
                    typeof arg0.method_2842
            )(var3, var1, var2, arg2, arg3, this.getCurrentWidth(), this.getCurrentHeight());
        }
        const var4 = this.method_2836();
        if (var4 !== null) {
            arg0.method_2842(var4, var1, var2, arg2, arg3, this.getCurrentWidth(), this.getCurrentHeight());
        }
        arg0.method_2843(this.method_1293(), var1, var2, arg2, arg3, this.getCurrentWidth(), this.getCurrentHeight());
    }
    static {
        for (const [key, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(this.prototype))) {
            if (key !== 'constructor') Object.defineProperty(ClientLayer.prototype, key, { ...descriptor, enumerable: true });
        }
    }
}
