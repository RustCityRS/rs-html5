import type { Packet } from '../../../../bytepacking/Packet';
import { LRUCache } from '../../../../datastructure/LRUCache';
import { Animation } from '../../../../graphics/runetek7/animation/Animation';
import { AnimationManager } from '../../../../graphics/runetek7/animation/AnimationManager';
import { class_121 } from '../../../../unidentified/class_121';
import { SequenceConstants } from '../../animation/SequenceConstants';

// 789 obf: bootstrap.bfc.b
const field_6309 = true;

// 789 obf: bootstrap.bfc
export class SeqType {
    // 789 obf: bootstrap.bfc._lne
    private readonly field_3967: LRUCache;
    // 789 obf: bootstrap.bfc._lng
    private readonly field_3968: LRUCache;
    // 789 obf: bootstrap.bfc._he
    readonly field_1624: {
        method_3716: () => { list: (arg0: unknown) => unknown };
        method_3717: (arg0: number) => unknown;
        method_3718: (arg0: number) => unknown;
    };
    // 789 obf: bootstrap.bfc._hc
    readonly myID: number;
    // 789 obf: bootstrap.bfc._lni
    private field_3969: { method_441: () => unknown } | undefined;
    // 789 obf: bootstrap.bfc._bvp
    field_1307: number[] | null;
    // 789 obf: bootstrap.bfc._lnk
    private field_3970: number[] | null;
    // 789 obf: bootstrap.bfc._ffb
    frameDurations: number[] | null;
    // 789 obf: bootstrap.bfc._lnl
    private field_3971: number;
    // 789 obf: bootstrap.bfc._lnn
    private field_3972: number[][] | null;
    // 789 obf: bootstrap.bfc.loop
    loop: number;
    // 789 obf: bootstrap.bfc.priority
    priority: number;
    // 789 obf: bootstrap.bfc._lnp
    private field_3973: number;
    // 789 obf: bootstrap.bfc._lnr
    private field_3974: number;
    // 789 obf: bootstrap.bfc._lns
    private field_3975: number;
    // 789 obf: bootstrap.bfc._lnu
    private field_3976: number;
    // 789 obf: bootstrap.bfc._lnw
    private field_3977: number;
    // 789 obf: bootstrap.bfc._lnx
    private field_3978: number;
    // 789 obf: bootstrap.bfc._lny
    private field_3979: number;
    // 789 obf: bootstrap.bfc._loa
    field_3980: boolean;
    // 789 obf: bootstrap.bfc._lob
    private field_3981: number[] | null;
    // 789 obf: bootstrap.bfc._loe
    private field_3982: number[] | null;
    // 789 obf: bootstrap.bfc._lof
    private field_3983: number[] | null;
    // 789 obf: bootstrap.bfc._loi
    private field_3984: number;
    // 789 obf: bootstrap.bfc.params
    params: Record<number, string | number> | null;

    // 789 obf: bootstrap.bfc.<init>
    constructor(
        arg0: number,
        arg1: {
            // 789 obf: bootstrap._vnr
            method_3716: () => { list: (arg0: unknown) => unknown };

            // 789 obf: bootstrap._vnv
            method_3717: (arg0: number) => unknown;

            // 789 obf: bootstrap._vnu
            method_3718: (arg0: number) => unknown;
        }
    );
    // 789 obf: bootstrap.bfc.<init>
    constructor(
        arg0?: number,
        arg1?: {
            // 789 obf: bootstrap._vnr
            method_3716: () => { list: (arg0: unknown) => unknown };

            // 789 obf: bootstrap._vnv
            method_3717: (arg0: number) => unknown;

            // 789 obf: bootstrap._vnu
            method_3718: (arg0: number) => unknown;
        }
    ) {
        if (arg0 === undefined || arg1 === undefined) {
            throw new Error('888 ');
        }
        this.field_3967 = new LRUCache<Animation>({ cacheSize: 16 });
        this.field_3968 = new LRUCache<class_121>({ cacheSize: 2 });

        this.myID = arg0;
        this.field_1624 = arg1;

        this.field_3969 = undefined;
        this.field_1307 = null;
        this.field_3970 = null;
        this.frameDurations = null;
        this.field_3971 = -1;
        this.field_3972 = null;
        this.loop = -1;
        this.priority = 5;
        this.field_3973 = -1;
        this.field_3974 = -1;
        this.field_3975 = 99;
        this.field_3976 = 0;
        this.field_3977 = -1;
        this.field_3978 = -1;
        this.field_3979 = 2;
        this.field_3980 = false;
        this.field_3981 = null;
        this.field_3982 = null;
        this.field_3983 = null;
        this.field_3984 = -1;
        this.params = null;
    }

