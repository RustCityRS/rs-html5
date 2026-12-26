import { Packet } from '../../bytepacking/Packet';
import { LRUCache } from '../../datastructure/LRUCache';
import { Js5GroupCodec } from '../compression/Js5GroupCodec';

// 780 obf: bootstrap.fu.c
const field_4496 = false;
// 780 obf: bootstrap.fu.d
const field_4497 = true;
// 780 obf: bootstrap.fu
export class Js5MemoryCache {
    // 780 obf: bootstrap.fu._hiz
    private readonly field_747: LRUCache;
    // 780 obf: bootstrap.fu._hjb
    readonly field_746: number;

    // 780 obf: bootstrap.fu.<init>
    constructor(arg0: {
        // 780 obf: bootstrap._qb
        cacheSize: number;
        // 780 obf: bootstrap._hjb
        field_746: number;
    }) {
        if (arg0.cacheSize === undefined || arg0.field_746 === undefined) {
            throw new Error('857 ');
        }
        const var1 = { cacheSize: arg0.cacheSize };
        this.field_747 = new LRUCache(var1);
        this.field_746 = arg0.field_746;
    }

    // 780 obf: bootstrap.fu._hjc
    method_530(): number {
        return this.field_747.method_530();
    }

    // 780 obf: bootstrap.fu._hjd
    method_511(arg0: number, arg1: number, arg2: unknown, arg3: unknown, arg4: ArrayBuffer): void;
    method_511(this: Js5MemoryCache, arg0: number, arg1: number, arg2: unknown, arg3: number, arg4: ArrayBuffer): void {
        const var1 = {
            field_748: arg2,
            field_749: arg3,
            groupData: arg4
        };
        this.field_747.put(var1, arg4.byteLength, method_4138(arg0, arg1));
    }

    // 780 obf: bootstrap.fu._hjh
    method_531(
        arg0: number,
        arg1: number,
        arg2: number,
        arg3: {
            // 780 obf: bootstrap._mor
            method_495: (arg0: number) => number;

            // 780 obf: bootstrap._mop
            method_494: (arg0: number) => number;

            // 780 obf: bootstrap._mok
            method_491: (arg0: number) => number;

            // 780 obf: bootstrap._mpb
            method_503: (arg0: number) => boolean;

            // 780 obf: bootstrap._moz
            method_501: (arg0: number) => number[];
        }
    ): ArrayBuffer | undefined {
        const var1 = this.field_747.find(method_4138(arg0, arg1));
        if (var1 === null) {
            return undefined;
        }
        if ((var1 as { field_748: unknown }).field_748 !== arg3.method_495(arg1) || (var1 as { field_749: unknown }).field_749 !== arg3.method_494(arg1)) {
            this.method_509(arg0, arg1);
            return undefined;
        }
        const var2 = new Packet(undefined, (var1 as { groupData: ArrayBuffer | undefined }).groupData);
        if (arg3.method_491(arg1) === 1) {
            return (var1 as { groupData: { slice: (arg0: number) => ArrayBuffer | undefined } }).groupData.slice(0);
        }
        let var3: number | undefined;
        if (arg3.method_503(arg1)) {
            var3 = arg2;
        } else {
            const var4 = (parseInt as ((arg0: number) => number) & typeof parseInt)(arg2);
            const var5 = arg3.method_501(arg1);
            for (let var6 = 0; var6 < var5.length; var6++) {
                if (var4 === var5[var6]) {
                    var3 = var6;
                }
            }
            if (var3 === undefined) {
                throw new Error('858 ' + arg2 + '858 ' + var4 + '858 ');
            }
        }
        return Js5GroupCodec.method_525(var2, var3);
    }

    // 780 obf: bootstrap.fu.getFile
    getFile(
        arg0: number,
        arg1: number,
        arg2: number,
        arg3: {
            // 780 obf: bootstrap._mor
            method_495: (arg0: number) => number;

            // 780 obf: bootstrap._mop
            method_494: (arg0: number) => number;

            // 780 obf: bootstrap._mok
            method_491: (arg0: number) => number;

            // 780 obf: bootstrap._mpb
            method_503: (arg0: number) => boolean;

            // 780 obf: bootstrap._moz
            method_501: (arg0: number) => number[];
        }
    ): Packet | undefined {
        const var1 = this.method_531(arg0, arg1, arg2, arg3);
        if (var1 === undefined) {
            return undefined;
        }
        return new Packet(undefined, var1);
    }

    // 780 obf: bootstrap.fu._hji
    method_532(
        arg0: number,
        arg1: number,
        arg2: number,
        arg3: {
            // 780 obf: bootstrap._mor
            method_495: (arg0: number) => number;

            // 780 obf: bootstrap._mop
            method_494: (arg0: number) => number;

            // 780 obf: bootstrap._mok
            method_491: (arg0: number) => number;

            // 780 obf: bootstrap._mpb
            method_503: (arg0: number) => boolean;

            // 780 obf: bootstrap._moz
            method_501: (arg0: number) => number[];
        }
    ): boolean {
        const var1 = this.method_531(arg0, arg1, arg2, arg3);
        if (var1 === undefined) {
            return false;
        }
        return true;
    }

    // 780 obf: bootstrap.fu._hjj
    method_509(arg0: number, arg1: number): void {
        this.field_747.remove(method_4138(arg0, arg1));
    }

    // 780 obf: bootstrap.fu._hjk
    method_514(): void {
        this.field_747.method_179();
    }

    // 780 obf: bootstrap.fu._oy
    method_452(): void {
        this.field_747.method_529(this.field_746);
    }

    // 780 obf: bootstrap.fu._drw
    method_436(): string {
        return 'Mem:' + Math.floor(this.field_747.method_282() / 1048576) + 'M';
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 780 obf: bootstrap.fu.a
const method_4138 = (arg0: number, arg1: number): number => arg0 + Math.pow(2, 8) * arg1;
