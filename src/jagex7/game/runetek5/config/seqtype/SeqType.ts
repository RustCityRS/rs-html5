import type { Packet } from '../../../../bytepacking/Packet';
import { LRUCache } from '../../../../datastructure/LRUCache';
import { Animation } from '../../../../graphics/runetek7/animation/Animation';
import { AnimationManager } from '../../../../graphics/runetek7/animation/AnimationManager';
import { class_24 } from '../../../../unidentified/class_24';
import { SequenceConstants } from '../../animation/SequenceConstants';

// Candidate method: _yd = decodeNext

// 855 obf: bootstrap.qu.b
const field_6337 = true;

// 855 obf: bootstrap.qu
export class SeqType {
    // 855 obf: bootstrap.qu._lwq
    private readonly field_3680: LRUCache;
    // 855 obf: bootstrap.qu._lwr
    private readonly field_3681: LRUCache;
    // 855 obf: bootstrap.qu._hg
    readonly myList: {
        method_3653: () => { list: (arg0: unknown) => unknown };
        method_3654: (arg0: number) => unknown;
        method_3655: (arg0: number) => unknown;
    };
    // 855 obf: bootstrap.qu._he
    readonly myID: number;
    // 855 obf: bootstrap.qu._lwt
    private field_3682: { method_1624: () => unknown } | undefined;
    // 855 obf: bootstrap.qu._bvg
    field_1090: number[] | null;
    // 855 obf: bootstrap.qu._lwv
    private field_3683: number[] | null;
    // 855 obf: bootstrap.qu._ffg
    frameDurations: number[] | null;
    // 855 obf: bootstrap.qu._lwx
    private field_3684: number;
    // 855 obf: bootstrap.qu._lwz
    private field_3685: number[][] | null;
    // 855 obf: bootstrap.qu.loop
    loop: number;
    // 855 obf: bootstrap.qu.priority
    priority: number;
    // 855 obf: bootstrap.qu._lxa
    private field_3686: number;
    // 855 obf: bootstrap.qu._lxc
    private field_3687: number;
    // 855 obf: bootstrap.qu._lxd
    private field_3688: number;
    // 855 obf: bootstrap.qu._lxe
    private field_3689: number;
    // 855 obf: bootstrap.qu._lxf
    private field_3690: number;
    // 855 obf: bootstrap.qu._lxh
    private field_3691: number;
    // 855 obf: bootstrap.qu._lxj
    private field_3692: number;
    // 855 obf: bootstrap.qu._lxk
    field_3693: boolean;
    // 855 obf: bootstrap.qu._lxl
    private field_3694: number[] | null;
    // 855 obf: bootstrap.qu._lxm
    private field_3695: number[] | null;
    // 855 obf: bootstrap.qu._lxn
    private field_3696: number[] | null;
    // 855 obf: bootstrap.qu._lxo
    private field_3697: number;
    // 855 obf: bootstrap.qu.params
    params: Record<number, string | number> | null;

    // 855 obf: bootstrap.qu.<init>
    constructor(
        arg0: number,
        arg1: {
            // 855 obf: bootstrap._wqr
            method_3653: () => { list: (arg0: unknown) => unknown };

            // 855 obf: bootstrap._wqv
            method_3654: (arg0: number) => unknown;

            // 855 obf: bootstrap._wqu
            method_3655: (arg0: number) => unknown;
        }
    );
    // 855 obf: bootstrap.qu.<init>
    constructor(
        arg0?: number,
        arg1?: {
            // 855 obf: bootstrap._wqr
            method_3653: () => { list: (arg0: unknown) => unknown };

            // 855 obf: bootstrap._wqv
            method_3654: (arg0: number) => unknown;

            // 855 obf: bootstrap._wqu
            method_3655: (arg0: number) => unknown;
        }
    ) {
        if (arg0 === undefined || arg1 === undefined) {
            throw new Error('1250 ');
        }
        this.field_3680 = new LRUCache<Animation>({ cacheSize: 16 });
        this.field_3681 = new LRUCache<class_24>({ cacheSize: 2 });

        this.myID = arg0;
        this.myList = arg1;

        this.field_3682 = undefined;
        this.field_1090 = null;
        this.field_3683 = null;
        this.frameDurations = null;
        this.field_3684 = -1;
        this.field_3685 = null;
        this.loop = -1;
        this.priority = 5;
        this.field_3686 = -1;
        this.field_3687 = -1;
        this.field_3688 = 99;
        this.field_3689 = 0;
        this.field_3690 = -1;
        this.field_3691 = -1;
        this.field_3692 = 2;
        this.field_3693 = false;
        this.field_3694 = null;
        this.field_3695 = null;
        this.field_3696 = null;
        this.field_3697 = -1;
        this.params = null;
    }

