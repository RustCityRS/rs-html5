import type { Packet } from '../../../../bytepacking/Packet';
import { LRUCache } from '../../../../datastructure/LRUCache';
import { Animation } from '../../../../graphics/runetek7/animation/Animation';
import { AnimationManager } from '../../../../graphics/runetek7/animation/AnimationManager';
import { class_110 } from '../../../../unidentified/class_110';
import { SequenceConstants } from '../../animation/SequenceConstants';

// 831 obf: bootstrap.my.b
const field_6003 = true;

// 831 obf: bootstrap.my
export class SeqType {
    // 831 obf: bootstrap.my._lxs
    private readonly field_3111: LRUCache;
    // 831 obf: bootstrap.my._lxt
    private readonly field_3112: LRUCache;
    // 831 obf: bootstrap.my._hf
    readonly myList: {
        method_2660: () => { list: (arg0: unknown) => unknown };
        method_2661: (arg0: number) => unknown;
        method_2662: (arg0: number) => unknown;
    };
    // 831 obf: bootstrap.my._he
    readonly myID: number;
    // 831 obf: bootstrap.my._lxv
    private field_3113: { method_1187: () => unknown } | undefined;
    // 831 obf: bootstrap.my._bwi
    field_1526: number[] | null;
    // 831 obf: bootstrap.my._lxw
    private field_3114: number[] | null;
    // 831 obf: bootstrap.my._fja
    frameDurations: number[] | null;
    // 831 obf: bootstrap.my._lxy
    private field_3115: number;
    // 831 obf: bootstrap.my._lya
    private field_3116: number[][] | null;
    // 831 obf: bootstrap.my.loop
    loop: number;
    // 831 obf: bootstrap.my.priority
    priority: number;
    // 831 obf: bootstrap.my._lyc
    private field_3117: number;
    // 831 obf: bootstrap.my._lyd
    private field_3118: number;
    // 831 obf: bootstrap.my._lyf
    private field_3119: number;
    // 831 obf: bootstrap.my._lyg
    private field_3120: number;
    // 831 obf: bootstrap.my._lyh
    private field_3121: number;
    // 831 obf: bootstrap.my._lyj
    private field_3122: number;
    // 831 obf: bootstrap.my._lyl
    private field_3123: number;
    // 831 obf: bootstrap.my._lyn
    field_3124: boolean;
    // 831 obf: bootstrap.my._lyp
    private field_3125: number[] | null;
    // 831 obf: bootstrap.my._lyq
    private field_3126: number[] | null;
    // 831 obf: bootstrap.my._lys
    private field_3127: number[] | null;
    // 831 obf: bootstrap.my._lyt
    private field_3128: number;
    // 831 obf: bootstrap.my.params
    params: Record<number, string | number> | null;

    // 831 obf: bootstrap.my.<init>
    constructor(
        arg0: number,
        arg1: {
            // 831 obf: bootstrap._wmx
            method_2660: () => { list: (arg0: unknown) => unknown };

            // 831 obf: bootstrap._wnc
            method_2661: (arg0: number) => unknown;

            // 831 obf: bootstrap._wna
            method_2662: (arg0: number) => unknown;
        }
    );
    // 831 obf: bootstrap.my.<init>
    constructor(
        arg0?: number,
        arg1?: {
            // 831 obf: bootstrap._wmx
            method_2660: () => { list: (arg0: unknown) => unknown };

            // 831 obf: bootstrap._wnc
            method_2661: (arg0: number) => unknown;

            // 831 obf: bootstrap._wna
            method_2662: (arg0: number) => unknown;
        }
    ) {
        if (arg0 === undefined || arg1 === undefined) {
            throw new Error('458 ');
        }
        this.field_3111 = new LRUCache<Animation>({ cacheSize: 16 });
        this.field_3112 = new LRUCache<class_110>({ cacheSize: 2 });

        this.myID = arg0;
        this.myList = arg1;

        this.field_3113 = undefined;
        this.field_1526 = null;
        this.field_3114 = null;
        this.frameDurations = null;
        this.field_3115 = -1;
        this.field_3116 = null;
        this.loop = -1;
        this.priority = 5;
        this.field_3117 = -1;
        this.field_3118 = -1;
        this.field_3119 = 99;
        this.field_3120 = 0;
        this.field_3121 = -1;
        this.field_3122 = -1;
        this.field_3123 = 2;
        this.field_3124 = false;
        this.field_3125 = null;
        this.field_3126 = null;
        this.field_3127 = null;
        this.field_3128 = -1;
        this.params = null;
    }

