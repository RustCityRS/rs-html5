import { Packet } from '../../bytepacking/Packet';
import { LRUCache } from '../../datastructure/LRUCache';
import { Js5GroupCodec } from '../compression/Js5GroupCodec';

// 854 obf: bootstrap.mu.c
const field_4951 = false;
// 854 obf: bootstrap.mu.d
const field_4952 = true;
// 854 obf: bootstrap.mu
export class Js5MemoryCache {
    // 854 obf: bootstrap.mu._hov
    private readonly field_1198: LRUCache;
    // 854 obf: bootstrap.mu._hox
    readonly field_1197: number;

    // 854 obf: bootstrap.mu.<init>
    constructor(arg0: {
        // 854 obf: bootstrap._qn
        cacheSize: number;
        // 854 obf: bootstrap._hox
        field_1197: number;
    }) {
        if (arg0.cacheSize === undefined || arg0.field_1197 === undefined) {
            throw new Error('1242 ');
        }
        const var1 = { cacheSize: arg0.cacheSize };
        this.field_1198 = new LRUCache(var1);
        this.field_1197 = arg0.field_1197;
    }

    // 854 obf: bootstrap.mu._hoz
    method_524(): number {
        return this.field_1198.method_524();
    }

    // 854 obf: bootstrap.mu._hpb
    method_1158(arg0: number, arg1: number, arg2: unknown, arg3: unknown, arg4: ArrayBuffer): void {
        const var1 = {
            field_1187: arg2,
            field_1186: arg3,
            groupData: arg4
        };
        this.field_1198.put(var1, arg4.byteLength, method_4414(arg0, arg1));
    }

    // 854 obf: bootstrap.mu._hpe
    method_1159(
        arg0: number,
        arg1: number,
        arg2: number,
        arg3: {
            // 854 obf: bootstrap._nik
            method_1011: (arg0: number) => number;

            // 854 obf: bootstrap._nii
            method_1010: (arg0: number) => number;

            // 854 obf: bootstrap._nie
            method_1008: (arg0: number) => number;

            // 854 obf: bootstrap._niu
            method_1019: (arg0: number) => boolean;

            // 854 obf: bootstrap._nis
            method_1017: (arg0: number) => number[];
        }
    ): ArrayBuffer | undefined {
        const var1 = this.field_1198.find(method_4414(arg0, arg1));
        if (var1 === null) {
            return undefined;
        }
        if ((var1 as { field_1187: unknown }).field_1187 !== arg3.method_1011(arg1) || (var1 as { field_1186: unknown }).field_1186 !== arg3.method_1010(arg1)) {
            this.method_1161(arg0, arg1);
            return undefined;
        }
        const var2 = Packet(undefined, (var1 as { groupData: ArrayBuffer | undefined }).groupData);
        if (arg3.method_1008(arg1) === 1) {
            return (var1 as { groupData: { slice: (arg0: number) => ArrayBuffer | undefined } }).groupData.slice(0);
        }
        let var3: number | undefined;
        if (arg3.method_1019(arg1)) {
            var3 = arg2;
        } else {
            const var4 = (parseInt as ((arg0: number) => number) & typeof parseInt)(arg2);
            const var5 = arg3.method_1017(arg1);
            for (let var6 = 0; var6 < var5.length; var6++) {
                if (var4 === var5[var6]) {
                    var3 = var6;
                    break;
                }
            }
            if (var3 === undefined) {
                throw new Error('1243 ' + arg2 + '1243 ' + var4 + '1243 ');
            }
        }
        return Js5GroupCodec.method_1156(var2, var3);
    }

    // 854 obf: bootstrap.mu.getFile
    getFile(
        arg0: number,
        arg1: number,
        arg2: number,
        arg3: {
            // 854 obf: bootstrap._nik
            method_1011: (arg0: number) => number;

            // 854 obf: bootstrap._nii
            method_1010: (arg0: number) => number;

            // 854 obf: bootstrap._nie
            method_1008: (arg0: number) => number;

            // 854 obf: bootstrap._niu
            method_1019: (arg0: number) => boolean;

            // 854 obf: bootstrap._nis
            method_1017: (arg0: number) => number[];
        }
    ): Packet | undefined {
        const var1 = this.method_1159(arg0, arg1, arg2, arg3);
        if (var1 === undefined) {
            return undefined;
        }
        return Packet(undefined, var1);
    }

    // 854 obf: bootstrap.mu._hpf
    method_1160(
        arg0: number,
        arg1: number,
        arg2: number,
        arg3: {
            // 854 obf: bootstrap._nik
            method_1011: (arg0: number) => number;

            // 854 obf: bootstrap._nii
            method_1010: (arg0: number) => number;

            // 854 obf: bootstrap._nie
            method_1008: (arg0: number) => number;

            // 854 obf: bootstrap._niu
            method_1019: (arg0: number) => boolean;

            // 854 obf: bootstrap._nis
            method_1017: (arg0: number) => number[];
        }
    ): boolean {
        const var1 = this.method_1159(arg0, arg1, arg2, arg3);
        if (var1 === undefined) {
            return false;
        }
        return true;
    }

    // 854 obf: bootstrap.mu._hph
    method_1161(arg0: number, arg1: number): void {
        this.field_1198.remove(method_4414(arg0, arg1));
    }

    // 854 obf: bootstrap.mu._hpj
    method_1162(): void {
        this.field_1198.method_64();
    }

    // 854 obf: bootstrap.mu._pu
    service(): void {
        this.field_1198.method_523(this.field_1197);
    }

    // 854 obf: bootstrap.mu._dru
    method_1021(): string {
        return 'Mem:' + Math.floor(this.field_1198.getRemaining() / 1048576) + 'M';
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 854 obf: bootstrap.mu.a
const method_4414 = (arg0: number, arg1: number): number => arg0 + Math.pow(2, 8) * arg1;