    // 855 obf: bootstrap.qu._bfd
    getID(): number {
        return this.myID;
    }

    // 855 obf: bootstrap.qu._lxq
    method_1689(): unknown {
        return this.field_3682;
    }

    // 855 obf: bootstrap.qu._hhd
    method_3652(): number[] | null {
        return this.field_1090;
    }

    // 855 obf: bootstrap.qu._lxs
    method_3656(): number[] | null {
        return this.field_3683;
    }

    // 855 obf: bootstrap.qu._lxt
    method_3657(): number[] | null {
        return this.frameDurations;
    }

    // 855 obf: bootstrap.qu._lxv
    method_3487(): number {
        return this.field_3689;
    }

    // 855 obf: bootstrap.qu._lxx
    method_3658(): number {
        return this.field_3684;
    }

    // 855 obf: bootstrap.qu._ccc
    method_1624(): unknown {
        return this.field_3682?.method_1624();
    }

    // 855 obf: bootstrap.qu._lxz
    method_1695(): number[][] | null {
        return this.field_3685;
    }

    // 855 obf: bootstrap.qu._lyb
    method_1691(): number {
        return this.loop;
    }

    // 855 obf: bootstrap.qu._dos
    method_235(): number {
        return this.priority;
    }

    // 855 obf: bootstrap.qu._lyd
    method_3066(): number {
        return this.field_3686;
    }

    // 855 obf: bootstrap.qu._lyf
    method_3067(): number {
        return this.field_3687;
    }

    // 855 obf: bootstrap.qu._lyh
    method_1692(): number {
        return this.field_3688;
    }

    // 855 obf: bootstrap.qu._lyi
    method_1694(): number {
        return this.field_3690;
    }

    // 855 obf: bootstrap.qu._bkl
    method_1693(): number {
        return this.field_3691;
    }

    // 855 obf: bootstrap.qu._jf
    method_3052(): number {
        return this.field_3692;
    }

    // 855 obf: bootstrap.qu._lyj
    method_1696(): number[] | null {
        return this.field_3694;
    }

    // 855 obf: bootstrap.qu._lyl
    method_1697(arg0: number): number {
        if (this.field_3695 === null || this.field_3695 === undefined || this.field_3696 === null || this.field_3696 === undefined || (this.field_3695.length <= arg0 && this.field_3696.length <= arg0)) {
            return 255;
        }
        const var1 = this.field_3695[arg0];
        const var2 = this.field_3696[arg0];
        const var3 = var2 - var1;
        return var1 + Math.floor(Math.random() * var3);
    }

    // 855 obf: bootstrap.qu._lyn
    method_1698(): number {
        return this.field_3697;
    }

    // 855 obf: bootstrap.qu.decode
    decode(arg0: Packet): null | undefined {
        while (true) {
            const var1 = arg0.g1();
            if (var1 === undefined) {
                throw new Error('1251 ');
                break;
            }
            if (var1 === 0) {
                break;
            }
            if (this.method_1997(arg0, var1) === null) {
                return null;
            }
        }
        return undefined;
    }

