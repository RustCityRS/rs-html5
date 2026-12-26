import { BrowserRuntime } from '../../../core/platform/BrowserRuntime';
import type { GLProgram } from '../../../hal/render/shaders/GLProgram';

import type { class_103 } from '../../../unidentified/class_103';
import type { ViewTransforms } from '../../view/ViewTransforms';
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

// 780 obf: bootstrap.beq.d
type ParticleSystemDInstance = ParticleSystemDInstanceImpl;

// Candidate method: _ih = gatherDrawCommands
// Candidate method: _iq = destroy

// 780 obf: bootstrap.beq.j
const field_5026 = new Array<undefined>(100);
// 780 obf: bootstrap.beq.s
let field_5027 = 0;
// 780 obf: bootstrap.beq.h
const field_5028 = 8192;
// 780 obf: bootstrap.beq.i
const field_5029 = 256;
// 780 obf: bootstrap.beq.m
const field_5030 = new Uint16Array(field_5028 * (field_5029 + 1));
// 780 obf: bootstrap.beq.k
let field_5031 = 0;
// 780 obf: bootstrap.beq.a
let field_5032 = Number.MAX_VALUE;
let field_5033 = -Number.MAX_VALUE;
// 780 obf: bootstrap.beq.n
const field_5034 = Math.max(ParticleManager.field_1021 / 16, 256);
// 780 obf: bootstrap.beq.b
const field_5035 = 2 * Math.PI;
// 780 obf: bootstrap.beq.p
let field_5036 = 0;
field_5036 += 12;
field_5036 += 4;
field_5036 += 16;
field_5036 += 2;
field_5036 += 2;
// 780 obf: bootstrap.beq.c
let field_5037 = -1;
// 780 obf: bootstrap.beq.g
let field_5038: ArrayBuffer | null = null;
// 780 obf: bootstrap.beq.r
let field_5039: Float32Array | null = null;
// 780 obf: bootstrap.beq.t
let field_5040: Uint8Array | null = null;
// 780 obf: bootstrap.beq.u
let field_5041 = -1;
// 780 obf: bootstrap.beq.q
const field_5042 = new EffectList();
// 780 obf: bootstrap.beq.o
const field_5043 = Math.sqrt(2);
// 780 obf: bootstrap.beq
export class ParticleSystem {
    // 780 obf: bootstrap.beq._bk
    field_266: {
        gl: WebGLRenderingContext;
        setBlendState: (arg0: boolean) => void;
        method_701: () => void;
        method_702: () => void;
        method_1298: () => void;
        method_1296: (arg0: number) => void;
        method_1300: () => void;
        field_1068: unknown;
        method_986: () => void;
        method_987: (arg0: number) => void;
        method_1293: (arg0: number) => void;
        method_1294: () => void;
    };
    // 780 obf: bootstrap.beq._smo
    private field_1356: boolean;
    // 780 obf: bootstrap.beq._bnw
    textureAtlasesInfo:
        { method_607: () => void; method_975: () => unknown; method_969: () => unknown; method_970: () => unknown } | undefined;
    // 780 obf: bootstrap.beq._smq
    private readonly field_1357: IndexedList;
    // 780 obf: bootstrap.beq._sms
    private field_1358: number;

    // 780 obf: bootstrap.beq.<init>
    constructor(arg0: {
        // 780 obf: bootstrap._bk
        field_266: unknown;
    }) {
        this.field_266 = arg0.field_266 as {
            gl: WebGLRenderingContext;
            setBlendState: (arg0: boolean) => void;
            method_701: () => void;
            method_702: () => void;
            method_1298: () => void;
            method_1296: (arg0: number) => void;
            method_1300: () => void;
            field_1068: unknown;
            method_986: () => void;
            method_987: (arg0: number) => void;
            method_1293: (arg0: number) => void;
            method_1294: () => void;
        };
        this.field_1356 = false;
        this.textureAtlasesInfo = undefined;
        this.field_1357 = new IndexedList();
        this.field_1358 = 0;
        ParticleManager.method_853(this);
        this.method_1347();
    }