    // 789 obf: bootstrap.bfc._ber
    getID(): number {
        return this.myID;
    }

    // 789 obf: bootstrap.bfc._lok
    method_1514(): unknown {
        return this.field_3969;
    }

    // 789 obf: bootstrap.bfc._hcr
    method_3719(): number[] | null {
        return this.field_1307;
    }

    // 789 obf: bootstrap.bfc._lom
    method_3720(): number[] | null {
        return this.field_3970;
    }

    // 789 obf: bootstrap.bfc._loo
    method_3721(): number[] | null {
        return this.frameDurations;
    }

    // 789 obf: bootstrap.bfc._loq
    method_3722(): number {
        return this.field_3976;
    }

    // 789 obf: bootstrap.bfc._lor
    method_3723(): number {
        return this.field_3971;
    }

    // 789 obf: bootstrap.bfc._cco
    method_441(): unknown {
        return this.field_3969?.method_441();
    }

    // 789 obf: bootstrap.bfc._lot
    method_1520(): number[][] | null {
        return this.field_3972;
    }

    // 789 obf: bootstrap.bfc._lou
    method_1516(): number {
        return this.loop;
    }

    // 789 obf: bootstrap.bfc._dpz
    method_1223(): number {
        return this.priority;
    }

    // 789 obf: bootstrap.bfc._low
    method_1564(): number {
        return this.field_3973;
    }

    // 789 obf: bootstrap.bfc._lox
    method_1565(): number {
        return this.field_3974;
    }

    // 789 obf: bootstrap.bfc._loy
    method_1517(): number {
        return this.field_3975;
    }

    // 789 obf: bootstrap.bfc._loz
    method_1519(): number {
        return this.field_3977;
    }

    // 789 obf: bootstrap.bfc._bkg
    method_1518(): number {
        return this.field_3978;
    }

    // 789 obf: bootstrap.bfc._jf
    method_1805(): number {
        return this.field_3979;
    }

    // 789 obf: bootstrap.bfc._lpa
    method_1521(): number[] | null {
        return this.field_3981;
    }

    // 789 obf: bootstrap.bfc._lpb
    method_1522(arg0: number): number {
        if (this.field_3982 === null || this.field_3982 === undefined || this.field_3983 === null || this.field_3983 === undefined || (this.field_3982.length <= arg0 && this.field_3983.length <= arg0)) {
            return 255;
        }
        const var1 = this.field_3982[arg0];
        const var2 = this.field_3983[arg0];
        const var3 = var2 - var1;
        return var1 + Math.floor(Math.random() * var3);
    }

    // 789 obf: bootstrap.bfc._lpc
    method_1523(): number {
        return this.field_3984;
    }

    // 789 obf: bootstrap.bfc.decode
    decode(arg0: Packet): null | undefined {
        while (true) {
            const var1 = arg0.g1();
            if (var1 === undefined) {
                throw new Error('889 ');
                break;
            }
            if (var1 === 0) {
                break;
            }
            if (this.method_1887(arg0, var1) === null) {
                return null;
            }
        }
        return undefined;
    }