    // 855 obf: bootstrap.qu._yd
    method_1997(arg0: Packet, arg1: number): null | undefined {
        let var1: number;

        if (arg1 === 1) {
            const var2 = arg0.method_142();
            this.frameDurations = new Array<number>(var2);
            for (let var3 = 0; var3 < var2; var3++) {
                this.frameDurations[var3] = arg0.method_142();
            }
            this.field_1090 = new Array<number>(var2);
            for (let var4 = 0; var4 < var2; var4++) {
                this.field_1090[var4] = arg0.method_142();
            }
            for (let var5 = 0; var5 < var2; var5++) {
                this.field_1090[var5] = (arg0.method_142() << 16) | this.field_1090[var5];
            }
        } else if (arg1 === 2) {
            this.loop = arg0.method_142();
        } else if (arg1 === 3) {
            const var6 = arg0.method_652();
            for (let var7 = 0; var7 < var6; var7++) {
                arg0.method_652();
            }
        } else if (arg1 === 5) {
            this.priority = arg0.g1();
        } else if (arg1 === 6) {
            this.field_3686 = arg0.method_142();
        } else if (arg1 === 7) {
            this.field_3687 = arg0.method_142();
        } else if (arg1 === 8) {
            this.field_3688 = arg0.g1();
        } else if (arg1 === 9) {
            this.field_3690 = arg0.g1();
        } else if (arg1 === 10) {
            this.field_3691 = arg0.g1();
        } else if (arg1 === 11) {
            this.field_3692 = arg0.g1();
        } else if (arg1 === 12 || arg1 === 112) {
            let var8: number;
            if (arg1 === 12) {
                var8 = arg0.g1();
            } else {
                var8 = arg0.method_142();
            }
            this.field_3683 = new Array<number>(var8);
            for (let var9 = 0; var9 < var8; var9++) {
                this.field_3683[var9] = arg0.method_142();
            }
            for (let var10 = 0; var10 < var8; var10++) {
                this.field_3683[var10] = (arg0.method_142() << 16) | this.field_3683[var10];
            }
        } else if (arg1 === 13) {
            const var11 = arg0.method_142();
            this.field_3685 = new Array<number[]>(var11);
            for (var1 = 0; var1 < var11; var1++) {
                const var12 = arg0.g1();
                if (var12 > 0) {
                    this.field_3685[var1] = new Array<number>(var12);
                    this.field_3685[var1][0] = arg0.g3();
                    for (let var13 = 1; var13 < var12; var13++) {
                        this.field_3685[var1][var13] = arg0.method_142();
                    }
                }
            }
        } else if (arg1 === 14 || arg1 === 15 || arg1 === 16) {
        } else if (arg1 === 18) {
            this.field_3693 = true;
        } else if (arg1 === 19 || arg1 === 119) {
            if (this.field_3694 === null) {
                this.field_3694 = new Array<number>(this.field_3685!.length);
                for (var1 = 0; var1 < this.field_3694.length; var1++) {
                    this.field_3694[var1] = 255;
                }
            }
            let var14: number;
            if (arg1 === 19) {
                var14 = arg0.g1();
            } else {
                var14 = arg0.method_142();
            }
            this.field_3694[var14] = arg0.g1();
        } else if (arg1 === 20 || arg1 === 120) {
            if (this.field_3695 === null) {
                this.field_3695 = new Array<number>(this.field_3685!.length);
                this.field_3696 = new Array<number>(this.field_3685!.length);
                for (var1 = 0; var1 < this.field_3685!.length; var1++) {
                    this.field_3695[var1] = this.field_3696[var1] = 256;
                }
            }
            if (arg1 === 20) {
                var1 = arg0.g1();
            } else {
                var1 = arg0.method_142();
            }
            this.field_3695[var1] = arg0.method_142();
            this.field_3696![var1] = arg0.method_142();
        } else if (arg1 === 22) {
            this.field_3697 = arg0.g1();
        } else if (arg1 === 23) {
            this.field_3684 = arg0.method_142();
        } else if (arg1 === 24) {
            const var15 = arg0.method_142();
            this.field_3682 = this.myList.method_3653().list(var15) as { method_1624: () => unknown } | undefined;
            if (this.field_3682 === null) {
                return null;
            }
        } else if (arg1 === 249) {
            const var16 = arg0.g1();
            if (this.params === null) {
                this.params = {};
            }
            for (let var17 = 0; var17 < var16; var17++) {
                const var18 = arg0.g1() === 1;
                const var19 = arg0.g3();
                if (var18) {
                    this.params[var19] = arg0.method_661();
                } else {
                    this.params[var19] = arg0.g4s();
                }
            }
        }

        return undefined;
    }

