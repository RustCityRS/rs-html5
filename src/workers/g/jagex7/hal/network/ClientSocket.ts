import { Packet } from '../../bytepacking/Packet';
import { SocketBuffer } from './SocketBuffer';

// 789 obf: g.bvb.a
// 789 obf: g.bvb
export class ClientSocket {
    // 789 obf: g.bvb._wkp
    readonly field_9644: number;

    // 789 obf: g.bvb._wkq
    readonly field_9645: number;

    // 789 obf: g.bvb._wks
    readonly field_9646: number;

    // 789 obf: g.bvb._drm
    readonly method_7296: () => number;

    // 789 obf: g.bvb._wkt
    readonly method_7283: () => number;

    // 789 obf: g.bvb.read
    readonly read: (arg0: Packet, arg1: number) => number;

    // 789 obf: g.bvb.write
    readonly write: (arg0: ArrayBuffer) => undefined;

    // 789 obf: g.bvb._wku
    readonly method_7297: (arg0: unknown, arg1: unknown) => undefined;

    // 789 obf: g.bvb.close
    readonly close: () => void;

    // 789 obf: g.bvb._wkv
    readonly method_7298: () => void;

    // 789 obf: g.bvb._tue
    readonly method_7282: () => undefined;

    // 789 obf: g.bvb._wkw
    readonly method_7299: () => {
        available: number;
        writesFromServer: number;
        readsFromClient: number;
        writesFromClient: number;
        sendTime: number;
        field_9647: number;
        field_9648: number;
        totalBytesRead: number;
        totalBytesWritten: number;
    };

    // 789 obf: g.bvb.<init>
    constructor(arg0: {
        // 789 obf: g.inBufferSize
        inBufferSize: number;
        // 789 obf: g.outBufferSize
        outBufferSize: number;
        // 789 obf: g.bufferWrites
        bufferWrites?: boolean;
        // 789 obf: g.url
        url: unknown;
        // 789 obf: g.protocol
        protocol: string;
    }) {
        let method_8067: () => void;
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
            var10!.method_7256();
            var11!.method_7256();
        };
        var9.onmessage = (arg0: {
            // 789 obf: g.data
            data: ArrayBuffer;
        }): void => {
            if (var10 !== undefined) {
                var10.method_7295(arg0.data, arg0.data.byteLength);
                var13++;
                var16 += arg0.data.byteLength;
            }
        };
        var9.onerror = (): void => {
            method_8067();
        };
        var9.onclose = (): void => {
            method_8067();
        };
        method_8067 = (): void => {
            if (var10 !== undefined && var10.method_7283() === 0) {
                var10.method_7256();
                var10 = undefined;
            }
            if (var11 !== undefined) {
                var11.method_7256();
                var11 = undefined;
            }
            if (var9 !== undefined) {
                var9.close();
                var9 = undefined;
            }
            var8 = var7;
        };
        this.field_9644 = var5;
        this.field_9645 = var6;
        this.field_9646 = var7;
        this.method_7296 = () => {
            return var8;
        };
        this.method_7283 = () => {
            if (var10 === undefined) {
                return -1;
            }
            return var10.method_7283();
        };
        this.read = (arg0: Packet, arg1: number) => {
            if (var10 === undefined) {
                return -1;
            }
            var14++;
            const var1 = var10.method_7283();
            let var2 = 0;
            if (var1 >= arg1) {
                var10.getData(arg0, arg1);
                var2 = arg1;
            } else {
                var10.getData(arg0, var1);
                var2 = var1;
            }
            if (var8 === var7 && var10.method_7283() === 0) {
                var10.method_7256();
                var10 = undefined;
            }
            return var2;
        };
        this.write = (arg0: ArrayBuffer) => {
            if (var8 === var7) {
                return;
            } else if (var12) {
                var11!.method_7295(arg0, arg0.byteLength);
            } else {
                var9!.send(arg0);
            }
        };
        this.method_7297 = (arg0: unknown, arg1: unknown) => {
            if (var8 === var7) {
                return;
            } else if (var12) {
                (var11!.method_7295 as (arg0_2: typeof arg0, arg1_2: typeof arg1) => void)(arg0, arg1);
            } else {
                throw new Error('1633 ');
            }
        };
        this.close = () => {
            method_8067();
        };
        this.method_7298 = () => {
            var9 = undefined;
            var8 = var7;
        };
        this.method_7282 = () => {
            if (var8 === var7) {
                return;
            } else {
                const var1 = var11!.method_7283();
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
        this.method_7299 = () => {
            return {
                available: var19(),
                writesFromServer: var13,
                readsFromClient: var14,
                writesFromClient: var15,
                sendTime: var18,
                field_9647: var18 / var15,
                field_9648: var9 === undefined ? 0 : var9.bufferedAmount,
                totalBytesRead: var16,
                totalBytesWritten: var17
            };
        };
        const var19 = this.method_7283;
    }
}
