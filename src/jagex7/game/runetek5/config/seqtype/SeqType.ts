import type { Packet } from '../../../../bytepacking/Packet';
import { LRUCache } from '../../../../datastructure/LRUCache';
import { Animation } from '../../../../graphics/runetek7/animation/Animation';
import { AnimationManager } from '../../../../graphics/runetek7/animation/AnimationManager';
import { class_116 } from '../../../../unidentified/class_116';
import { class_88 } from '../../../../unidentified/class_88';

// 780 obf: bootstrap.bfb.b
const field_5164 = true;

// 780 obf: bootstrap.bfb
export class SeqType {
    // 780 obf: bootstrap.bfb._liy
    private readonly field_2293: LRUCache;
    // 780 obf: bootstrap.bfb._liz
    private readonly field_2294: LRUCache;
    // 780 obf: bootstrap.bfb._gx
    readonly field_2127: {
        method_1793: () => { list: (arg0: unknown) => unknown };
        method_1794: (arg0: number) => unknown;
        method_1795: (arg0: number) => unknown;
    };
    // 780 obf: bootstrap.bfb._gv
    readonly myID: number;
    // 780 obf: bootstrap.bfb._lja
    private field_2295: { method_261: () => unknown } | undefined;
    // 780 obf: bootstrap.bfb._bvg
    field_1250: number[] | null;
    // 780 obf: bootstrap.bfb._ljc
    private field_2296: number[] | null;
    // 780 obf: bootstrap.bfb._fdd
    frameDurations: number[] | null;
    // 780 obf: bootstrap.bfb._ljd
    private field_2297: number;
    // 780 obf: bootstrap.bfb._lje
    private field_2298: number[][] | null;
    // 780 obf: bootstrap.bfb.loop
    loop: number;
    // 780 obf: bootstrap.bfb.priority
    priority: number;
    // 780 obf: bootstrap.bfb._ljg
    private field_2299: number;
    // 780 obf: bootstrap.bfb._lji
    private field_2300: number;
    // 780 obf: bootstrap.bfb._ljj
    private field_2301: number;
    // 780 obf: bootstrap.bfb._ljk
    private field_2302: number;
    // 780 obf: bootstrap.bfb._ljl
    private field_2303: number;
    // 780 obf: bootstrap.bfb._ljm
    private field_2304: number;
    // 780 obf: bootstrap.bfb._ljn
    field_2305: boolean;
    // 780 obf: bootstrap.bfb._ljp
    private field_2306: number[] | null;
    // 780 obf: bootstrap.bfb._ljq
    private field_2307: number[] | null;
    // 780 obf: bootstrap.bfb._ljs
    private field_2308: number[] | null;
    // 780 obf: bootstrap.bfb._lju
    private field_2309: number;
    // 780 obf: bootstrap.bfb.params
    params: Record<number, string | number> | null;

    // 780 obf: bootstrap.bfb.<init>
    constructor(
        arg0: number,
        arg1: {
            // 780 obf: bootstrap._uzy
            method_1793: () => { list: (arg0: unknown) => unknown };

            // 780 obf: bootstrap._vad
            method_1794: (arg0: number) => unknown;

            // 780 obf: bootstrap._vac
            method_1795: (arg0: number) => unknown;
        }
    );
    // 780 obf: bootstrap.bfb.<init>
    constructor(
        arg0?: number,
        arg1?: {
            // 780 obf: bootstrap._uzy
            method_1793: () => { list: (arg0: unknown) => unknown };

            // 780 obf: bootstrap._vad
            method_1794: (arg0: number) => unknown;

            // 780 obf: bootstrap._vac
            method_1795: (arg0: number) => unknown;
        }
    ) {
        if (arg0 === undefined || arg1 === undefined) {
            throw new Error('1073 ');
        }
        this.field_2293 = new LRUCache<Animation>({ cacheSize: 16 });
        this.field_2294 = new LRUCache<class_88>({ cacheSize: 2 });

        this.myID = arg0;
        this.field_2127 = arg1;

        this.field_2295 = undefined;
        this.field_1250 = null;
        this.field_2296 = null;
        this.frameDurations = null;
        this.field_2297 = -1;
        this.field_2298 = null;
        this.loop = -1;
        this.priority = 5;
        this.field_2299 = -1;
        this.field_2300 = -1;
        this.field_2301 = 99;
        this.field_2302 = -1;
        this.field_2303 = -1;
        this.field_2304 = 2;
        this.field_2305 = false;
        this.field_2306 = null;
        this.field_2307 = null;
        this.field_2308 = null;
        this.field_2309 = -1;
        this.params = null;
    }

