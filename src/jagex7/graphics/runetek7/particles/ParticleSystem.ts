import { BrowserRuntime } from '../../../core/platform/BrowserRuntime';
import type { GLProgram } from '../../../hal/render/shaders/GLProgram';

import type { ViewTransforms } from '../../view/ViewTransforms';
import type { Material } from '../materials/Material';
import type { DrawableQueueManager } from '../renderer/DrawableQueueManager';
import { IndexedList } from '../../../datastructure/IndexedList';
import { RenderPassType } from '../constants/RenderPassType';
import { EffectId } from '../effects/EffectId';
import { EffectList } from '../effects/EffectList';
import { EffectManager } from '../effects/EffectManager';
import { EffectType } from '../effects/EffectType';
import { MaterialManager } from '../materials/MaterialManager';
import { ShaderElement } from '../materials/shaders/ShaderElement';
import { ShaderManager } from '../materials/shaders/ShaderManager';
import { ShaderType } from '../materials/shaders/ShaderType';
import { TextureAtlasManager } from '../materials/textures/TextureAtlasManager';
import { TextureManager } from '../materials/textures/TextureManager';
import { DrawCommand } from '../renderer/DrawCommand';
import { DrawCommandPool } from '../renderer/DrawCommandPool';
import { DrawCommandType } from '../renderer/DrawCommandType';
import { ParticleEmitter } from './ParticleEmitter';
import { ParticleManager } from './ParticleManager';

// 854 obf: bootstrap.yi.c
type ParticleSystemCInstance = ParticleSystemCInstanceImpl;

// Candidate method: _jf = gatherDrawCommands
// Candidate method: _jl = destroy
// Candidate method: _rz = mainLogic

// 854 obf: bootstrap.yi.n
const field_5356 = new Array<undefined>(100);
// 854 obf: bootstrap.yi.v
let field_5357 = 0;
// 854 obf: bootstrap.yi.g
const field_5358 = 8192;
// 854 obf: bootstrap.yi.h
const field_5359 = 256;
// 854 obf: bootstrap.yi.j
const field_5360 = new Uint16Array(field_5358 * (field_5359 + 1));
// 854 obf: bootstrap.yi.i
let field_5361 = 0;
// 854 obf: bootstrap.yi.s
let field_5362 = Number.MAX_VALUE;
let field_5363 = -Number.MAX_VALUE;
// 854 obf: bootstrap.yi.m
const field_5364 = Math.max(ParticleManager.field_878 / 16, 256);
// 854 obf: bootstrap.yi.a
const field_5365 = 2 * Math.PI;
// 854 obf: bootstrap.yi.o
let field_5366 = 0;
field_5366 += 12;
field_5366 += 4;
field_5366 += 16;
field_5366 += 2;
field_5366 += 2;
// 854 obf: bootstrap.yi.y
let field_5367 = -1;
// 854 obf: bootstrap.yi.b
let field_5368: ArrayBuffer | null = null;
// 854 obf: bootstrap.yi.u
let field_5369: Float32Array | null = null;
// 854 obf: bootstrap.yi.x
let field_5370: Uint8Array | null = null;
// 854 obf: bootstrap.yi.k
let field_5371 = -1;
// 854 obf: bootstrap.yi.t
const field_5372 = new EffectList();
// 854 obf: bootstrap.yi.q
const field_5373 = Math.sqrt(2);
// 854 obf: bootstrap.yi
export class ParticleSystem {
    // 854 obf: bootstrap.yi._bi
    field_261: {
        gl: WebGLRenderingContext;
        setBlendState: (arg0: boolean) => void;
        method_606: () => void;
        method_607: () => void;
        method_1312: () => void;
        method_1310: (arg0: number) => void;
        method_1314: () => void;
        field_443: unknown;
        method_731: () => void;
        method_732: (arg0: number) => void;
        method_1307: (arg0: number) => void;
        method_1308: () => void;
    };
    // 854 obf: bootstrap.yi._tvw
    private field_1676: boolean;
    // 854 obf: bootstrap.yi._boa
    textureAtlasesInfo:
        { method_302: () => void; method_464: () => unknown; method_458: () => unknown; method_459: () => unknown } | undefined;
    // 854 obf: bootstrap.yi._tvy
    private readonly field_1677: IndexedList<ParticleEmitter>;
    // 854 obf: bootstrap.yi._twa
    private field_1678: number;

