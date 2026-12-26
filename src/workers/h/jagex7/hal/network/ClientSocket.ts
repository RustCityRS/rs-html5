import { Packet } from '../../bytepacking/Packet';
import { SocketReadBuffer } from './SocketReadBuffer';
import { SocketWriteBuffer } from './SocketWriteBuffer';

// 858 obf: h.gdd
export interface ClientSocket {
    // 858 obf: h.gdd._qzv
    field_8133: number;
    // 858 obf: h.gdd._qzx
    field_8134: number;
    // 858 obf: h.gdd._qzy
    field_8135: number;

    // 858 obf: h.gdd._epl
    getStatus: () => number;

    // 858 obf: h.gdd._bpt
    method_6137: () => number;

    // 858 obf: h.gdd.read
    read: (arg0: unknown, arg1: number) => number;

    // 858 obf: h.gdd.write
    write: (arg0: ArrayBuffer) => undefined;

    // 858 obf: h.gdd._raa
    method_6139: (arg0: unknown, arg1: unknown) => undefined;

    // 858 obf: h.gdd.close
    close: () => void;

    // 858 obf: h.gdd._rab
    method_6140: () => void;

    // 858 obf: h.gdd._loa
    method_6141: () => undefined;

    // 858 obf: h.gdd._rae
    method_6142: () => {
        available: number;
        writesFromServer: number;
        readsFromClient: number;
        writesFromClient: number;
        sendTime: number;
        averageSendTime: number;
        bufferedBytes: number;
        totalBytesRead: number;
        totalBytesWritten: number;
    };
}

// 858 obf: h.gdd.a
// 858 obf: h.gdd
export const ClientSocket = (arg0: {
    // 858 obf: h.outBufferSize
    outBufferSize: number;
    // 858 obf: h.bufferWrites
    bufferWrites: boolean;
    // 858 obf: h.url
    url: unknown;
    // 858 obf: h.protocol
    protocol: string;
}) => {
    let method_6937: () => void;

    const var3 = false;
    const var4 = false;
    const var5 = 1;

    const var6 = 2;

    const var7 = 3;

    let var8 = var5;
    let var9: WebSocket | undefined;
    let var10: SocketReadBuffer | undefined;
    let var11: SocketWriteBuffer | undefined;
    let var12 = true;
    let var13 = 0;
    let var14 = 0;
    let var15 = 0;
    let var16 = 0;
    let var17 = 0;
    let var18 = 0;
    var10 = new SocketReadBuffer();
    var11 = new SocketWriteBuffer({ size: arg0.outBufferSize });
    if (arg0.bufferWrites !== undefined) {
        var12 = arg0.bufferWrites;
    }
    var9 = new WebSocket(arg0.url as string | URL, arg0.protocol);
    var9.binaryType = 'arraybuffer';
    var9.onopen = (): void => {
        var8 = var6;
        var10!.reset();
        var11!.reset();
    };

    var9.onmessage = (arg0: {
        // 858 obf: h.data
        data: ArrayBuffer;
    }): void => {
        if (var10 !== undefined) {
            var10.method_6138(arg0.data);
            var13++;
            var16 += arg0.data.byteLength;
        }
    };

    var9.onerror = (): void => {
        method_6937();
    };

    var9.onclose = (): void => {
        method_6937();
    };

    method_6937 = (): void => {
        if (var10 !== undefined && var10.method_6137() === 0) {
            var10.reset();
            var10 = undefined;
        }
        if (var11 !== undefined) {
            var11.reset();
            var11 = undefined;
        }
        if (var9 !== undefined) {
            var9.close();
            var9 = undefined;
        }
        var8 = var7;
    };

    const var2 = {
        field_8133: var5,
        field_8134: var6,
        field_8135: var7,

        // 858 obf: h.gdd._epl
        getStatus(): number {
            return var8;
        },

        // 858 obf: h.gdd._bpt
        method_6137(): number {
            if (var10 === undefined) {
                return -1;
            }
            return var10.method_6137();
        },

        // 858 obf: h.gdd.read
        read(arg0: unknown, arg1: number): number {
            if (var10 === undefined) {
                return -1;
            }
            var14++;
            const var1 = var10.method_6137();
            let var2 = 0;
            if (var1 >= arg1) {
                (var10.getData as ((arg0_2: typeof arg0, arg1: number) => void) & typeof var10.getData)(arg0, arg1);
                var2 = arg1;
            } else {
                (var10.getData as ((arg0_2: typeof arg0, arg1: number) => void) & typeof var10.getData)(arg0, var1);
                var2 = var1;
            }
            if (var8 === var7 && var10.method_6137() === 0) {
                var10.reset();
                var10 = undefined;
            }
            return var2;
        },

        // 858 obf: h.gdd.write
        write(arg0: ArrayBuffer) {
            if (var8 === var7) {
                return;
            } else if (var12) {
                var11!.method_6138(arg0, arg0.byteLength);
            } else {
                var9!.send(arg0);
            }
        },

        // 858 obf: h.gdd._raa
        method_6139(arg0: unknown, arg1: unknown) {
            if (var8 === var7) {
                return;
            } else if (var12) {
                (var11!.method_6138 as (arg0_2: typeof arg0, arg1_2: typeof arg1) => void)(arg0, arg1);
            } else {
                throw new Error('3590 ');
            }
        },

        // 858 obf: h.gdd.close
        close(): void {
            method_6937();
        },

        // 858 obf: h.gdd._rab
        method_6140(): void {
            var9 = undefined;
            var8 = var7;
        },

        // 858 obf: h.gdd._loa
        method_6141() {
            if (var8 === var7) {
                return;
            } else {
                const var1 = var11!.method_6137();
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

        // 858 obf: h.gdd._rae
        method_6142() {
            return {
                available: var19(),
                writesFromServer: var13,
                readsFromClient: var14,
                writesFromClient: var15,
                sendTime: var18,
                averageSendTime: var18 / var15,
                bufferedBytes: var9 === undefined ? 0 : var9.bufferedAmount,
                totalBytesRead: var16,
                totalBytesWritten: var17
            };
        }
    } as ClientSocket;

    const var19 = var2.method_6137;

    return var2;
};