    // 831 obf: bootstrap.my._bgb
    getID(): number {
        return this.myID;
    }

    // 831 obf: bootstrap.my._lyu
    method_1484(): unknown {
        return this.field_3113;
    }

    // 831 obf: bootstrap.my._hir
    method_2663(): number[] | null {
        return this.field_1526;
    }

    // 831 obf: bootstrap.my._lyv
    method_2664(): number[] | null {
        return this.field_3114;
    }

    // 831 obf: bootstrap.my._lyx
    method_2665(): number[] | null {
        return this.frameDurations;
    }

    // 831 obf: bootstrap.my._lyz
    method_2666(): number {
        return this.field_3120;
    }

    // 831 obf: bootstrap.my._lzb
    method_2667(): number {
        return this.field_3115;
    }

    // 831 obf: bootstrap.my._cdg
    method_1187(): unknown {
        return this.field_3113?.method_1187();
    }

    // 831 obf: bootstrap.my._lzd
    method_1490(): number[][] | null {
        return this.field_3116;
    }

    // 831 obf: bootstrap.my._lze
    method_1486(): number {
        return this.loop;
    }

    // 831 obf: bootstrap.my._drr
    method_1227(): number {
        return this.priority;
    }

    // 831 obf: bootstrap.my._lzf
    method_1843(): number {
        return this.field_3117;
    }

    // 831 obf: bootstrap.my._lzh
    method_1844(): number {
        return this.field_3118;
    }

    // 831 obf: bootstrap.my._lzj
    method_1487(): number {
        return this.field_3119;
    }

    // 831 obf: bootstrap.my._lzl
    method_1489(): number {
        return this.field_3121;
    }

    // 831 obf: bootstrap.my._bll
    method_1488(): number {
        return this.field_3122;
    }

    // 831 obf: bootstrap.my._jg
    method_1830(): number {
        return this.field_3123;
    }

    // 831 obf: bootstrap.my._lzn
    method_1491(): number[] | null {
        return this.field_3125;
    }

    // 831 obf: bootstrap.my._lzo
    method_1492(arg0: number): number {
        if (this.field_3126 === null || this.field_3126 === undefined || this.field_3127 === null || this.field_3127 === undefined || (this.field_3126.length <= arg0 && this.field_3127.length <= arg0)) {
            return 255;
        }
        const var1 = this.field_3126[arg0];
        const var2 = this.field_3127[arg0];
        const var3 = var2 - var1;
        return var1 + Math.floor(Math.random() * var3);
    }

    // 831 obf: bootstrap.my._lzp
    method_1493(): number {
        return this.field_3128;
    }

    // 831 obf: bootstrap.my.decode
    decode(arg0: Packet): null | undefined {
        while (true) {
            const var1 = arg0.g1();
            if (var1 === undefined) {
                throw new Error('459 ');
                break;
            }
            if (var1 === 0) {
                break;
            }
            if (this.method_1983(arg0, var1) === null) {
                return null;
            }
        }
        return undefined;
    }