    // 854 obf: bootstrap.yi.<init>
    constructor(arg0: {
        // 854 obf: bootstrap._bi
        field_261: unknown;
    }) {
        this.field_261 = arg0.field_261 as {
            gl: WebGLRenderingContext;
            setBlendState: (arg0: boolean) => void;
            method_606: () => void;
            method_607: () => void;
            method_1312: () => void;
            method_1310: (arg0: number) => void;
            method_1314: () => void;
            field_443: unknown;
            method_731: () => void;
            method_732: (arg0: number) => void;
            method_1307: (arg0: number) => void;
            method_1308: () => void;
        };
        this.field_1676 = false;
        this.textureAtlasesInfo = undefined;
        this.field_1677 = new IndexedList<ParticleEmitter>();
        this.field_1678 = 0;
        ParticleManager.method_846(this);
        this.method_1624();
    }

    // 854 obf: bootstrap.yi._twb
    method_1624(): undefined {
        if (field_5368 !== null) {
            return;
        }
        field_5367 = this.field_261.gl.createBuffer() as number;
        field_5368 = new ArrayBuffer(field_5364 * 4 * field_5366);
        field_5369 = new Float32Array(field_5368);
        field_5370 = new Uint8Array(field_5368);
        field_5371 = this.field_261.gl.createBuffer() as number;
        let var1: ArrayBuffer | undefined = new ArrayBuffer(field_5364 * 6 * 2);
        let var2: Uint16Array<ArrayBuffer> | undefined = new Uint16Array(var1);
        for (let var3 = 0; var3 < field_5364; var3++) {
            var2[var3 * 6 + 0] = var3 * 4 + 0;
            var2[var3 * 6 + 1] = var3 * 4 + 1;
            var2[var3 * 6 + 2] = var3 * 4 + 2;
            var2[var3 * 6 + 3] = var3 * 4 + 0;
            var2[var3 * 6 + 4] = var3 * 4 + 2;
            var2[var3 * 6 + 5] = var3 * 4 + 3;
            this.field_261.gl.bindBuffer(this.field_261.gl.ELEMENT_ARRAY_BUFFER, field_5371);
            this.field_261.gl.bufferData(this.field_261.gl.ELEMENT_ARRAY_BUFFER, var1, this.field_261.gl.STATIC_DRAW);
        }
        var1 = undefined;
        var2 = undefined;
    }

    // 854 obf: bootstrap.yi._ixy
    method_836(): number {
        return this.field_1677.getSize();
    }

    // 854 obf: bootstrap.yi._mkh
    method_851(): number {
        return this.field_1678;
    }

    // 854 obf: bootstrap.yi._jl
    method_302(): void;
    method_302(this: ParticleSystem): void {
        ParticleManager.method_847(this);
        if (this.textureAtlasesInfo !== undefined) {
            this.textureAtlasesInfo.method_302();
        }
        for (let var1 = this.field_1677.method_517(); var1 !== undefined; var1 = this.field_1677.method_518()) {
            var1.method_302();
        }
    }

    // 854 obf: bootstrap.yi._rz
    method_291(): void {
        this.field_1678 = 0;
        for (
            let var1 = this.field_1677.method_517() as {
                // 854 obf: bootstrap._twc
                field_1620: boolean;

                // 854 obf: bootstrap._mbb
                method_824: () => { method_492: () => number };

                // 854 obf: bootstrap._rz
                method_291: (arg0: boolean) => unknown;

                // 854 obf: bootstrap._jl
                method_302: () => void;

                // 854 obf: bootstrap._bva
                getParticlesValue: () => { getSize: () => number };
            };
            var1 !== undefined;
            var1 = this.field_1677.method_518() as {
                // 854 obf: bootstrap._twc
                field_1620: boolean;

                // 854 obf: bootstrap._mbb
                method_824: () => { method_492: () => number };

                // 854 obf: bootstrap._rz
                method_291: (arg0: boolean) => unknown;

                // 854 obf: bootstrap._jl
                method_302: () => void;

                // 854 obf: bootstrap._bva
                getParticlesValue: () => { getSize: () => number };
            }
        ) {
            if (var1.field_1620) {
                for (let var2 = 0; var2 < var1.method_824().method_492(); var2++) {
                    var1.method_291(true);
                }
                var1.field_1620 = false;
            }
        }
        for (let var3 = this.field_1677.method_517(); var3 !== undefined; var3 = this.field_1677.method_518()) {
            const var4 = var3.method_291(false);
            if (var4) {
                this.field_1677.remove();
                var3.method_302();
            } else {
                this.field_1678 += var3.getParticlesValue().getSize();
            }
        }
    }

