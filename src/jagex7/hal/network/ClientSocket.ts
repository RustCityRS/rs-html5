import { Packet } from '../../bytepacking/Packet';
import { SocketReadBuffer } from './SocketReadBuffer';
import { SocketWriteBuffer } from './SocketWriteBuffer';

// 858 obf: bootstrap.xw
export interface ClientSocket {
    // 858 obf: bootstrap.xw._wxg
    field_1030: number;
    // 858 obf: bootstrap.xw._wxh
    field_1031: number;
    // 858 obf: bootstrap.xw._wxj
    field_1032: number;

    // 858 obf: bootstrap.xw._dpm
    getStatus: () => number;

    // 858 obf: bootstrap.xw._bfc
    method_1017: () => number;

    // 858 obf: bootstrap.xw.read
    read: (arg0: unknown, arg1: number) => number;

    // 858 obf: bootstrap.xw.write
    write: (arg0: ArrayBuffer) => undefined;

    // 858 obf: bootstrap.xw._wxk
    method_1023: (arg0: unknown, arg1: unknown) => undefined;

    // 858 obf: bootstrap.xw.close
    close: () => void;

    // 858 obf: bootstrap.xw._wxm
    method_1024: () => void;

    // 858 obf: bootstrap.xw._uey
    method_1016: () => undefined;

    // 858 obf: bootstrap.xw._wxo
    method_1025: () => {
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

// 858 obf: bootstrap.xw.a
// 858 obf: bootstrap.xw
export const ClientSocket = (arg0: {
    // 858 obf: bootstrap.outBufferSize
    outBufferSize: number;
    // 858 obf: bootstrap.bufferWrites
    bufferWrites?: boolean;
    // 858 obf: bootstrap.url
    url: unknown;
    // 858 obf: bootstrap.protocol
    protocol: string;
}) => {
    let method_6516: () => void;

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
        // 858 obf: bootstrap.data
        data: ArrayBuffer;
    }): void => {
        if (var10 !== undefined) {
            var10.method_1022(arg0.data);
            var13++;
            var16 += arg0.data.byteLength;
        }
    };

    var9.onerror = (): void => {
        method_6516();
    };

    var9.onclose = (): void => {
        method_6516();
    };

    method_6516 = (): void => {
        if (var10 !== undefined && var10.method_1017() === 0) {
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
        field_1030: var5,
        field_1031: var6,
        field_1032: var7,

        // 858 obf: bootstrap.xw._dpm
        getStatus(): number {
            return var8;
        },

        // 858 obf: bootstrap.xw._bfc
        method_1017(): number {
            if (var10 === undefined) {
                return -1;
            }
            return var10.method_1017();
        },

        // 858 obf: bootstrap.xw.read
        read(arg0: unknown, arg1: number): number {
            if (var10 === undefined) {
                return -1;
            }
            var14++;
            const var1 = var10.method_1017();
            let var2 = 0;
            if (var1 >= arg1) {
                (var10.getData as ((arg0_2: typeof arg0, arg1: number) => void) & typeof var10.getData)(arg0, arg1);
                var2 = arg1;
            } else {
                (var10.getData as ((arg0_2: typeof arg0, arg1: number) => void) & typeof var10.getData)(arg0, var1);
                var2 = var1;
            }
            if (var8 === var7 && var10.method_1017() === 0) {
                var10.reset();
                var10 = undefined;
            }
            return var2;
        },

        // 858 obf: bootstrap.xw.write
        write(arg0: ArrayBuffer) {
            if (var8 === var7) {
                return;
            } else if (var12) {
                var11!.method_1022(arg0, arg0.byteLength);
            } else {
                var9!.send(arg0);
            }
        },

        // 858 obf: bootstrap.xw._wxk
        method_1023(arg0: unknown, arg1: unknown) {
            if (var8 === var7) {
                return;
            } else if (var12) {
                (var11!.method_1022 as (arg0_2: typeof arg0, arg1_2: typeof arg1) => void)(arg0, arg1);
            } else {
                throw new Error('1779 ');
            }
        },

        // 858 obf: bootstrap.xw.close
        close(): void {
            method_6516();
        },

        // 858 obf: bootstrap.xw._wxm
        method_1024(): void {
            var9 = undefined;
            var8 = var7;
        },

        // 858 obf: bootstrap.xw._uey
        method_1016() {
            if (var8 === var7) {
                return;
            } else {
                const var1 = var11!.method_1017();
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

        // 858 obf: bootstrap.xw._wxo
        method_1025() {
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

    const var19 = var2.method_1017;

    return var2;
};
