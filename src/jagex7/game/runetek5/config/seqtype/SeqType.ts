import type { Packet } from '../../../../bytepacking/Packet';
import { LRUCache } from '../../../../datastructure/LRUCache';
import { Animation } from '../../../../graphics/runetek7/animation/Animation';
import { AnimationManager } from '../../../../graphics/runetek7/animation/AnimationManager';
import { class_96 } from '../../../../unidentified/class_96';
import { SequenceConstants } from '../../animation/SequenceConstants';

// Candidate method: _yk = decodeNext

// 854 obf: bootstrap.rg.b
const field_6229 = true;

// 854 obf: bootstrap.rg
export class SeqType {
    // 854 obf: bootstrap.rg._lwv
    private readonly field_3542: LRUCache;
    // 854 obf: bootstrap.rg._lwx
    private readonly field_3543: LRUCache;
    // 854 obf: bootstrap.rg._hj
    readonly myList: {
        method_3249: () => { list: (arg0: unknown) => unknown };
        method_3250: (arg0: number) => unknown;
        method_3251: (arg0: number) => unknown;
    };
    // 854 obf: bootstrap.rg._hh
    readonly myID: number;
    // 854 obf: bootstrap.rg._lwz
    private field_3544: { method_1584: () => unknown } | undefined;
    // 854 obf: bootstrap.rg._bvs
    field_817: number[] | null;
    // 854 obf: bootstrap.rg._lxb
    private field_3545: number[] | null;
    // 854 obf: bootstrap.rg._ffx
    frameDurations: number[] | null;
    // 854 obf: bootstrap.rg._lxd
    private field_3546: number;
    // 854 obf: bootstrap.rg._lxe
    private field_3547: number[][] | null;
    // 854 obf: bootstrap.rg.loop
    loop: number;
    // 854 obf: bootstrap.rg.priority
    priority: number;
    // 854 obf: bootstrap.rg._lxf
    private field_3548: number;
    // 854 obf: bootstrap.rg._lxg
    private field_3549: number;
    // 854 obf: bootstrap.rg._lxi
    private field_3550: number;
    // 854 obf: bootstrap.rg._lxj
    private field_3551: number;
    // 854 obf: bootstrap.rg._lxk
    private field_3552: number;
    // 854 obf: bootstrap.rg._lxl
    private field_3553: number;
    // 854 obf: bootstrap.rg._lxm
    private field_3554: number;
    // 854 obf: bootstrap.rg._lxn
    field_3555: boolean;
    // 854 obf: bootstrap.rg._lxo
    private field_3556: number[] | null;
    // 854 obf: bootstrap.rg._lxq
    private field_3557: number[] | null;
    // 854 obf: bootstrap.rg._lxs
    private field_3558: number[] | null;
    // 854 obf: bootstrap.rg._lxt
    private field_3559: number;
    // 854 obf: bootstrap.rg.params
    params: Record<number, string | number> | null;

    // 854 obf: bootstrap.rg.<init>
    constructor(
        arg0: number,
        arg1: {
            // 854 obf: bootstrap._wqx
            method_3249: () => { list: (arg0: unknown) => unknown };

            // 854 obf: bootstrap._wra
            method_3250: (arg0: number) => unknown;

            // 854 obf: bootstrap._wqz
            method_3251: (arg0: number) => unknown;
        }
    );
    // 854 obf: bootstrap.rg.<init>
    constructor(
        arg0?: number,
        arg1?: {
            // 854 obf: bootstrap._wqx
            method_3249: () => { list: (arg0: unknown) => unknown };

            // 854 obf: bootstrap._wra
            method_3250: (arg0: number) => unknown;

            // 854 obf: bootstrap._wqz
            method_3251: (arg0: number) => unknown;
        }
    ) {
        if (arg0 === undefined || arg1 === undefined) {
            throw new Error('1459 ');
        }
        this.field_3542 = new LRUCache<Animation>({ cacheSize: 16 });
        this.field_3543 = new LRUCache<class_96>({ cacheSize: 2 });

        this.myID = arg0;
        this.myList = arg1;

        this.field_3544 = undefined;
        this.field_817 = null;
        this.field_3545 = null;
        this.frameDurations = null;
        this.field_3546 = -1;
        this.field_3547 = null;
        this.loop = -1;
        this.priority = 5;
        this.field_3548 = -1;
        this.field_3549 = -1;
        this.field_3550 = 99;
        this.field_3551 = 0;
        this.field_3552 = -1;
        this.field_3553 = -1;
        this.field_3554 = 2;
        this.field_3555 = false;
        this.field_3556 = null;
        this.field_3557 = null;
        this.field_3558 = null;
        this.field_3559 = -1;
        this.params = null;
    }

