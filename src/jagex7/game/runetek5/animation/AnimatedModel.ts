import type { DrawableQueueManager } from '../../../graphics/runetek7/renderer/DrawableQueueManager';
import type { Model } from '../../../graphics/runetek5/model/Model';
import type { ModelRT7 } from '../../../graphics/runetek7/model/ModelRT7';
import { LRUCache } from '../../../datastructure/LRUCache';
import { AnimationConstants } from '../../../graphics/runetek7/animation/AnimationConstants';
import { ParticleSystem } from '../../../graphics/runetek7/particles/ParticleSystem';
import { AssetPriority } from '../assetbuilder/AssetPriority';
import { AnimationBlender } from './AnimationBlender';
import { AnimationWrapper } from './AnimationWrapper';

// 858 obf: bootstrap.on.g
const field_3674 = 0;
// 858 obf: bootstrap.on.b
const field_3675 = 1;
// 858 obf: bootstrap.on.e
const field_3676 = false;
// 858 obf: bootstrap.on
export class AnimatedModel {
    // 858 obf: bootstrap.on._ib
    readonly configProvider: unknown;
    // 858 obf: bootstrap.on._cmc
    readonly field_1194: unknown;
    // 858 obf: bootstrap.on._mcg
    private readonly field_1195: LRUCache;
    // 858 obf: bootstrap.on._frq
    field_527: AnimationBlender;
    // 858 obf: bootstrap.on._bkf
    field_1164: boolean;
    // 858 obf: bootstrap.on._ic
    field_1158: number;
    // 858 obf: bootstrap.on._ig
    readonly method_1209: unknown;
    // 858 obf: bootstrap.on._mci
    readonly field_1173: unknown;
    // 858 obf: bootstrap.on._mcj
    field_1196: {
        method_1217: () => number;
        method_1220: () => boolean;
        isLoaded: () => boolean;
        update: (arg0: unknown, arg1: unknown) => void;
        method_587: () => unknown;
        reset: (arg0: unknown) => void;
        method_592: (arg0: AnimationBlender, arg1: boolean) => void;
        isModifiesAlpha: () => boolean;
    } | null;
    // 858 obf: bootstrap.on._mcl
    private field_1197: number;
    // 858 obf: bootstrap.on._mcn
    private field_1198: boolean;
    // 858 obf: bootstrap.on._mco
    private field_1199: AnimationWrapper | null;
    // 858 obf: bootstrap.on._mcp
    readonly field_1200: AnimationWrapper | null;
    // 858 obf: bootstrap.on._mcq
    private field_1201: number;
    // 858 obf: bootstrap.on._mcs
    private field_1202: number;
    // 858 obf: bootstrap.on._mct
    private field_1203: unknown;
    // 858 obf: bootstrap.on._mcu
    private field_1204: AnimationWrapper | null;
    // 858 obf: bootstrap.on._jtm
    field_840: ParticleSystem | null;
    // 858 obf: bootstrap.on._bke
    field_1161: boolean;
    // 858 obf: bootstrap.on._mcv
    private field_1205: boolean;
    // 858 obf: bootstrap.on._mcx
    field_1206: ModelRT7 | null;
    // 858 obf: bootstrap.on._mcz
    field_1207: ModelRT7 | null;
    // 858 obf: bootstrap.on._mdb
    private field_1208: ModelRT7 | null;
    // 858 obf: bootstrap.on._mdc
    private field_1209: Model | null;
    // 858 obf: bootstrap.on._hm
    field_1159: number;

    // 858 obf: bootstrap.on.<init>
    constructor(arg0: unknown, arg1: unknown, arg2: boolean, arg3: number, arg4: unknown, arg5: unknown, arg6?: boolean) {
        if (arg0 === undefined || arg1 === undefined) {
            throw new Error('1334 ');
        }
        this.configProvider = arg0;
        this.field_1194 = arg1;
        this.field_1195 = new LRUCache({ cacheSize: 16 });
        this.field_527 = new AnimationBlender();
        this.field_1164 = arg2 ?? false;
        this.field_1158 = AnimationConstants.field_275;
        if (arg3 !== undefined) {
            this.field_1158 = arg3;
        }
        this.method_1209 = arg4;
        this.field_1173 = arg5;
        this.field_1196 = null;
        this.field_1197 = -1;
        this.field_1198 = false;
        this.field_1199 = null;
        this.field_1200 = null;
        this.field_1201 = -1;
        this.field_1202 = 0;
        this.field_1203 = undefined;
        this.field_1204 = null;
        this.field_840 = null;
        this.field_1161 = arg6 ?? false;
        this.field_1205 = false;
        this.field_1206 = null;
        this.field_1207 = null;
        this.field_1208 = null;
        this.field_1209 = null;
        this.field_1159 = 0;
    }