    // 780 obf: bootstrap.beq._smt
    method_1347(): undefined {
        if (field_5038 !== null) {
            return;
        }
        field_5037 = this.field_266.gl.createBuffer() as number;
        field_5038 = new ArrayBuffer(field_5034 * 4 * field_5036);
        field_5039 = new Float32Array(field_5038);
        field_5040 = new Uint8Array(field_5038);
        field_5041 = this.field_266.gl.createBuffer() as number;
        let var1: ArrayBuffer | undefined = new ArrayBuffer(field_5034 * 6 * 2);
        let var2: Uint16Array<ArrayBuffer> | undefined = new Uint16Array(var1);
        for (let var3 = 0; var3 < field_5034; var3++) {
            var2[var3 * 6 + 0] = var3 * 4 + 0;
            var2[var3 * 6 + 1] = var3 * 4 + 1;
            var2[var3 * 6 + 2] = var3 * 4 + 2;
            var2[var3 * 6 + 3] = var3 * 4 + 0;
            var2[var3 * 6 + 4] = var3 * 4 + 2;
            var2[var3 * 6 + 5] = var3 * 4 + 3;
            this.field_266.gl.bindBuffer(this.field_266.gl.ELEMENT_ARRAY_BUFFER, field_5041);
            this.field_266.gl.bufferData(this.field_266.gl.ELEMENT_ARRAY_BUFFER, var1, this.field_266.gl.STATIC_DRAW);
        }
        var1 = undefined;
        var2 = undefined;
    }

    // 780 obf: bootstrap.beq._inr
    method_832(): number {
        return this.field_1357.getSize();
    }

    // 780 obf: bootstrap.beq._lvk
    method_858(): number {
        return this.field_1358;
    }

    // 780 obf: bootstrap.beq._iq
    method_607(): void;
    method_607(this: ParticleSystem): void {
        ParticleManager.method_854(this);
        if (this.textureAtlasesInfo !== undefined) {
            this.textureAtlasesInfo.method_607();
        }
        for (let var1 = this.field_1357.method_382(); var1 !== undefined; var1 = this.field_1357.method_383()) {
            (var1 as typeof var1 & { method_607: () => void }).method_607();
        }
    }

    // 780 obf: bootstrap.beq._rn
    method_567(): void {
        this.field_1358 = 0;
        for (let var1 = this.field_1357.method_382(); var1 !== undefined; var1 = this.field_1357.method_383()) {
            const var2 = (var1 as typeof var1 & { method_567: () => unknown }).method_567();
            if (var2) {
                this.field_1357.remove();
                (var1 as typeof var1 & { method_607: () => void }).method_607();
            } else {
                this.field_1358 += (var1 as typeof var1 & { getParticlesValue: () => { getSize: () => number } })
                    .getParticlesValue()
                    .getSize();
            }
        }
    }

    // 780 obf: bootstrap.beq._ih
    method_707(arg0: DrawableQueueManager, arg1: unknown): undefined {
        if (!this.method_1348(arg1)) {
            return;
        }
        const var1 = EffectManager.method_889();
        const var2 = var1!.method_178(EffectId.field_312);
        let var3: unknown = undefined;
        if (var2) {
            var3 = this.method_1350();
        } else {
            var3 = this.method_1351();
        }
        if (var3 === undefined) {
            return;
        }
        if (arg0.isDrawGathering(arg0.field_1152)) {
            (
                this.method_1083 as ((arg0_2: typeof arg0, arg1_2: number, arg2: typeof arg1, arg3: typeof var3) => void) &
                    typeof this.method_1083
            )(arg0, arg0.field_1152, arg1, var3);
        }
        if (arg0.field_1152 !== RenderPassType.field_312 && arg0.isDrawGathering(RenderPassType.field_312)) {
            var3 = this.method_1350();
            if (var3 !== undefined) {
                (
                    this.method_1083 as ((arg0_2: typeof arg0, arg1_2: number, arg2: typeof arg1, arg3: typeof var3) => void) &
                        typeof this.method_1083
                )(arg0, RenderPassType.field_312, arg1, var3);
            }
        }
    }