    // 854 obf: bootstrap.rg._bfe
    getID(): number {
        return this.myID;
    }

    // 854 obf: bootstrap.rg._lxv
    method_1593(): unknown {
        return this.field_3544;
    }

    // 854 obf: bootstrap.rg._hgt
    method_2325(): number[] | null {
        return this.field_817;
    }

    // 854 obf: bootstrap.rg._lxw
    method_3252(): number[] | null {
        return this.field_3545;
    }

    // 854 obf: bootstrap.rg._lxx
    method_3253(): number[] | null {
        return this.frameDurations;
    }

    // 854 obf: bootstrap.rg._lxy
    method_3254(): number {
        return this.field_3551;
    }

    // 854 obf: bootstrap.rg._lxz
    method_3255(): number {
        return this.field_3546;
    }

    // 854 obf: bootstrap.rg._ccn
    method_1584(): unknown {
        return this.field_3544?.method_1584();
    }

    // 854 obf: bootstrap.rg._lyb
    method_1599(): number[][] | null {
        return this.field_3547;
    }

    // 854 obf: bootstrap.rg._lyc
    method_1595(): number {
        return this.loop;
    }

    // 854 obf: bootstrap.rg._dpn
    method_976(): number {
        return this.priority;
    }

    // 854 obf: bootstrap.rg._lye
    method_3256(): number {
        return this.field_3548;
    }

    // 854 obf: bootstrap.rg._lyf
    method_3257(): number {
        return this.field_3549;
    }

    // 854 obf: bootstrap.rg._lyh
    method_1596(): number {
        return this.field_3550;
    }

    // 854 obf: bootstrap.rg._lyj
    method_1598(): number {
        return this.field_3552;
    }

    // 854 obf: bootstrap.rg._bkp
    method_1597(): number {
        return this.field_3553;
    }

    // 854 obf: bootstrap.rg._jn
    method_3224(): number {
        return this.field_3554;
    }

    // 854 obf: bootstrap.rg._lyk
    method_1600(): number[] | null {
        return this.field_3556;
    }

    // 854 obf: bootstrap.rg._lyl
    method_1601(arg0: number): number {
        if (this.field_3557 === null || this.field_3557 === undefined || this.field_3558 === null || this.field_3558 === undefined || (this.field_3557.length <= arg0 && this.field_3558.length <= arg0)) {
            return 255;
        }
        const var1 = this.field_3557[arg0];
        const var2 = this.field_3558[arg0];
        const var3 = var2 - var1;
        return var1 + Math.floor(Math.random() * var3);
    }

    // 854 obf: bootstrap.rg._lym
    method_1602(): number {
        return this.field_3559;
    }

    // 854 obf: bootstrap.rg.decode
    decode(arg0: Packet): null | undefined {
        while (true) {
            const var1 = arg0.g1();
            if (var1 === undefined) {
                throw new Error('1460 ');
                break;
            }
            if (var1 === 0) {
                break;
            }
            if (this.method_2057(arg0, var1) === null) {
                return null;
            }
        }
        return undefined;
    }

