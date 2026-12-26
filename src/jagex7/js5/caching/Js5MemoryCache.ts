import { Packet } from '../../bytepacking/Packet';
import { LRUCache } from '../../datastructure/LRUCache';
import { Js5GroupCodec } from '../compression/Js5GroupCodec';

// 831 obf: bootstrap.lm.c
const field_5215 = false;
// 831 obf: bootstrap.lm.d
const field_5216 = true;
// 831 obf: bootstrap.lm
export class Js5MemoryCache {
    // 831 obf: bootstrap.lm._hqn
    private readonly field_1621: LRUCache;
    // 831 obf: bootstrap.lm._hqo
    readonly field_1620: number;

    // 831 obf: bootstrap.lm.<init>
    constructor(arg0: {
        // 831 obf: bootstrap._qn
        cacheSize: number;
        // 831 obf: bootstrap._hqo
        field_1620: number;
    }) {
        if (arg0.cacheSize === undefined || arg0.field_1620 === undefined) {
            throw new Error('242 ');
        }
        const var1 = { cacheSize: arg0.cacheSize };
        this.field_1621 = new LRUCache(var1);
        this.field_1620 = arg0.field_1620;
    }

    // 831 obf: bootstrap.lm._hqp
    method_161(): number {
        return this.field_1621.method_161();
    }

    // 831 obf: bootstrap.lm._hqr
    method_1153(arg0: number, arg1: number, arg2: unknown, arg3: unknown, arg4: ArrayBuffer): void {
        const var1 = {
            field_1622: arg2,
            field_1623: arg3,
            groupData: arg4
        };
        this.field_1621.put(var1, arg4.byteLength, method_4487(arg0, arg1));
    }

    // 831 obf: bootstrap.lm._hqu
    method_1195(
        arg0: number,
        arg1: number,
        arg2: number,
        arg3: {
            // 831 obf: bootstrap._nji
            method_1158: (arg0: number) => number;

            // 831 obf: bootstrap._njh
            method_1157: (arg0: number) => number;

            // 831 obf: bootstrap._nje
            method_1192: (arg0: number) => number;

            // 831 obf: bootstrap._njs
            method_1193: (arg0: number) => boolean;

            // 831 obf: bootstrap._njr
            method_1194: (arg0: number) => number[];
        }
    ): ArrayBuffer | undefined {
        const var1 = this.field_1621.find(method_4487(arg0, arg1));
        if (var1 === null) {
            return undefined;
        }
        if ((var1 as { field_1622: unknown }).field_1622 !== arg3.method_1158(arg1) || (var1 as { field_1623: unknown }).field_1623 !== arg3.method_1157(arg1)) {
            this.method_1152(arg0, arg1);
            return undefined;
        }
        const var2 = new Packet(undefined, (var1 as { groupData: ArrayBuffer | undefined }).groupData);
        if (arg3.method_1192(arg1) === 1) {
            return (var1 as { groupData: { slice: (arg0: number) => ArrayBuffer | undefined } }).groupData.slice(0);
        }
        let var3: number | undefined;
        if (arg3.method_1193(arg1)) {
            var3 = arg2;
        } else {
            const var4 = (parseInt as ((arg0: number) => number) & typeof parseInt)(arg2);
            const var5 = arg3.method_1194(arg1);
            for (let var6 = 0; var6 < var5.length; var6++) {
                if (var4 === var5[var6]) {
                    var3 = var6;
                    break;
                }
            }
            if (var3 === undefined) {
                throw new Error('243 ' + arg2 + '243 ' + var4 + '243 ');
            }
        }
        return Js5GroupCodec.method_1191(var2, var3);
    }

    // 831 obf: bootstrap.lm.getFile
    getFile(
        arg0: number,
        arg1: number,
        arg2: number,
        arg3: {
            // 831 obf: bootstrap._nji
            method_1158: (arg0: number) => number;

            // 831 obf: bootstrap._njh
            method_1157: (arg0: number) => number;

            // 831 obf: bootstrap._nje
            method_1192: (arg0: number) => number;

            // 831 obf: bootstrap._njs
            method_1193: (arg0: number) => boolean;

            // 831 obf: bootstrap._njr
            method_1194: (arg0: number) => number[];
        }
    ): Packet | undefined {
        const var1 = this.method_1195(arg0, arg1, arg2, arg3);
        if (var1 === undefined) {
            return undefined;
        }
        return new Packet(undefined, var1);
    }

    // 831 obf: bootstrap.lm._hqw
    method_1196(
        arg0: number,
        arg1: number,
        arg2: number,
        arg3: {
            // 831 obf: bootstrap._nji
            method_1158: (arg0: number) => number;

            // 831 obf: bootstrap._njh
            method_1157: (arg0: number) => number;

            // 831 obf: bootstrap._nje
            method_1192: (arg0: number) => number;

            // 831 obf: bootstrap._njs
            method_1193: (arg0: number) => boolean;

            // 831 obf: bootstrap._njr
            method_1194: (arg0: number) => number[];
        }
    ): boolean {
        const var1 = this.method_1195(arg0, arg1, arg2, arg3);
        if (var1 === undefined) {
            return false;
        }
        return true;
    }

    // 831 obf: bootstrap.lm._hqx
    method_1152(arg0: number, arg1: number): void {
        this.field_1621.remove(method_4487(arg0, arg1));
    }

    // 831 obf: bootstrap.lm._hqz
    method_1156(): void {
        this.field_1621.method_154();
    }

    // 831 obf: bootstrap.lm._pz
    service(): void {
        this.field_1621.method_160(this.field_1620);
    }

    // 831 obf: bootstrap.lm._duf
    method_1147(): string {
        return 'Mem:' + Math.floor(this.field_1621.getRemaining() / 1048576) + 'M';
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 831 obf: bootstrap.lm.a
const method_4487 = (arg0: number, arg1: number): number => arg0 + Math.pow(2, 8) * arg1;
