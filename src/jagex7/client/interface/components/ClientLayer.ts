import { BrowserRuntime } from '../../../core/platform/BrowserRuntime';
import type { InterfaceManager } from '../InterfaceManager';

import type { Packet } from '../../../bytepacking/Packet';
import { Layer } from '../../../game/runetek5/config/iftype/components/Layer';

// 783 obf: bootstrap.oe
export interface ClientLayer extends Layer {
    // 783 obf: bootstrap.oe._dwm
    method_274(arg0: typeof InterfaceManager, arg1: unknown, arg2: number, arg3: number): void;
}

// 783 obf: bootstrap.oe

// Candidate method: _dwm = drawComponent

// 783 obf: bootstrap.oe.<init>
// 783 obf: bootstrap.oe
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
    // 783 obf: bootstrap.oe.<init>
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

    // 783 obf: bootstrap.oe.<init>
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
    // 783 obf: bootstrap.oe.prototype
    prototype: Pick<ClientLayer, 'method_274'>;
};
BrowserRuntime.method_15(Layer, ClientLayer);
// 783 obf: bootstrap.oe
class ClientLayerMethods {
    // 783 obf: bootstrap.oe._dwm
    method_274(
        this: ClientLayer,
        arg0: {
            // 783 obf: bootstrap._oaw
            method_295: (
                arg0: unknown[] | null,
                arg1: number,
                arg2: number,
                arg3: number,
                arg4: number,
                arg5: number,
                arg6: number
            ) => void;

            // 783 obf: bootstrap._oau
            method_296: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number, arg6: number) => void;
        },
        arg1: unknown,
        arg2: number,
        arg3: number
    ): void {
        const var1 = arg2 - this.method_272();
        const var2 = arg3 - this.method_273();
        const var3 = this.getStaticChildrenWithOptionalRenderOrder();
        if (var3 !== null) {
            (
                arg0.method_295 as ((
                    arg0: typeof var3,
                    arg1: number,
                    arg2: number,
                    arg3: number,
                    arg4: number,
                    arg5: number,
                    arg6: number
                ) => void) &
                    typeof arg0.method_295
            )(var3, var1, var2, arg2, arg3, this.getCurrentWidth(), this.getCurrentHeight());
        }
        const var4 = this.method_289();
        if (var4 !== null) {
            arg0.method_295(var4, var1, var2, arg2, arg3, this.getCurrentWidth(), this.getCurrentHeight());
        }
        arg0.method_296(this.method_196(), var1, var2, arg2, arg3, this.getCurrentWidth(), this.getCurrentHeight());
    }
    static {
        for (const [key, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(this.prototype))) {
            if (key !== 'constructor') Object.defineProperty(ClientLayer.prototype, key, { ...descriptor, enumerable: true });
        }
    }
}