    // 858 obf: bootstrap.on._mdd
    method_1230(): {
        method_1217: () => number;
        method_1220: () => boolean;
        isLoaded: () => boolean;
        update: (arg0: unknown, arg1: unknown) => void;
        method_587: () => unknown;
        reset: (arg0: unknown) => void;
        method_592: (arg0: AnimationBlender, arg1: boolean) => void;
        isModifiesAlpha: () => boolean;
    } | null {
        if (this.field_1205) {
            return null;
        }
        return this.field_1196;
    }

    // 858 obf: bootstrap.on._mde
    method_1231(): AnimationWrapper | null {
        return this.field_1199;
    }

    // 858 obf: bootstrap.on._mdf
    method_1232(): boolean {
        return this.field_1197 !== -1;
    }

    // 858 obf: bootstrap.on._mdg
    method_1233(): number {
        return this.field_1197;
    }

    // 858 obf: bootstrap.on._mdh
    method_1234(): {
        method_1217: () => number;
        isLoaded: () => boolean;
        method_1206: (arg0: number) => void;
        update: (arg0: unknown, arg1: number) => void;
        method_587: () => boolean;
        method_592: (arg0: AnimationBlender, arg1: boolean) => void;
        method_1229: () => boolean;
        isModifiesAlpha: () => boolean;
    } | null {
        return this.field_1200;
    }

    // 858 obf: bootstrap.on._mdi
    method_1235(): AnimationWrapper | null {
        return this.field_1204;
    }

    // 858 obf: bootstrap.on._mdk
    method_1236(): boolean {
        return this.field_1201 !== -1;
    }

    // 858 obf: bootstrap.on._mdm
    method_1237(): number {
        return this.field_1201;
    }

    // 858 obf: bootstrap.on._mdo
    method_1238(): ParticleSystem | null {
        return this.field_840;
    }

    // 858 obf: bootstrap.on._mdq
    method_1239(): void {
        if (this.field_1204 !== null) {
            this.field_1204.method_1222();
            this.field_1204 = null;
        }
    }

    // 858 obf: bootstrap.on._mdr
    method_1240(): void {
        this.method_1239();
        this.field_1201 = -1;
        this.field_1202 = 0;
        this.field_1203 = undefined;
    }

    // 858 obf: bootstrap.on._mdt
    method_1241():
        | {
              method_1217: () => number;
              method_1220: () => boolean;
              isLoaded: () => boolean;
              update: (arg0: unknown, arg1: unknown) => void;
              method_587: () => unknown;
              reset: (arg0: unknown) => void;
              method_592: (arg0: AnimationBlender, arg1: boolean) => void;
              isModifiesAlpha: () => boolean;
          }
        | AnimationWrapper
        | null {
        return this.field_1200 ?? this.field_1196;
    }

    // 858 obf: bootstrap.on._mdv
    method_1242(): ModelRT7 | null {
        if (this.field_1200 !== null) {
            return this.field_1207;
        }
        return this.field_1206;
    }

    // 858 obf: bootstrap.on._fsu
    setAnimation(arg0: number, arg1: unknown, arg2: unknown): boolean;
    setAnimation(this: AnimatedModel, arg0: number, arg1: number, arg2: unknown): boolean {
        if (arg0 === null) {
            this.method_1240();
            method_3449(this, null, null);
            this.field_527.method_204();
            return false;
        }
        if (arg0 === -1) {
            return false;
        }
        if (this.field_1201 === arg0) {
            return true;
        }
        this.method_1240();
        if (this.field_1200 !== null && this.field_1200.method_1217() === arg0) {
            return false;
        }
        this.field_1201 = arg0;
        this.field_1202 = 0;
        this.field_1203 = arg2;
        return true;
    }

    // 858 obf: bootstrap.on._mdx
    method_1243(arg0: number, arg1?: boolean): undefined {
        if (arg0 === null) {
            this.field_1199 = null;
            this.field_1197 = -1;
            return;
        }
        if (arg0 === -1) {
            return;
        }
        if (this.field_1197 === arg0) {
            this.field_1198 = arg1 === true;
            return;
        }
        if (this.field_1196 !== null && this.field_1196.method_1217() === arg0) {
            return;
        }
        this.field_1199 = null;
        this.field_1197 = arg0;
        this.field_1198 = arg1 === true;
        return;
    }