    // 780 obf: bootstrap.beq._brg
    method_1083(
        arg0: DrawableQueueManager,
        arg1: number,
        arg2: unknown,
        arg3:
            | {
                  // 780 obf: bootstrap._bfj
                  getID: () => unknown;
              }
            | undefined
    ): void;
    method_1083(
        this: ParticleSystem,
        arg0: DrawableQueueManager,
        arg1: number,
        arg2: unknown,
        arg3:
            | {
                  // 780 obf: bootstrap._bfj
                  getID: () => unknown;
              }
            | undefined
    ): void {
        const var1 = DrawCommandPool.allocate(DrawCommandType.field_826, method_4378);
        const var2 = EffectManager.method_889();
        const var3 = var2!.method_703(EffectId.field_384);
        const var4 = var3.method_648();
        (var1 as { shaderTypeID: unknown }).shaderTypeID = arg3!.getID();
        (var1 as { drawEyeDepth: number }).drawEyeDepth = arg0.drawEyeDepth;
        (var1 as { field_910: unknown }).field_910 = arg0.method_984();
        (var1 as { field_1353: ParticleSystem }).field_1353 = this;
        (
            var1 as {
                field_266: {
                    gl: WebGLRenderingContext;
                    setBlendState: (arg0: boolean) => void;
                    method_701: () => void;
                    method_702: () => void;
                    method_1298: () => void;
                    method_1296: (arg0: number) => void;
                    method_1300: () => void;
                    field_1068: unknown;
                    method_986: () => void;
                    method_987: (arg0: number) => void;
                    method_1293: (arg0: number) => void;
                    method_1294: () => void;
                };
            }
        ).field_266 = this.field_266;
        (var1 as { field_1105: unknown }).field_1105 = var3;
        (var1 as { field_1354: unknown }).field_1354 = var4;
        (var1 as { field_280: unknown }).field_280 = arg2;
        (
            var1 as {
                field_1355:
                    | {
                          // 780 obf: bootstrap._bfj
                          getID: () => unknown;
                      }
                    | undefined;
            }
        ).field_1355 = arg3;
        arg0.method_1086(arg1, var1);
    }

    // 780 obf: bootstrap.beq._il
    method_1348(arg0?: unknown): boolean {
        if (this.field_1356) {
            this.method_1354();
            this.field_1356 = false;
        }
        return true;
    }

    // 780 obf: bootstrap.beq._smy
    method_1349(arg0: number[]): boolean {
        field_5032 = Number.MAX_VALUE;
        field_5033 = -Number.MAX_VALUE;
        this.method_1355(arg0);
        if (field_5032 === Number.MAX_VALUE) {
            return false;
        }
        this.method_1356();
        return true;
    }

    // 780 obf: bootstrap.beq._smz
    method_1350(): GLProgram | undefined {
        const var1 = this.field_266.gl;
        const var2 = EffectManager.method_889();
        field_5042.method_179();
        field_5042.enable(EffectType.field_312);
        if (this.textureAtlasesInfo !== undefined) {
            field_5042.enable(EffectType.field_288);
            if (this.textureAtlasesInfo.method_975()) {
                field_5042.enable(EffectType.field_289);
            }
        }
        const var3 = ShaderManager.method_555(ShaderType.field_772.id, field_5042);
        const var4 = var3.method_137();
        if (field_5042.isEnabled(EffectType.field_289) && var4.method_164(EffectType.field_289)) {
            return undefined;
        }
        return var3;
    }

    // 780 obf: bootstrap.beq._sna
    method_1351(): GLProgram | undefined {
        const var1 = this.field_266.gl;
        const var2 = EffectManager.method_889();
        field_5042.method_179();
        if (this.textureAtlasesInfo !== undefined) {
            field_5042.enable(EffectType.field_288);
            if (this.textureAtlasesInfo.method_975()) {
                field_5042.enable(EffectType.field_289);
            }
        }
        if (var2!.method_735(EffectId.field_386)) {
            field_5042.enable(EffectType.field_295);
        }
        const var3 = ShaderManager.method_555(ShaderType.field_772.id, field_5042);
        const var4 = var3.method_137();
        if (field_5042.isEnabled(EffectType.field_289) && var4.method_164(EffectType.field_289)) {
            return undefined;
        }
        return var3;
    }