    // 780 obf: bootstrap.bfb._bfj
    getID(): number {
        return this.myID;
    }

    // 780 obf: bootstrap.bfb._ljv
    method_1447(): unknown {
        return this.field_2295;
    }

    // 780 obf: bootstrap.bfb._han
    method_1790(): number[] | null {
        return this.field_1250;
    }

    // 780 obf: bootstrap.bfb._ljw
    method_1796(): number[] | null {
        return this.field_2296;
    }

    // 780 obf: bootstrap.bfb._ljy
    method_1797(): number[] | null {
        return this.frameDurations;
    }

    // 780 obf: bootstrap.bfb._ljz
    method_1798(): number {
        return this.field_2297;
    }

    // 780 obf: bootstrap.bfb._ccj
    method_261(): unknown {
        return this.field_2295?.method_261();
    }

    // 780 obf: bootstrap.bfb._lkb
    method_1453(): number[][] | null {
        return this.field_2298;
    }

    // 780 obf: bootstrap.bfb._lkc
    method_1449(): number {
        return this.loop;
    }

    // 780 obf: bootstrap.bfb._dpr
    method_1142(): number {
        return this.priority;
    }

    // 780 obf: bootstrap.bfb._lke
    method_1799(): number {
        return this.field_2299;
    }

    // 780 obf: bootstrap.bfb._lkf
    method_1800(): number {
        return this.field_2300;
    }

    // 780 obf: bootstrap.bfb._lkh
    method_1450(): number {
        return this.field_2301;
    }

    // 780 obf: bootstrap.bfb._lki
    method_1452(): number {
        return this.field_2302;
    }

    // 780 obf: bootstrap.bfb._bkq
    method_1451(): number {
        return this.field_2303;
    }

    // 780 obf: bootstrap.bfb._iu
    method_1801(): number {
        return this.field_2304;
    }

    // 780 obf: bootstrap.bfb._lkk
    method_1454(): number[] | null {
        return this.field_2306;
    }

    // 780 obf: bootstrap.bfb._lkl
    method_1455(arg0: number): number {
        if (this.field_2307 === null || this.field_2307 === undefined || this.field_2308 === null || this.field_2308 === undefined || (this.field_2307.length <= arg0 && this.field_2308.length <= arg0)) {
            return 255;
        }
        const var1 = this.field_2307[arg0];
        const var2 = this.field_2308[arg0];
        const var3 = var2 - var1;
        return var1 + Math.floor(Math.random() * var3);
    }

    // 780 obf: bootstrap.bfb._lkn
    method_1456(): number {
        return this.field_2309;
    }

    // 780 obf: bootstrap.bfb.decode
    decode(arg0: Packet): null | undefined {
        while (true) {
            const var1 = arg0.g1();
            if (var1 === undefined) {
                throw new Error('1074 ');
                break;
            }
            if (var1 === 0) {
                break;
            }
            if (this.method_1802(arg0, var1) === null) {
                return null;
            }
        }
        return undefined;
    }