    // 858 obf: bootstrap.on._gvl
    method_993(): boolean {
        return (
            this.field_1196 !== null ||
            this.field_1199 !== null ||
            this.field_1197 !== -1 ||
            this.field_1200 !== null ||
            this.field_1204 !== null ||
            this.field_1201 !== -1
        );
    }

    // 858 obf: bootstrap.on._mdy
    method_1244(): void;
    method_1244(this: AnimatedModel): void {
        this.field_1205 = true;
        this.field_1199 = null;
        this.field_1197 = -1;
        if (this.field_1200 !== null) {
            this.field_527.method_204();
        }
        method_3449(this, null, null);
        this.method_1240();
    }

    // 858 obf: bootstrap.on._mdz
    method_1245(arg0: number, arg1: number): number {
        return arg1 + Math.pow(2, 33) * arg0;
    }

    // 858 obf: bootstrap.on._mea
    method_1246(arg0: number, arg1: number): unknown {
        return this.field_1195.find(this.method_1245(arg0, arg1));
    }

    // 858 obf: bootstrap.on._mec
    method_1247(
        arg0: {
            // 858 obf: bootstrap._bkr
            method_1217: () => number;
        } | null,
        arg1: number
    ): void {
        (this.field_1195.put as ((arg0_2: typeof arg0, arg1: number, arg2: number) => void) & typeof this.field_1195.put)(
            arg0,
            1,
            this.method_1245(arg0!.method_1217(), arg1)
        );
    }

    // 858 obf: bootstrap.on._mee
    method_1248(arg0: unknown, arg1: number, arg2: ModelRT7, arg3: Model): void;
    method_1248(this: AnimatedModel, arg0: unknown, arg1: number, arg2: ModelRT7, arg3: Model): void {
        if (this.field_1197 !== -1 && this.field_1199 === null) {
            const var1: unknown = this.method_1246(this.field_1197, arg1);
            if (var1 !== null) {
                (this.field_1199 as AnimationWrapper | {} | null | undefined) = var1;
            } else {
                this.field_1199 = new AnimationWrapper({
                    id: this.field_1197,
                    configProvider: this.configProvider,
                    field_1164: this.field_1164,
                    method_1209: this.method_1209,
                    field_1173: this.field_1173,
                    field_1158: this.field_1158,
                    field_1154: field_3674,
                    field_1161: this.field_1161
                });
            }
            this.field_1199!.method_1219(this.field_1198);
        }
        if (this.field_1199 !== null) {
            if ((this.field_1199.build as ((arg0_2: unknown, arg1: unknown, arg2: number, arg3_2: number, arg4: typeof arg3, arg5: typeof arg0) => boolean) & typeof this.field_1199.build)(this.configProvider, this.field_1194, AssetPriority.field_212, arg1, arg3, arg0)) {
                if (this.field_1205 && (this.field_1196 === null || this.field_1196.method_1217() !== this.field_1199.method_1217())) {
                    this.field_1205 = false;
                }
                method_3448(this, this.field_1199, arg2);
                this.method_1247(this.field_1196, arg1);
                this.field_1199 = null;
                this.field_1197 = -1;
            }
        }
        if (this.field_1201 !== -1 && this.field_1204 === null) {
            const var2: unknown = this.method_1246(this.field_1201, arg1);
            if (var2 !== null) {
                (this.field_1204 as AnimationWrapper | {} | null | undefined) = var2;
                this.field_1204!.method_1226(arg0, this.field_1202, this.field_1203);
            } else {
                this.field_1204 = new AnimationWrapper({
                    id: this.field_1201,
                    configProvider: this.configProvider,
                    field_1164: this.field_1164,
                    method_1209: this.method_1209,
                    field_1173: this.field_1173,
                    field_1158: this.field_1158,
                    field_1171: this.field_1202,
                    field_1154: field_3675,
                    field_1172: this.field_1203
                });
            }
            this.field_1204!.method_1219(false);
        }
        if (this.field_1204 !== null) {
            if ((this.field_1204.build as ((arg0_2: unknown, arg1: unknown, arg2: number, arg3_2: number, arg4: typeof arg3, arg5: typeof arg0) => boolean) & typeof this.field_1204.build)(this.configProvider, this.field_1194, AssetPriority.field_212, arg1, arg3, arg0)) {
                (this.field_1204.update as ((arg0_2: typeof arg0, arg1: boolean) => void) & typeof this.field_1204.update)(arg0, false);
                if (!this.field_1204.field_1177!.method_588()) {
                    method_3449(this, this.field_1204, arg2);
                    this.method_1247(this.field_1200, arg1);
                    this.method_1240();
                    this.field_527.method_204();
                }
            }
        }
    }

