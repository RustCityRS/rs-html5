import type { Packet } from '../../../../bytepacking/Packet';
import { LRUCache } from '../../../../datastructure/LRUCache';
import { Animation } from '../../../../graphics/runetek7/animation/Animation';
import { AnimationManager } from '../../../../graphics/runetek7/animation/AnimationManager';
import { class_146 } from '../../../../unidentified/class_146';
import { SequenceConstants } from '../../animation/SequenceConstants';

// 822 obf: bootstrap.bpy.b
const field_6491 = true;

// 822 obf: bootstrap.bpy
export class SeqType {
    // 822 obf: bootstrap.bpy._lrn
    private readonly field_3809: LRUCache;
    // 822 obf: bootstrap.bpy._lrr
    private readonly field_3810: LRUCache;
    // 822 obf: bootstrap.bpy._hg
    readonly myList: {
        method_3712: () => { list: (arg0: unknown) => unknown };
        method_3713: (arg0: number) => unknown;
        method_3714: (arg0: number) => unknown;
    };
    // 822 obf: bootstrap.bpy._he
    readonly myID: number;
    // 822 obf: bootstrap.bpy._lrs
    private field_3811: { method_1157: () => unknown } | undefined;
    // 822 obf: bootstrap.bpy._bvq
    field_1245: number[] | null;
    // 822 obf: bootstrap.bpy._lrt
    private field_3812: number[] | null;
    // 822 obf: bootstrap.bpy._fil
    frameDurations: number[] | null;
    // 822 obf: bootstrap.bpy._lrv
    private field_3813: number;
    // 822 obf: bootstrap.bpy._lrx
    private field_3814: number[][] | null;
    // 822 obf: bootstrap.bpy.loop
    loop: number;
    // 822 obf: bootstrap.bpy.priority
    priority: number;
    // 822 obf: bootstrap.bpy._lrz
    private field_3815: number;
    // 822 obf: bootstrap.bpy._lsa
    private field_3816: number;
    // 822 obf: bootstrap.bpy._lsb
    private field_3817: number;
    // 822 obf: bootstrap.bpy._lsd
    private field_3818: number;
    // 822 obf: bootstrap.bpy._lse
    private field_3819: number;
    // 822 obf: bootstrap.bpy._lsf
    private field_3820: number;
    // 822 obf: bootstrap.bpy._lsh
    private field_3821: number;
    // 822 obf: bootstrap.bpy._lsj
    field_3822: boolean;
    // 822 obf: bootstrap.bpy._lsk
    private field_3823: number[] | null;
    // 822 obf: bootstrap.bpy._lsl
    private field_3824: number[] | null;
    // 822 obf: bootstrap.bpy._lsm
    private field_3825: number[] | null;
    // 822 obf: bootstrap.bpy._lsn
    private field_3826: number;
    // 822 obf: bootstrap.bpy.params
    params: Record<number, string | number> | null;

    // 822 obf: bootstrap.bpy.<init>
    constructor(
        arg0: number,
        arg1: {
            // 822 obf: bootstrap._wdf
            method_3712: () => { list: (arg0: unknown) => unknown };

            // 822 obf: bootstrap._wdl
            method_3713: (arg0: number) => unknown;

            // 822 obf: bootstrap._wdj
            method_3714: (arg0: number) => unknown;
        }
    );
    // 822 obf: bootstrap.bpy.<init>
    constructor(
        arg0?: number,
        arg1?: {
            // 822 obf: bootstrap._wdf
            method_3712: () => { list: (arg0: unknown) => unknown };

            // 822 obf: bootstrap._wdl
            method_3713: (arg0: number) => unknown;

            // 822 obf: bootstrap._wdj
            method_3714: (arg0: number) => unknown;
        }
    ) {
        if (arg0 === undefined || arg1 === undefined) {
            throw new Error('1195 ');
        }
        this.field_3809 = new LRUCache<Animation>({ cacheSize: 16 });
        this.field_3810 = new LRUCache<class_146>({ cacheSize: 2 });

        this.myID = arg0;
        this.myList = arg1;

        this.field_3811 = undefined;
        this.field_1245 = null;
        this.field_3812 = null;
        this.frameDurations = null;
        this.field_3813 = -1;
        this.field_3814 = null;
        this.loop = -1;
        this.priority = 5;
        this.field_3815 = -1;
        this.field_3816 = -1;
        this.field_3817 = 99;
        this.field_3818 = 0;
        this.field_3819 = -1;
        this.field_3820 = -1;
        this.field_3821 = 2;
        this.field_3822 = false;
        this.field_3823 = null;
        this.field_3824 = null;
        this.field_3825 = null;
        this.field_3826 = -1;
        this.params = null;
    }

