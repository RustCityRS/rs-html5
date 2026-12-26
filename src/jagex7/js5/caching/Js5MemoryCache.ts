import { Packet } from '../../bytepacking/Packet';
import { LRUCache } from '../../datastructure/LRUCache';
import { Js5GroupCodec } from '../compression/Js5GroupCodec';

// 822 obf: bootstrap.bmn.c
const field_5307 = false;
// 822 obf: bootstrap.bmn.d
const field_5308 = true;
// 822 obf: bootstrap.bmn
export class Js5MemoryCache {
    // 822 obf: bootstrap.bmn._hor
    private readonly field_1415: LRUCache;
    // 822 obf: bootstrap.bmn._hos
    readonly field_1414: number;

    // 822 obf: bootstrap.bmn.<init>
    constructor(arg0: {
        // 822 obf: bootstrap._qc
        cacheSize: number;
        // 822 obf: bootstrap._hos
        field_1414: number;
    }) {
        if (arg0.cacheSize === undefined || arg0.field_1414 === undefined) {
            throw new Error('979 ');
        }
        const var1 = { cacheSize: arg0.cacheSize };
        this.field_1415 = new LRUCache(var1);
        this.field_1414 = arg0.field_1414;
    }

    // 822 obf: bootstrap.bmn._hou
    method_487(): number {
        return this.field_1415.method_487();
    }

    // 822 obf: bootstrap.bmn._how
    method_1288(arg0: number, arg1: number, arg2: unknown, arg3: unknown, arg4: ArrayBuffer): void {
        const var1 = {
            field_1377: arg2,
            field_1376: arg3,
            groupData: arg4
        };
        this.field_1415.put(var1, arg4.byteLength, method_4610(arg0, arg1));
    }

    // 822 obf: bootstrap.bmn._hpa
    method_1453(
        arg0: number,
        arg1: number,
        arg2: number,
        arg3: {
            // 822 obf: bootstrap._ncp
            method_1293: (arg0: number) => number;

            // 822 obf: bootstrap._ncn
            method_1292: (arg0: number) => number;

            // 822 obf: bootstrap._nck
            method_1443: (arg0: number) => number;

            // 822 obf: bootstrap._ncy
            method_1451: (arg0: number) => boolean;

            // 822 obf: bootstrap._ncx
            method_1449: (arg0: number) => number[];
        }
    ): ArrayBuffer | undefined {
        const var1 = this.field_1415.find(method_4610(arg0, arg1));
        if (var1 === null) {
            return undefined;
        }
        if ((var1 as { field_1377: unknown }).field_1377 !== arg3.method_1293(arg1) || (var1 as { field_1376: unknown }).field_1376 !== arg3.method_1292(arg1)) {
            this.method_1287(arg0, arg1);
            return undefined;
        }
        const var2 = new Packet(undefined, (var1 as { groupData: ArrayBuffer | undefined }).groupData);
        if (arg3.method_1443(arg1) === 1) {
            return (var1 as { groupData: { slice: (arg0: number) => ArrayBuffer | undefined } }).groupData.slice(0);
        }
        let var3: number | undefined;
        if (arg3.method_1451(arg1)) {
            var3 = arg2;
        } else {
            const var4 = (parseInt as ((arg0: number) => number) & typeof parseInt)(arg2);
            const var5 = arg3.method_1449(arg1);
            for (let var6 = 0; var6 < var5.length; var6++) {
                if (var4 === var5[var6]) {
                    var3 = var6;
                    break;
                }
            }
            if (var3 === undefined) {
                throw new Error('980 ' + arg2 + '980 ' + var4 + '980 ');
            }
        }
        return Js5GroupCodec.method_1418(var2, var3);
    }

    // 822 obf: bootstrap.bmn.getFile
    getFile(
        arg0: number,
        arg1: number,
        arg2: number,
        arg3: {
            // 822 obf: bootstrap._ncp
            method_1293: (arg0: number) => number;

            // 822 obf: bootstrap._ncn
            method_1292: (arg0: number) => number;

            // 822 obf: bootstrap._nck
            method_1443: (arg0: number) => number;

            // 822 obf: bootstrap._ncy
            method_1451: (arg0: number) => boolean;

            // 822 obf: bootstrap._ncx
            method_1449: (arg0: number) => number[];
        }
    ): Packet | undefined {
        const var1 = this.method_1453(arg0, arg1, arg2, arg3);
        if (var1 === undefined) {
            return undefined;
        }
        return new Packet(undefined, var1);
    }

    // 822 obf: bootstrap.bmn._hpb
    method_1454(
        arg0: number,
        arg1: number,
        arg2: number,
        arg3: {
            // 822 obf: bootstrap._ncp
            method_1293: (arg0: number) => number;

            // 822 obf: bootstrap._ncn
            method_1292: (arg0: number) => number;

            // 822 obf: bootstrap._nck
            method_1443: (arg0: number) => number;

            // 822 obf: bootstrap._ncy
            method_1451: (arg0: number) => boolean;

            // 822 obf: bootstrap._ncx
            method_1449: (arg0: number) => number[];
        }
    ): boolean {
        const var1 = this.method_1453(arg0, arg1, arg2, arg3);
        if (var1 === undefined) {
            return false;
        }
        return true;
    }

    // 822 obf: bootstrap.bmn._hpc
    method_1287(arg0: number, arg1: number): void {
        this.field_1415.remove(method_4610(arg0, arg1));
    }

    // 822 obf: bootstrap.bmn._hpd
    method_1291(): void {
        this.field_1415.method_33();
    }

    // 822 obf: bootstrap.bmn._pj
    service(): void {
        this.field_1415.method_486(this.field_1414);
    }

    // 822 obf: bootstrap.bmn._dud
    method_35(): string {
        return 'Mem:' + Math.floor(this.field_1415.getRemaining() / 1048576) + 'M';
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 822 obf: bootstrap.bmn.a
const method_4610 = (arg0: number, arg1: number): number => arg0 + Math.pow(2, 8) * arg1;