    // 780 obf: bootstrap.beq._ij
    mainDraw(arg0: ViewTransforms): undefined {
        if (!this.method_1348(arg0)) {
            return;
        }
        const var1 = EffectManager.method_889();
        const var2 = var1!.method_178(EffectId.field_312);
        let var3: unknown = undefined;
        if (var2) {
            var3 = this.method_1350();
        } else {
            var3 = this.method_1351();
        }
        if (var3 === undefined) {
            return;
        }
        (this.method_989 as ((arg0_2: typeof arg0, arg1: typeof var3) => void) & typeof this.method_989)(arg0, var3);
    }

    // 780 obf: bootstrap.beq._snb
    method_1352(arg0?: unknown): void {
        this.field_266.setBlendState(true);
        this.field_266.method_701();
    }

    // 780 obf: bootstrap.beq._snc
    method_1353(arg0?: unknown): void {
        this.field_266.method_702();
    }

    // 780 obf: bootstrap.beq._brm
    method_989(
        arg0: {
            // 780 obf: bootstrap._izy
            field_1135: number[];

            // 780 obf: bootstrap._jae
            method_988: (arg0: { method_137: () => { isEnabled: (arg0: unknown) => unknown } } | undefined) => void;
        },
        arg1:
            | {
                  // 780 obf: bootstrap._tdt
                  method_137: () => { isEnabled: (arg0: number) => unknown };
              }
            | undefined
    ): undefined {
        if (!this.method_1349(arg0.field_1135)) {
            return;
        }
        this.method_1352();
        (ShaderManager.method_564 as ((arg0: typeof arg1, arg1_2: boolean) => void) & typeof ShaderManager.method_564)(arg1, true);
        const var1 = arg1!.method_137();
        if (var1.isEnabled(EffectType.field_288)) {
            (
                TextureAtlasManager.method_968 as ((
                    arg0: { method_607: () => void; method_975: () => unknown; method_969: () => unknown; method_970: () => unknown },
                    arg1_2: typeof arg1
                ) => void) &
                    typeof TextureAtlasManager.method_968
            )(this.textureAtlasesInfo!, arg1);
        }
        if (var1.isEnabled(EffectType.field_295)) {
            const var2 = EffectManager.method_889();
            var2!.method_736(EffectId.field_386, arg1);
        }
        arg0.method_988(arg1 as { method_137: () => { isEnabled: (arg0: unknown) => unknown } } | undefined);
        let var3 = 0;
        let var4 = 0;
        for (let var5 = field_5031 - 1; var5 >= 0; var5--) {
            const var6 = field_5030[var5 * (field_5029 + 1)];
            for (let var7 = 0; var7 < var6; var7++) {
                const var8 = ParticleManager.method_855(field_5030[var5 * (field_5029 + 1) + 1 + var7]);
                const var9 = var8.position;
                const var10 = var8.size;
                const var11 = var8.materialRgba;
                const var12 = var8.field_1007;
                const var13 = var8.field_1011;
                const var14 = var10 * field_5043;
                for (let var15 = 0; var15 < 4; var15++) {
                    let var16 = (var3 * 4 + var15) * field_5036;
                    let var17 = var16 / 4;
                    field_5039![var17++] = var9[0];
                    field_5039![var17++] = var9[1];
                    field_5039![var17++] = var9[2];
                    field_5039![var17++] = var14;
                    field_5039![var17++] = var14;
                    field_5039![var17++] = (var12 as typeof var12 & { method_1334: () => number }).method_1334();
                    field_5039![var17++] = (var12 as typeof var12 & { method_1335: () => number }).method_1335();
                    var16 += 28;
                    field_5040![var16++] = (var11 >> 24) & 255;
                    field_5040![var16++] = (var11 >> 16) & 255;
                    field_5040![var16++] = (var11 >> 8) & 255;
                    field_5040![var16++] = var11 & 255;
                    field_5040![var16++] = (var12 as typeof var12 & { method_1336: () => unknown }).method_1336() ? 1 : 0;
                    let var18 = (var13 * 256) / field_5035;
                    if (var15 === 0) {
                        var18 = (var18 + 160) % 256;
                    } else if (var15 === 1) {
                        var18 = (var18 + 224) % 256;
                    } else if (var15 === 2) {
                        var18 = (var18 + 32) % 256;
                    } else if (var15 === 3) {
                        var18 = (var18 + 96) % 256;
                    }

                    field_5040![var16++] = var18;
                    if (var15 === 0 || var15 === 3) {
                        field_5040![var16++] = 0;
                    } else {
                        field_5040![var16++] = 1;
                    }
                    if (var15 === 0 || var15 === 1) {
                        field_5040![var16++] = 0;
                    } else {
                        field_5040![var16++] = 1;
                    }
                }
                var3++;
                if (var3 === field_5034) {
                    (
                        this.method_1357 as ((arg0_2: GLProgram | undefined, arg1: number, arg2: typeof arg0) => void) &
                            typeof this.method_1357
                    )(arg1 as GLProgram | undefined, var3, arg0);
                    var4 += var3;
                    var3 = 0;
                }
            }
        }
        if (var3 > 0) {
            (this.method_1357 as ((arg0_2: GLProgram | undefined, arg1: number, arg2: typeof arg0) => void) & typeof this.method_1357)(
                arg1 as GLProgram | undefined,
                var3,
                arg0
            );
            var4 += var3;
            var3 = 0;
        }
        this.method_1353();
        this.field_266.method_1298();
        this.field_266.method_1296(this.field_1358 - var4);
    }