    // 822 obf: bootstrap.bpy._bfm
    getID(): number {
        return this.myID;
    }

    // 822 obf: bootstrap.bpy._lso
    method_1506(): unknown {
        return this.field_3811;
    }

    // 822 obf: bootstrap.bpy._hgm
    method_3715(): number[] | null {
        return this.field_1245;
    }

    // 822 obf: bootstrap.bpy._lsq
    method_3716(): number[] | null {
        return this.field_3812;
    }

    // 822 obf: bootstrap.bpy._lss
    method_3717(): number[] | null {
        return this.frameDurations;
    }

    // 822 obf: bootstrap.bpy._lsu
    method_3718(): number {
        return this.field_3818;
    }

    // 822 obf: bootstrap.bpy._lsw
    method_3719(): number {
        return this.field_3813;
    }

    // 822 obf: bootstrap.bpy._ccd
    method_1157(): unknown {
        return this.field_3811?.method_1157();
    }

    // 822 obf: bootstrap.bpy._lsy
    method_1512(): number[][] | null {
        return this.field_3814;
    }

    // 822 obf: bootstrap.bpy._lta
    method_1508(): number {
        return this.loop;
    }

    // 822 obf: bootstrap.bpy._dro
    method_1058(): number {
        return this.priority;
    }

    // 822 obf: bootstrap.bpy._ltb
    method_1583(): number {
        return this.field_3815;
    }

    // 822 obf: bootstrap.bpy._ltc
    method_1584(): number {
        return this.field_3816;
    }

    // 822 obf: bootstrap.bpy._lte
    method_1509(): number {
        return this.field_3817;
    }

    // 822 obf: bootstrap.bpy._ltf
    method_1511(): number {
        return this.field_3819;
    }

    // 822 obf: bootstrap.bpy._bkp
    method_1510(): number {
        return this.field_3820;
    }

    // 822 obf: bootstrap.bpy._jn
    method_1829(): number {
        return this.field_3821;
    }

    // 822 obf: bootstrap.bpy._ltg
    method_1513(): number[] | null {
        return this.field_3823;
    }

    // 822 obf: bootstrap.bpy._lth
    method_1514(arg0: number): number {
        if (this.field_3824 === null || this.field_3824 === undefined || this.field_3825 === null || this.field_3825 === undefined || (this.field_3824.length <= arg0 && this.field_3825.length <= arg0)) {
            return 255;
        }
        const var1 = this.field_3824[arg0];
        const var2 = this.field_3825[arg0];
        const var3 = var2 - var1;
        return var1 + Math.floor(Math.random() * var3);
    }

    // 822 obf: bootstrap.bpy._lti
    method_1515(): number {
        return this.field_3826;
    }

    // 822 obf: bootstrap.bpy.decode
    decode(arg0: Packet): null | undefined {
        while (true) {
            const var1 = arg0.g1();
            if (var1 === undefined) {
                throw new Error('1196 ');
                break;
            }
            if (var1 === 0) {
                break;
            }
            if (this.method_2447(arg0, var1) === null) {
                return null;
            }
        }
        return undefined;
    }

