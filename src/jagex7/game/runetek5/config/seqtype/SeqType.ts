import type { SeqTypeList } from './SeqTypeList';
import type { Packet } from '../../../../bytepacking/Packet';
import { LRUCache } from '../../../../datastructure/LRUCache';
import { Animation } from '../../../../graphics/runetek7/animation/Animation';
import { AnimationManager } from '../../../../graphics/runetek7/animation/AnimationManager';
import { SequenceConstants } from '../../animation/SequenceConstants';
import { BuildAnimationMain } from '../../assetbuilder/jobs/buildanimation/BuildAnimationMain';

// 858 obf: bootstrap.bki.b
const field_3033 = true;

// 858 obf: bootstrap.bki
export class SeqType {
    // 858 obf: bootstrap.bki._lwl
    private readonly field_613: LRUCache;
    // 858 obf: bootstrap.bki._lwm
    private readonly field_614: LRUCache;
    // 858 obf: bootstrap.bki._ha
    readonly myList: SeqTypeList;
    // 858 obf: bootstrap.bki._gz
    readonly myID: number;
    // 858 obf: bootstrap.bki._lwn
    private field_615: { method_617: () => unknown } | undefined;
    // 858 obf: bootstrap.bki._bwm
    field_598: number[] | null;
    // 858 obf: bootstrap.bki._lwo
    private field_616: number[] | null;
    // 858 obf: bootstrap.bki._ffd
    frameDurations: number[] | null;
    // 858 obf: bootstrap.bki._lwp
    private field_617: number;
    // 858 obf: bootstrap.bki._lwr
    private field_618: number[][] | null;
    // 858 obf: bootstrap.bki.loop
    loop: number;
    // 858 obf: bootstrap.bki.priority
    priority: number;
    // 858 obf: bootstrap.bki._lwt
    private field_619: number;
    // 858 obf: bootstrap.bki._lwv
    private field_620: number;
    // 858 obf: bootstrap.bki._lwx
    private field_621: number;
    // 858 obf: bootstrap.bki._lwy
    private field_622: number;
    // 858 obf: bootstrap.bki._lxa
    private field_623: number;
    // 858 obf: bootstrap.bki._lxb
    private field_624: number;
    // 858 obf: bootstrap.bki._lxc
    private field_625: number;
    // 858 obf: bootstrap.bki._lxe
    field_626: boolean;
    // 858 obf: bootstrap.bki._lxf
    private field_627: number[] | null;
    // 858 obf: bootstrap.bki._lxg
    private field_628: number[] | null;
    // 858 obf: bootstrap.bki._lxi
    private field_629: number[] | null;
    // 858 obf: bootstrap.bki._lxj
    private field_630: number;
    // 858 obf: bootstrap.bki.params
    params: Record<number, string | number> | null;
    // 858 obf: bootstrap.bki.<init>
    constructor(arg0: number, arg1: SeqTypeList) {
        if (arg0 === undefined || arg1 === undefined) {
            throw new Error('1323 ');
        }
        this.field_613 = new LRUCache<Animation>({ cacheSize: 16 });
        this.field_614 = new LRUCache<BuildAnimationMain>({ cacheSize: 2 });

        this.myID = arg0;
        this.myList = arg1;

        this.field_615 = undefined;
        this.field_598 = null;
        this.field_616 = null;
        this.frameDurations = null;
        this.field_617 = -1;
        this.field_618 = null;
        this.loop = -1;
        this.priority = 5;
        this.field_619 = -1;
        this.field_620 = -1;
        this.field_621 = 99;
        this.field_622 = 0;
        this.field_623 = -1;
        this.field_624 = -1;
        this.field_625 = 2;
        this.field_626 = false;
        this.field_627 = null;
        this.field_628 = null;
        this.field_629 = null;
        this.field_630 = -1;
        this.params = null;
    }

    // 858 obf: bootstrap.bki._bfv
    getID(): number {
        return this.myID;
    }