    // 789 obf: bootstrap.bfc._xl
    method_1887(arg0: Packet, arg1: number): null | undefined {
        let var1: number;

        if (arg1 === 1) {
            const var2 = arg0.method_46();
            this.frameDurations = new Array<number>(var2);
            for (let var3 = 0; var3 < var2; var3++) {
                this.frameDurations[var3] = arg0.method_46();
            }
            this.field_1307 = new Array<number>(var2);
            for (let var4 = 0; var4 < var2; var4++) {
                this.field_1307[var4] = arg0.method_46();
            }
            for (let var5 = 0; var5 < var2; var5++) {
                this.field_1307[var5] = (arg0.method_46() << 16) | this.field_1307[var5];
            }
        } else if (arg1 === 2) {
            this.loop = arg0.method_46();
        } else if (arg1 === 3) {
            const var6 = arg0.method_296();
            for (let var7 = 0; var7 < var6; var7++) {
                arg0.method_296();
            }
        } else if (arg1 === 5) {
            this.priority = arg0.g1();
        } else if (arg1 === 6) {
            this.field_3973 = arg0.method_46();
        } else if (arg1 === 7) {
            this.field_3974 = arg0.method_46();
        } else if (arg1 === 8) {
            this.field_3975 = arg0.g1();
        } else if (arg1 === 9) {
            this.field_3977 = arg0.g1();
        } else if (arg1 === 10) {
            this.field_3978 = arg0.g1();
        } else if (arg1 === 11) {
            this.field_3979 = arg0.g1();
        } else if (arg1 === 12) {
            const var8 = arg0.g1();
            this.field_3970 = new Array<number>(var8);
            for (let var9 = 0; var9 < var8; var9++) {
                this.field_3970[var9] = arg0.method_46();
            }
            for (let var10 = 0; var10 < var8; var10++) {
                this.field_3970[var10] = (arg0.method_46() << 16) | this.field_3970[var10];
            }
        } else if (arg1 === 13) {
            const var11 = arg0.method_46();
            this.field_3972 = new Array<number[]>(var11);
            for (var1 = 0; var1 < var11; var1++) {
                const var12 = arg0.g1();
                if (var12 > 0) {
                    this.field_3972[var1] = new Array<number>(var12);
                    this.field_3972[var1][0] = arg0.g3();
                    for (let var13 = 1; var13 < var12; var13++) {
                        this.field_3972[var1][var13] = arg0.method_46();
                    }
                }
            }
        } else if (arg1 === 14 || arg1 === 15 || arg1 === 16) {
        } else if (arg1 === 18) {
            this.field_3980 = true;
        } else if (arg1 === 19) {
            if (this.field_3981 === null) {
                this.field_3981 = new Array<number>(this.field_3972!.length);
                for (var1 = 0; var1 < this.field_3981.length; var1++) {
                    this.field_3981[var1] = 255;
                }
            }
            this.field_3981[arg0.g1()] = arg0.g1();
        } else if (arg1 === 20) {
            if (this.field_3982 === null) {
                this.field_3982 = new Array<number>(this.field_3972!.length);
                this.field_3983 = new Array<number>(this.field_3972!.length);
                for (var1 = 0; var1 < this.field_3972!.length; var1++) {
                    this.field_3982[var1] = this.field_3983[var1] = 256;
                }
            }
            var1 = arg0.g1();
            this.field_3982[var1] = arg0.method_46();
            this.field_3983![var1] = arg0.method_46();
        } else if (arg1 === 22) {
            this.field_3984 = arg0.g1();
        } else if (arg1 === 23) {
            this.field_3971 = arg0.method_46();
        } else if (arg1 === 24) {
            const var14 = arg0.method_46();
            this.field_3969 = this.field_1624.method_3716().list(var14) as { method_441: () => unknown } | undefined;
            if (this.field_3969 === null) {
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
                    this.params[var18] = arg0.method_305();
                } else {
                    this.params[var18] = arg0.g4s();
                }
            }
        }