    // 822 obf: bootstrap.bpy._ye
    method_2447(arg0: Packet, arg1: number): null | undefined {
        let var1: number;

        if (arg1 === 1) {
            const var2 = arg0.method_116();
            this.frameDurations = new Array<number>(var2);
            for (let var3 = 0; var3 < var2; var3++) {
                this.frameDurations[var3] = arg0.method_116();
            }
            this.field_1245 = new Array<number>(var2);
            for (let var4 = 0; var4 < var2; var4++) {
                this.field_1245[var4] = arg0.method_116();
            }
            for (let var5 = 0; var5 < var2; var5++) {
                this.field_1245[var5] = (arg0.method_116() << 16) | this.field_1245[var5];
            }
        } else if (arg1 === 2) {
            this.loop = arg0.method_116();
        } else if (arg1 === 3) {
            const var6 = arg0.method_833();
            for (let var7 = 0; var7 < var6; var7++) {
                arg0.method_833();
            }
        } else if (arg1 === 5) {
            this.priority = arg0.g1();
        } else if (arg1 === 6) {
            this.field_3815 = arg0.method_116();
        } else if (arg1 === 7) {
            this.field_3816 = arg0.method_116();
        } else if (arg1 === 8) {
            this.field_3817 = arg0.g1();
        } else if (arg1 === 9) {
            this.field_3819 = arg0.g1();
        } else if (arg1 === 10) {
            this.field_3820 = arg0.g1();
        } else if (arg1 === 11) {
            this.field_3821 = arg0.g1();
        } else if (arg1 === 12) {
            const var8 = arg0.g1();
            this.field_3812 = new Array<number>(var8);
            for (let var9 = 0; var9 < var8; var9++) {
                this.field_3812[var9] = arg0.method_116();
            }
            for (let var10 = 0; var10 < var8; var10++) {
                this.field_3812[var10] = (arg0.method_116() << 16) | this.field_3812[var10];
            }
        } else if (arg1 === 13) {
            const var11 = arg0.method_116();
            this.field_3814 = new Array<number[]>(var11);
            for (var1 = 0; var1 < var11; var1++) {
                const var12 = arg0.g1();
                if (var12 > 0) {
                    this.field_3814[var1] = new Array<number>(var12);
                    this.field_3814[var1][0] = arg0.g3();
                    for (let var13 = 1; var13 < var12; var13++) {
                        this.field_3814[var1][var13] = arg0.method_116();
                    }
                }
            }
        } else if (arg1 === 14 || arg1 === 15 || arg1 === 16) {
        } else if (arg1 === 18) {
            this.field_3822 = true;
        } else if (arg1 === 19) {
            if (this.field_3823 === null) {
                this.field_3823 = new Array<number>(this.field_3814!.length);
                for (var1 = 0; var1 < this.field_3823.length; var1++) {
                    this.field_3823[var1] = 255;
                }
            }
            this.field_3823[arg0.g1()] = arg0.g1();
        } else if (arg1 === 20) {
            if (this.field_3824 === null) {
                this.field_3824 = new Array<number>(this.field_3814!.length);
                this.field_3825 = new Array<number>(this.field_3814!.length);
                for (var1 = 0; var1 < this.field_3814!.length; var1++) {
                    this.field_3824[var1] = this.field_3825[var1] = 256;
                }
            }
            var1 = arg0.g1();
            this.field_3824[var1] = arg0.method_116();
            this.field_3825![var1] = arg0.method_116();
        } else if (arg1 === 22) {
            this.field_3826 = arg0.g1();
        } else if (arg1 === 23) {
            this.field_3813 = arg0.method_116();
        } else if (arg1 === 24) {
            const var14 = arg0.method_116();
            this.field_3811 = this.myList.method_3712().list(var14) as { method_1157: () => unknown } | undefined;
            if (this.field_3811 === null) {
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
                    this.params[var18] = arg0.method_841();
                } else {
                    this.params[var18] = arg0.g4s();
                }
            }
        }