    // 858 obf: bootstrap.bki._lxk
    method_618(): unknown {
        return this.field_615;
    }

    // 858 obf: bootstrap.bki._hgd
    method_619(): number[] | null {
        return this.field_598;
    }

    // 858 obf: bootstrap.bki._lxm
    method_620(): number[] | null {
        return this.field_616;
    }

    // 858 obf: bootstrap.bki._lxo
    method_621(): number[] | null {
        return this.frameDurations;
    }

    // 858 obf: bootstrap.bki._lxq
    method_622(): number {
        return this.field_622;
    }

    // 858 obf: bootstrap.bki._lxs
    method_623(): number {
        return this.field_617;
    }

    // 858 obf: bootstrap.bki._cdh
    method_617(): unknown {
        return this.field_615?.method_617();
    }

    // 858 obf: bootstrap.bki._lxu
    method_624(): number[][] | null {
        return this.field_618;
    }

    // 858 obf: bootstrap.bki._lxw
    method_625(): number {
        return this.loop;
    }

    // 858 obf: bootstrap.bki._dpn
    getPriority(): number {
        return this.priority;
    }

    // 858 obf: bootstrap.bki._lxx
    method_626(): number {
        return this.field_619;
    }

    // 858 obf: bootstrap.bki._lxy
    method_627(): number {
        return this.field_620;
    }

    // 858 obf: bootstrap.bki._lxz
    method_628(): number {
        return this.field_621;
    }

    // 858 obf: bootstrap.bki._lya
    method_629(): number {
        return this.field_623;
    }

    // 858 obf: bootstrap.bki._blm
    method_630(): number {
        return this.field_624;
    }

    // 858 obf: bootstrap.bki._jc
    method_631(): number {
        return this.field_625;
    }

    // 858 obf: bootstrap.bki._lyb
    method_632(): number[] | null {
        return this.field_627;
    }

    // 858 obf: bootstrap.bki._lyd
    method_633(arg0: number): number {
        if (this.field_628 === null || this.field_628 === undefined || this.field_629 === null || this.field_629 === undefined || (this.field_628.length <= arg0 && this.field_629.length <= arg0)) {
            return 255;
        }
        const var1 = this.field_628[arg0];
        const var2 = this.field_629[arg0];
        const var3 = var2 - var1;
        return var1 + Math.floor(Math.random() * var3);
    }

    // 858 obf: bootstrap.bki._lye
    method_634(): number {
        return this.field_630;
    }

    // 858 obf: bootstrap.bki.decode
    decode(arg0: Packet): null | undefined {
        while (true) {
            const var1 = arg0.g1();
            if (var1 === undefined) {
                throw new Error('1324 ');
                break;
            }
            if (var1 === 0) {
                break;
            }
            if (this.decodeNext(arg0, var1) === null) {
                return null;
            }
        }
        return undefined;
    }