    // 858 obf: bootstrap.on._hw
    build(arg0: unknown, arg1: unknown, arg2: ModelRT7, arg3: Model): boolean;
    build(this: AnimatedModel, arg0: unknown, arg1: unknown, arg2: ModelRT7, arg3: Model): boolean {
        if (arg2 !== this.field_1208 || arg3 !== this.field_1209) {
            this.field_1208 = arg2;
            this.field_1209 = arg3;
            this.field_1199 = null;
            this.method_1239();
            if (!this.method_1236() && this.field_1200 !== null) {
                this.field_1201 = this.field_1200.method_1217();
            }
            if (!this.method_1232() && this.field_1196 !== null) {
                this.field_1197 = this.field_1196.method_1217();
                this.field_1198 = this.field_1196.method_1220();
            } else if (!this.method_1232()) {
                (
                    method_3448 as ((
                        arg0: AnimatedModel,
                        arg1: {
                            method_1217: () => number;
                            method_1220: () => boolean;
                            isLoaded: () => boolean;
                            update: (arg0: unknown, arg1: unknown) => void;
                            method_587: () => unknown;
                            reset: (arg0: unknown) => void;
                            method_592: (arg0: AnimationBlender, arg1: boolean) => void;
                            isModifiesAlpha: () => boolean;
                        } | null,
                        arg2_2: typeof arg2
                    ) => void) &
                        typeof method_3448
                )(this, this.field_1196, arg2);
            }
        }
        if (arg2 !== null && arg2.method_536() !== undefined) {
            if (this.field_840 === null) {
                this.field_840 = new ParticleSystem({ field_33: arg1 });
            }
        } else if (this.field_840 !== null) {
            this.field_840.destroy();
            this.field_840 = null;
        }

        if (arg3 !== null && arg2 !== null && (this.method_1236() || this.method_1232())) {
            this.method_1248(arg0, arg3.method_1194(), arg2, arg3);
            return (this.field_1200 !== null && this.field_1200.isLoaded()) || (this.field_1196 !== null && this.field_1196.isLoaded());
        }
        return true;
    }

    // 858 obf: bootstrap.on._mef
    method_1249(arg0: unknown, arg1: unknown): AnimationBlender | null;
    method_1249(this: AnimatedModel, arg0: number, arg1: number): AnimationBlender | null {
        if (this.field_1200 !== null && this.field_1200.isLoaded()) {
            if (this.field_1159 > 0) {
                this.field_1200.method_1206(this.field_1159);
            }
            this.field_1159 = 0;
            this.field_1200.update(arg0, arg1);
            if (this.field_1200.method_587()) {
                this.field_527.method_204();
                method_3449(this, null, null);
            }
        }
        if (this.field_1196 !== null && this.field_1196.isLoaded()) {
            this.field_1196.update(arg0, arg1);
            if (this.field_1196.method_587()) {
                this.field_1196.reset(arg0);
            }
        }
        return this.method_1250();
    }

    // 858 obf: bootstrap.on._meh
    method_1250(): AnimationBlender | null {
        let var1 = false;
        if (this.field_1196 !== null && this.field_1196.isLoaded() && (this.field_1200 === null || !this.field_1196.method_1220())) {
            this.field_1196.method_592(this.field_527, false);
            var1 = true;
        }
        if (this.field_1200 !== null && this.field_1200.isLoaded()) {
            const var2 = this.field_1196 !== null && !this.field_1196.method_1220();
            this.field_1200.method_592(this.field_527, var2);
            var1 = true;
        }
        if (var1) {
            return this.field_527;
        } else {
            return null;
        }
    }

    // 858 obf: bootstrap.on._mej
    method_1251(arg0: unknown, arg1: unknown): void {
        this.method_1252(arg1);
        this.method_1254(arg0);
    }