    // 854 obf: bootstrap.yi._jf
    method_612(arg0: DrawableQueueManager, arg1: unknown): undefined {
        if (!this.method_1467(arg1)) {
            return;
        }
        const var1 = EffectManager.method_703();
        const var2 = var1!.method_126(EffectId.field_99);
        let var3: unknown = undefined;
        if (var2) {
            var3 = this.method_1626();
        } else {
            var3 = this.method_1627();
        }
        if (var3 === undefined) {
            return;
        }
        if (arg0.isDrawGathering(arg0.field_931)) {
            (
                this.method_933 as ((arg0_2: typeof arg0, arg1_2: number, arg2: typeof arg1, arg3: typeof var3) => void) &
                    typeof this.method_933
            )(arg0, arg0.field_931, arg1, var3);
        }
        if (arg0.field_931 !== RenderPassType.field_99 && arg0.isDrawGathering(RenderPassType.field_99)) {
            var3 = this.method_1626();
            if (var3 !== undefined) {
                (
                    this.method_933 as ((arg0_2: typeof arg0, arg1_2: number, arg2: typeof arg1, arg3: typeof var3) => void) &
                        typeof this.method_933
                )(arg0, RenderPassType.field_99, arg1, var3);
            }
        }
    }

    // 854 obf: bootstrap.yi._bru
    method_933(
        arg0: DrawableQueueManager,
        arg1: number,
        arg2: unknown,
        arg3:
            | {
                  // 854 obf: bootstrap._bfe
                  getID: () => unknown;
              }
            | undefined
    ): void;
    method_933(
        this: ParticleSystem,
        arg0: DrawableQueueManager,
        arg1: number,
        arg2: unknown,
        arg3:
            | {
                  // 854 obf: bootstrap._bfe
                  getID: () => unknown;
              }
            | undefined
    ): void {
        const var1 = DrawCommandPool.allocate(DrawCommandType.field_716, method_4627);
        const var2 = EffectManager.method_703();
        const var3 = var2!.method_608(EffectId.field_85);
        const var4 = var3.method_595();
        (var1 as { shaderTypeID: unknown }).shaderTypeID = arg3!.getID();
        (var1 as { drawEyeDepth: number }).drawEyeDepth = arg0.drawEyeDepth;
        (var1 as { field_712: unknown }).field_712 = arg0.method_728();
        (var1 as { field_1673: ParticleSystem }).field_1673 = this;
        (
            var1 as {
                field_261: {
                    gl: WebGLRenderingContext;
                    setBlendState: (arg0: boolean) => void;
                    method_606: () => void;
                    method_607: () => void;
                    method_1312: () => void;
                    method_1310: (arg0: number) => void;
                    method_1314: () => void;
                    field_443: unknown;
                    method_731: () => void;
                    method_732: (arg0: number) => void;
                    method_1307: (arg0: number) => void;
                    method_1308: () => void;
                };
            }
        ).field_261 = this.field_261;
        (var1 as { field_765: unknown }).field_765 = var3;
        (var1 as { field_1674: unknown }).field_1674 = var4;
        (var1 as { field_413: unknown }).field_413 = arg2;
        (
            var1 as {
                field_1675:
                    | {
                          // 854 obf: bootstrap._bfe
                          getID: () => unknown;
                      }
                    | undefined;
            }
        ).field_1675 = arg3;
        arg0.method_936(arg1, var1);
    }

    // 854 obf: bootstrap.yi._jh
    method_1467(arg0?: unknown): boolean {
        if (this.field_1676) {
            this.method_1630();
            this.field_1676 = false;
        }
        return true;
    }

    // 854 obf: bootstrap.yi._twh
    method_1625(arg0: number[]): boolean {
        field_5362 = Number.MAX_VALUE;
        field_5363 = -Number.MAX_VALUE;
        this.method_1631(arg0);
        if (field_5362 === Number.MAX_VALUE) {
            return false;
        }
        this.method_1632();
        return true;
    }