    // 854 obf: bootstrap.rg._yk
    method_2057(arg0: Packet, arg1: number): null | undefined {
        let var1: number;

        if (arg1 === 1) {
            const var2 = arg0.method_112();
            this.frameDurations = new Array<number>(var2);
            for (let var3 = 0; var3 < var2; var3++) {
                this.frameDurations[var3] = arg0.method_112();
            }
            this.field_817 = new Array<number>(var2);
            for (let var4 = 0; var4 < var2; var4++) {
                this.field_817[var4] = arg0.method_112();
            }
            for (let var5 = 0; var5 < var2; var5++) {
                this.field_817[var5] = (arg0.method_112() << 16) | this.field_817[var5];
            }
        } else if (arg1 === 2) {
            this.loop = arg0.method_112();
        } else if (arg1 === 3) {
            const var6 = arg0.method_167();
            for (let var7 = 0; var7 < var6; var7++) {
                arg0.method_167();
            }
        } else if (arg1 === 5) {
            this.priority = arg0.g1();
        } else if (arg1 === 6) {
            this.field_3548 = arg0.method_112();
        } else if (arg1 === 7) {
            this.field_3549 = arg0.method_112();
        } else if (arg1 === 8) {
            this.field_3550 = arg0.g1();
        } else if (arg1 === 9) {
            this.field_3552 = arg0.g1();
        } else if (arg1 === 10) {
            this.field_3553 = arg0.g1();
        } else if (arg1 === 11) {
            this.field_3554 = arg0.g1();
        } else if (arg1 === 12 || arg1 === 112) {
            let var8: number;
            if (arg1 === 12) {
                var8 = arg0.g1();
            } else {
                var8 = arg0.method_112();
            }
            this.field_3545 = new Array<number>(var8);
            for (let var9 = 0; var9 < var8; var9++) {
                this.field_3545[var9] = arg0.method_112();
            }
            for (let var10 = 0; var10 < var8; var10++) {
                this.field_3545[var10] = (arg0.method_112() << 16) | this.field_3545[var10];
            }
        } else if (arg1 === 13) {
            const var11 = arg0.method_112();
            this.field_3547 = new Array<number[]>(var11);
            for (var1 = 0; var1 < var11; var1++) {
                const var12 = arg0.g1();
                if (var12 > 0) {
                    this.field_3547[var1] = new Array<number>(var12);
                    this.field_3547[var1][0] = arg0.g3();
                    for (let var13 = 1; var13 < var12; var13++) {
                        this.field_3547[var1][var13] = arg0.method_112();
                    }
                }
            }
        } else if (arg1 === 14 || arg1 === 15 || arg1 === 16) {
        } else if (arg1 === 18) {
            this.field_3555 = true;
        } else if (arg1 === 19 || arg1 === 119) {
            if (this.field_3556 === null) {
                this.field_3556 = new Array<number>(this.field_3547!.length);
                for (var1 = 0; var1 < this.field_3556.length; var1++) {
                    this.field_3556[var1] = 255;
                }
            }
            let var14: number;
            if (arg1 === 19) {
                var14 = arg0.g1();
            } else {
                var14 = arg0.method_112();
            }
            this.field_3556[var14] = arg0.g1();
        } else if (arg1 === 20 || arg1 === 120) {
            if (this.field_3557 === null) {
                this.field_3557 = new Array<number>(this.field_3547!.length);
                this.field_3558 = new Array<number>(this.field_3547!.length);
                for (var1 = 0; var1 < this.field_3547!.length; var1++) {
                    this.field_3557[var1] = this.field_3558[var1] = 256;
                }
            }
            if (arg1 === 20) {
                var1 = arg0.g1();
            } else {
                var1 = arg0.method_112();
            }
            this.field_3557[var1] = arg0.method_112();
            this.field_3558![var1] = arg0.method_112();
        } else if (arg1 === 22) {
            this.field_3559 = arg0.g1();
        } else if (arg1 === 23) {
            this.field_3546 = arg0.method_112();
        } else if (arg1 === 24) {
            const var15 = arg0.method_112();
            this.field_3544 = this.myList.method_3249().list(var15) as { method_1584: () => unknown } | undefined;
            if (this.field_3544 === null) {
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
                    this.params[var19] = arg0.method_111();
                } else {
                    this.params[var19] = arg0.g4s();
                }
            }
        }

