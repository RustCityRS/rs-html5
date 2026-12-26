import { Packet } from '../../bytepacking/Packet';
import { LRUCache } from '../../datastructure/LRUCache';
import { Js5GroupCodec } from '../compression/Js5GroupCodec';

// 789 obf: bootstrap.gn.c
const field_4973 = false;
// 789 obf: bootstrap.gn.d
const field_4974 = true;
// 789 obf: bootstrap.gn
export class Js5MemoryCache {
    // 789 obf: bootstrap.gn._hky
    private readonly field_1234: LRUCache;
    // 789 obf: bootstrap.gn._hla
    readonly field_1233: number;

    // 789 obf: bootstrap.gn.<init>
    constructor(arg0: {
        // 789 obf: bootstrap._pz
        cacheSize: number;
        // 789 obf: bootstrap._hla
        field_1233: number;
    }) {
        if (arg0.cacheSize === undefined || arg0.field_1233 === undefined) {
            throw new Error('671 ');
        }
        const var1 = { cacheSize: arg0.cacheSize };
        this.field_1234 = new LRUCache(var1);
        this.field_1233 = arg0.field_1233;
    }

    // 789 obf: bootstrap.gn._hlc
    method_589(): number {
        return this.field_1234.method_589();
    }

    // 789 obf: bootstrap.gn._hle
    method_1156(arg0: number, arg1: number, arg2: unknown, arg3: unknown, arg4: ArrayBuffer): void {
        const var1 = {
            field_1235: arg2,
            field_1236: arg3,
            groupData: arg4
        };
        this.field_1234.put(var1, arg4.byteLength, method_4409(arg0, arg1));
    }

    // 789 obf: bootstrap.gn._hlj
    method_1157(
        arg0: number,
        arg1: number,
        arg2: number,
        arg3: {
            // 789 obf: bootstrap._mvy
            method_1151: (arg0: number) => number;

            // 789 obf: bootstrap._mvw
            method_1152: (arg0: number) => number;

            // 789 obf: bootstrap._mvr
            method_1153: (arg0: number) => number;

            // 789 obf: bootstrap._mwh
            method_1154: (arg0: number) => boolean;

            // 789 obf: bootstrap._mwg
            method_1155: (arg0: number) => number[];
        }
    ): ArrayBuffer | undefined {
        const var1 = this.field_1234.find(method_4409(arg0, arg1));
        if (var1 === null) {
            return undefined;
        }
        if ((var1 as { field_1235: unknown }).field_1235 !== arg3.method_1151(arg1) || (var1 as { field_1236: unknown }).field_1236 !== arg3.method_1152(arg1)) {
            this.method_1159(arg0, arg1);
            return undefined;
        }
        const var2 = new Packet(undefined, (var1 as { groupData: ArrayBuffer | undefined }).groupData);
        if (arg3.method_1153(arg1) === 1) {
            return (var1 as { groupData: { slice: (arg0: number) => ArrayBuffer | undefined } }).groupData.slice(0);
        }
        let var3: number | undefined;
        if (arg3.method_1154(arg1)) {
            var3 = arg2;
        } else {
            const var4 = (parseInt as ((arg0: number) => number) & typeof parseInt)(arg2);
            const var5 = arg3.method_1155(arg1);
            for (let var6 = 0; var6 < var5.length; var6++) {
                if (var4 === var5[var6]) {
                    var3 = var6;
                    break;
                }
            }
            if (var3 === undefined) {
                throw new Error('672 ' + arg2 + '672 ' + var4 + '672 ');
            }
        }
        return Js5GroupCodec.method_1133(var2, var3);
    }

    // 789 obf: bootstrap.gn.getFile
    getFile(
        arg0: number,
        arg1: number,
        arg2: number,
        arg3: {
            // 789 obf: bootstrap._mvy
            method_1151: (arg0: number) => number;

            // 789 obf: bootstrap._mvw
            method_1152: (arg0: number) => number;

            // 789 obf: bootstrap._mvr
            method_1153: (arg0: number) => number;

            // 789 obf: bootstrap._mwh
            method_1154: (arg0: number) => boolean;

            // 789 obf: bootstrap._mwg
            method_1155: (arg0: number) => number[];
        }
    ): Packet | undefined {
        const var1 = this.method_1157(arg0, arg1, arg2, arg3);
        if (var1 === undefined) {
            return undefined;
        }
        return new Packet(undefined, var1);
    }

    // 789 obf: bootstrap.gn._hlk
    method_1158(
        arg0: number,
        arg1: number,
        arg2: number,
        arg3: {
            // 789 obf: bootstrap._mvy
            method_1151: (arg0: number) => number;

            // 789 obf: bootstrap._mvw
            method_1152: (arg0: number) => number;

            // 789 obf: bootstrap._mvr
            method_1153: (arg0: number) => number;

            // 789 obf: bootstrap._mwh
            method_1154: (arg0: number) => boolean;

            // 789 obf: bootstrap._mwg
            method_1155: (arg0: number) => number[];
        }
    ): boolean {
        const var1 = this.method_1157(arg0, arg1, arg2, arg3);
        if (var1 === undefined) {
            return false;
        }
        return true;
    }

    // 789 obf: bootstrap.gn._hll
    method_1159(arg0: number, arg1: number): void {
        this.field_1234.remove(method_4409(arg0, arg1));
    }

    // 789 obf: bootstrap.gn._hlm
    method_1160(): void {
        this.field_1234.method_444();
    }

    // 789 obf: bootstrap.gn._ph
    method_138(): void {
        this.field_1234.method_588(this.field_1233);
    }

    // 789 obf: bootstrap.gn._dsm
    method_1126(): string {
        return 'Mem:' + Math.floor(this.field_1234.method_275() / 1048576) + 'M';
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 789 obf: bootstrap.gn.a
const method_4409 = (arg0: number, arg1: number): number => arg0 + Math.pow(2, 8) * arg1;