    // 854 obf: bootstrap.yi._twj
    method_1626(): GLProgram | undefined {
        const var1 = this.field_261.gl;
        const var2 = EffectManager.method_703();
        field_5372.method_64();
        field_5372.enable(EffectType.field_99);
        if (this.textureAtlasesInfo !== undefined) {
            field_5372.enable(EffectType.field_309);
            if (this.textureAtlasesInfo.method_464()) {
                field_5372.enable(EffectType.field_310);
            }
        }
        const var3 = ShaderManager.method_259(ShaderType.field_379.id, field_5372);
        const var4 = var3.method_262();
        if (field_5372.isEnabled(EffectType.field_310) && var4.method_250(EffectType.field_310)) {
            return undefined;
        }
        return var3;
    }

    // 854 obf: bootstrap.yi._twl
    method_1627(): GLProgram | undefined {
        const var1 = this.field_261.gl;
        const var2 = EffectManager.method_703();
        field_5372.method_64();
        if (this.textureAtlasesInfo !== undefined) {
            field_5372.enable(EffectType.field_309);
            if (this.textureAtlasesInfo.method_464()) {
                field_5372.enable(EffectType.field_310);
            }
        }
        if (var2!.method_699(EffectId.field_88)) {
            field_5372.enable(EffectType.field_314);
        }
        const var3 = ShaderManager.method_259(ShaderType.field_379.id, field_5372);
        const var4 = var3.method_262();
        if (field_5372.isEnabled(EffectType.field_310) && var4.method_250(EffectType.field_310)) {
            return undefined;
        }
        return var3;
    }

    // 854 obf: bootstrap.yi._jg
    mainDraw(arg0: ViewTransforms): undefined {
        if (!this.method_1467(arg0)) {
            return;
        }
        const var1 = EffectManager.method_703();
        const var2 = var1!.method_126(EffectId.field_99);
        let var3: unknown = undefined;
        if (var2) {
            var3 = this.method_1626();
        } else {
            var3 = this.method_1627();
        }
        if (var3 === undefined) {
            return;
        }
        (this.method_736 as ((arg0_2: typeof arg0, arg1: typeof var3) => void) & typeof this.method_736)(arg0, var3);
    }

    // 854 obf: bootstrap.yi._twm
    method_1628(arg0?: unknown): void {
        this.field_261.setBlendState(true);
        this.field_261.method_606();
    }

    // 854 obf: bootstrap.yi._two
    method_1629(arg0?: unknown): void {
        this.field_261.method_607();
    }