    // 780 obf: bootstrap.beq._snd
    method_1354(): void {
        field_5027 = 0;
        for (
            let var1 = this.field_1357.method_382() as {
                // 780 obf: bootstrap._lly
                method_838: () => { method_199: () => number };

                // 780 obf: bootstrap._wja
                method_1337: (arg0: unknown, arg1: unknown, arg2: unknown) => void;
            };
            var1 !== undefined;
            var1 = this.field_1357.method_383() as {
                // 780 obf: bootstrap._lly
                method_838: () => { method_199: () => number };

                // 780 obf: bootstrap._wja
                method_1337: (arg0: unknown, arg1: unknown, arg2: unknown) => void;
            }
        ) {
            const var2 = var1.method_838().method_199();
            let var3: class_103 | undefined = undefined;
            if (var2 !== -1) {
                var3 = MaterialManager.method_801(var2);
            }
            if (var3 !== undefined) {
                (field_5026[field_5027++] as class_103 | undefined) = var3;
            }
        }
        field_5026.length = field_5027;
        if (this.textureAtlasesInfo !== undefined) {
            this.textureAtlasesInfo.method_607();
        }
        this.textureAtlasesInfo = TextureAtlasManager.method_965(field_5026) as
            { method_607: () => void; method_975: () => unknown; method_969: () => unknown; method_970: () => unknown } | undefined;
        for (
            let var4 = this.field_1357.method_382() as {
                // 780 obf: bootstrap._lly
                method_838: () => { method_199: () => number };

                // 780 obf: bootstrap._wja
                method_1337: (arg0: unknown, arg1: unknown, arg2: unknown) => void;
            };
            var4 !== undefined;
            var4 = this.field_1357.method_383() as {
                // 780 obf: bootstrap._lly
                method_838: () => { method_199: () => number };

                // 780 obf: bootstrap._wja
                method_1337: (arg0: unknown, arg1: unknown, arg2: unknown) => void;
            }
        ) {
            const var5 = var4.method_838().method_199();
            let var6: class_103 | undefined = undefined;
            if (var5 !== -1) {
                var6 = MaterialManager.method_801(var5);
            }
            if (var6 !== undefined) {
                const var7 = var6.method_71();
                let var8 = this.textureAtlasesInfo!.method_969();
                if (var6.method_822() && TextureManager.method_608()) {
                    var8 = this.textureAtlasesInfo!.method_970();
                }
                var4.method_1337(
                    (var8 as { method_754: (arg0: unknown) => unknown }).method_754(var7),
                    (var8 as { method_755: (arg0: unknown) => unknown }).method_755(var7),
                    (var8 as { method_614: () => unknown }).method_614()
                );
            } else {
                var4.method_1337(0, 0, true);
            }
        }
    }