    // 831 obf: bootstrap.my._zb
    method_1983(arg0: Packet, arg1: number): null | undefined {
        let var1: number;

        if (arg1 === 1) {
            const var2 = arg0.method_226();
            this.frameDurations = new Array<number>(var2);
            for (let var3 = 0; var3 < var2; var3++) {
                this.frameDurations[var3] = arg0.method_226();
            }
            this.field_1526 = new Array<number>(var2);
            for (let var4 = 0; var4 < var2; var4++) {
                this.field_1526[var4] = arg0.method_226();
            }
            for (let var5 = 0; var5 < var2; var5++) {
                this.field_1526[var5] = (arg0.method_226() << 16) | this.field_1526[var5];
            }
        } else if (arg1 === 2) {
            this.loop = arg0.method_226();
        } else if (arg1 === 3) {
            const var6 = arg0.method_232();
            for (let var7 = 0; var7 < var6; var7++) {
                arg0.method_232();
            }
        } else if (arg1 === 5) {
            this.priority = arg0.g1();
        } else if (arg1 === 6) {
            this.field_3117 = arg0.method_226();
        } else if (arg1 === 7) {
            this.field_3118 = arg0.method_226();
        } else if (arg1 === 8) {
            this.field_3119 = arg0.g1();
        } else if (arg1 === 9) {
            this.field_3121 = arg0.g1();
        } else if (arg1 === 10) {
            this.field_3122 = arg0.g1();
        } else if (arg1 === 11) {
            this.field_3123 = arg0.g1();
        } else if (arg1 === 12) {
            const var8 = arg0.g1();
            this.field_3114 = new Array<number>(var8);
            for (let var9 = 0; var9 < var8; var9++) {
                this.field_3114[var9] = arg0.method_226();
            }
            for (let var10 = 0; var10 < var8; var10++) {
                this.field_3114[var10] = (arg0.method_226() << 16) | this.field_3114[var10];
            }
        } else if (arg1 === 13) {
            const var11 = arg0.method_226();
            this.field_3116 = new Array<number[]>(var11);
            for (var1 = 0; var1 < var11; var1++) {
                const var12 = arg0.g1();
                if (var12 > 0) {
                    this.field_3116[var1] = new Array<number>(var12);
                    this.field_3116[var1][0] = arg0.g3();
                    for (let var13 = 1; var13 < var12; var13++) {
                        this.field_3116[var1][var13] = arg0.method_226();
                    }
                }
            }
        } else if (arg1 === 14 || arg1 === 15 || arg1 === 16) {
        } else if (arg1 === 18) {
            this.field_3124 = true;
        } else if (arg1 === 19) {
            if (this.field_3125 === null) {
                this.field_3125 = new Array<number>(this.field_3116!.length);
                for (var1 = 0; var1 < this.field_3125.length; var1++) {
                    this.field_3125[var1] = 255;
                }
            }
            this.field_3125[arg0.g1()] = arg0.g1();
        } else if (arg1 === 20) {
            if (this.field_3126 === null) {
                this.field_3126 = new Array<number>(this.field_3116!.length);
                this.field_3127 = new Array<number>(this.field_3116!.length);
                for (var1 = 0; var1 < this.field_3116!.length; var1++) {
                    this.field_3126[var1] = this.field_3127[var1] = 256;
                }
            }
            var1 = arg0.g1();
            this.field_3126[var1] = arg0.method_226();
            this.field_3127![var1] = arg0.method_226();
        } else if (arg1 === 22) {
            this.field_3128 = arg0.g1();
        } else if (arg1 === 23) {
            this.field_3115 = arg0.method_226();
        } else if (arg1 === 24) {
            const var14 = arg0.method_226();
            this.field_3113 = this.myList.method_2660().list(var14) as { method_1187: () => unknown } | undefined;
            if (this.field_3113 === null) {
                return null;
            }
        } else if (arg1 === 249) {
            const var15 = arg0.g1();
            if (this.params === null) {
                this.params = {};
            }
            for (let var16 = 0; var16 < var15; var16++) {
                const var17 = arg0.g1() === 1;
                const var18 = arg0.g3();
                if (var17) {
                    this.params[var18] = arg0.method_241();
                } else {
                    this.params[var18] = arg0.g4s();
                }
            }
        }

        return undefined;
    }

    // 831 obf: bootstrap.my._bjc
    postDecode(): void {
        if (this.field_3121 === -1) {
            if (this.field_3113 !== undefined && this.field_3113.method_1187() !== undefined) {
                this.field_3121 = SequenceConstants.field_1937;
            } else {
                this.field_3121 = SequenceConstants.field_1935;
            }
        }
        if (this.field_3122 === -1) {
            if (this.field_3113 !== undefined && this.field_3113.method_1187() !== undefined) {
                this.field_3122 = SequenceConstants.field_1941;
            } else {
                this.field_3122 = SequenceConstants.field_1939;
            }
        }
        if (this.frameDurations !== null) {
            for (let var1 = 0; var1 < this.frameDurations.length; var1++) {
                this.field_3120 += this.frameDurations[var1];
            }
        }
    }