    // 854 obf: bootstrap.yi._brz
    method_736(
        arg0: {
            // 854 obf: bootstrap._jkb
            viewMatrix: number[];

            // 854 obf: bootstrap._jkg
            method_733: (arg0: { method_262: () => { isEnabled: (arg0: unknown) => unknown } } | undefined) => void;
        },
        arg1:
            | {
                  // 854 obf: bootstrap._urq
                  method_262: () => { isEnabled: (arg0: number) => unknown };
              }
            | undefined
    ): undefined {
        if (!this.method_1625(arg0.viewMatrix)) {
            return;
        }
        this.method_1628();
        (ShaderManager.method_288 as ((arg0: typeof arg1, arg1_2: boolean) => void) & typeof ShaderManager.method_288)(arg1, true);
        const var1 = arg1!.method_262();
        if (var1.isEnabled(EffectType.field_309)) {
            (
                TextureAtlasManager.method_457 as ((
                    arg0: { method_302: () => void; method_464: () => unknown; method_458: () => unknown; method_459: () => unknown },
                    arg1_2: typeof arg1
                ) => void) &
                    typeof TextureAtlasManager.method_457
            )(this.textureAtlasesInfo!, arg1);
        }
        if (var1.isEnabled(EffectType.field_314)) {
            const var2 = EffectManager.method_703();
            var2!.method_700(EffectId.field_88, arg1);
        }
        arg0.method_733(arg1 as { method_262: () => { isEnabled: (arg0: unknown) => unknown } } | undefined);
        let var3 = 0;
        let var4 = 0;
        for (let var5 = field_5361 - 1; var5 >= 0; var5--) {
            const var6 = field_5360[var5 * (field_5359 + 1)];
            for (let var7 = 0; var7 < var6; var7++) {
                const var8 = ParticleManager.method_848(field_5360[var5 * (field_5359 + 1) + 1 + var7]);
                const var9 = var8.position;
                const var10 = var8.size;
                const var11 = var8.materialRgba;
                const var12 = var8.field_863;
                const var13 = var8.field_867;
                const var14 = var10 * field_5373;
                for (let var15 = 0; var15 < 4; var15++) {
                    let var16 = (var3 * 4 + var15) * field_5366;
                    let var17 = var16 / 4;
                    field_5369![var17++] = var9[0];
                    field_5369![var17++] = var9[1];
                    field_5369![var17++] = var9[2];
                    field_5369![var17++] = var14;
                    field_5369![var17++] = var14;
                    field_5369![var17++] = (var12 as typeof var12 & { method_1567: () => number }).method_1567();
                    field_5369![var17++] = (var12 as typeof var12 & { method_1568: () => number }).method_1568();
                    var16 += 28;
                    field_5370![var16++] = (var11 >> 24) & 255;
                    field_5370![var16++] = (var11 >> 16) & 255;
                    field_5370![var16++] = (var11 >> 8) & 255;
                    field_5370![var16++] = var11 & 255;
                    field_5370![var16++] = (var12 as typeof var12 & { method_1569: () => unknown }).method_1569() ? 1 : 0;
                    let var18 = (var13 * 256) / field_5365;
                    if (var15 === 0) {
                        var18 = (var18 + 160) % 256;
                    } else if (var15 === 1) {
                        var18 = (var18 + 224) % 256;
                    } else if (var15 === 2) {
                        var18 = (var18 + 32) % 256;
                    } else if (var15 === 3) {
                        var18 = (var18 + 96) % 256;
                    }

                    field_5370![var16++] = var18;
                    if (var15 === 0 || var15 === 3) {
                        field_5370![var16++] = 0;
                    } else {
                        field_5370![var16++] = 1;
                    }
                    if (var15 === 0 || var15 === 1) {
                        field_5370![var16++] = 0;
                    } else {
                        field_5370![var16++] = 1;
                    }
                }
                var3++;
                if (var3 === field_5364) {
                    (
                        this.method_1633 as ((arg0_2: GLProgram | undefined, arg1: number, arg2: typeof arg0) => void) &
                            typeof this.method_1633
                    )(arg1 as GLProgram | undefined, var3, arg0);
                    var4 += var3;
                    var3 = 0;
                }
            }
        }
        if (var3 > 0) {
            (this.method_1633 as ((arg0_2: GLProgram | undefined, arg1: number, arg2: typeof arg0) => void) & typeof this.method_1633)(
                arg1 as GLProgram | undefined,
                var3,
                arg0
            );
            var4 += var3;
            var3 = 0;
        }
        this.method_1629();
        this.field_261.method_1312();
        this.field_261.method_1310(this.field_1678 - var4);
    }

    // 854 obf: bootstrap.yi._twq
    method_1630(): void {
        field_5357 = 0;
        for (
            let var1 = this.field_1677.method_517() as {
                // 854 obf: bootstrap._mbb
                method_824: () => { method_810: () => number };

                // 854 obf: bootstrap._ycv
                method_1570: (arg0: unknown, arg1: unknown, arg2: unknown) => void;
            };
            var1 !== undefined;
            var1 = this.field_1677.method_518() as {
                // 854 obf: bootstrap._mbb
                method_824: () => { method_810: () => number };

                // 854 obf: bootstrap._ycv
                method_1570: (arg0: unknown, arg1: unknown, arg2: unknown) => void;
            }
        ) {
            const var2 = var1.method_824().method_810();
            let var3: Material | undefined = undefined;
            if (var2 !== -1) {
                var3 = MaterialManager.method_449(var2);
            }
            if (var3 !== undefined) {
                (field_5356[field_5357++] as Material | undefined) = var3;
            }
        }
        field_5356.length = field_5357;
        if (this.textureAtlasesInfo !== undefined) {
            this.textureAtlasesInfo.method_302();
        }
        this.textureAtlasesInfo = TextureAtlasManager.method_453(field_5356) as
            { method_302: () => void; method_464: () => unknown; method_458: () => unknown; method_459: () => unknown } | undefined;
        for (
            let var4 = this.field_1677.method_517() as {
                // 854 obf: bootstrap._mbb
                method_824: () => { method_810: () => number };

                // 854 obf: bootstrap._ycv
                method_1570: (arg0: unknown, arg1: unknown, arg2: unknown) => void;
            };
            var4 !== undefined;
            var4 = this.field_1677.method_518() as {
                // 854 obf: bootstrap._mbb
                method_824: () => { method_810: () => number };

                // 854 obf: bootstrap._ycv
                method_1570: (arg0: unknown, arg1: unknown, arg2: unknown) => void;
            }
        ) {
            const var5 = var4.method_824().method_810();
            let var6: Material | undefined = undefined;
            if (var5 !== -1) {
                var6 = MaterialManager.method_449(var5);
            }
            if (var6 !== undefined) {
                let var7 = this.textureAtlasesInfo!.method_458();
                if (var6.method_416() && TextureManager.method_305()) {
                    var7 = this.textureAtlasesInfo!.method_459();
                }
                var4.method_1570(
                    (var7 as { method_438: (arg0: number) => unknown }).method_438(var5),
                    (var7 as { method_439: (arg0: number) => unknown }).method_439(var5),
                    (var7 as { method_312: () => unknown }).method_312()
                );
            } else {
                var4.method_1570(0, 0, true);
            }
        }
    }