    // 780 obf: bootstrap.beq._snf
    method_1355(arg0: number[]): void {
        for (let var1 = this.field_1357.method_382(); var1 !== undefined; var1 = this.field_1357.method_383()) {
            const var2 = (var1 as typeof var1 & { getParticlesValue: () => unknown }).getParticlesValue();
            for (
                let var3 = (var2 as { method_382: () => unknown }).method_382();
                var3 !== undefined;
                var3 = (var2 as { method_383: () => unknown }).method_383()
            ) {
                const var4 = (var3 as typeof var3 & { method_842: () => unknown }).method_842();
                (var3 as typeof var3 & { field_1016: number }).field_1016 = -(
                    arg0[2] * (var4 as number[])[0] +
                    arg0[6] * (var4 as number[])[1] +
                    arg0[10] * (var4 as number[])[2] +
                    arg0[14]
                );
                if ((var3 as typeof var3 & { field_1016: number }).field_1016 !== Infinity && (var3 as typeof var3 & { field_1016: number }).field_1016 > 0) {
                    if ((var3 as typeof var3 & { field_1016: number }).field_1016 < field_5032) {
                        field_5032 = (var3 as typeof var3 & { field_1016: number }).field_1016;
                    }
                    if ((var3 as typeof var3 & { field_1016: number }).field_1016 > field_5033) {
                        field_5033 = (var3 as typeof var3 & { field_1016: number }).field_1016;
                    }
                }
            }
        }
    }

    // 780 obf: bootstrap.beq._snh
    method_1356(): void {
        const var1 = Math.max(1, Math.ceil((field_5033 - field_5032) / (field_5028 - 1)));
        for (let var2 = 0; var2 < field_5031; var2++) {
            field_5030[var2 * (field_5029 + 1)] = 0;
        }
        for (let var3 = this.field_1357.method_382(); var3 !== undefined; var3 = this.field_1357.method_383()) {
            this.field_266.method_1300();
            const var4 = (var3 as typeof var3 & { getParticlesValue: () => unknown }).getParticlesValue();
            for (
                let var5 = (var4 as { method_382: () => unknown }).method_382();
                var5 !== undefined;
                var5 = (var4 as { method_383: () => unknown }).method_383()
            ) {
                if ((var5 as typeof var5 & { field_1016: number }).field_1016 !== Infinity && (var5 as typeof var5 & { field_1016: number }).field_1016 > 0) {
                    const var6 = Math.floor(((var5 as typeof var5 & { field_1016: number }).field_1016 - field_5032) / var1);
                    const var7 = field_5030[var6 * (field_5029 + 1)];
                    if (var7 < field_5029) {
                        field_5030[var6 * (field_5029 + 1)]++;
                        field_5030[var6 * (field_5029 + 1) + 1 + var7] = (var5 as typeof var5 & { getID: () => number }).getID();
                    }
                }
            }
        }
        field_5031 = Math.ceil((field_5033 - field_5032) / var1);
    }

    // 780 obf: bootstrap.beq._snj
    method_1357(arg0: GLProgram | undefined, arg1: number, arg2?: ViewTransforms): void {
        const var1 = this.field_266.gl;
        const var2 = arg0!.method_137();
        var1.bindBuffer(var1.ARRAY_BUFFER, field_5037);
        var1.bufferData(this.field_266.gl.ARRAY_BUFFER, field_5038, this.field_266.gl.DYNAMIC_DRAW);
        var1.vertexAttribPointer(arg0!.method_151(ShaderElement.field_182.id), 3, var1.FLOAT, false, field_5036, 0);
        var1.vertexAttribPointer(arg0!.method_151(ShaderElement.field_184.id), 4, var1.UNSIGNED_BYTE, true, field_5036, 28);
        if (var2.isEnabled(EffectType.field_288)) {
            var1.vertexAttribPointer(arg0!.method_151(ShaderElement.field_189.id), 4, var1.FLOAT, false, field_5036, 12);
            var1.vertexAttribPointer(arg0!.method_151(ShaderElement.field_198.id), 4, var1.UNSIGNED_BYTE, false, field_5036, 32);
        }
        var1.bindBuffer(var1.ELEMENT_ARRAY_BUFFER, field_5041);
        var1.drawElements(this.field_266.field_1068 as number, arg1 * 6, var1.UNSIGNED_SHORT, 0);
        this.field_266.method_986();
        this.field_266.method_987(arg1 * 2);
        this.field_266.method_1293(arg1);
        this.field_266.method_1294();
    }

