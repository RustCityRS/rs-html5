import { Packet } from '../../bytepacking/Packet';
import { LRUCache } from '../../datastructure/LRUCache';
import { Js5GroupCodec } from '../compression/Js5GroupCodec';

// 855 obf: bootstrap.bha.c
const field_5401 = false;
// 855 obf: bootstrap.bha.d
const field_5402 = true;
// 855 obf: bootstrap.bha
export class Js5MemoryCache {
    // 855 obf: bootstrap.bha._hpi
    private readonly field_1818: LRUCache;
    // 855 obf: bootstrap.bha._hpk
    readonly field_1817: number;

    // 855 obf: bootstrap.bha.<init>
    constructor(arg0: {
        // 855 obf: bootstrap._qh
        cacheSize: number;
        // 855 obf: bootstrap._hpk
        field_1817: number;
    }) {
        if (arg0.cacheSize === undefined || arg0.field_1817 === undefined) {
            throw new Error('1033 ');
        }
        const var1 = { cacheSize: arg0.cacheSize };
        this.field_1818 = new LRUCache(var1);
        this.field_1817 = arg0.field_1817;
    }

    // 855 obf: bootstrap.bha._hpm
    method_455(): number {
        return this.field_1818.method_455();
    }

    // 855 obf: bootstrap.bha._hpo
    method_1582(arg0: number, arg1: number, arg2: unknown, arg3: unknown, arg4: ArrayBuffer): void {
        const var1 = {
            field_1799: arg2,
            field_1798: arg3,
            groupData: arg4
        };
        this.field_1818.put(var1, arg4.byteLength, method_4590(arg0, arg1));
    }

    // 855 obf: bootstrap.bha._hpt
    method_1583(
        arg0: number,
        arg1: number,
        arg2: number,
        arg3: {
            // 855 obf: bootstrap._nig
            method_1577: (arg0: number) => number;

            // 855 obf: bootstrap._nif
            method_1578: (arg0: number) => number;

            // 855 obf: bootstrap._nia
            method_1579: (arg0: number) => number;

            // 855 obf: bootstrap._nit
            method_1580: (arg0: number) => boolean;

            // 855 obf: bootstrap._nir
            method_1581: (arg0: number) => number[];
        }
    ): ArrayBuffer | undefined {
        const var1 = this.field_1818.find(method_4590(arg0, arg1));
        if (var1 === null) {
            return undefined;
        }
        if ((var1 as { field_1799: unknown }).field_1799 !== arg3.method_1577(arg1) || (var1 as { field_1798: unknown }).field_1798 !== arg3.method_1578(arg1)) {
            this.method_1585(arg0, arg1);
            return undefined;
        }
        const var2 = Packet(undefined, (var1 as { groupData: ArrayBuffer | undefined }).groupData);
        if (arg3.method_1579(arg1) === 1) {
            return (var1 as { groupData: { slice: (arg0: number) => ArrayBuffer | undefined } }).groupData.slice(0);
        }
        let var3: number | undefined;
        if (arg3.method_1580(arg1)) {
            var3 = arg2;
        } else {
            const var4 = (parseInt as ((arg0: number) => number) & typeof parseInt)(arg2);
            const var5 = arg3.method_1581(arg1);
            for (let var6 = 0; var6 < var5.length; var6++) {
                if (var4 === var5[var6]) {
                    var3 = var6;
                    break;
                }
            }
            if (var3 === undefined) {
                throw new Error('1034 ' + arg2 + '1034 ' + var4 + '1034 ');
            }
        }
        return Js5GroupCodec.method_1548(var2, var3);
    }

    // 855 obf: bootstrap.bha.getFile
    getFile(
        arg0: number,
        arg1: number,
        arg2: number,
        arg3: {
            // 855 obf: bootstrap._nig
            method_1577: (arg0: number) => number;

            // 855 obf: bootstrap._nif
            method_1578: (arg0: number) => number;

            // 855 obf: bootstrap._nia
            method_1579: (arg0: number) => number;

            // 855 obf: bootstrap._nit
            method_1580: (arg0: number) => boolean;

            // 855 obf: bootstrap._nir
            method_1581: (arg0: number) => number[];
        }
    ): Packet | undefined {
        const var1 = this.method_1583(arg0, arg1, arg2, arg3);
        if (var1 === undefined) {
            return undefined;
        }
        return Packet(undefined, var1);
    }

    // 855 obf: bootstrap.bha._hpv
    method_1584(
        arg0: number,
        arg1: number,
        arg2: number,
        arg3: {
            // 855 obf: bootstrap._nig
            method_1577: (arg0: number) => number;

            // 855 obf: bootstrap._nif
            method_1578: (arg0: number) => number;

            // 855 obf: bootstrap._nia
            method_1579: (arg0: number) => number;

            // 855 obf: bootstrap._nit
            method_1580: (arg0: number) => boolean;

            // 855 obf: bootstrap._nir
            method_1581: (arg0: number) => number[];
        }
    ): boolean {
        const var1 = this.method_1583(arg0, arg1, arg2, arg3);
        if (var1 === undefined) {
            return false;
        }
        return true;
    }

    // 855 obf: bootstrap.bha._hpx
    method_1585(arg0: number, arg1: number): void {
        this.field_1818.remove(method_4590(arg0, arg1));
    }

    // 855 obf: bootstrap.bha._hpz
    method_1586(): void {
        this.field_1818.method_380();
    }

    // 855 obf: bootstrap.bha._pn
    service(): void {
        this.field_1818.method_454(this.field_1817);
    }

    // 855 obf: bootstrap.bha._dri
    method_1542(): string {
        return 'Mem:' + Math.floor(this.field_1818.getRemaining() / 1048576) + 'M';
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 855 obf: bootstrap.bha.a
const method_4590 = (arg0: number, arg1: number): number => arg0 + Math.pow(2, 8) * arg1;