    // 780 obf: bootstrap.bfb._ye
    method_1802(arg0: Packet, arg1: number): null | undefined {
        let var1: number;

        if (arg1 === 1) {
            const var2 = arg0.method_69();
            this.frameDurations = new Array<number>(var2);
            for (let var3 = 0; var3 < var2; var3++) {
                this.frameDurations[var3] = arg0.method_69();
            }
            this.field_1250 = new Array<number>(var2);
            for (let var4 = 0; var4 < var2; var4++) {
                this.field_1250[var4] = arg0.method_69();
            }
            for (let var5 = 0; var5 < var2; var5++) {
                this.field_1250[var5] = (arg0.method_69() << 16) | this.field_1250[var5];
            }
        } else if (arg1 === 2) {
            this.loop = arg0.method_69();
        } else if (arg1 === 3) {
            const var6 = arg0.method_306();
            for (let var7 = 0; var7 < var6; var7++) {
                arg0.method_306();
            }
        } else if (arg1 === 5) {
            this.priority = arg0.g1();
        } else if (arg1 === 6) {
            this.field_2299 = arg0.method_69();
        } else if (arg1 === 7) {
            this.field_2300 = arg0.method_69();
        } else if (arg1 === 8) {
            this.field_2301 = arg0.g1();
        } else if (arg1 === 9) {
            this.field_2302 = arg0.g1();
        } else if (arg1 === 10) {
            this.field_2303 = arg0.g1();
        } else if (arg1 === 11) {
            this.field_2304 = arg0.g1();
        } else if (arg1 === 12) {
            const var8 = arg0.g1();
            this.field_2296 = new Array<number>(var8);
            for (let var9 = 0; var9 < var8; var9++) {
                this.field_2296[var9] = arg0.method_69();
            }
            for (let var10 = 0; var10 < var8; var10++) {
                this.field_2296[var10] = (arg0.method_69() << 16) | this.field_2296[var10];
            }
        } else if (arg1 === 13) {
            const var11 = arg0.method_69();
            this.field_2298 = new Array<number[]>(var11);
            for (var1 = 0; var1 < var11; var1++) {
                const var12 = arg0.g1();
                if (var12 > 0) {
                    this.field_2298[var1] = new Array<number>(var12);
                    this.field_2298[var1][0] = arg0.g3();
                    for (let var13 = 1; var13 < var12; var13++) {
                        this.field_2298[var1][var13] = arg0.method_69();
                    }
                }
            }
        } else if (arg1 === 14 || arg1 === 15 || arg1 === 16) {
        } else if (arg1 === 18) {
            this.field_2305 = true;
        } else if (arg1 === 19) {
            if (this.field_2306 === null) {
                this.field_2306 = new Array<number>(this.field_2298!.length);
                for (var1 = 0; var1 < this.field_2306.length; var1++) {
                    this.field_2306[var1] = 255;
                }
            }
            this.field_2306[arg0.g1()] = arg0.g1();
        } else if (arg1 === 20) {
            if (this.field_2307 === null) {
                this.field_2307 = new Array<number>(this.field_2298!.length);
                this.field_2308 = new Array<number>(this.field_2298!.length);
                for (var1 = 0; var1 < this.field_2298!.length; var1++) {
                    this.field_2307[var1] = this.field_2308[var1] = 256;
                }
            }
            var1 = arg0.g1();
            this.field_2307[var1] = arg0.method_69();
            this.field_2308![var1] = arg0.method_69();
        } else if (arg1 === 22) {
            this.field_2309 = arg0.g1();
        } else if (arg1 === 23) {
            this.field_2297 = arg0.method_69();
        } else if (arg1 === 24) {
            const var14 = arg0.method_69();
            this.field_2295 = this.field_2127.method_1793().list(var14) as { method_261: () => unknown } | undefined;
            if (this.field_2295 === null) {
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
                    this.params[var18] = arg0.method_315();
                } else {
                    this.params[var18] = arg0.g4s();
                }
            }
        }

