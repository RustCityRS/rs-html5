import { Packet } from '../../bytepacking/Packet';
import { class_80 } from '../../unidentified/class_80';

// 780 obf: bootstrap.qc.a
// 780 obf: bootstrap.qc
export class ClientSocket {
    // 780 obf: bootstrap.qc._vfh
    readonly field_3273: number;

    // 780 obf: bootstrap.qc._vfj
    readonly field_3274: number;

    // 780 obf: bootstrap.qc._vfl
    readonly field_3275: number;

    // 780 obf: bootstrap.qc._dpp
    readonly method_1771: () => number;

    // 780 obf: bootstrap.qc._vfn
    readonly method_2913: () => number;

    // 780 obf: bootstrap.qc.read
    readonly read: (arg0: Packet, arg1: number) => number;

    // 780 obf: bootstrap.qc.write
    readonly write: (arg0: ArrayBuffer) => undefined;

    // 780 obf: bootstrap.qc._vfo
    readonly method_2915: (arg0: unknown, arg1: unknown) => undefined;

    // 780 obf: bootstrap.qc.close
    readonly close: () => void;

    // 780 obf: bootstrap.qc._vfq
    readonly method_2916: () => void;

    // 780 obf: bootstrap.qc._svf
    readonly method_2892: () => undefined;

    // 780 obf: bootstrap.qc._vfr
    readonly method_2917: () => {
        available: number;
        writesFromServer: number;
        readsFromClient: number;
        writesFromClient: number;
        sendTime: number;
        field_3276: number;
        field_3277: number;
        totalBytesRead: number;
        totalBytesWritten: number;
    };

    // 780 obf: bootstrap.qc.<init>
    constructor(arg0: {
        // 780 obf: bootstrap.inBufferSize
        inBufferSize: number;
        // 780 obf: bootstrap.outBufferSize
        outBufferSize: number;
        // 780 obf: bootstrap.bufferWrites
        bufferWrites: boolean;
        // 780 obf: bootstrap.url
        url: string;
        // 780 obf: bootstrap.protocol
        protocol: string;
    }) {
        let method_7652: () => void;
        const var3 = false;
        const var4 = false;
        const var5 = 1;
        const var6 = 2;
        const var7 = 3;
        let var8 = var5;
        let var9: WebSocket | undefined;
        let var10: class_80 | undefined;
        let var11: class_80 | undefined;
        let var12 = true;
        let var13 = 0;
        let var14 = 0;
        let var15 = 0;
        let var16 = 0;
        let var17 = 0;
        let var18 = 0;
        var10 = new class_80({ size: arg0.inBufferSize });
        var11 = new class_80({ size: arg0.outBufferSize });
        if (arg0.bufferWrites !== undefined) {
            var12 = arg0.bufferWrites;
        }
        var9 = new WebSocket(arg0.url, arg0.protocol);
        var9.binaryType = 'arraybuffer';
        var9.onopen = (): void => {
            var8 = var6;
            var10!.method_179();
            var11!.method_179();
        };
        var9.onmessage = (arg0: {
            // 780 obf: bootstrap.data
            data: ArrayBuffer;
        }): void => {
            if (var10 !== undefined) {
                var10.method_2914(arg0.data, arg0.data.byteLength);
                var13++;
                var16 += arg0.data.byteLength;
            }
        };
        var9.onerror = (): void => {
            method_7652();
        };
        var9.onclose = (): void => {
            method_7652();
        };
        method_7652 = (): void => {
            if (var10 !== undefined && var10.method_2913() === 0) {
                var10.method_179();
                var10 = undefined;
            }
            if (var11 !== undefined) {
                var11.method_179();
                var11 = undefined;
            }
            if (var9 !== undefined) {
                var9.close();
                var9 = undefined;
            }
            var8 = var7;
        };
        this.field_3273 = var5;
        this.field_3274 = var6;
        this.field_3275 = var7;
        this.method_1771 = () => {
            return var8;
        };
        this.method_2913 = () => {
            if (var10 === undefined) {
                return -1;
            }
            return var10.method_2913();
        };
        this.read = (arg0: Packet, arg1: number) => {
            if (var10 === undefined) {
                return -1;
            }
            var14++;
            const var1 = var10.method_2913();
            let var2 = 0;
            if (var1 >= arg1) {
                var10.getData(arg0, arg1);
                var2 = arg1;
            } else {
                var10.getData(arg0, var1);
                var2 = var1;
            }
            if (var8 === var7 && var10.method_2913() === 0) {
                var10.method_179();
                var10 = undefined;
            }
            return var2;
        };
        this.write = (arg0: ArrayBuffer) => {
            if (var8 === var7) {
                return;
            } else if (var12) {
                var11!.method_2914(arg0, arg0.byteLength);
            } else {
                var9!.send(arg0);
            }
        };
        this.method_2915 = (arg0: unknown, arg1: unknown) => {
            if (var8 === var7) {
                return;
            } else if (var12) {
                (var11!.method_2914 as (arg0_2: typeof arg0, arg1_2: typeof arg1) => void)(arg0, arg1);
            } else {
                throw new Error('1487 ');
            }
        };
        this.close = () => {
            method_7652();
        };
        this.method_2916 = () => {
            var9 = undefined;
            var8 = var7;
        };
        this.method_2892 = () => {
            if (var8 === var7) {
                return;
            } else {
                const var1 = var11!.method_2913();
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
        };
        this.method_2917 = () => {
            return {
                available: var19(),
                writesFromServer: var13,
                readsFromClient: var14,
                writesFromClient: var15,
                sendTime: var18,
                field_3276: var18 / var15,
                field_3277: var9 === undefined ? 0 : var9.bufferedAmount,
                totalBytesRead: var16,
                totalBytesWritten: var17
            };
        };
        const var19 = this.method_2913;
    }
}