    // 858 obf: bootstrap.on._mel
    method_1252(arg0: unknown): void;
    method_1252(this: AnimatedModel, arg0: Float32Array | undefined): void {
        if (this.field_840 !== null && this.method_1242() !== null && this.field_1199 === null && this.field_1204 === null) {
            (
                this.method_1242() as ReturnType<typeof this.method_1242> & {
                    method_558: (arg0: ParticleSystem, arg1: Float32Array | undefined, arg2: AnimationBlender | null) => void;
                }
            ).method_558(this.field_840, arg0, this.method_1250());
        }
    }

    // 858 obf: bootstrap.on._meo
    method_1253(arg0: DrawableQueueManager, arg1: unknown, arg2: unknown): void {
        if (this.field_840 !== null && this.method_1242() !== null && this.field_1199 === null && this.field_1204 === null) {
            (
                this.field_840.gatherDrawCommands as ((arg0_2: typeof arg0, arg1_2: typeof arg1, arg2_2: typeof arg2) => void) &
                    typeof this.field_840.gatherDrawCommands
            )(arg0, arg1, arg2);
        }
    }

    // 858 obf: bootstrap.on._meq
    method_1254(arg0: unknown): void {
        if (this.field_840 !== null && this.method_1242() !== null && this.field_1199 === null && this.field_1204 === null) {
            (this.field_840.mainDraw as ((arg0_2: typeof arg0) => void) & typeof this.field_840.mainDraw)(arg0);
        }
    }

    // 858 obf: bootstrap.on._met
    method_1255(): boolean;
    method_1255(this: AnimatedModel): boolean {
        let var1 = false;
        if (this.field_1204 !== null && this.field_1204.method_1229()) {
            this.method_1240();
            var1 = true;
        }
        if (this.field_1200 !== null && this.field_1200.method_1229()) {
            method_3449(this, null, null);
            this.field_527.method_204();
            if (this.field_1204 === null) {
                var1 = true;
            }
        }
        return var1;
    }

    // 858 obf: bootstrap.on._blr
    isModifiesAlpha(): boolean {
        if (this.field_1200 !== null) {
            return this.field_1200.isModifiesAlpha();
        }
        if (this.field_1196 !== null) {
            return this.field_1196.isModifiesAlpha();
        }
        return false;
    }

    // 858 obf: bootstrap.on._mev
    method_1256(arg0: number): void {
        this.field_1159 = arg0;
    }

    // 858 obf: bootstrap.on._iv
    destroy(): void;
    destroy(this: AnimatedModel): void {
        if (this.field_840 !== null) {
            this.field_840.destroy();
            this.field_840 = null;
        }
        method_3449(this, null, null);
        method_3448(this, null, null);
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 858 obf: bootstrap.on.a
const method_3448 = (arg0: AnimatedModel, arg1: AnimationWrapper | null, arg2: ModelRT7 | null): void => {
    if (arg0.field_840 !== null) {
        arg0.field_840.method_817();
    }
    const var1 = arg0.field_1206;
    (arg0.field_1196 as
        | {
              method_1217: () => number;
              method_1220: () => boolean;
              isLoaded: () => boolean;
              update: (arg0: unknown, arg1: unknown) => void;
              method_587: () => unknown;
              reset: (arg0: unknown) => void;
              method_592: (arg0: AnimationBlender, arg1: boolean) => void;
              isModifiesAlpha: () => boolean;
          }
        | AnimationWrapper
        | null) = arg1;
    arg0.field_1206 = arg2;
    if (arg2 !== null) {
        arg2.incRefCount();
    }
    if (var1 !== null) {
        var1.decRefCount();
    }
};

// 858 obf: bootstrap.on.c
const method_3449 = (arg0: AnimatedModel, arg1: AnimationWrapper | null, arg2: ModelRT7 | null): void => {
    if (arg0.field_840 !== null) {
        arg0.field_840.method_817();
    }
    const var1 = arg0.field_1207;
    (arg0.field_1200 as
        | {
              method_1217: () => number;
              isLoaded: () => boolean;
              method_1206: (arg0: number) => void;
              update: (arg0: unknown, arg1: unknown) => void;
              method_587: () => unknown;
              method_592: (arg0: AnimationBlender, arg1: boolean) => void;
              method_1229: () => boolean;
              isModifiesAlpha: () => boolean;
          }
        | AnimationWrapper
        | null) = arg1;
    arg0.field_1207 = arg2;
    if (arg2 !== null) {
        arg2.incRefCount();
    }
    if (var1 !== null) {
        var1.decRefCount();
    }
};
