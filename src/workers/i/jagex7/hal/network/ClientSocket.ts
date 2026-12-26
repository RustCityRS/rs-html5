import { Packet } from '../../bytepacking/Packet';
import { class_13 } from '../../unidentified/class_13';
import { class_20 } from '../../unidentified/class_20';

// 855 obf: i.btd
export interface ClientSocket {
    // 855 obf: i.btd._wxv
    field_9780: number;
    // 855 obf: i.btd._wxw
    field_9781: number;
    // 855 obf: i.btd._wxx
    field_9782: number;

    // 855 obf: i.btd._dor
    method_7403: () => number;

    // 855 obf: i.btd._bej
    method_7401: () => number;

    // 855 obf: i.btd.read
    read: (arg0: unknown, arg1: number) => number;

    // 855 obf: i.btd.write
    write: (arg0: ArrayBuffer) => undefined;

    // 855 obf: i.btd._wxz
    method_7404: (arg0: unknown, arg1: unknown) => undefined;

    // 855 obf: i.btd.close
    close: () => void;

    // 855 obf: i.btd._wyb
    method_7405: () => void;

    // 855 obf: i.btd._ugl
    method_7406: () => undefined;

    // 855 obf: i.btd._wyd
    method_7407: () => {
        available: number;
        writesFromServer: number;
        readsFromClient: number;
        writesFromClient: number;
        sendTime: number;
        field_9783: number;
        field_9784: number;
        totalBytesRead: number;
        totalBytesWritten: number;
    };
}

// 855 obf: i.btd.a
// 855 obf: i.btd
export const ClientSocket = (arg0: {
    // 855 obf: i.outBufferSize
    outBufferSize: number;
    // 855 obf: i.bufferWrites
    bufferWrites: boolean;
    // 855 obf: i.url
    url: unknown;
    // 855 obf: i.protocol
    protocol: string;
}) => {
    let method_8226: () => void;

    const var3 = false;
    const var4 = false;
    const var5 = 1;

    const var6 = 2;

    const var7 = 3;

    let var8 = var5;
    let var9: WebSocket | undefined;
    let var10: class_13 | undefined;
    let var11: class_20 | undefined;
    let var12 = true;
    let var13 = 0;
    let var14 = 0;
    let var15 = 0;
    let var16 = 0;
    let var17 = 0;
    let var18 = 0;
    var10 = new class_13();
    var11 = new class_20({ size: arg0.outBufferSize });
    if (arg0.bufferWrites !== undefined) {
        var12 = arg0.bufferWrites;
    }
    var9 = new WebSocket(arg0.url as string | URL, arg0.protocol);
    var9.binaryType = 'arraybuffer';
    var9.onopen = (): void => {
        var8 = var6;
        var10!.method_7396();
        var11!.method_7396();
    };

    var9.onmessage = (arg0: {
        // 855 obf: i.data
        data: ArrayBuffer;
    }): void => {
        if (var10 !== undefined) {
            var10.method_7402(arg0.data);
            var13++;
            var16 += arg0.data.byteLength;
        }
    };

    var9.onerror = (): void => {
        method_8226();
    };

    var9.onclose = (): void => {
        method_8226();
    };

    method_8226 = (): void => {
        if (var10 !== undefined && var10.method_7401() === 0) {
            var10.method_7396();
            var10 = undefined;
        }
        if (var11 !== undefined) {
            var11.method_7396();
            var11 = undefined;
        }
        if (var9 !== undefined) {
            var9.close();
            var9 = undefined;
        }
        var8 = var7;
    };

    const var2 = {
        field_9780: var5,
        field_9781: var6,
        field_9782: var7,

        // 855 obf: i.btd._dor
        method_7403(): number {
            return var8;
        },

        // 855 obf: i.btd._bej
        method_7401(): number {
            if (var10 === undefined) {
                return -1;
            }
            return var10.method_7401();
        },

        // 855 obf: i.btd.read
        read(arg0: unknown, arg1: number): number {
            if (var10 === undefined) {
                return -1;
            }
            var14++;
            const var1 = var10.method_7401();
            let var2 = 0;
            if (var1 >= arg1) {
                (var10.getData as ((arg0_2: typeof arg0, arg1: number) => void) & typeof var10.getData)(arg0, arg1);
                var2 = arg1;
            } else {
                (var10.getData as ((arg0_2: typeof arg0, arg1: number) => void) & typeof var10.getData)(arg0, var1);
                var2 = var1;
            }
            if (var8 === var7 && var10.method_7401() === 0) {
                var10.method_7396();
                var10 = undefined;
            }
            return var2;
        },

        // 855 obf: i.btd.write
        write(arg0: ArrayBuffer) {
            if (var8 === var7) {
                return;
            } else if (var12) {
                var11!.method_7402(arg0, arg0.byteLength);
            } else {
                var9!.send(arg0);
            }
        },

        // 855 obf: i.btd._wxz
        method_7404(arg0: unknown, arg1: unknown) {
            if (var8 === var7) {
                return;
            } else if (var12) {
                (var11!.method_7402 as (arg0_2: typeof arg0, arg1_2: typeof arg1) => void)(arg0, arg1);
            } else {
                throw new Error('1704 ');
            }
        },

        // 855 obf: i.btd.close
        close(): void {
            method_8226();
        },

        // 855 obf: i.btd._wyb
        method_7405(): void {
            var9 = undefined;
            var8 = var7;
        },

        // 855 obf: i.btd._ugl
        method_7406() {
            if (var8 === var7) {
                return;
            } else {
                const var1 = var11!.method_7401();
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

        // 855 obf: i.btd._wyd
        method_7407() {
            return {
                available: var19(),
                writesFromServer: var13,
                readsFromClient: var14,
                writesFromClient: var15,
                sendTime: var18,
                field_9783: var18 / var15,
                field_9784: var9 === undefined ? 0 : var9.bufferedAmount,
                totalBytesRead: var16,
                totalBytesWritten: var17
            };
        }
    } as ClientSocket;

    const var19 = var2.method_7401;

    return var2;
};