    // 858 obf: bootstrap.bki._yh
    decodeNext(arg0: Packet, arg1: number): null | undefined {
        let var1: number;

        if (arg1 === 1) {
            const var2 = arg0.g2();
            this.frameDurations = new Array<number>(var2);
            for (let var3 = 0; var3 < var2; var3++) {
                this.frameDurations[var3] = arg0.g2();
            }
            this.field_598 = new Array<number>(var2);
            for (let var4 = 0; var4 < var2; var4++) {
                this.field_598[var4] = arg0.g2();
            }
            for (let var5 = 0; var5 < var2; var5++) {
                this.field_598[var5] = (arg0.g2() << 16) | this.field_598[var5];
            }
        } else if (arg1 === 2) {
            this.loop = arg0.g2();
        } else if (arg1 === 3) {
            const var6 = arg0.gSmart1or2();
            for (let var7 = 0; var7 < var6; var7++) {
                arg0.gSmart1or2();
            }
        } else if (arg1 === 5) {
            this.priority = arg0.g1();
        } else if (arg1 === 6) {
            this.field_619 = arg0.g2();
        } else if (arg1 === 7) {
            this.field_620 = arg0.g2();
        } else if (arg1 === 8) {
            this.field_621 = arg0.g1();
        } else if (arg1 === 9) {
            this.field_623 = arg0.g1();
        } else if (arg1 === 10) {
            this.field_624 = arg0.g1();
        } else if (arg1 === 11) {
            this.field_625 = arg0.g1();
        } else if (arg1 === 12 || arg1 === 112) {
            let var8: number;
            if (arg1 === 12) {
                var8 = arg0.g1();
            } else {
                var8 = arg0.g2();
            }
            this.field_616 = new Array<number>(var8);
            for (let var9 = 0; var9 < var8; var9++) {
                this.field_616[var9] = arg0.g2();
            }
            for (let var10 = 0; var10 < var8; var10++) {
                this.field_616[var10] = (arg0.g2() << 16) | this.field_616[var10];
            }
        } else if (arg1 === 13) {
            const var11 = arg0.g2();
            this.field_618 = new Array<number[]>(var11);
            for (var1 = 0; var1 < var11; var1++) {
                const var12 = arg0.g1();
                if (var12 > 0) {
                    this.field_618[var1] = new Array<number>(var12);
                    this.field_618[var1][0] = arg0.g3();
                    for (let var13 = 1; var13 < var12; var13++) {
                        this.field_618[var1][var13] = arg0.g2();
                    }
                }
            }
        } else if (arg1 === 14 || arg1 === 15 || arg1 === 16) {
        } else if (arg1 === 18) {
            this.field_626 = true;
        } else if (arg1 === 19 || arg1 === 119) {
            if (this.field_627 === null) {
                this.field_627 = new Array<number>(this.field_618!.length);
                for (var1 = 0; var1 < this.field_627.length; var1++) {
                    this.field_627[var1] = 255;
                }
            }
            let var14: number;
            if (arg1 === 19) {
                var14 = arg0.g1();
            } else {
                var14 = arg0.g2();
            }
            this.field_627[var14] = arg0.g1();
        } else if (arg1 === 20 || arg1 === 120) {
            if (this.field_628 === null) {
                this.field_628 = new Array<number>(this.field_618!.length);
                this.field_629 = new Array<number>(this.field_618!.length);
                for (var1 = 0; var1 < this.field_618!.length; var1++) {
                    this.field_628[var1] = this.field_629[var1] = 256;
                }
            }
            if (arg1 === 20) {
                var1 = arg0.g1();
            } else {
                var1 = arg0.g2();
            }
            this.field_628[var1] = arg0.g2();
            this.field_629![var1] = arg0.g2();
        } else if (arg1 === 22) {
            this.field_630 = arg0.g1();
        } else if (arg1 === 23) {
            this.field_617 = arg0.g2();
        } else if (arg1 === 24) {
            const var15 = arg0.g2();
            this.field_615 = this.myList.getSeqGroupTypeList().list(var15) as { method_617: () => unknown } | undefined;
            if (this.field_615 === null) {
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
                    this.params[var19] = arg0.gjstr();
                } else {
                    this.params[var19] = arg0.g4s();
                }
            }
        }

