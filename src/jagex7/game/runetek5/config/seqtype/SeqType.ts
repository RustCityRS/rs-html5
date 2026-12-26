import type { Packet } from '../../../../bytepacking/Packet';
import { LRUCache } from '../../../../datastructure/LRUCache';
import { Animation } from '../../../../graphics/runetek7/animation/Animation';
import { AnimationManager } from '../../../../graphics/runetek7/animation/AnimationManager';
import { class_170 } from '../../../../unidentified/class_170';
import { class_132 } from '../../../../unidentified/class_132';

// 783 obf: bootstrap.jh.b
const field_6267 = true;

// 783 obf: bootstrap.jh
export class SeqType {
    // 783 obf: bootstrap.jh._lir
    private readonly field_3849: LRUCache;
    // 783 obf: bootstrap.jh._lit
    private readonly field_3850: LRUCache;
    // 783 obf: bootstrap.jh._hc
    readonly field_169: {
        method_3744: () => { list: (arg0: unknown) => unknown };
        method_3745: (arg0: number) => unknown;
        method_3746: (arg0: number) => unknown;
    };
    // 783 obf: bootstrap.jh._ha
    readonly myID: number;
    // 783 obf: bootstrap.jh._liu
    private field_3851: { method_2015: () => unknown } | undefined;
    // 783 obf: bootstrap.jh._bvf
    field_1559: number[] | null;
    // 783 obf: bootstrap.jh._liv
    private field_3852: number[] | null;
    // 783 obf: bootstrap.jh._fdc
    frameDurations: number[] | null;
    // 783 obf: bootstrap.jh._lix
    private field_3853: number;
    // 783 obf: bootstrap.jh._liz
    private field_3854: number[][] | null;
    // 783 obf: bootstrap.jh.loop
    loop: number;
    // 783 obf: bootstrap.jh.priority
    priority: number;
    // 783 obf: bootstrap.jh._lja
    private field_3855: number;
    // 783 obf: bootstrap.jh._ljc
    private field_3856: number;
    // 783 obf: bootstrap.jh._ljd
    private field_3857: number;
    // 783 obf: bootstrap.jh._lje
    private field_3858: number;
    // 783 obf: bootstrap.jh._ljg
    private field_3859: number;
    // 783 obf: bootstrap.jh._lji
    private field_3860: number;
    // 783 obf: bootstrap.jh._ljj
    field_3861: boolean;
    // 783 obf: bootstrap.jh._ljk
    private field_3862: number[] | null;
    // 783 obf: bootstrap.jh._ljm
    private field_3863: number[] | null;
    // 783 obf: bootstrap.jh._ljn
    private field_3864: number[] | null;
    // 783 obf: bootstrap.jh._ljo
    private field_3865: number;
    // 783 obf: bootstrap.jh.params
    params: Record<number, string | number> | null;

    // 783 obf: bootstrap.jh.<init>
    constructor(
        arg0: number,
        arg1: {
            // 783 obf: bootstrap._vbf
            method_3744: () => { list: (arg0: unknown) => unknown };

            // 783 obf: bootstrap._vbk
            method_3745: (arg0: number) => unknown;

            // 783 obf: bootstrap._vbi
            method_3746: (arg0: number) => unknown;
        }
    );
    // 783 obf: bootstrap.jh.<init>
    constructor(
        arg0?: number,
        arg1?: {
            // 783 obf: bootstrap._vbf
            method_3744: () => { list: (arg0: unknown) => unknown };

            // 783 obf: bootstrap._vbk
            method_3745: (arg0: number) => unknown;

            // 783 obf: bootstrap._vbi
            method_3746: (arg0: number) => unknown;
        }
    ) {
        if (arg0 === undefined || arg1 === undefined) {
            throw new Error('1350 ');
        }
        this.field_3849 = new LRUCache<Animation>({ cacheSize: 16 });
        this.field_3850 = new LRUCache<class_132>({ cacheSize: 2 });

        this.myID = arg0;
        this.field_169 = arg1;

        this.field_3851 = undefined;
        this.field_1559 = null;
        this.field_3852 = null;
        this.frameDurations = null;
        this.field_3853 = -1;
        this.field_3854 = null;
        this.loop = -1;
        this.priority = 5;
        this.field_3855 = -1;
        this.field_3856 = -1;
        this.field_3857 = 99;
        this.field_3858 = -1;
        this.field_3859 = -1;
        this.field_3860 = 2;
        this.field_3861 = false;
        this.field_3862 = null;
        this.field_3863 = null;
        this.field_3864 = null;
        this.field_3865 = -1;
        this.params = null;
    }

