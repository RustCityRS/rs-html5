import { BrowserRuntime } from '../../../core/platform/BrowserRuntime';
import type { InterfaceManager } from '../InterfaceManager';

import type { Packet } from '../../../bytepacking/Packet';
import { Layer } from '../../../game/runetek5/config/iftype/components/Layer';

// 789 obf: bootstrap.bbd
export interface ClientLayer extends Layer {
    // 789 obf: bootstrap.bbd._dyp
    method_2626(arg0: typeof InterfaceManager, arg1: unknown, arg2: number, arg3: number): void;
}

// 789 obf: bootstrap.bbd

// Candidate method: _dyp = drawComponent

// 789 obf: bootstrap.bbd.<init>
// 789 obf: bootstrap.bbd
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
    // 789 obf: bootstrap.bbd.<init>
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

    // 789 obf: bootstrap.bbd.<init>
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
    // 789 obf: bootstrap.bbd.prototype
    prototype: Pick<ClientLayer, 'method_2626'>;
};
BrowserRuntime.method_35(Layer, ClientLayer);
// 789 obf: bootstrap.bbd
class ClientLayerMethods {
    // 789 obf: bootstrap.bbd._dyp
    method_2626(
        this: ClientLayer,
        arg0: {
            // 789 obf: bootstrap._ohr
            method_2645: (
                arg0: unknown[] | null,
                arg1: number,
                arg2: number,
                arg3: number,
                arg4: number,
                arg5: number,
                arg6: number
            ) => void;

            // 789 obf: bootstrap._ohq
            method_2646: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number, arg6: number) => void;
        },
        arg1: unknown,
        arg2: number,
        arg3: number
    ): void {
        const var1 = arg2 - this.method_2625();
        const var2 = arg3 - this.method_2134();
        const var3 = this.getStaticChildrenWithOptionalRenderOrder();
        if (var3 !== null) {
            (
                arg0.method_2645 as ((
                    arg0: typeof var3,
                    arg1: number,
                    arg2: number,
                    arg3: number,
                    arg4: number,
                    arg5: number,
                    arg6: number
                ) => void) &
                    typeof arg0.method_2645
            )(var3, var1, var2, arg2, arg3, this.getCurrentWidth(), this.getCurrentHeight());
        }
        const var4 = this.method_2639();
        if (var4 !== null) {
            arg0.method_2645(var4, var1, var2, arg2, arg3, this.getCurrentWidth(), this.getCurrentHeight());
        }
        arg0.method_2646(this.method_1713(), var1, var2, arg2, arg3, this.getCurrentWidth(), this.getCurrentHeight());
    }
    static {
        for (const [key, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(this.prototype))) {
            if (key !== 'constructor') Object.defineProperty(ClientLayer.prototype, key, { ...descriptor, enumerable: true });
        }
    }
}