        return undefined;
    }

    // 858 obf: bootstrap.bki._biz
    postDecode(): void {
        if (this.field_623 === -1) {
            if (this.field_615 !== undefined && this.field_615.method_617() !== undefined) {
                this.field_623 = SequenceConstants.field_362;
            } else {
                this.field_623 = SequenceConstants.field_360;
            }
        }
        if (this.field_624 === -1) {
            if (this.field_615 !== undefined && this.field_615.method_617() !== undefined) {
                this.field_624 = SequenceConstants.field_366;
            } else {
                this.field_624 = SequenceConstants.field_364;
            }
        }
        if (this.frameDurations !== null) {
            for (let var1 = 0; var1 < this.frameDurations.length; var1++) {
                this.field_622 += this.frameDurations[var1];
            }
        }
    }

    // 858 obf: bootstrap.bki._lyk
    method_635(
        arg0: { method_636: (arg0: BuildAnimationMain) => unknown },
        arg1: unknown,
        arg2: number,
        arg3: { method_637: () => void; serialize: (arg0: boolean, arg1: unknown[]) => unknown }
    ): {} | null {
        if (arg3 === null) {
            throw new Error('1325 ');
        }
        const var2 = this.field_613.find(arg2);
        if (var2 !== null) {
            return var2;
        }
        if (this.field_617 !== -1) {
            const var1: Animation = AnimationManager.method_610(this.field_617, arg3)!;
            if (var1 === null) {
                return null;
            }
            this.field_613.put(var1, 1, arg2);
            return var1;
        } else {
            if (this.field_598 === null) {
                return AnimationManager.method_604();
            }
            if (!field_3033) {
                if (!this.method_638()) {
                    return null;
                }
                const var3: unknown[] = new Array<unknown>(this.field_598.length);
                for (let var4 = 0; var4 < this.field_598.length; var4++) {
                    const var5 = this.myList.method_615(this.field_598[var4]) as {
                        // 858 obf: bootstrap._bdb
                        serialize: (arg0: unknown[]) => unknown;
                    };
                    var3[var4] = var5;
                }
                arg3.method_637();
                const var1: Animation = AnimationManager.method_612(var3, this.frameDurations, arg3);
                return var1;
            } else {
                const var6 = this.field_614.find(arg2);
                if (var6 === null) {
                    this.field_614.clean(100);
                    if (this.field_614.getRemaining() > 0) {
                        if (!this.method_638()) {
                            return null;
                        }
                        const var7: unknown[] = new Array<unknown>(this.field_598.length);
                        const var8: unknown[] = [];
                        for (let var9 = 0; var9 < this.field_598.length; var9++) {
                            const var10 = this.myList.method_615(this.field_598[var9]) as {
                                // 858 obf: bootstrap._bdb
                                serialize: (arg0: unknown[]) => unknown;
                            };
                            if (var10 !== undefined) {
                                var7[var9] = var10.serialize(var8);
                            }
                        }
                        const var11: unknown[] = [];
                        const var12 = arg3.serialize(true, var11);
                        const var13 = new BuildAnimationMain(arg1, var12, var11, var7, var8, this.frameDurations, this.loop);
                        if (arg0.method_636(var13)) {
                            this.field_614.put(var13, 1, arg2);
                        }
                        return null;
                    } else {
                        return null;
                    }
                } else {
                    const var14 = (var6 as { getStatus: () => unknown }).getStatus();
                    if (!(var14 as { completed: unknown }).completed) {
                        return null;
                    } else {
                        this.field_614.remove(arg2);
                        if (!(var14 as { successful: unknown }).successful) {
                            return null;
                        }
                        const var15 = (var6 as { method_614: () => unknown }).method_614();
                        let var1: Animation = AnimationManager.method_604();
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
                            this.field_613.put(var1, 1, arg2);
                        }
                        return var1;
                    }
                }
            }
        }
    }

    // 858 obf: bootstrap.bki._lym
    method_638(): boolean {
        if (this.field_598 === null) {
            return true;
        }
        let var1 = true;
        for (let var2 = 0; var2 < this.field_598.length; var2++) {
            if (this.myList.method_616(this.field_598[var2] >>> 16) === null) {
                var1 = false;
            }
        }
        return var1;
    }

    // 858 obf: bootstrap.bki.getParam
    getParam(arg0: number, arg1: string | number): string | number {
        return this.params?.[arg0] ?? arg1;
    }

    // 858 obf: bootstrap.bki._haa
    getConfigParam(arg0: number, arg1: string | number): string | number {
        return this.params?.[arg0] ?? arg1;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