    // 783 obf: bootstrap.jh._bev
    getID(): number {
        return this.myID;
    }

    // 783 obf: bootstrap.jh._ljq
    method_2020(): unknown {
        return this.field_3851;
    }

    // 783 obf: bootstrap.jh._hai
    method_3678(): number[] | null {
        return this.field_1559;
    }

    // 783 obf: bootstrap.jh._ljr
    method_3747(): number[] | null {
        return this.field_3852;
    }

    // 783 obf: bootstrap.jh._ljt
    method_3748(): number[] | null {
        return this.frameDurations;
    }

    // 783 obf: bootstrap.jh._ljv
    method_3749(): number {
        return this.field_3853;
    }

    // 783 obf: bootstrap.jh._cbt
    method_2015(): unknown {
        return this.field_3851?.method_2015();
    }

    // 783 obf: bootstrap.jh._ljx
    method_2026(): number[][] | null {
        return this.field_3854;
    }

    // 783 obf: bootstrap.jh._ljz
    method_2022(): number {
        return this.loop;
    }

    // 783 obf: bootstrap.jh._dow
    method_1353(): number {
        return this.priority;
    }

    // 783 obf: bootstrap.jh._lkb
    method_2469(): number {
        return this.field_3855;
    }

    // 783 obf: bootstrap.jh._lkd
    method_2470(): number {
        return this.field_3856;
    }

    // 783 obf: bootstrap.jh._lke
    method_2023(): number {
        return this.field_3857;
    }

    // 783 obf: bootstrap.jh._lkf
    method_2025(): number {
        return this.field_3858;
    }

    // 783 obf: bootstrap.jh._bkh
    method_2024(): number {
        return this.field_3859;
    }

    // 783 obf: bootstrap.jh._ja
    method_2444(): number {
        return this.field_3860;
    }

    // 783 obf: bootstrap.jh._lkg
    method_2027(): number[] | null {
        return this.field_3862;
    }

    // 783 obf: bootstrap.jh._lki
    method_2028(arg0: number): number {
        if (this.field_3863 === null || this.field_3863 === undefined || this.field_3864 === null || this.field_3864 === undefined || (this.field_3863.length <= arg0 && this.field_3864.length <= arg0)) {
            return 255;
        }
        const var1 = this.field_3863[arg0];
        const var2 = this.field_3864[arg0];
        const var3 = var2 - var1;
        return var1 + Math.floor(Math.random() * var3);
    }

    // 783 obf: bootstrap.jh._lkk
    method_2029(): number {
        return this.field_3865;
    }

    // 783 obf: bootstrap.jh.decode
    decode(arg0: Packet): null | undefined {
        while (true) {
            const var1 = arg0.g1();
            if (var1 === undefined) {
                throw new Error('1351 ');
                break;
            }
            if (var1 === 0) {
                break;
            }
            if (this.method_1880(arg0, var1) === null) {
                return null;
            }
        }
        return undefined;
    }

