import { Packet } from '../../bytepacking/Packet';
import { class_17 } from '../../unidentified/class_17';

// 789 obf: bootstrap.bbi.a
// 789 obf: bootstrap.bbi
export class ClientSocket {
    // 789 obf: bootstrap.bbi._vue
    readonly field_2479: number;

    // 789 obf: bootstrap.bbi._vug
    readonly field_2480: number;

    // 789 obf: bootstrap.bbi._vuh
    readonly field_2481: number;

    // 789 obf: bootstrap.bbi._dpx
    readonly method_2213: () => number;

    // 789 obf: bootstrap.bbi._vuj
    readonly method_2079: () => number;

    // 789 obf: bootstrap.bbi.read
    readonly read: (arg0: Packet, arg1: number) => number;

    // 789 obf: bootstrap.bbi.write
    readonly write: (arg0: ArrayBuffer) => undefined;

    // 789 obf: bootstrap.bbi._vuk
    readonly method_2214: (arg0: unknown, arg1: unknown) => undefined;

    // 789 obf: bootstrap.bbi.close
    readonly close: () => void;

    // 789 obf: bootstrap.bbi._vum
    readonly method_2215: () => void;

    // 789 obf: bootstrap.bbi._tga
    readonly method_2216: () => undefined;

    // 789 obf: bootstrap.bbi._vuo
    readonly method_2217: () => {
        available: number;
        writesFromServer: number;
        readsFromClient: number;
        writesFromClient: number;
        sendTime: number;
        field_2482: number;
        field_2483: number;
        totalBytesRead: number;
        totalBytesWritten: number;
    };

    // 789 obf: bootstrap.bbi.<init>
    constructor(arg0: {
        // 789 obf: bootstrap.inBufferSize
        inBufferSize: number;
        // 789 obf: bootstrap.outBufferSize
        outBufferSize: number;
        // 789 obf: bootstrap.bufferWrites
        bufferWrites: boolean;
        // 789 obf: bootstrap.url
        url: string;
        // 789 obf: bootstrap.protocol
        protocol: string;
    }) {
        let method_7698: () => void;
        const var3 = false;
        const var4 = false;
        const var5 = 1;
        const var6 = 2;
        const var7 = 3;
        let var8 = var5;
        let var9: WebSocket | undefined;
        let var10: class_17 | undefined;
        let var11: class_17 | undefined;
        let var12 = true;
        let var13 = 0;
        let var14 = 0;
        let var15 = 0;
        let var16 = 0;
        let var17 = 0;
        let var18 = 0;
        var10 = new class_17({ size: arg0.inBufferSize });
        var11 = new class_17({ size: arg0.outBufferSize });
        if (arg0.bufferWrites !== undefined) {
            var12 = arg0.bufferWrites;
        }
        var9 = new WebSocket(arg0.url, arg0.protocol);
        var9.binaryType = 'arraybuffer';
        var9.onopen = (): void => {
            var8 = var6;
            var10!.method_444();
            var11!.method_444();
        };
        var9.onmessage = (arg0: {
            // 789 obf: bootstrap.data
            data: ArrayBuffer;
        }): void => {
            if (var10 !== undefined) {
                var10.method_2080(arg0.data, arg0.data.byteLength);
                var13++;
                var16 += arg0.data.byteLength;
            }
        };
        var9.onerror = (): void => {
            method_7698();
        };
        var9.onclose = (): void => {
            method_7698();
        };
        method_7698 = (): void => {
            if (var10 !== undefined && var10.method_2079() === 0) {
                var10.method_444();
                var10 = undefined;
            }
            if (var11 !== undefined) {
                var11.method_444();
                var11 = undefined;
            }
            if (var9 !== undefined) {
                var9.close();
                var9 = undefined;
            }
            var8 = var7;
        };
        this.field_2479 = var5;
        this.field_2480 = var6;
        this.field_2481 = var7;
        this.method_2213 = () => {
            return var8;
        };
        this.method_2079 = () => {
            if (var10 === undefined) {
                return -1;
            }
            return var10.method_2079();
        };
        this.read = (arg0: Packet, arg1: number) => {
            if (var10 === undefined) {
                return -1;
            }
            var14++;
            const var1 = var10.method_2079();
            let var2 = 0;
            if (var1 >= arg1) {
                var10.getData(arg0, arg1);
                var2 = arg1;
            } else {
                var10.getData(arg0, var1);
                var2 = var1;
            }
            if (var8 === var7 && var10.method_2079() === 0) {
                var10.method_444();
                var10 = undefined;
            }
            return var2;
        };
        this.write = (arg0: ArrayBuffer) => {
            if (var8 === var7) {
                return;
            } else if (var12) {
                var11!.method_2080(arg0, arg0.byteLength);
            } else {
                var9!.send(arg0);
            }
        };
        this.method_2214 = (arg0: unknown, arg1: unknown) => {
            if (var8 === var7) {
                return;
            } else if (var12) {
                (var11!.method_2080 as (arg0_2: typeof arg0, arg1_2: typeof arg1) => void)(arg0, arg1);
            } else {
                throw new Error('1313 ');
            }
        };
        this.close = () => {
            method_7698();
        };
        this.method_2215 = () => {
            var9 = undefined;
            var8 = var7;
        };
        this.method_2216 = () => {
            if (var8 === var7) {
                return;
            } else {
                const var1 = var11!.method_2079();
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
        this.method_2217 = () => {
            return {
                available: var19(),
                writesFromServer: var13,
                readsFromClient: var14,
                writesFromClient: var15,
                sendTime: var18,
                field_2482: var18 / var15,
                field_2483: var9 === undefined ? 0 : var9.bufferedAmount,
                totalBytesRead: var16,
                totalBytesWritten: var17
            };
        };
        const var19 = this.method_2079;
    }
}
