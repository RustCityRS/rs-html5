import { Packet } from '../../bytepacking/Packet';
import { SocketBuffer } from './SocketBuffer';

// 783 obf: h.bvb.a
// 783 obf: h.bvb
export class ClientSocket {
    // 783 obf: h.bvb._wkp
    readonly field_9533: number;

    // 783 obf: h.bvb._wkq
    readonly field_9534: number;

    // 783 obf: h.bvb._wks
    readonly field_9535: number;

    // 783 obf: h.bvb._drm
    readonly method_7212: () => number;

    // 783 obf: h.bvb._wkt
    readonly method_7199: () => number;

    // 783 obf: h.bvb.read
    readonly read: (arg0: Packet, arg1: number) => number;

    // 783 obf: h.bvb.write
    readonly write: (arg0: ArrayBuffer) => undefined;

    // 783 obf: h.bvb._wku
    readonly method_7213: (arg0: unknown, arg1: unknown) => undefined;

    // 783 obf: h.bvb.close
    readonly close: () => void;

    // 783 obf: h.bvb._wkv
    readonly method_7214: () => void;

    // 783 obf: h.bvb._tue
    readonly method_7198: () => undefined;

    // 783 obf: h.bvb._wkw
    readonly method_7215: () => {
        available: number;
        writesFromServer: number;
        readsFromClient: number;
        writesFromClient: number;
        sendTime: number;
        field_9536: number;
        field_9537: number;
        totalBytesRead: number;
        totalBytesWritten: number;
    };

    // 783 obf: h.bvb.<init>
    constructor(arg0: {
        // 783 obf: h.inBufferSize
        inBufferSize: number;
        // 783 obf: h.outBufferSize
        outBufferSize: number;
        // 783 obf: h.bufferWrites
        bufferWrites?: boolean;
        // 783 obf: h.url
        url: unknown;
        // 783 obf: h.protocol
        protocol: string;
    }) {
        let method_7967: () => void;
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
            var10!.method_7172();
            var11!.method_7172();
        };
        var9.onmessage = (arg0: {
            // 783 obf: h.data
            data: ArrayBuffer;
        }): void => {
            if (var10 !== undefined) {
                var10.method_7211(arg0.data, arg0.data.byteLength);
                var13++;
                var16 += arg0.data.byteLength;
            }
        };
        var9.onerror = (): void => {
            method_7967();
        };
        var9.onclose = (): void => {
            method_7967();
        };
        method_7967 = (): void => {
            if (var10 !== undefined && var10.method_7199() === 0) {
                var10.method_7172();
                var10 = undefined;
            }
            if (var11 !== undefined) {
                var11.method_7172();
                var11 = undefined;
            }
            if (var9 !== undefined) {
                var9.close();
                var9 = undefined;
            }
            var8 = var7;
        };
        this.field_9533 = var5;
        this.field_9534 = var6;
        this.field_9535 = var7;
        this.method_7212 = () => {
            return var8;
        };
        this.method_7199 = () => {
            if (var10 === undefined) {
                return -1;
            }
            return var10.method_7199();
        };
        this.read = (arg0: Packet, arg1: number) => {
            if (var10 === undefined) {
                return -1;
            }
            var14++;
            const var1 = var10.method_7199();
            let var2 = 0;
            if (var1 >= arg1) {
                var10.getData(arg0, arg1);
                var2 = arg1;
            } else {
                var10.getData(arg0, var1);
                var2 = var1;
            }
            if (var8 === var7 && var10.method_7199() === 0) {
                var10.method_7172();
                var10 = undefined;
            }
            return var2;
        };
        this.write = (arg0: ArrayBuffer) => {
            if (var8 === var7) {
                return;
            } else if (var12) {
                var11!.method_7211(arg0, arg0.byteLength);
            } else {
                var9!.send(arg0);
            }
        };
        this.method_7213 = (arg0: unknown, arg1: unknown) => {
            if (var8 === var7) {
                return;
            } else if (var12) {
                (var11!.method_7211 as (arg0_2: typeof arg0, arg1_2: typeof arg1) => void)(arg0, arg1);
            } else {
                throw new Error('1633 ');
            }
        };
        this.close = () => {
            method_7967();
        };
        this.method_7214 = () => {
            var9 = undefined;
            var8 = var7;
        };
        this.method_7198 = () => {
            if (var8 === var7) {
                return;
            } else {
                const var1 = var11!.method_7199();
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
        this.method_7215 = () => {
            return {
                available: var19(),
                writesFromServer: var13,
                readsFromClient: var14,
                writesFromClient: var15,
                sendTime: var18,
                field_9536: var18 / var15,
                field_9537: var9 === undefined ? 0 : var9.bufferedAmount,
                totalBytesRead: var16,
                totalBytesWritten: var17
            };
        };
        const var19 = this.method_7199;
    }
}
