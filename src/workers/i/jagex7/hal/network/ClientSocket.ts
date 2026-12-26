import { Packet } from '../../bytepacking/Packet';
import { SocketBuffer } from './SocketBuffer';

// 780 obf: i.bvb.a
// 780 obf: i.bvb
export class ClientSocket {
    // 780 obf: i.bvb._wkp
    readonly field_9504: number;

    // 780 obf: i.bvb._wkq
    readonly field_9505: number;

    // 780 obf: i.bvb._wks
    readonly field_9506: number;

    // 780 obf: i.bvb._drm
    readonly method_7185: () => number;

    // 780 obf: i.bvb._wkt
    readonly method_7172: () => number;

    // 780 obf: i.bvb.read
    readonly read: (arg0: Packet, arg1: number) => number;

    // 780 obf: i.bvb.write
    readonly write: (arg0: ArrayBuffer) => undefined;

    // 780 obf: i.bvb._wku
    readonly method_7186: (arg0: unknown, arg1: unknown) => undefined;

    // 780 obf: i.bvb.close
    readonly close: () => void;

    // 780 obf: i.bvb._wkv
    readonly method_7187: () => void;

    // 780 obf: i.bvb._tue
    readonly method_7171: () => undefined;

    // 780 obf: i.bvb._wkw
    readonly method_7188: () => {
        available: number;
        writesFromServer: number;
        readsFromClient: number;
        writesFromClient: number;
        sendTime: number;
        field_9507: number;
        field_9508: number;
        totalBytesRead: number;
        totalBytesWritten: number;
    };

    // 780 obf: i.bvb.<init>
    constructor(arg0: {
        // 780 obf: i.inBufferSize
        inBufferSize: number;
        // 780 obf: i.outBufferSize
        outBufferSize: number;
        // 780 obf: i.bufferWrites
        bufferWrites?: boolean;
        // 780 obf: i.url
        url: unknown;
        // 780 obf: i.protocol
        protocol: string;
    }) {
        let method_7931: () => void;
        const var3 = false;
        const var4 = false;
        const var5 = 1;
        const var6 = 2;
        const var7 = 3;
        let var8 = var5;
        let var9: WebSocket | undefined;
        let var10: SocketBuffer | undefined;
        let var11: SocketBuffer | undefined;
        let var12 = true;
        let var13 = 0;
        let var14 = 0;
        let var15 = 0;
        let var16 = 0;
        let var17 = 0;
        let var18 = 0;
        var10 = new SocketBuffer({ size: arg0.inBufferSize });
        var11 = new SocketBuffer({ size: arg0.outBufferSize });
        if (arg0.bufferWrites !== undefined) {
            var12 = arg0.bufferWrites;
        }
        var9 = new WebSocket(arg0.url as string | URL, arg0.protocol);
        var9.binaryType = 'arraybuffer';
        var9.onopen = (): void => {
            var8 = var6;
            var10!.method_7145();
            var11!.method_7145();
        };
        var9.onmessage = (arg0: {
            // 780 obf: i.data
            data: ArrayBuffer;
        }): void => {
            if (var10 !== undefined) {
                var10.method_7184(arg0.data, arg0.data.byteLength);
                var13++;
                var16 += arg0.data.byteLength;
            }
        };
        var9.onerror = (): void => {
            method_7931();
        };
        var9.onclose = (): void => {
            method_7931();
        };
        method_7931 = (): void => {
            if (var10 !== undefined && var10.method_7172() === 0) {
                var10.method_7145();
                var10 = undefined;
            }
            if (var11 !== undefined) {
                var11.method_7145();
                var11 = undefined;
            }
            if (var9 !== undefined) {
                var9.close();
                var9 = undefined;
            }
            var8 = var7;
        };
        this.field_9504 = var5;
        this.field_9505 = var6;
        this.field_9506 = var7;
        this.method_7185 = () => {
            return var8;
        };
        this.method_7172 = () => {
            if (var10 === undefined) {
                return -1;
            }
            return var10.method_7172();
        };
        this.read = (arg0: Packet, arg1: number) => {
            if (var10 === undefined) {
                return -1;
            }
            var14++;
            const var1 = var10.method_7172();
            let var2 = 0;
            if (var1 >= arg1) {
                var10.getData(arg0, arg1);
                var2 = arg1;
            } else {
                var10.getData(arg0, var1);
                var2 = var1;
            }
            if (var8 === var7 && var10.method_7172() === 0) {
                var10.method_7145();
                var10 = undefined;
            }
            return var2;
        };
        this.write = (arg0: ArrayBuffer) => {
            if (var8 === var7) {
                return;
            } else if (var12) {
                var11!.method_7184(arg0, arg0.byteLength);
            } else {
                var9!.send(arg0);
            }
        };
        this.method_7186 = (arg0: unknown, arg1: unknown) => {
            if (var8 === var7) {
                return;
            } else if (var12) {
                (var11!.method_7184 as (arg0_2: typeof arg0, arg1_2: typeof arg1) => void)(arg0, arg1);
            } else {
                throw new Error('1633 ');
            }
        };
        this.close = () => {
            method_7931();
        };
        this.method_7187 = () => {
            var9 = undefined;
            var8 = var7;
        };
        this.method_7171 = () => {
            if (var8 === var7) {
                return;
            } else {
                const var1 = var11!.method_7172();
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
        };
        this.method_7188 = () => {
            return {
                available: var19(),
                writesFromServer: var13,
                readsFromClient: var14,
                writesFromClient: var15,
                sendTime: var18,
                field_9507: var18 / var15,
                field_9508: var9 === undefined ? 0 : var9.bufferedAmount,
                totalBytesRead: var16,
                totalBytesWritten: var17
            };
        };
        const var19 = this.method_7172;
    }
}
