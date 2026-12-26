import { Packet } from '../../bytepacking/Packet';
import { class_87 } from '../../unidentified/class_87';
import { class_12 } from '../../unidentified/class_12';

// 854 obf: h.bao
export interface ClientSocket {
    // 854 obf: h.bao._wxx
    field_9827: number;
    // 854 obf: h.bao._wxy
    field_9828: number;
    // 854 obf: h.bao._wya
    field_9829: number;

    // 854 obf: h.bao._dpl
    method_7402: () => number;

    // 854 obf: h.bao._beo
    method_7400: () => number;

    // 854 obf: h.bao.read
    read: (arg0: unknown, arg1: number) => number;

    // 854 obf: h.bao.write
    write: (arg0: ArrayBuffer) => undefined;

    // 854 obf: h.bao._wyb
    method_7403: (arg0: unknown, arg1: unknown) => undefined;

    // 854 obf: h.bao.close
    close: () => void;

    // 854 obf: h.bao._wyd
    method_7404: () => void;

    // 854 obf: h.bao._ugp
    method_7405: () => undefined;

    // 854 obf: h.bao._wyf
    method_7406: () => {
        available: number;
        writesFromServer: number;
        readsFromClient: number;
        writesFromClient: number;
        sendTime: number;
        field_9830: number;
        field_9831: number;
        totalBytesRead: number;
        totalBytesWritten: number;
    };
}

// 854 obf: h.bao.a
// 854 obf: h.bao
export const ClientSocket = (arg0: {
    // 854 obf: h.outBufferSize
    outBufferSize: number;
    // 854 obf: h.bufferWrites
    bufferWrites: boolean;
    // 854 obf: h.url
    url: unknown;
    // 854 obf: h.protocol
    protocol: string;
}) => {
    let method_8225: () => void;

    const var3 = false;
    const var4 = false;
    const var5 = 1;

    const var6 = 2;

    const var7 = 3;

    let var8 = var5;
    let var9: WebSocket | undefined;
    let var10: class_87 | undefined;
    let var11: class_12 | undefined;
    let var12 = true;
    let var13 = 0;
    let var14 = 0;
    let var15 = 0;
    let var16 = 0;
    let var17 = 0;
    let var18 = 0;
    var10 = new class_87();
    var11 = new class_12({ size: arg0.outBufferSize });
    if (arg0.bufferWrites !== undefined) {
        var12 = arg0.bufferWrites;
    }
    var9 = new WebSocket(arg0.url as string | URL, arg0.protocol);
    var9.binaryType = 'arraybuffer';
    var9.onopen = (): void => {
        var8 = var6;
        var10!.method_7395();
        var11!.method_7395();
    };

    var9.onmessage = (arg0: {
        // 854 obf: h.data
        data: ArrayBuffer;
    }): void => {
        if (var10 !== undefined) {
            var10.method_7401(arg0.data);
            var13++;
            var16 += arg0.data.byteLength;
        }
    };

    var9.onerror = (): void => {
        method_8225();
    };

    var9.onclose = (): void => {
        method_8225();
    };

    method_8225 = (): void => {
        if (var10 !== undefined && var10.method_7400() === 0) {
            var10.method_7395();
            var10 = undefined;
        }
        if (var11 !== undefined) {
            var11.method_7395();
            var11 = undefined;
        }
        if (var9 !== undefined) {
            var9.close();
            var9 = undefined;
        }
        var8 = var7;
    };

    const var2 = {
        field_9827: var5,
        field_9828: var6,
        field_9829: var7,

        // 854 obf: h.bao._dpl
        method_7402(): number {
            return var8;
        },

        // 854 obf: h.bao._beo
        method_7400(): number {
            if (var10 === undefined) {
                return -1;
            }
            return var10.method_7400();
        },

        // 854 obf: h.bao.read
        read(arg0: unknown, arg1: number): number {
            if (var10 === undefined) {
                return -1;
            }
            var14++;
            const var1 = var10.method_7400();
            let var2 = 0;
            if (var1 >= arg1) {
                (var10.getData as ((arg0_2: typeof arg0, arg1: number) => void) & typeof var10.getData)(arg0, arg1);
                var2 = arg1;
            } else {
                (var10.getData as ((arg0_2: typeof arg0, arg1: number) => void) & typeof var10.getData)(arg0, var1);
                var2 = var1;
            }
            if (var8 === var7 && var10.method_7400() === 0) {
                var10.method_7395();
                var10 = undefined;
            }
            return var2;
        },

        // 854 obf: h.bao.write
        write(arg0: ArrayBuffer) {
            if (var8 === var7) {
                return;
            } else if (var12) {
                var11!.method_7401(arg0, arg0.byteLength);
            } else {
                var9!.send(arg0);
            }
        },

        // 854 obf: h.bao._wyb
        method_7403(arg0: unknown, arg1: unknown) {
            if (var8 === var7) {
                return;
            } else if (var12) {
                (var11!.method_7401 as (arg0_2: typeof arg0, arg1_2: typeof arg1) => void)(arg0, arg1);
            } else {
                throw new Error('1913 ');
            }
        },

        // 854 obf: h.bao.close
        close(): void {
            method_8225();
        },

        // 854 obf: h.bao._wyd
        method_7404(): void {
            var9 = undefined;
            var8 = var7;
        },

        // 854 obf: h.bao._ugp
        method_7405() {
            if (var8 === var7) {
                return;
            } else {
                const var1 = var11!.method_7400();
                if (var1 > 0) {
                    const var2 = new Packet(var1);
                    var11!.getData(var2, var1);
                    const var3 = Date.now();
                    var9!.send(var2.getData());
                    var18 += Date.now() - var3;
                    var15++;
                    var17 += var1;
                }
            }
        },

        // 854 obf: h.bao._wyf
        method_7406() {
            return {
                available: var19(),
                writesFromServer: var13,
                readsFromClient: var14,
                writesFromClient: var15,
                sendTime: var18,
                field_9830: var18 / var15,
                field_9831: var9 === undefined ? 0 : var9.bufferedAmount,
                totalBytesRead: var16,
                totalBytesWritten: var17
            };
        }
    } as ClientSocket;

    const var19 = var2.method_7400;

    return var2;
};