    // 854 obf: bootstrap.yi._tws
    method_1631(arg0: number[]): void {
        for (let var1 = this.field_1677.method_517(); var1 !== undefined; var1 = this.field_1677.method_518()) {
            const var2 = var1.getParticlesValue();
            for (
                let var3 = (var2 as { method_517: () => unknown }).method_517();
                var3 !== undefined;
                var3 = (var2 as { method_518: () => unknown }).method_518()
            ) {
                const var4 = (var3 as typeof var3 & { method_828: () => unknown }).method_828();
                (var3 as typeof var3 & { field_872: number }).field_872 = -(
                    arg0[2] * (var4 as number[])[0] +
                    arg0[6] * (var4 as number[])[1] +
                    arg0[10] * (var4 as number[])[2] +
                    arg0[14]
                );
                if ((var3 as typeof var3 & { field_872: number }).field_872 !== Infinity && (var3 as typeof var3 & { field_872: number }).field_872 > 0) {
                    if ((var3 as typeof var3 & { field_872: number }).field_872 < field_5362) {
                        field_5362 = (var3 as typeof var3 & { field_872: number }).field_872;
                    }
                    if ((var3 as typeof var3 & { field_872: number }).field_872 > field_5363) {
                        field_5363 = (var3 as typeof var3 & { field_872: number }).field_872;
                    }
                }
            }
        }
    }

    // 854 obf: bootstrap.yi._twt
    method_1632(): void {
        const var1 = Math.max(1, Math.ceil((field_5363 - field_5362) / (field_5358 - 1)));
        for (let var2 = 0; var2 < field_5361; var2++) {
            field_5360[var2 * (field_5359 + 1)] = 0;
        }
        for (let var3 = this.field_1677.method_517(); var3 !== undefined; var3 = this.field_1677.method_518()) {
            this.field_261.method_1314();
            const var4 = var3.getParticlesValue();
            for (let var5 = var4.method_517(); var5 !== undefined; var5 = var4.method_518()) {
                if (var5.field_872 !== Infinity && var5.field_872 > 0) {
                    const var6 = Math.floor((var5.field_872 - field_5362) / var1);
                    const var7 = field_5360[var6 * (field_5359 + 1)];
                    if (var7 < field_5359) {
                        field_5360[var6 * (field_5359 + 1)]++;
                        field_5360[var6 * (field_5359 + 1) + 1 + var7] = var5.getID();
                    }
                }
            }
        }
        field_5361 = Math.ceil((field_5363 - field_5362) / var1);
    }