    // 783 obf: bootstrap.jh._xv
    method_1880(arg0: Packet, arg1: number): null | undefined {
        let var1: number;

        if (arg1 === 1) {
            const var2 = arg0.method_171();
            this.frameDurations = new Array<number>(var2);
            for (let var3 = 0; var3 < var2; var3++) {
                this.frameDurations[var3] = arg0.method_171();
            }
            this.field_1559 = new Array<number>(var2);
            for (let var4 = 0; var4 < var2; var4++) {
                this.field_1559[var4] = arg0.method_171();
            }
            for (let var5 = 0; var5 < var2; var5++) {
                this.field_1559[var5] = (arg0.method_171() << 16) | this.field_1559[var5];
            }
        } else if (arg1 === 2) {
            this.loop = arg0.method_171();
        } else if (arg1 === 3) {
            const var6 = arg0.method_473();
            for (let var7 = 0; var7 < var6; var7++) {
                arg0.method_473();
            }
        } else if (arg1 === 5) {
            this.priority = arg0.g1();
        } else if (arg1 === 6) {
            this.field_3855 = arg0.method_171();
        } else if (arg1 === 7) {
            this.field_3856 = arg0.method_171();
        } else if (arg1 === 8) {
            this.field_3857 = arg0.g1();
        } else if (arg1 === 9) {
            this.field_3858 = arg0.g1();
        } else if (arg1 === 10) {
            this.field_3859 = arg0.g1();
        } else if (arg1 === 11) {
            this.field_3860 = arg0.g1();
        } else if (arg1 === 12) {
            const var8 = arg0.g1();
            this.field_3852 = new Array<number>(var8);
            for (let var9 = 0; var9 < var8; var9++) {
                this.field_3852[var9] = arg0.method_171();
            }
            for (let var10 = 0; var10 < var8; var10++) {
                this.field_3852[var10] = (arg0.method_171() << 16) | this.field_3852[var10];
            }
        } else if (arg1 === 13) {
            const var11 = arg0.method_171();
            this.field_3854 = new Array<number[]>(var11);
            for (var1 = 0; var1 < var11; var1++) {
                const var12 = arg0.g1();
                if (var12 > 0) {
                    this.field_3854[var1] = new Array<number>(var12);
                    this.field_3854[var1][0] = arg0.g3();
                    for (let var13 = 1; var13 < var12; var13++) {
                        this.field_3854[var1][var13] = arg0.method_171();
                    }
                }
            }
        } else if (arg1 === 14 || arg1 === 15 || arg1 === 16) {
        } else if (arg1 === 18) {
            this.field_3861 = true;
        } else if (arg1 === 19) {
            if (this.field_3862 === null) {
                this.field_3862 = new Array<number>(this.field_3854!.length);
                for (var1 = 0; var1 < this.field_3862.length; var1++) {
                    this.field_3862[var1] = 255;
                }
            }
            this.field_3862[arg0.g1()] = arg0.g1();
        } else if (arg1 === 20) {
            if (this.field_3863 === null) {
                this.field_3863 = new Array<number>(this.field_3854!.length);
                this.field_3864 = new Array<number>(this.field_3854!.length);
                for (var1 = 0; var1 < this.field_3854!.length; var1++) {
                    this.field_3863[var1] = this.field_3864[var1] = 256;
                }
            }
            var1 = arg0.g1();
            this.field_3863[var1] = arg0.method_171();
            this.field_3864![var1] = arg0.method_171();
        } else if (arg1 === 22) {
            this.field_3865 = arg0.g1();
        } else if (arg1 === 23) {
            this.field_3853 = arg0.method_171();
        } else if (arg1 === 24) {
            const var14 = arg0.method_171();
            this.field_3851 = this.field_169.method_3744().list(var14) as { method_2015: () => unknown } | undefined;
            if (this.field_3851 === null) {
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
                    this.params[var18] = arg0.method_190();
                } else {
                    this.params[var18] = arg0.g4s();
                }
            }
        }

