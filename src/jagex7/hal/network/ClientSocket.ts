import { Packet } from '../../bytepacking/Packet';
import { class_13 } from '../../unidentified/class_13';
import { class_20 } from '../../unidentified/class_20';

// 855 obf: bootstrap.btd
export interface ClientSocket {
    // 855 obf: bootstrap.btd._wxv
    field_1691: number;
    // 855 obf: bootstrap.btd._wxw
    field_1692: number;
    // 855 obf: bootstrap.btd._wxx
    field_1693: number;

    // 855 obf: bootstrap.btd._dor
    method_1507: () => number;

    // 855 obf: bootstrap.btd._bej
    method_1505: () => number;

    // 855 obf: bootstrap.btd.read
    read: (arg0: unknown, arg1: number) => number;

    // 855 obf: bootstrap.btd.write
    write: (arg0: ArrayBuffer) => undefined;

    // 855 obf: bootstrap.btd._wxz
    method_1508: (arg0: unknown, arg1: unknown) => undefined;

    // 855 obf: bootstrap.btd.close
    close: () => void;

    // 855 obf: bootstrap.btd._wyb
    method_1509: () => void;

    // 855 obf: bootstrap.btd._ugl
    method_1510: () => undefined;

    // 855 obf: bootstrap.btd._wyd
    method_1511: () => {
        available: number;
        writesFromServer: number;
        readsFromClient: number;
        writesFromClient: number;
        sendTime: number;
        field_1694: number;
        field_1695: number;
        totalBytesRead: number;
        totalBytesWritten: number;
    };
}

// 855 obf: bootstrap.btd.a
// 855 obf: bootstrap.btd
export const ClientSocket = (arg0: {
    // 855 obf: bootstrap.outBufferSize
    outBufferSize: number;
    // 855 obf: bootstrap.bufferWrites
    bufferWrites?: boolean;
    // 855 obf: bootstrap.url
    url: unknown;
    // 855 obf: bootstrap.protocol
    protocol: string;
}) => {
    let method_7721: () => void;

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
        var10!.method_380();
        var11!.method_380();
    };

    var9.onmessage = (arg0: {
        // 855 obf: bootstrap.data
        data: ArrayBuffer;
    }): void => {
        if (var10 !== undefined) {
            var10.method_1506(arg0.data);
            var13++;
            var16 += arg0.data.byteLength;
        }
    };

    var9.onerror = (): void => {
        method_7721();
    };

    var9.onclose = (): void => {
        method_7721();
    };

    method_7721 = (): void => {
        if (var10 !== undefined && var10.method_1505() === 0) {
            var10.method_380();
            var10 = undefined;
        }
        if (var11 !== undefined) {
            var11.method_380();
            var11 = undefined;
        }
        if (var9 !== undefined) {
            var9.close();
            var9 = undefined;
        }
        var8 = var7;
    };

    const var2 = {
        field_1691: var5,
        field_1692: var6,
        field_1693: var7,

        // 855 obf: bootstrap.btd._dor
        method_1507(): number {
            return var8;
        },

        // 855 obf: bootstrap.btd._bej
        method_1505(): number {
            if (var10 === undefined) {
                return -1;
            }
            return var10.method_1505();
        },

        // 855 obf: bootstrap.btd.read
        read(arg0: unknown, arg1: number): number {
            if (var10 === undefined) {
                return -1;
            }
            var14++;
            const var1 = var10.method_1505();
            let var2 = 0;
            if (var1 >= arg1) {
                (var10.getData as ((arg0_2: typeof arg0, arg1: number) => void) & typeof var10.getData)(arg0, arg1);
                var2 = arg1;
            } else {
                (var10.getData as ((arg0_2: typeof arg0, arg1: number) => void) & typeof var10.getData)(arg0, var1);
                var2 = var1;
            }
            if (var8 === var7 && var10.method_1505() === 0) {
                var10.method_380();
                var10 = undefined;
            }
            return var2;
        },

        // 855 obf: bootstrap.btd.write
        write(arg0: ArrayBuffer) {
            if (var8 === var7) {
                return;
            } else if (var12) {
                var11!.method_1506(arg0, arg0.byteLength);
            } else {
                var9!.send(arg0);
            }
        },

        // 855 obf: bootstrap.btd._wxz
        method_1508(arg0: unknown, arg1: unknown) {
            if (var8 === var7) {
                return;
            } else if (var12) {
                (var11!.method_1506 as (arg0_2: typeof arg0, arg1_2: typeof arg1) => void)(arg0, arg1);
            } else {
                throw new Error('1704 ');
            }
        },

        // 855 obf: bootstrap.btd.close
        close(): void {
            method_7721();
        },

        // 855 obf: bootstrap.btd._wyb
        method_1509(): void {
            var9 = undefined;
            var8 = var7;
        },

        // 855 obf: bootstrap.btd._ugl
        method_1510() {
            if (var8 === var7) {
                return;
            } else {
                const var1 = var11!.method_1505();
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
        },

        // 855 obf: bootstrap.btd._wyd
        method_1511() {
            return {
                available: var19(),
                writesFromServer: var13,
                readsFromClient: var14,
                writesFromClient: var15,
                sendTime: var18,
                field_1694: var18 / var15,
                field_1695: var9 === undefined ? 0 : var9.bufferedAmount,
                totalBytesRead: var16,
                totalBytesWritten: var17
            };
        }
    } as ClientSocket;

    const var19 = var2.method_1505;

    return var2;
};
