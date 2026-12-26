import { Packet } from '../../bytepacking/Packet';
import { LRUCache } from '../../datastructure/LRUCache';
import { Js5GroupCodec } from '../compression/Js5GroupCodec';

// 858 obf: bootstrap.zu.c
const field_3083 = false;
// 858 obf: bootstrap.zu.d
const field_3084 = true;
// 858 obf: bootstrap.zu
export class Js5MemoryCache {
    // 858 obf: bootstrap.zu._hor
    private readonly field_794: LRUCache;
    // 858 obf: bootstrap.zu._hot
    readonly field_793: number;

    // 858 obf: bootstrap.zu.<init>
    constructor(arg0: {
        // 858 obf: bootstrap._qf
        cacheSize: number;
        // 858 obf: bootstrap._hot
        field_793: number;
    }) {
        if (arg0.cacheSize === undefined || arg0.field_793 === undefined) {
            throw new Error('1106 ');
        }
        const var1 = { cacheSize: arg0.cacheSize };
        this.field_794 = new LRUCache(var1);
        this.field_793 = arg0.field_793;
    }

    // 858 obf: bootstrap.zu._hov
    getCacheSize(): number {
        return this.field_794.getCacheSize();
    }

    // 858 obf: bootstrap.zu._how
    method_704(arg0: number, arg1: number, arg2: unknown, arg3: unknown, arg4: ArrayBuffer): void;
    method_704(this: Js5MemoryCache, arg0: number, arg1: number, arg2: unknown, arg3: number, arg4: ArrayBuffer): void {
        const var1 = {
            groupVersion: arg2,
            groupCrc: arg3,
            groupData: arg4
        };
        this.field_794.put(var1, arg4.byteLength, method_3136(arg0, arg1));
    }

    // 858 obf: bootstrap.zu._hpb
    method_705(
        arg0: number,
        arg1: number,
        arg2: number,
        arg3: {
            // 858 obf: bootstrap._nhs
            getVersion: (arg0: number) => number;

            // 858 obf: bootstrap._nhq
            getCRC: (arg0: number) => number;

            // 858 obf: bootstrap._nhk
            getGroupFileCount: (arg0: number) => number;

            // 858 obf: bootstrap._nic
            method_702: (arg0: number) => boolean;

            // 858 obf: bootstrap._nia
            method_703: (arg0: number) => number[];
        }
    ): ArrayBuffer | undefined {
        const var1 = this.field_794.find(method_3136(arg0, arg1));
        if (var1 === null) {
            return undefined;
        }
        if ((var1 as { groupVersion: unknown }).groupVersion !== arg3.getVersion(arg1) || (var1 as { groupCrc: unknown }).groupCrc !== arg3.getCRC(arg1)) {
            this.method_707(arg0, arg1);
            return undefined;
        }
        const var2 = new Packet(undefined, (var1 as { groupData: ArrayBuffer | undefined }).groupData);
        if (arg3.getGroupFileCount(arg1) === 1) {
            return (var1 as { groupData: { slice: (arg0: number) => ArrayBuffer | undefined } }).groupData.slice(0);
        }
        let var3: number | undefined;
        if (arg3.method_702(arg1)) {
            var3 = arg2;
        } else {
            const var4 = (parseInt as ((arg0: number) => number) & typeof parseInt)(arg2);
            const var5 = arg3.method_703(arg1);
            for (let var6 = 0; var6 < var5.length; var6++) {
                if (var4 === var5[var6]) {
                    var3 = var6;
                    break;
                }
            }
            if (var3 === undefined) {
                throw new Error('1107 ' + arg2 + '1107 ' + var4 + '1107 ');
            }
        }
        return Js5GroupCodec.method_701(var2, var3);
    }

    // 858 obf: bootstrap.zu.getFile
    getFile(
        arg0: number,
        arg1: number,
        arg2: number,
        arg3: {
            // 858 obf: bootstrap._nhs
            getVersion: (arg0: number) => number;

            // 858 obf: bootstrap._nhq
            getCRC: (arg0: number) => number;

            // 858 obf: bootstrap._nhk
            getGroupFileCount: (arg0: number) => number;

            // 858 obf: bootstrap._nic
            method_702: (arg0: number) => boolean;

            // 858 obf: bootstrap._nia
            method_703: (arg0: number) => number[];
        }
    ): Packet | undefined {
        const var1 = this.method_705(arg0, arg1, arg2, arg3);
        if (var1 === undefined) {
            return undefined;
        }
        return new Packet(undefined, var1);
    }

    // 858 obf: bootstrap.zu._hpc
    method_706(
        arg0: number,
        arg1: number,
        arg2: number,
        arg3: {
            // 858 obf: bootstrap._nhs
            getVersion: (arg0: number) => number;

            // 858 obf: bootstrap._nhq
            getCRC: (arg0: number) => number;

            // 858 obf: bootstrap._nhk
            getGroupFileCount: (arg0: number) => number;

            // 858 obf: bootstrap._nic
            method_702: (arg0: number) => boolean;

            // 858 obf: bootstrap._nia
            method_703: (arg0: number) => number[];
        }
    ): boolean {
        const var1 = this.method_705(arg0, arg1, arg2, arg3);
        if (var1 === undefined) {
            return false;
        }
        return true;
    }

    // 858 obf: bootstrap.zu._hpd
    method_707(arg0: number, arg1: number): void {
        this.field_794.remove(method_3136(arg0, arg1));
    }

    // 858 obf: bootstrap.zu._hpf
    method_708(): void {
        this.field_794.reset();
    }

    // 858 obf: bootstrap.zu._pk
    service(): void {
        this.field_794.clean(this.field_793);
    }

    // 858 obf: bootstrap.zu._dry
    method_709(): string {
        return 'Mem:' + Math.floor(this.field_794.getRemaining() / 1048576) + 'M';
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 858 obf: bootstrap.zu.a
const method_3136 = (arg0: number, arg1: number): number => arg0 + Math.pow(2, 8) * arg1;