    // 831 obf: bootstrap.my._lzx
    method_1485(
        arg0: { method_1968: (arg0: class_110) => unknown },
        arg1: unknown,
        arg2: number,
        arg3: { method_1582: () => void; serialize: (arg0: boolean, arg1: unknown[]) => unknown }
    ): {} | null {
        if (arg3 === null) {
            throw new Error('460 ');
        }
        const var2 = this.field_3111.find(arg2);
        if (var2 !== null) {
            return var2;
        }
        if (this.field_3115 !== -1) {
            const var1: Animation = AnimationManager.method_1096(this.field_3115, arg3)!;
            if (var1 === null) {
                return null;
            }
            this.field_3111.put(var1, 1, arg2);
            return var1;
        } else {
            if (this.field_1526 === null) {
                return AnimationManager.method_1090();
            }
            if (!field_6003) {
                if (!this.method_2668()) {
                    return null;
                }
                const var3: unknown[] = new Array<unknown>(this.field_1526.length);
                for (let var4 = 0; var4 < this.field_1526.length; var4++) {
                    const var5 = this.myList.method_2661(this.field_1526[var4]) as {
                        // 831 obf: bootstrap._bdo
                        serialize: (arg0: unknown[]) => unknown;
                    };
                    var3[var4] = var5;
                }
                arg3.method_1582();
                const var1: Animation = AnimationManager.method_1098(var3, this.frameDurations, arg3);
                return var1;
            } else {
                const var6 = this.field_3112.find(arg2);
                if (var6 === null) {
                    this.field_3112.method_160(100);
                    if (this.field_3112.getRemaining() > 0) {
                        if (!this.method_2668()) {
                            return null;
                        }
                        const var7: unknown[] = new Array<unknown>(this.field_1526.length);
                        const var8: unknown[] = [];
                        for (let var9 = 0; var9 < this.field_1526.length; var9++) {
                            const var10 = this.myList.method_2661(this.field_1526[var9]) as {
                                // 831 obf: bootstrap._bdo
                                serialize: (arg0: unknown[]) => unknown;
                            };
                            if (var10 !== undefined) {
                                var7[var9] = var10.serialize(var8);
                            }
                        }
                        const var11: unknown[] = [];
                        const var12 = arg3.serialize(true, var11);
                        const var13 = new class_110(arg1, var12, var11, var7, var8, this.frameDurations, this.loop);
                        if (arg0.method_1968(var13)) {
                            this.field_3112.put(var13, 1, arg2);
                        }
                        return null;
                    } else {
                        return null;
                    }
                } else {
                    const var14 = (var6 as { method_1202: () => unknown }).method_1202();
                    if (!(var14 as { field_2441: unknown }).field_2441) {
                        return null;
                    } else {
                        this.field_3112.remove(arg2);
                        if (!(var14 as { field_2445: unknown }).field_2445) {
                            return null;
                        }
                        const var15 = (var6 as { method_1995: () => unknown }).method_1995();
                        let var1: Animation = AnimationManager.method_1090();
                        if (var15 !== null) {
                            var1 = new (
                                Animation as (new (
                                    arg0: typeof AnimationManager,
                                    arg1: undefined,
                                    arg2: undefined,
                                    arg3: undefined,
                                    arg4: undefined,
                                    arg5: undefined,
                                    arg6: undefined,
                                    arg7: typeof var15
                                ) => Animation) &
                                    typeof Animation
                            )(AnimationManager, undefined, undefined, undefined, undefined, undefined, undefined, var15);
                            this.field_3111.put(var1, 1, arg2);
                        }
                        return var1;
                    }
                }
            }
        }
    }

    // 831 obf: bootstrap.my._lzy
    method_2668(): boolean {
        if (this.field_1526 === null) {
            return true;
        }
        let var1 = true;
        for (let var2 = 0; var2 < this.field_1526.length; var2++) {
            if (this.myList.method_2662(this.field_1526[var2] >>> 16) === null) {
                var1 = false;
            }
        }
        return var1;
    }

    // 831 obf: bootstrap.my.getParam
    getParam(arg0: number, arg1: string | number): string | number {
        return this.params?.[arg0] ?? arg1;
    }

    // 831 obf: bootstrap.my._hcz
    method_2159(arg0: number, arg1: string | number): string | number {
        return this.params?.[arg0] ?? arg1;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
