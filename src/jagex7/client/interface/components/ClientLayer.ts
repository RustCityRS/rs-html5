import { BrowserRuntime } from '../../../core/platform/BrowserRuntime';
import type { InterfaceManager } from '../InterfaceManager';

import type { Packet } from '../../../bytepacking/Packet';
import { Layer } from '../../../game/runetek5/config/iftype/components/Layer';

// 831 obf: bootstrap.io
export interface ClientLayer extends Layer {
    // 831 obf: bootstrap.io._ebc
    method_2307(arg0: typeof InterfaceManager, arg1: unknown, arg2: number, arg3: number): void;
}

// 831 obf: bootstrap.io

// Candidate method: _ebc = drawComponent

// 831 obf: bootstrap.io.<init>
// 831 obf: bootstrap.io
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
    BrowserRuntime.method_36(this, Layer, arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9, arg10);
} as {
    // 831 obf: bootstrap.io.<init>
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

    // 831 obf: bootstrap.io.<init>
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
    // 831 obf: bootstrap.io.prototype
    prototype: Pick<ClientLayer, 'method_2307'>;
};
BrowserRuntime.method_35(Layer, ClientLayer);
// 831 obf: bootstrap.io
class ClientLayerMethods {
    // 831 obf: bootstrap.io._ebc
    method_2307(
        this: ClientLayer,
        arg0: {
            // 831 obf: bootstrap._owb
            method_3282: (
                arg0: unknown[] | null,
                arg1: number,
                arg2: number,
                arg3: number,
                arg4: number,
                arg5: number,
                arg6: number
            ) => void;

            // 831 obf: bootstrap._owa
            method_3283: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number, arg6: number) => void;
        },
        arg1: unknown,
        arg2: number,
        arg3: number
    ): void {
        const var1 = arg2 - this.method_2305();
        const var2 = arg3 - this.method_2306();
        const var3 = this.getStaticChildrenWithOptionalRenderOrder();
        if (var3 !== null) {
            (
                arg0.method_3282 as ((
                    arg0: typeof var3,
                    arg1: number,
                    arg2: number,
                    arg3: number,
                    arg4: number,
                    arg5: number,
                    arg6: number
                ) => void) &
                    typeof arg0.method_3282
            )(var3, var1, var2, arg2, arg3, this.getCurrentWidth(), this.getCurrentHeight());
        }
        const var4 = this.method_2320();
        if (var4 !== null) {
            arg0.method_3282(var4, var1, var2, arg2, arg3, this.getCurrentWidth(), this.getCurrentHeight());
        }
        arg0.method_3283(this.method_1735(), var1, var2, arg2, arg3, this.getCurrentWidth(), this.getCurrentHeight());
    }
    static {
        for (const [key, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(this.prototype))) {
            if (key !== 'constructor') Object.defineProperty(ClientLayer.prototype, key, { ...descriptor, enumerable: true });
        }
    }
}