        return undefined;
    }

    // 780 obf: bootstrap.bfb._bii
    postDecode(): void {
        if (this.field_2302 === -1) {
            if (this.field_2295 !== undefined && this.field_2295.method_261() !== undefined) {
                this.field_2302 = class_116.field_1410;
            } else {
                this.field_2302 = class_116.field_1408;
            }
        }
        if (this.field_2303 === -1) {
            if (this.field_2295 !== undefined && this.field_2295.method_261() !== undefined) {
                this.field_2303 = class_116.field_1414;
            } else {
                this.field_2303 = class_116.field_1412;
            }
        }
    }

    // 780 obf: bootstrap.bfb._lku
    method_1448(
        arg0: { method_1778: (arg0: class_88) => unknown },
        arg1: unknown,
        arg2: number,
        arg3: { method_1803: () => void; serialize: (arg0: boolean, arg1: unknown[]) => unknown }
    ): {} | null {
        if (arg3 === null) {
            throw new Error('1075 ');
        }
        const var2 = this.field_2293.find(arg2);
        if (var2 !== null) {
            return var2;
        }
        if (this.field_2297 !== -1) {
            const var1: Animation = AnimationManager.method_1263(this.field_2297, arg3)!;
            if (var1 === null) {
                return null;
            }
            this.field_2293.put(var1, 1, arg2);
            return var1;
        } else {
            if (this.field_1250 === null) {
                return AnimationManager.method_1261();
            }
            if (!field_5164) {
                if (!this.method_1804()) {
                    return null;
                }
                const var3: unknown[] = new Array<unknown>(this.field_1250.length);
                for (let var4 = 0; var4 < this.field_1250.length; var4++) {
                    const var5 = this.field_2127.method_1794(this.field_1250[var4]) as {
                        // 780 obf: bootstrap._bcy
                        serialize: (arg0: unknown[]) => unknown;
                    };
                    var3[var4] = var5;
                }
                arg3.method_1803();
                const var1: Animation = AnimationManager.method_1265(var3, this.frameDurations, arg3);
                return var1;
            } else {
                const var6 = this.field_2294.find(arg2);
                if (var6 === null) {
                    this.field_2294.method_529(100);
                    if (this.field_2294.method_282() > 0) {
                        if (!this.method_1804()) {
                            return null;
                        }
                        const var7: unknown[] = new Array<unknown>(this.field_1250.length);
                        const var8: unknown[] = [];
                        for (let var9 = 0; var9 < this.field_1250.length; var9++) {
                            const var10 = this.field_2127.method_1794(this.field_1250[var9]) as {
                                // 780 obf: bootstrap._bcy
                                serialize: (arg0: unknown[]) => unknown;
                            };
                            if (var10 !== undefined) {
                                var7[var9] = var10.serialize(var8);
                            }
                        }
                        const var11: unknown[] = [];
                        const var12 = arg3.serialize(true, var11);
                        const var13 = new class_88(arg1, var12, var11, var7, var8, this.frameDurations, this.loop);
                        if (arg0.method_1778(var13)) {
                            this.field_2294.put(var13, 1, arg2);
                        }
                        return null;
                    } else {
                        return null;
                    }
                } else {
                    const var14 = (var6 as { method_1771: () => unknown }).method_1771();
                    if (!(var14 as { field_2181: unknown }).field_2181) {
                        return null;
                    } else {
                        this.field_2294.remove(arg2);
                        if (!(var14 as { field_2185: unknown }).field_2185) {
                            return null;
                        }
                        const var15 = (var6 as { method_1792: () => unknown }).method_1792();
                        let var1: Animation = AnimationManager.method_1261();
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
                            this.field_2293.put(var1, 1, arg2);
                        }
                        return var1;
                    }
                }
            }
        }
    }

    // 780 obf: bootstrap.bfb._lkw
    method_1804(): boolean {
        if (this.field_1250 === null) {
            return true;
        }
        let var1 = true;
        for (let var2 = 0; var2 < this.field_1250.length; var2++) {
            if (this.field_2127.method_1795(this.field_1250[var2] >>> 16) === null) {
                var1 = false;
            }
        }
        return var1;
    }

    // 780 obf: bootstrap.bfb.getParam
    getParam(arg0: number, arg1: string | number): string | number {
        return this.params?.[arg0] ?? arg1;
    }

    // 780 obf: bootstrap.bfb._guv
    method_1805(arg0: number, arg1: string | number): string | number {
        return this.params?.[arg0] ?? arg1;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