    // 780 obf: bootstrap.beq._snl
    method_1087(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown): undefined {
        if (!ParticleManager.method_851()) {
            return;
        }
        let var1:
            | {
                  // 780 obf: bootstrap._uyk
                  method_1346: (arg0: unknown, arg1: unknown, arg2: unknown) => void;
              }
            | undefined = undefined;
        for (let var2 = this.field_1357.method_382(); var2 !== undefined; var2 = this.field_1357.method_383()) {
            if ((var2 as typeof var2 & { method_1333: () => unknown }).method_1333() === arg0) {
                var1 = var2 as
                    | {
                          // 780 obf: bootstrap._uyk
                          method_1346: (arg0: unknown, arg1: unknown, arg2: unknown) => void;
                      }
                    | undefined;
                break;
            }
        }
        if (var1 === undefined) {
            var1 = ParticleEmitter({ field_1332: arg0 }) as
                | {
                      // 780 obf: bootstrap._uyk
                      method_1346: (arg0: unknown, arg1: unknown, arg2: unknown) => void;
                  }
                | undefined;
            this.field_1357.method_473(var1);
            this.field_1356 = true;
        }
        var1!.method_1346(arg1, arg2, arg3);
    }

    // 780 obf: bootstrap.beq._sno
    method_1358(arg0?: unknown, arg1?: unknown): void {}
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
// 780 obf: bootstrap.beq.d
class ParticleSystemDInstanceImpl {
    // 780 obf: bootstrap.beq.d._jiy
    field_1353: { method_989: (arg0: undefined, arg1: undefined) => void } | undefined;
    // 780 obf: bootstrap.beq.d._bk
    field_266: { method_571: () => void } | undefined;
    // 780 obf: bootstrap.beq.d._bqf
    field_1105: { method_650: (arg0: undefined) => void } | undefined;
    // 780 obf: bootstrap.beq.d._smv
    field_1354: undefined;
    // 780 obf: bootstrap.beq.d._bqh
    field_280: undefined;
    // 780 obf: bootstrap.beq.d._smw
    field_1355: undefined;
    // 780 obf: bootstrap.gi._bqb
    shaderTypeID: unknown;
    // 780 obf: bootstrap.gi._duw
    field_793: unknown;
    // 780 obf: bootstrap.gi._brh
    drawEyeDepth!: number;
    // 780 obf: bootstrap.gi._fwm
    field_909!: boolean;
    // 780 obf: bootstrap.gi._ofu
    field_910!: number;
    // 780 obf: bootstrap.gi._fwn
    field_911!: boolean;

    // 780 obf: bootstrap.beq.d.<init>
    constructor() {
        (BrowserRuntime.method_16 as (arg0: ParticleSystemDInstance, arg1: typeof DrawCommand) => void)(this, DrawCommand);
        this.field_1353 = undefined;
        this.field_266 = undefined;
        this.field_1105 = undefined;
        this.field_1354 = undefined;
        this.field_280 = undefined;
        this.field_1355 = undefined;
    }

    // 780 obf: bootstrap.beq.d._bce
    execute(): void {
        this.field_1105!.method_650(this.field_1354);
        this.field_1353!.method_989(this.field_280, this.field_1355);
        this.field_266!.method_571();
    }
    static {
        Object.setPrototypeOf(this.prototype, DrawCommand.prototype);
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_10', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}

// 780 obf: bootstrap.beq.e
const method_4378 = () => {
    return new ParticleSystemDInstanceImpl();
};
