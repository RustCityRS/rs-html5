import { Packet } from '../../bytepacking/Packet';
import { LRUCache } from '../../datastructure/LRUCache';
import { Js5GroupCodec } from '../compression/Js5GroupCodec';

// 783 obf: bootstrap.ls.c
const field_4403 = false;
// 783 obf: bootstrap.ls.d
const field_4404 = true;
// 783 obf: bootstrap.ls
export class Js5MemoryCache {
    // 783 obf: bootstrap.ls._hil
    private readonly field_608: LRUCache;
    // 783 obf: bootstrap.ls._him
    readonly field_607: number;

    // 783 obf: bootstrap.ls.<init>
    constructor(arg0: {
        // 783 obf: bootstrap._qb
        cacheSize: number;
        // 783 obf: bootstrap._him
        field_607: number;
    }) {
        if (arg0.cacheSize === undefined || arg0.field_607 === undefined) {
            throw new Error('1133 ');
        }
        const var1 = { cacheSize: arg0.cacheSize };
        this.field_608 = new LRUCache(var1);
        this.field_607 = arg0.field_607;
    }

    // 783 obf: bootstrap.ls._hio
    method_436(): number {
        return this.field_608.method_436();
    }

    // 783 obf: bootstrap.ls._hip
    method_556(arg0: number, arg1: number, arg2: unknown, arg3: unknown, arg4: ArrayBuffer): void {
        const var1 = {
            field_609: arg2,
            field_610: arg3,
            groupData: arg4
        };
        this.field_608.put(var1, arg4.byteLength, method_4065(arg0, arg1));
    }

    // 783 obf: bootstrap.ls._hiu
    method_565(
        arg0: number,
        arg1: number,
        arg2: number,
        arg3: {
            // 783 obf: bootstrap._mnz
            method_561: (arg0: number) => number;

            // 783 obf: bootstrap._mnx
            method_560: (arg0: number) => number;

            // 783 obf: bootstrap._mnr
            method_562: (arg0: number) => number;

            // 783 obf: bootstrap._moj
            method_563: (arg0: number) => boolean;

            // 783 obf: bootstrap._moh
            method_564: (arg0: number) => number[];
        }
    ): ArrayBuffer | undefined {
        const var1 = this.field_608.find(method_4065(arg0, arg1));
        if (var1 === null) {
            return undefined;
        }
        if ((var1 as { field_609: unknown }).field_609 !== arg3.method_561(arg1) || (var1 as { field_610: unknown }).field_610 !== arg3.method_560(arg1)) {
            this.method_554(arg0, arg1);
            return undefined;
        }
        const var2 = new Packet(undefined, (var1 as { groupData: ArrayBuffer | undefined }).groupData);
        if (arg3.method_562(arg1) === 1) {
            return (var1 as { groupData: { slice: (arg0: number) => ArrayBuffer | undefined } }).groupData.slice(0);
        }
        let var3: number | undefined;
        if (arg3.method_563(arg1)) {
            var3 = arg2;
        } else {
            const var4 = (parseInt as ((arg0: number) => number) & typeof parseInt)(arg2);
            const var5 = arg3.method_564(arg1);
            for (let var6 = 0; var6 < var5.length; var6++) {
                if (var4 === var5[var6]) {
                    var3 = var6;
                }
            }
            if (var3 === undefined) {
                throw new Error('1134 ' + arg2 + '1134 ' + var4 + '1134 ');
            }
        }
        return Js5GroupCodec.method_550(var2, var3);
    }

    // 783 obf: bootstrap.ls.getFile
    getFile(
        arg0: number,
        arg1: number,
        arg2: number,
        arg3: {
            // 783 obf: bootstrap._mnz
            method_561: (arg0: number) => number;

            // 783 obf: bootstrap._mnx
            method_560: (arg0: number) => number;

            // 783 obf: bootstrap._mnr
            method_562: (arg0: number) => number;

            // 783 obf: bootstrap._moj
            method_563: (arg0: number) => boolean;

            // 783 obf: bootstrap._moh
            method_564: (arg0: number) => number[];
        }
    ): Packet | undefined {
        const var1 = this.method_565(arg0, arg1, arg2, arg3);
        if (var1 === undefined) {
            return undefined;
        }
        return new Packet(undefined, var1);
    }

    // 783 obf: bootstrap.ls._hiv
    method_566(
        arg0: number,
        arg1: number,
        arg2: number,
        arg3: {
            // 783 obf: bootstrap._mnz
            method_561: (arg0: number) => number;

            // 783 obf: bootstrap._mnx
            method_560: (arg0: number) => number;

            // 783 obf: bootstrap._mnr
            method_562: (arg0: number) => number;

            // 783 obf: bootstrap._moj
            method_563: (arg0: number) => boolean;

            // 783 obf: bootstrap._moh
            method_564: (arg0: number) => number[];
        }
    ): boolean {
        const var1 = this.method_565(arg0, arg1, arg2, arg3);
        if (var1 === undefined) {
            return false;
        }
        return true;
    }

    // 783 obf: bootstrap.ls._hix
    method_554(arg0: number, arg1: number): void {
        this.field_608.remove(method_4065(arg0, arg1));
    }

    // 783 obf: bootstrap.ls._hiy
    method_559(): void {
        this.field_608.method_388();
    }

    // 783 obf: bootstrap.ls._pf
    method_46(): void {
        this.field_608.method_434(this.field_607);
    }

    // 783 obf: bootstrap.ls._drb
    method_391(): string {
        return 'Mem:' + Math.floor(this.field_608.method_435() / 1048576) + 'M';
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 783 obf: bootstrap.ls.a
const method_4065 = (arg0: number, arg1: number): number => arg0 + Math.pow(2, 8) * arg1;