        return undefined;
    }

    // 789 obf: bootstrap.bfc._bhq
    postDecode(): void {
        if (this.field_3977 === -1) {
            if (this.field_3969 !== undefined && this.field_3969.method_441() !== undefined) {
                this.field_3977 = SequenceConstants.field_1536;
            } else {
                this.field_3977 = SequenceConstants.field_1534;
            }
        }
        if (this.field_3978 === -1) {
            if (this.field_3969 !== undefined && this.field_3969.method_441() !== undefined) {
                this.field_3978 = SequenceConstants.field_1540;
            } else {
                this.field_3978 = SequenceConstants.field_1538;
            }
        }
        if (this.frameDurations !== null) {
            for (let var1 = 0; var1 < this.frameDurations.length; var1++) {
                this.field_3976 += this.frameDurations[var1];
            }
        }
    }

    // 789 obf: bootstrap.bfc._lpj
    method_1515(
        arg0: { method_3157: (arg0: class_121) => unknown },
        arg1: unknown,
        arg2: number,
        arg3: { method_1480: () => void; serialize: (arg0: boolean, arg1: unknown[]) => unknown }
    ): {} | null {
        if (arg3 === null) {
            throw new Error('890 ');
        }
        const var2 = this.field_3967.find(arg2);
        if (var2 !== null) {
            return var2;
        }
        if (this.field_3971 !== -1) {
            const var1: Animation = AnimationManager.method_1262(this.field_3971, arg3)!;
            if (var1 === null) {
                return null;
            }
            this.field_3967.put(var1, 1, arg2);
            return var1;
        } else {
            if (this.field_1307 === null) {
                return AnimationManager.method_1256();
            }
            if (!field_6309) {
                if (!this.method_3724()) {
                    return null;
                }
                const var3: unknown[] = new Array<unknown>(this.field_1307.length);
                for (let var4 = 0; var4 < this.field_1307.length; var4++) {
                    const var5 = this.field_1624.method_3717(this.field_1307[var4]) as {
                        // 789 obf: bootstrap._bch
                        serialize: (arg0: unknown[]) => unknown;
                    };
                    var3[var4] = var5;
                }
                arg3.method_1480();
                const var1: Animation = AnimationManager.method_1264(var3, this.frameDurations, arg3);
                return var1;
            } else {
                const var6 = this.field_3968.find(arg2);
                if (var6 === null) {
                    this.field_3968.method_588(100);
                    if (this.field_3968.method_275() > 0) {
                        if (!this.method_3724()) {
                            return null;
                        }
                        const var7: unknown[] = new Array<unknown>(this.field_1307.length);
                        const var8: unknown[] = [];
                        for (let var9 = 0; var9 < this.field_1307.length; var9++) {
                            const var10 = this.field_1624.method_3717(this.field_1307[var9]) as {
                                // 789 obf: bootstrap._bch
                                serialize: (arg0: unknown[]) => unknown;
                            };
                            if (var10 !== undefined) {
                                var7[var9] = var10.serialize(var8);
                            }
                        }
                        const var11: unknown[] = [];
                        const var12 = arg3.serialize(true, var11);
                        const var13 = new class_121(arg1, var12, var11, var7, var8, this.frameDurations, this.loop);
                        if (arg0.method_3157(var13)) {
                            this.field_3968.put(var13, 1, arg2);
                        }
                        return null;
                    } else {
                        return null;
                    }
                } else {
                    const var14 = (var6 as { method_2213: () => unknown }).method_2213();
                    if (!(var14 as { field_3280: unknown }).field_3280) {
                        return null;
                    } else {
                        this.field_3968.remove(arg2);
                        if (!(var14 as { field_3282: unknown }).field_3282) {
                            return null;
                        }
                        const var15 = (var6 as { method_2674: () => unknown }).method_2674();
                        let var1: Animation = AnimationManager.method_1256();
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
                            this.field_3967.put(var1, 1, arg2);
                        }
                        return var1;
                    }
                }
            }
        }
    }

    // 789 obf: bootstrap.bfc._lpl
    method_3724(): boolean {
        if (this.field_1307 === null) {
            return true;
        }
        let var1 = true;
        for (let var2 = 0; var2 < this.field_1307.length; var2++) {
            if (this.field_1624.method_3718(this.field_1307[var2] >>> 16) === null) {
                var1 = false;
            }
        }
        return var1;
    }

    // 789 obf: bootstrap.bfc.getParam
    getParam(arg0: number, arg1: string | number): string | number {
        return this.params?.[arg0] ?? arg1;
    }

    // 789 obf: bootstrap.bfc._gwq
    method_2390(arg0: number, arg1: string | number): string | number {
        return this.params?.[arg0] ?? arg1;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
