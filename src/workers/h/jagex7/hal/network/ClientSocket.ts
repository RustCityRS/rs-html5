import { Packet } from '../../bytepacking/Packet';
import { class_24 } from '../../unidentified/class_24';
import { class_39 } from '../../unidentified/class_39';

// 831 obf: h.ro
export interface ClientSocket {
    // 831 obf: h.ro._wuf
    field_9865: number;
    // 831 obf: h.ro._wug
    field_9866: number;
    // 831 obf: h.ro._wui
    field_9867: number;

    // 831 obf: h.ro._drp
    method_7398: () => number;

    // 831 obf: h.ro._bfk
    method_7392: () => number;

    // 831 obf: h.ro.read
    read: (arg0: unknown, arg1: number) => number;

    // 831 obf: h.ro.write
    write: (arg0: ArrayBuffer) => undefined;

    // 831 obf: h.ro._wuj
    method_7399: (arg0: unknown, arg1: unknown) => undefined;

    // 831 obf: h.ro.close
    close: () => void;

    // 831 obf: h.ro._wuk
    method_7400: () => void;

    // 831 obf: h.ro._uet
    method_7401: () => undefined;

    // 831 obf: h.ro._wum
    method_7402: () => {
        available: number;
        writesFromServer: number;
        readsFromClient: number;
        writesFromClient: number;
        sendTime: number;
        field_9868: number;
        field_9869: number;
        totalBytesRead: number;
        totalBytesWritten: number;
    };
}

// 831 obf: h.ro.a
// 831 obf: h.ro
export const ClientSocket = (arg0: {
    // 831 obf: h.outBufferSize
    outBufferSize: number;
    // 831 obf: h.bufferWrites
    bufferWrites: boolean;
    // 831 obf: h.url
    url: unknown;
    // 831 obf: h.protocol
    protocol: string;
}) => {
    let method_8214: () => void;

    const var3 = false;
    const var4 = false;
    const var5 = 1;

    const var6 = 2;

    const var7 = 3;

    let var8 = var5;
    let var9: WebSocket | undefined;
    let var10: class_39 | undefined;
    let var11: class_24 | undefined;
    let var12 = true;
    let var13 = 0;
    let var14 = 0;
    let var15 = 0;
    let var16 = 0;
    let var17 = 0;
    let var18 = 0;
    var10 = new class_39();
    var11 = new class_24({ size: arg0.outBufferSize });
    if (arg0.bufferWrites !== undefined) {
        var12 = arg0.bufferWrites;
    }
    var9 = new WebSocket(arg0.url as string | URL, arg0.protocol);
    var9.binaryType = 'arraybuffer';
    var9.onopen = (): void => {
        var8 = var6;
        var10!.method_7385();
        var11!.method_7385();
    };

    var9.onmessage = (arg0: {
        // 831 obf: h.data
        data: ArrayBuffer;
    }): void => {
        if (var10 !== undefined) {
            var10.method_7393(arg0.data);
            var13++;
            var16 += arg0.data.byteLength;
        }
    };

    var9.onerror = (): void => {
        method_8214();
    };

    var9.onclose = (): void => {
        method_8214();
    };

    method_8214 = (): void => {
        if (var10 !== undefined && var10.method_7392() === 0) {
            var10.method_7385();
            var10 = undefined;
        }
        if (var11 !== undefined) {
            var11.method_7385();
            var11 = undefined;
        }
        if (var9 !== undefined) {
            var9.close();
            var9 = undefined;
        }
        var8 = var7;
    };

    const var2 = {
        field_9865: var5,
        field_9866: var6,
        field_9867: var7,

        // 831 obf: h.ro._drp
        method_7398(): number {
            return var8;
        },

        // 831 obf: h.ro._bfk
        method_7392(): number {
            if (var10 === undefined) {
                return -1;
            }
            return var10.method_7392();
        },

        // 831 obf: h.ro.read
        read(arg0: unknown, arg1: number): number {
            if (var10 === undefined) {
                return -1;
            }
            var14++;
            const var1 = var10.method_7392();
            let var2 = 0;
            if (var1 >= arg1) {
                (var10.getData as ((arg0_2: typeof arg0, arg1: number) => void) & typeof var10.getData)(arg0, arg1);
                var2 = arg1;
            } else {
                (var10.getData as ((arg0_2: typeof arg0, arg1: number) => void) & typeof var10.getData)(arg0, var1);
                var2 = var1;
            }
            if (var8 === var7 && var10.method_7392() === 0) {
                var10.method_7385();
                var10 = undefined;
            }
            return var2;
        },

        // 831 obf: h.ro.write
        write(arg0: ArrayBuffer) {
            if (var8 === var7) {
                return;
            } else if (var12) {
                var11!.method_7393(arg0, arg0.byteLength);
            } else {
                var9!.send(arg0);
            }
        },

        // 831 obf: h.ro._wuj
        method_7399(arg0: unknown, arg1: unknown) {
            if (var8 === var7) {
                return;
            } else if (var12) {
                (var11!.method_7393 as (arg0_2: typeof arg0, arg1_2: typeof arg1) => void)(arg0, arg1);
            } else {
                throw new Error('896 ');
            }
        },

        // 831 obf: h.ro.close
        close(): void {
            method_8214();
        },

        // 831 obf: h.ro._wuk
        method_7400(): void {
            var9 = undefined;
            var8 = var7;
        },

        // 831 obf: h.ro._uet
        method_7401() {
            if (var8 === var7) {
                return;
            } else {
                const var1 = var11!.method_7392();
                if (var1 > 0) {
                    const var2 = Packet(var1);
                    var11!.getData(var2, var1);
                    const var3 = Date.now();
                    var9!.send(var2.getData());
                    var18 += Date.now() - var3;
                    var15++;
                    var17 += var1;
                }
            }
        },

        // 831 obf: h.ro._wum
        method_7402() {
            return {
                available: var19(),
                writesFromServer: var13,
                readsFromClient: var14,
                writesFromClient: var15,
                sendTime: var18,
                field_9868: var18 / var15,
                field_9869: var9 === undefined ? 0 : var9.bufferedAmount,
                totalBytesRead: var16,
                totalBytesWritten: var17
            };
        }
    } as ClientSocket;

    const var19 = var2.method_7392;

    return var2;
};