        return undefined;
    }

    // 822 obf: bootstrap.bpy._bif
    postDecode(): void {
        if (this.field_3819 === -1) {
            if (this.field_3811 !== undefined && this.field_3811.method_1157() !== undefined) {
                this.field_3819 = SequenceConstants.field_1479;
            } else {
                this.field_3819 = SequenceConstants.field_1477;
            }
        }
        if (this.field_3820 === -1) {
            if (this.field_3811 !== undefined && this.field_3811.method_1157() !== undefined) {
                this.field_3820 = SequenceConstants.field_1483;
            } else {
                this.field_3820 = SequenceConstants.field_1481;
            }
        }
        if (this.frameDurations !== null) {
            for (let var1 = 0; var1 < this.frameDurations.length; var1++) {
                this.field_3818 += this.frameDurations[var1];
            }
        }
    }

    // 822 obf: bootstrap.bpy._ltr
    method_1507(
        arg0: { method_1994: (arg0: class_146) => unknown },
        arg1: unknown,
        arg2: number,
        arg3: { method_1106: () => void; serialize: (arg0: boolean, arg1: unknown[]) => unknown }
    ): {} | null {
        if (arg3 === null) {
            throw new Error('1197 ');
        }
        const var2 = this.field_3809.find(arg2);
        if (var2 !== null) {
            return var2;
        }
        if (this.field_3813 !== -1) {
            const var1: Animation = AnimationManager.method_1242(this.field_3813, arg3)!;
            if (var1 === null) {
                return null;
            }
            this.field_3809.put(var1, 1, arg2);
            return var1;
        } else {
            if (this.field_1245 === null) {
                return AnimationManager.method_1240();
            }
            if (!field_6491) {
                if (!this.method_3720()) {
                    return null;
                }
                const var3: unknown[] = new Array<unknown>(this.field_1245.length);
                for (let var4 = 0; var4 < this.field_1245.length; var4++) {
                    const var5 = this.myList.method_3713(this.field_1245[var4]) as {
                        // 822 obf: bootstrap._bdd
                        serialize: (arg0: unknown[]) => unknown;
                    };
                    var3[var4] = var5;
                }
                arg3.method_1106();
                const var1: Animation = AnimationManager.method_1244(var3, this.frameDurations, arg3);
                return var1;
            } else {
                const var6 = this.field_3810.find(arg2);
                if (var6 === null) {
                    this.field_3810.method_486(100);
                    if (this.field_3810.getRemaining() > 0) {
                        if (!this.method_3720()) {
                            return null;
                        }
                        const var7: unknown[] = new Array<unknown>(this.field_1245.length);
                        const var8: unknown[] = [];
                        for (let var9 = 0; var9 < this.field_1245.length; var9++) {
                            const var10 = this.myList.method_3713(this.field_1245[var9]) as {
                                // 822 obf: bootstrap._bdd
                                serialize: (arg0: unknown[]) => unknown;
                            };
                            if (var10 !== undefined) {
                                var7[var9] = var10.serialize(var8);
                            }
                        }
                        const var11: unknown[] = [];
                        const var12 = arg3.serialize(true, var11);
                        const var13 = new class_146(arg1, var12, var11, var7, var8, this.frameDurations, this.loop);
                        if (arg0.method_1994(var13)) {
                            this.field_3810.put(var13, 1, arg2);
                        }
                        return null;
                    } else {
                        return null;
                    }
                } else {
                    const var14 = (var6 as { method_1420: () => unknown }).method_1420();
                    if (!(var14 as { field_2024: unknown }).field_2024) {
                        return null;
                    } else {
                        this.field_3810.remove(arg2);
                        if (!(var14 as { field_2026: unknown }).field_2026) {
                            return null;
                        }
                        const var15 = (var6 as { method_1991: () => unknown }).method_1991();
                        let var1: Animation = AnimationManager.method_1240();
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
                            this.field_3809.put(var1, 1, arg2);
                        }
                        return var1;
                    }
                }
            }
        }
    }

    // 822 obf: bootstrap.bpy._ltt
    method_3720(): boolean {
        if (this.field_1245 === null) {
            return true;
        }
        let var1 = true;
        for (let var2 = 0; var2 < this.field_1245.length; var2++) {
            if (this.myList.method_3714(this.field_1245[var2] >>> 16) === null) {
                var1 = false;
            }
        }
        return var1;
    }

    // 822 obf: bootstrap.bpy.getParam
    getParam(arg0: number, arg1: string | number): string | number {
        return this.params?.[arg0] ?? arg1;
    }

    // 822 obf: bootstrap.bpy._haw
    method_2453(arg0: number, arg1: string | number): string | number {
        return this.params?.[arg0] ?? arg1;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