        return undefined;
    }

    // 854 obf: bootstrap.rg._bif
    postDecode(): void {
        if (this.field_3552 === -1) {
            if (this.field_3544 !== undefined && this.field_3544.method_1584() !== undefined) {
                this.field_3552 = SequenceConstants.field_1634;
            } else {
                this.field_3552 = SequenceConstants.field_1632;
            }
        }
        if (this.field_3553 === -1) {
            if (this.field_3544 !== undefined && this.field_3544.method_1584() !== undefined) {
                this.field_3553 = SequenceConstants.field_1638;
            } else {
                this.field_3553 = SequenceConstants.field_1636;
            }
        }
        if (this.frameDurations !== null) {
            for (let var1 = 0; var1 < this.frameDurations.length; var1++) {
                this.field_3551 += this.frameDurations[var1];
            }
        }
    }

    // 854 obf: bootstrap.rg._lyt
    method_1594(
        arg0: { method_1665: (arg0: class_96) => unknown },
        arg1: unknown,
        arg2: number,
        arg3: { method_1752: () => void; serialize: (arg0: boolean, arg1: unknown[]) => unknown }
    ): {} | null {
        if (arg3 === null) {
            throw new Error('1461 ');
        }
        const var2 = this.field_3542.find(arg2);
        if (var2 !== null) {
            return var2;
        }
        if (this.field_3546 !== -1) {
            const var1: Animation = AnimationManager.method_944(this.field_3546, arg3)!;
            if (var1 === null) {
                return null;
            }
            this.field_3542.put(var1, 1, arg2);
            return var1;
        } else {
            if (this.field_817 === null) {
                return AnimationManager.method_938();
            }
            if (!field_6229) {
                if (!this.method_3258()) {
                    return null;
                }
                const var3: unknown[] = new Array<unknown>(this.field_817.length);
                for (let var4 = 0; var4 < this.field_817.length; var4++) {
                    const var5 = this.myList.method_3250(this.field_817[var4]) as {
                        // 854 obf: bootstrap._bcw
                        serialize: (arg0: unknown[]) => unknown;
                    };
                    var3[var4] = var5;
                }
                arg3.method_1752();
                const var1: Animation = AnimationManager.method_946(var3, this.frameDurations, arg3);
                return var1;
            } else {
                const var6 = this.field_3543.find(arg2);
                if (var6 === null) {
                    this.field_3543.method_523(100);
                    if (this.field_3543.getRemaining() > 0) {
                        if (!this.method_3258()) {
                            return null;
                        }
                        const var7: unknown[] = new Array<unknown>(this.field_817.length);
                        const var8: unknown[] = [];
                        for (let var9 = 0; var9 < this.field_817.length; var9++) {
                            const var10 = this.myList.method_3250(this.field_817[var9]) as {
                                // 854 obf: bootstrap._bcw
                                serialize: (arg0: unknown[]) => unknown;
                            };
                            if (var10 !== undefined) {
                                var7[var9] = var10.serialize(var8);
                            }
                        }
                        const var11: unknown[] = [];
                        const var12 = arg3.serialize(true, var11);
                        const var13 = new class_96(arg1, var12, var11, var7, var8, this.frameDurations, this.loop);
                        if (arg0.method_1665(var13)) {
                            this.field_3543.put(var13, 1, arg2);
                        }
                        return null;
                    } else {
                        return null;
                    }
                } else {
                    const var14 = (var6 as { method_974: () => unknown }).method_974();
                    if (!(var14 as { field_998: unknown }).field_998) {
                        return null;
                    } else {
                        this.field_3543.remove(arg2);
                        if (!(var14 as { field_1002: unknown }).field_1002) {
                            return null;
                        }
                        const var15 = (var6 as { method_988: () => unknown }).method_988();
                        let var1: Animation = AnimationManager.method_938();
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
                            this.field_3542.put(var1, 1, arg2);
                        }
                        return var1;
                    }
                }
            }
        }
    }

    // 854 obf: bootstrap.rg._lyu
    method_3258(): boolean {
        if (this.field_817 === null) {
            return true;
        }
        let var1 = true;
        for (let var2 = 0; var2 < this.field_817.length; var2++) {
            if (this.myList.method_3251(this.field_817[var2] >>> 16) === null) {
                var1 = false;
            }
        }
        return var1;
    }

    // 854 obf: bootstrap.rg.getParam
    getParam(arg0: number, arg1: string | number): string | number {
        return this.params?.[arg0] ?? arg1;
    }

    // 854 obf: bootstrap.rg._hax
    method_2068(arg0: number, arg1: string | number): string | number {
        return this.params?.[arg0] ?? arg1;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
