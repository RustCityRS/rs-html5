import { Packet } from '../../bytepacking/Packet';
import { class_127 } from '../../unidentified/class_127';

// 783 obf: bootstrap.beh.a
// 783 obf: bootstrap.beh
export class ClientSocket {
    // 783 obf: bootstrap.beh._vgo
    readonly field_3201: number;

    // 783 obf: bootstrap.beh._vgq
    readonly field_3202: number;

    // 783 obf: bootstrap.beh._vgs
    readonly field_3203: number;

    // 783 obf: bootstrap.beh._dou
    readonly method_1769: () => number;

    // 783 obf: bootstrap.beh._vgt
    readonly method_1762: () => number;

    // 783 obf: bootstrap.beh.read
    readonly read: (arg0: Packet, arg1: number) => number;

    // 783 obf: bootstrap.beh.write
    readonly write: (arg0: ArrayBuffer) => undefined;

    // 783 obf: bootstrap.beh._vgv
    readonly method_2844: (arg0: unknown, arg1: unknown) => undefined;

    // 783 obf: bootstrap.beh.close
    readonly close: () => void;

    // 783 obf: bootstrap.beh._vgx
    readonly method_2845: () => void;

    // 783 obf: bootstrap.beh._swk
    readonly method_2683: () => undefined;

    // 783 obf: bootstrap.beh._vgz
    readonly method_2846: () => {
        available: number;
        writesFromServer: number;
        readsFromClient: number;
        writesFromClient: number;
        sendTime: number;
        field_3204: number;
        field_3205: number;
        totalBytesRead: number;
        totalBytesWritten: number;
    };

    // 783 obf: bootstrap.beh.<init>
    constructor(arg0: {
        // 783 obf: bootstrap.inBufferSize
        inBufferSize: number;
        // 783 obf: bootstrap.outBufferSize
        outBufferSize: number;
        // 783 obf: bootstrap.bufferWrites
        bufferWrites: boolean;
        // 783 obf: bootstrap.url
        url: string;
        // 783 obf: bootstrap.protocol
        protocol: string;
    }) {
        let method_7616: () => void;
        const var3 = false;
        const var4 = false;
        const var5 = 1;
        const var6 = 2;
        const var7 = 3;
        let var8 = var5;
        let var9: WebSocket | undefined;
        let var10: class_127 | undefined;
        let var11: class_127 | undefined;
        let var12 = true;
        let var13 = 0;
        let var14 = 0;
        let var15 = 0;
        let var16 = 0;
        let var17 = 0;
        let var18 = 0;
        var10 = new class_127({ size: arg0.inBufferSize });
        var11 = new class_127({ size: arg0.outBufferSize });
        if (arg0.bufferWrites !== undefined) {
            var12 = arg0.bufferWrites;
        }
        var9 = new WebSocket(arg0.url, arg0.protocol);
        var9.binaryType = 'arraybuffer';
        var9.onopen = (): void => {
            var8 = var6;
            var10!.method_388();
            var11!.method_388();
        };
        var9.onmessage = (arg0: {
            // 783 obf: bootstrap.data
            data: ArrayBuffer;
        }): void => {
            if (var10 !== undefined) {
                var10.method_1763(arg0.data, arg0.data.byteLength);
                var13++;
                var16 += arg0.data.byteLength;
            }
        };
        var9.onerror = (): void => {
            method_7616();
        };
        var9.onclose = (): void => {
            method_7616();
        };
        method_7616 = (): void => {
            if (var10 !== undefined && var10.method_1762() === 0) {
                var10.method_388();
                var10 = undefined;
            }
            if (var11 !== undefined) {
                var11.method_388();
                var11 = undefined;
            }
            if (var9 !== undefined) {
                var9.close();
                var9 = undefined;
            }
            var8 = var7;
        };
        this.field_3201 = var5;
        this.field_3202 = var6;
        this.field_3203 = var7;
        this.method_1769 = () => {
            return var8;
        };
        this.method_1762 = () => {
            if (var10 === undefined) {
                return -1;
            }
            return var10.method_1762();
        };
        this.read = (arg0: Packet, arg1: number) => {
            if (var10 === undefined) {
                return -1;
            }
            var14++;
            const var1 = var10.method_1762();
            let var2 = 0;
            if (var1 >= arg1) {
                var10.getData(arg0, arg1);
                var2 = arg1;
            } else {
                var10.getData(arg0, var1);
                var2 = var1;
            }
            if (var8 === var7 && var10.method_1762() === 0) {
                var10.method_388();
                var10 = undefined;
            }
            return var2;
        };
        this.write = (arg0: ArrayBuffer) => {
            if (var8 === var7) {
                return;
            } else if (var12) {
                var11!.method_1763(arg0, arg0.byteLength);
            } else {
                var9!.send(arg0);
            }
        };
        this.method_2844 = (arg0: unknown, arg1: unknown) => {
            if (var8 === var7) {
                return;
            } else if (var12) {
                (var11!.method_1763 as (arg0_2: typeof arg0, arg1_2: typeof arg1) => void)(arg0, arg1);
            } else {
                throw new Error('1772 ');
            }
        };
        this.close = () => {
            method_7616();
        };
        this.method_2845 = () => {
            var9 = undefined;
            var8 = var7;
        };
        this.method_2683 = () => {
            if (var8 === var7) {
                return;
            } else {
                const var1 = var11!.method_1762();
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
        this.method_2846 = () => {
            return {
                available: var19(),
                writesFromServer: var13,
                readsFromClient: var14,
                writesFromClient: var15,
                sendTime: var18,
                field_3204: var18 / var15,
                field_3205: var9 === undefined ? 0 : var9.bufferedAmount,
                totalBytesRead: var16,
                totalBytesWritten: var17
            };
        };
        const var19 = this.method_1762;
    }
}