        return undefined;
    }

    // 783 obf: bootstrap.jh._bhr
    postDecode(): void {
        if (this.field_3858 === -1) {
            if (this.field_3851 !== undefined && this.field_3851.method_2015() !== undefined) {
                this.field_3858 = class_170.field_2487;
            } else {
                this.field_3858 = class_170.field_2485;
            }
        }
        if (this.field_3859 === -1) {
            if (this.field_3851 !== undefined && this.field_3851.method_2015() !== undefined) {
                this.field_3859 = class_170.field_2491;
            } else {
                this.field_3859 = class_170.field_2489;
            }
        }
    }

    // 783 obf: bootstrap.jh._lkq
    method_2021(
        arg0: { method_1834: (arg0: class_132) => unknown },
        arg1: unknown,
        arg2: number,
        arg3: { method_1829: () => void; serialize: (arg0: boolean, arg1: unknown[]) => unknown }
    ): {} | null {
        if (arg3 === null) {
            throw new Error('1352 ');
        }
        const var2 = this.field_3849.find(arg2);
        if (var2 !== null) {
            return var2;
        }
        if (this.field_3853 !== -1) {
            const var1: Animation = AnimationManager.method_1539(this.field_3853, arg3)!;
            if (var1 === null) {
                return null;
            }
            this.field_3849.put(var1, 1, arg2);
            return var1;
        } else {
            if (this.field_1559 === null) {
                return AnimationManager.method_1533();
            }
            if (!field_6267) {
                if (!this.method_3750()) {
                    return null;
                }
                const var3: unknown[] = new Array<unknown>(this.field_1559.length);
                for (let var4 = 0; var4 < this.field_1559.length; var4++) {
                    const var5 = this.field_169.method_3745(this.field_1559[var4]) as {
                        // 783 obf: bootstrap._bcp
                        serialize: (arg0: unknown[]) => unknown;
                    };
                    var3[var4] = var5;
                }
                arg3.method_1829();
                const var1: Animation = AnimationManager.method_1541(var3, this.frameDurations, arg3);
                return var1;
            } else {
                const var6 = this.field_3850.find(arg2);
                if (var6 === null) {
                    this.field_3850.method_434(100);
                    if (this.field_3850.method_435() > 0) {
                        if (!this.method_3750()) {
                            return null;
                        }
                        const var7: unknown[] = new Array<unknown>(this.field_1559.length);
                        const var8: unknown[] = [];
                        for (let var9 = 0; var9 < this.field_1559.length; var9++) {
                            const var10 = this.field_169.method_3745(this.field_1559[var9]) as {
                                // 783 obf: bootstrap._bcp
                                serialize: (arg0: unknown[]) => unknown;
                            };
                            if (var10 !== undefined) {
                                var7[var9] = var10.serialize(var8);
                            }
                        }
                        const var11: unknown[] = [];
                        const var12 = arg3.serialize(true, var11);
                        const var13 = new class_132(arg1, var12, var11, var7, var8, this.frameDurations, this.loop);
                        if (arg0.method_1834(var13)) {
                            this.field_3850.put(var13, 1, arg2);
                        }
                        return null;
                    } else {
                        return null;
                    }
                } else {
                    const var14 = (var6 as { method_1769: () => unknown }).method_1769();
                    if (!(var14 as { field_1744: unknown }).field_1744) {
                        return null;
                    } else {
                        this.field_3850.remove(arg2);
                        if (!(var14 as { field_1748: unknown }).field_1748) {
                            return null;
                        }
                        const var15 = (var6 as { method_1787: () => unknown }).method_1787();
                        let var1: Animation = AnimationManager.method_1533();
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
                            this.field_3849.put(var1, 1, arg2);
                        }
                        return var1;
                    }
                }
            }
        }
    }

    // 783 obf: bootstrap.jh._lks
    method_3750(): boolean {
        if (this.field_1559 === null) {
            return true;
        }
        let var1 = true;
        for (let var2 = 0; var2 < this.field_1559.length; var2++) {
            if (this.field_169.method_3746(this.field_1559[var2] >>> 16) === null) {
                var1 = false;
            }
        }
        return var1;
    }

    // 783 obf: bootstrap.jh.getParam
    getParam(arg0: number, arg1: string | number): string | number {
        return this.params?.[arg0] ?? arg1;
    }

    // 783 obf: bootstrap.jh._gum
    method_1764(arg0: number, arg1: string | number): string | number {
        return this.params?.[arg0] ?? arg1;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
