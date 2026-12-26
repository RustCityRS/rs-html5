import { BrowserRuntime } from '../../../core/platform/BrowserRuntime';
import type { InterfaceManager } from '../InterfaceManager';

import type { Packet } from '../../../bytepacking/Packet';
import { Layer } from '../../../game/runetek5/config/iftype/components/Layer';

// 858 obf: bootstrap.btx
export interface ClientLayer extends Layer {
    // 858 obf: bootstrap.btx._dyi
    drawComponent(arg0: typeof InterfaceManager, arg1: unknown, arg2: number, arg3: number): void;
}

// 858 obf: bootstrap.btx

// 858 obf: bootstrap.btx.<init>
// 858 obf: bootstrap.btx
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
    BrowserRuntime.method_15(this, Layer, arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9, arg10);
} as {
    // 858 obf: bootstrap.btx.<init>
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

    // 858 obf: bootstrap.btx.<init>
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
    // 858 obf: bootstrap.btx.prototype
    prototype: Pick<ClientLayer, 'drawComponent'>;
};
BrowserRuntime.method_14(Layer, ClientLayer);
// 858 obf: bootstrap.btx
class ClientLayerMethods {
    // 858 obf: bootstrap.btx._dyi
    drawComponent(
        this: ClientLayer,
        arg0: {
            // 858 obf: bootstrap._ovl
            drawComponentList: (
                arg0: unknown[] | null,
                arg1: number,
                arg2: number,
                arg3: number,
                arg4: number,
                arg5: number,
                arg6: number
            ) => void;

            // 858 obf: bootstrap._ovk
            drawSubInterface: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number, arg6: number) => void;
        },
        arg1: unknown,
        arg2: number,
        arg3: number
    ): void {
        const var1 = arg2 - this.method_1552();
        const var2 = arg3 - this.method_1553();
        const var3 = this.getStaticChildrenWithOptionalRenderOrder();
        if (var3 !== null) {
            (
                arg0.drawComponentList as ((
                    arg0: typeof var3,
                    arg1: number,
                    arg2: number,
                    arg3: number,
                    arg4: number,
                    arg5: number,
                    arg6: number
                ) => void) &
                    typeof arg0.drawComponentList
            )(var3, var1, var2, arg2, arg3, this.getCurrentWidth(), this.getCurrentHeight());
        }
        const var4 = this.getDynamicChildrenWithOptionalRenderOrder();
        if (var4 !== null) {
            arg0.drawComponentList(var4, var1, var2, arg2, arg3, this.getCurrentWidth(), this.getCurrentHeight());
        }
        arg0.drawSubInterface(this.getParentLayer$0(), var1, var2, arg2, arg3, this.getCurrentWidth(), this.getCurrentHeight());
    }
    static {
        for (const [key, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(this.prototype))) {
            if (key !== 'constructor') Object.defineProperty(ClientLayer.prototype, key, { ...descriptor, enumerable: true });
        }
    }
}
