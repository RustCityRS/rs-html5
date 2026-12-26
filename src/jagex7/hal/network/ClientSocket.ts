import { Packet } from '../../bytepacking/Packet';
import { class_59 } from '../../unidentified/class_59';

// 822 obf: bootstrap.bvb
export interface ClientSocket {
    // 822 obf: bootstrap.bvb._wkp
    field_1358: number;
    // 822 obf: bootstrap.bvb._wkq
    field_1359: number;
    // 822 obf: bootstrap.bvb._wks
    field_1360: number;

    // 822 obf: bootstrap.bvb._drm
    method_1420: () => number;

    // 822 obf: bootstrap.bvb._wkt
    method_1407: () => number;

    // 822 obf: bootstrap.bvb.read
    read: (arg0: unknown, arg1: number) => number;

    // 822 obf: bootstrap.bvb.write
    write: (arg0: ArrayBuffer) => undefined;

    // 822 obf: bootstrap.bvb._wku
    method_1421: (arg0: unknown, arg1: unknown) => undefined;

    // 822 obf: bootstrap.bvb.close
    close: () => void;

    // 822 obf: bootstrap.bvb._wkv
    method_1422: () => void;

    // 822 obf: bootstrap.bvb._tue
    method_1406: () => undefined;

    // 822 obf: bootstrap.bvb._wkw
    method_1423: () => {
        available: number;
        writesFromServer: number;
        readsFromClient: number;
        writesFromClient: number;
        sendTime: number;
        field_1361: number;
        field_1362: number;
        totalBytesRead: number;
        totalBytesWritten: number;
    };
}

// 822 obf: bootstrap.bvb.a
// 822 obf: bootstrap.bvb
export const ClientSocket = (arg0: {
    // 822 obf: bootstrap.inBufferSize
    inBufferSize: number;
    // 822 obf: bootstrap.outBufferSize
    outBufferSize: number;
    // 822 obf: bootstrap.bufferWrites
    bufferWrites: boolean;
    // 822 obf: bootstrap.url
    url: string;
    // 822 obf: bootstrap.protocol
    protocol: string;
}) => {
    let method_7811: () => void;

    const var3 = false;
    const var4 = false;
    const var5 = 1;

    const var6 = 2;

    const var7 = 3;

    let var8 = var5;
    let var9: WebSocket | undefined;
    let var10: class_59 | undefined;
    let var11: class_59 | undefined;
    let var12 = true;
    let var13 = 0;
    let var14 = 0;
    let var15 = 0;
    let var16 = 0;
    let var17 = 0;
    let var18 = 0;
    var10 = new class_59({ size: arg0.inBufferSize });
    var11 = new class_59({ size: arg0.outBufferSize });
    if (arg0.bufferWrites !== undefined) {
        var12 = arg0.bufferWrites;
    }
    var9 = new WebSocket(arg0.url, arg0.protocol);
    var9.binaryType = 'arraybuffer';
    var9.onopen = (): void => {
        var8 = var6;
        var10!.method_33();
        var11!.method_33();
    };

    var9.onmessage = (arg0: {
        // 822 obf: bootstrap.data
        data: ArrayBuffer;
    }): void => {
        if (var10 !== undefined) {
            var10.method_1419(arg0.data, arg0.data.byteLength);
            var13++;
            var16 += arg0.data.byteLength;
        }
    };

    var9.onerror = (): void => {
        method_7811();
    };

    var9.onclose = (): void => {
        method_7811();
    };

    method_7811 = (): void => {
        if (var10 !== undefined && var10.method_1407() === 0) {
            var10.method_33();
            var10 = undefined;
        }
        if (var11 !== undefined) {
            var11.method_33();
            var11 = undefined;
        }
        if (var9 !== undefined) {
            var9.close();
            var9 = undefined;
        }
        var8 = var7;
    };

    const var2 = {
        field_1358: var5,
        field_1359: var6,
        field_1360: var7,

        // 822 obf: bootstrap.bvb._drm
        method_1420(): number {
            return var8;
        },

        // 822 obf: bootstrap.bvb._wkt
        method_1407(): number {
            if (var10 === undefined) {
                return -1;
            }
            return var10.method_1407();
        },

        // 822 obf: bootstrap.bvb.read
        read(arg0: unknown, arg1: number): number {
            if (var10 === undefined) {
                return -1;
            }
            var14++;
            const var1 = var10.method_1407();
            let var2 = 0;
            if (var1 >= arg1) {
                (var10.getData as ((arg0_2: typeof arg0, arg1: number) => void) & typeof var10.getData)(arg0, arg1);
                var2 = arg1;
            } else {
                (var10.getData as ((arg0_2: typeof arg0, arg1: number) => void) & typeof var10.getData)(arg0, var1);
                var2 = var1;
            }
            if (var8 === var7 && var10.method_1407() === 0) {
                var10.method_33();
                var10 = undefined;
            }
            return var2;
        },

        // 822 obf: bootstrap.bvb.write
        write(arg0: ArrayBuffer) {
            if (var8 === var7) {
                return;
            } else if (var12) {
                var11!.method_1419(arg0, arg0.byteLength);
            } else {
                var9!.send(arg0);
            }
        },

        // 822 obf: bootstrap.bvb._wku
        method_1421(arg0: unknown, arg1: unknown) {
            if (var8 === var7) {
                return;
            } else if (var12) {
                (var11!.method_1419 as (arg0_2: typeof arg0, arg1_2: typeof arg1) => void)(arg0, arg1);
            } else {
                throw new Error('1633 ');
            }
        },

        // 822 obf: bootstrap.bvb.close
        close(): void {
            method_7811();
        },

        // 822 obf: bootstrap.bvb._wkv
        method_1422(): void {
            var9 = undefined;
            var8 = var7;
        },

        // 822 obf: bootstrap.bvb._tue
        method_1406() {
            if (var8 === var7) {
                return;
            } else {
                const var1 = var11!.method_1407();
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

        // 822 obf: bootstrap.bvb._wkw
        method_1423() {
            return {
                available: var19(),
                writesFromServer: var13,
                readsFromClient: var14,
                writesFromClient: var15,
                sendTime: var18,
                field_1361: var18 / var15,
                field_1362: var9 === undefined ? 0 : var9.bufferedAmount,
                totalBytesRead: var16,
                totalBytesWritten: var17
            };
        }
    } as ClientSocket;

    const var19 = var2.method_1407;

    return var2;
};