    // 855 obf: bootstrap.qu._bhu
    postDecode(): void {
        if (this.field_3690 === -1) {
            if (this.field_3682 !== undefined && this.field_3682.method_1624() !== undefined) {
                this.field_3690 = SequenceConstants.field_1857;
            } else {
                this.field_3690 = SequenceConstants.field_1855;
            }
        }
        if (this.field_3691 === -1) {
            if (this.field_3682 !== undefined && this.field_3682.method_1624() !== undefined) {
                this.field_3691 = SequenceConstants.field_1861;
            } else {
                this.field_3691 = SequenceConstants.field_1859;
            }
        }
        if (this.frameDurations !== null) {
            for (let var1 = 0; var1 < this.frameDurations.length; var1++) {
                this.field_3689 += this.frameDurations[var1];
            }
        }
    }

    // 855 obf: bootstrap.qu._lyu
    method_1690(
        arg0: { method_1851: (arg0: class_24) => unknown },
        arg1: unknown,
        arg2: number,
        arg3: { method_1949: () => void; serialize: (arg0: boolean, arg1: unknown[]) => unknown }
    ): {} | null {
        if (arg3 === null) {
            throw new Error('1252 ');
        }
        const var2 = this.field_3680.find(arg2);
        if (var2 !== null) {
            return var2;
        }
        if (this.field_3684 !== -1) {
            const var1: Animation = AnimationManager.method_1066(this.field_3684, arg3)!;
            if (var1 === null) {
                return null;
            }
            this.field_3680.put(var1, 1, arg2);
            return var1;
        } else {
            if (this.field_1090 === null) {
                return AnimationManager.method_1060();
            }
            if (!field_6337) {
                if (!this.method_3659()) {
                    return null;
                }
                const var3: unknown[] = new Array<unknown>(this.field_1090.length);
                for (let var4 = 0; var4 < this.field_1090.length; var4++) {
                    const var5 = this.myList.method_3654(this.field_1090[var4]) as {
                        // 855 obf: bootstrap._bcq
                        serialize: (arg0: unknown[]) => unknown;
                    };
                    var3[var4] = var5;
                }
                arg3.method_1949();
                const var1: Animation = AnimationManager.method_1068(var3, this.frameDurations, arg3);
                return var1;
            } else {
                const var6 = this.field_3681.find(arg2);
                if (var6 === null) {
                    this.field_3681.method_454(100);
                    if (this.field_3681.getRemaining() > 0) {
                        if (!this.method_3659()) {
                            return null;
                        }
                        const var7: unknown[] = new Array<unknown>(this.field_1090.length);
                        const var8: unknown[] = [];
                        for (let var9 = 0; var9 < this.field_1090.length; var9++) {
                            const var10 = this.myList.method_3654(this.field_1090[var9]) as {
                                // 855 obf: bootstrap._bcq
                                serialize: (arg0: unknown[]) => unknown;
                            };
                            if (var10 !== undefined) {
                                var7[var9] = var10.serialize(var8);
                            }
                        }
                        const var11: unknown[] = [];
                        const var12 = arg3.serialize(true, var11);
                        const var13 = new class_24(arg1, var12, var11, var7, var8, this.frameDurations, this.loop);
                        if (arg0.method_1851(var13)) {
                            this.field_3681.put(var13, 1, arg2);
                        }
                        return null;
                    } else {
                        return null;
                    }
                } else {
                    const var14 = (var6 as { method_1507: () => unknown }).method_1507();
                    if (!(var14 as { field_2071: unknown }).field_2071) {
                        return null;
                    } else {
                        this.field_3681.remove(arg2);
                        if (!(var14 as { field_2075: unknown }).field_2075) {
                            return null;
                        }
                        const var15 = (var6 as { method_1806: () => unknown }).method_1806();
                        let var1: Animation = AnimationManager.method_1060();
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
                            this.field_3680.put(var1, 1, arg2);
                        }
                        return var1;
                    }
                }
            }
        }
    }

    // 855 obf: bootstrap.qu._lyv
    method_3659(): boolean {
        if (this.field_1090 === null) {
            return true;
        }
        let var1 = true;
        for (let var2 = 0; var2 < this.field_1090.length; var2++) {
            if (this.myList.method_3655(this.field_1090[var2] >>> 16) === null) {
                var1 = false;
            }
        }
        return var1;
    }

    // 855 obf: bootstrap.qu.getParam
    getParam(arg0: number, arg1: string | number): string | number {
        return this.params?.[arg0] ?? arg1;
    }

    // 855 obf: bootstrap.qu._hbh
    method_2003(arg0: number, arg1: string | number): string | number {
        return this.params?.[arg0] ?? arg1;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