    // 854 obf: bootstrap.yi._twu
    method_1633(arg0: GLProgram | undefined, arg1: number, arg2?: ViewTransforms): void {
        const var1 = this.field_261.gl;
        const var2 = arg0!.method_262();
        var1.bindBuffer(var1.ARRAY_BUFFER, field_5367);
        var1.bufferData(this.field_261.gl.ARRAY_BUFFER, field_5368, this.field_261.gl.DYNAMIC_DRAW);
        var1.vertexAttribPointer(arg0!.method_276(ShaderElement.field_220.id), 3, var1.FLOAT, false, field_5366, 0);
        var1.vertexAttribPointer(arg0!.method_276(ShaderElement.field_222.id), 4, var1.UNSIGNED_BYTE, true, field_5366, 28);
        if (var2.isEnabled(EffectType.field_309)) {
            var1.vertexAttribPointer(arg0!.method_276(ShaderElement.field_227.id), 4, var1.FLOAT, false, field_5366, 12);
            var1.vertexAttribPointer(arg0!.method_276(ShaderElement.field_236.id), 4, var1.UNSIGNED_BYTE, false, field_5366, 32);
        }
        var1.bindBuffer(var1.ELEMENT_ARRAY_BUFFER, field_5371);
        var1.drawElements(this.field_261.field_443 as number, arg1 * 6, var1.UNSIGNED_SHORT, 0);
        this.field_261.method_731();
        this.field_261.method_732(arg1 * 2);
        this.field_261.method_1307(arg1);
        this.field_261.method_1308();
    }

    // 854 obf: bootstrap.yi._twv
    method_911(arg0: unknown, arg1: number[], arg2: number[], arg3: number[], arg4?: boolean): undefined {
        if (!ParticleManager.method_844()) {
            return;
        }
        let var1: ParticleEmitter | undefined = undefined;
        for (let var2 = this.field_1677.method_517(); var2 !== undefined; var2 = this.field_1677.method_518()) {
            if (var2.method_1566() === arg0) {
                var1 = var2;
                break;
            }
        }
        if (var1 === undefined) {
            var1 = ParticleEmitter({ field_1610: arg0 });
            this.field_1677.method_842(var1);
            this.field_1676 = true;
        }
        if (arg4 !== undefined && arg4 === true) {
            var1.method_1571();
        }
        var1.method_1580(arg1, arg2, arg3);
    }

    // 854 obf: bootstrap.yi._twx
    method_1634(arg0?: unknown, arg1?: unknown): void {}

    // 854 obf: bootstrap.yi._twz
    method_1635(): void {
        for (let var1 = this.field_1677.method_517(); var1 !== undefined; var1 = this.field_1677.method_518()) {
            var1.method_302();
            (this.field_1677.remove as ((arg0: typeof var1) => void) & typeof this.field_1677.remove)(var1);
        }
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
// 854 obf: bootstrap.yi.c
class ParticleSystemCInstanceImpl {
    // 854 obf: bootstrap.yi.c._jsw
    field_1673: { method_736: (arg0: undefined, arg1: undefined) => void } | undefined;
    // 854 obf: bootstrap.yi.c._bi
    field_261: { method_326: () => void } | undefined;
    // 854 obf: bootstrap.yi.c._bqt
    field_765: { method_597: (arg0: undefined) => void } | undefined;
    // 854 obf: bootstrap.yi.c._twd
    field_1674: undefined;
    // 854 obf: bootstrap.yi.c._bqw
    field_413: undefined;
    // 854 obf: bootstrap.yi.c._twf
    field_1675: undefined;
    // 854 obf: bootstrap.yl._bqp
    shaderTypeID: unknown;
    // 854 obf: bootstrap.yl._duv
    field_399: unknown;
    // 854 obf: bootstrap.yl._brv
    drawEyeDepth!: number;
    // 854 obf: bootstrap.yl._gaj
    field_711!: boolean;
    // 854 obf: bootstrap.yl._ozw
    field_712!: number;
    // 854 obf: bootstrap.yl._gak
    field_713!: boolean;

    // 854 obf: bootstrap.yi.c.<init>
    constructor() {
        (BrowserRuntime.method_16 as (arg0: ParticleSystemCInstance, arg1: typeof DrawCommand) => void)(this, DrawCommand);
        this.field_1673 = undefined;
        this.field_261 = undefined;
        this.field_765 = undefined;
        this.field_1674 = undefined;
        this.field_413 = undefined;
        this.field_1675 = undefined;
    }

    // 854 obf: bootstrap.yi.c._bcb
    execute(): void {
        this.field_765!.method_597(this.field_1674);
        this.field_1673!.method_736(this.field_413, this.field_1675);
        this.field_261!.method_326();
    }
    static {
        Object.setPrototypeOf(this.prototype, DrawCommand.prototype);
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_5', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}

// 854 obf: bootstrap.yi.d
const method_4627 = () => {
    return new ParticleSystemCInstanceImpl();
};
