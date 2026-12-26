import { BrowserRuntime } from '../../../core/platform/BrowserRuntime';
import type { GLProgram } from '../../../hal/render/shaders/GLProgram';

import type { class_149 } from '../../../unidentified/class_149';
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

// 822 obf: bootstrap.ri.b
type ParticleSystemBInstance = ParticleSystemBInstanceImpl;

// Candidate method: _jd = gatherDrawCommands
// Candidate method: _jk = destroy
// Candidate method: _rt = mainLogic

// 822 obf: bootstrap.ri.j
const field_5010 = new Array<undefined>(100);
// 822 obf: bootstrap.ri.u
let field_5011 = 0;
// 822 obf: bootstrap.ri.h
const field_5012 = 8192;
// 822 obf: bootstrap.ri.i
const field_5013 = 256;
// 822 obf: bootstrap.ri.q
const field_5014 = new Uint16Array(field_5012 * (field_5013 + 1));
// 822 obf: bootstrap.ri.o
let field_5015 = 0;
// 822 obf: bootstrap.ri.y
let field_5016 = Number.MAX_VALUE;
let field_5017 = -Number.MAX_VALUE;
// 822 obf: bootstrap.ri.r
const field_5018 = Math.max(ParticleManager.field_977 / 16, 256);
// 822 obf: bootstrap.ri.a
const field_5019 = 2 * Math.PI;
// 822 obf: bootstrap.ri.m
let field_5020 = 0;
field_5020 += 12;
field_5020 += 4;
field_5020 += 16;
field_5020 += 2;
field_5020 += 2;
// 822 obf: bootstrap.ri.k
let field_5021 = -1;
// 822 obf: bootstrap.ri.n
let field_5022: ArrayBuffer | null = null;
// 822 obf: bootstrap.ri.t
let field_5023: Float32Array | null = null;
// 822 obf: bootstrap.ri.x
let field_5024: Uint8Array | null = null;
// 822 obf: bootstrap.ri.g
let field_5025 = -1;
// 822 obf: bootstrap.ri.e
const field_5026 = new EffectList();
// 822 obf: bootstrap.ri.s
const field_5027 = Math.sqrt(2);
// 822 obf: bootstrap.ri
export class ParticleSystem {
    // 822 obf: bootstrap.ri._bi
    field_236: {
        gl: WebGLRenderingContext;
        setBlendState: (arg0: boolean) => void;
        method_327: () => void;
        method_328: () => void;
        method_1190: () => void;
        method_1191: (arg0: number) => void;
        method_1192: () => void;
        field_696: unknown;
        method_596: () => void;
        method_597: (arg0: number) => void;
        method_1193: (arg0: number) => void;
        method_1194: () => void;
    };
    // 822 obf: bootstrap.ri._tki
    private field_1182: boolean;
    // 822 obf: bootstrap.ri._bnr
    textureAtlasesInfo:
        { method_150: () => void; method_577: () => unknown; method_207: () => unknown; method_208: () => unknown } | undefined;
    // 822 obf: bootstrap.ri._tkk
    private readonly field_1183: IndexedList<ParticleEmitter>;
    // 822 obf: bootstrap.ri._tkm
    private field_1184: number;

    // 822 obf: bootstrap.ri.<init>
    constructor(arg0: {
        // 822 obf: bootstrap._bi
        field_236: unknown;
    }) {
        this.field_236 = arg0.field_236 as {
            gl: WebGLRenderingContext;
            setBlendState: (arg0: boolean) => void;
            method_327: () => void;
            method_328: () => void;
            method_1190: () => void;
            method_1191: (arg0: number) => void;
            method_1192: () => void;
            field_696: unknown;
            method_596: () => void;
            method_597: (arg0: number) => void;
            method_1193: (arg0: number) => void;
            method_1194: () => void;
        };
        this.field_1182 = false;
        this.textureAtlasesInfo = undefined;
        this.field_1183 = new IndexedList<ParticleEmitter>();
        this.field_1184 = 0;
        ParticleManager.method_920(this);
        this.method_1177();
    }

    // 822 obf: bootstrap.ri._tko
    method_1177(): undefined {
        if (field_5022 !== null) {
            return;
        }
        field_5021 = this.field_236.gl.createBuffer() as number;
        field_5022 = new ArrayBuffer(field_5018 * 4 * field_5020);
        field_5023 = new Float32Array(field_5022);
        field_5024 = new Uint8Array(field_5022);
        field_5025 = this.field_236.gl.createBuffer() as number;
        let var1: ArrayBuffer | undefined = new ArrayBuffer(field_5018 * 6 * 2);
        let var2: Uint16Array<ArrayBuffer> | undefined = new Uint16Array(var1);
        for (let var3 = 0; var3 < field_5018; var3++) {
            var2[var3 * 6 + 0] = var3 * 4 + 0;
            var2[var3 * 6 + 1] = var3 * 4 + 1;
            var2[var3 * 6 + 2] = var3 * 4 + 2;
            var2[var3 * 6 + 3] = var3 * 4 + 0;
            var2[var3 * 6 + 4] = var3 * 4 + 2;
            var2[var3 * 6 + 5] = var3 * 4 + 3;
            this.field_236.gl.bindBuffer(this.field_236.gl.ELEMENT_ARRAY_BUFFER, field_5025);
            this.field_236.gl.bufferData(this.field_236.gl.ELEMENT_ARRAY_BUFFER, var1, this.field_236.gl.STATIC_DRAW);
        }
        var1 = undefined;
        var2 = undefined;
    }

    // 822 obf: bootstrap.ri._iui
    method_675(): number {
        return this.field_1183.getSize();
    }

    // 822 obf: bootstrap.ri._mfk
    method_925(): number {
        return this.field_1184;
    }

    // 822 obf: bootstrap.ri._jk
    method_150(): void;
    method_150(this: ParticleSystem): void {
        ParticleManager.method_921(this);
        if (this.textureAtlasesInfo !== undefined) {
            this.textureAtlasesInfo.method_150();
        }
        for (let var1 = this.field_1183.method_474(); var1 !== undefined; var1 = this.field_1183.method_475()) {
            var1.method_150();
        }
    }

    // 822 obf: bootstrap.ri._rt
    method_196(): void {
        this.field_1184 = 0;
        for (
            let var1 = this.field_1183.method_474() as {
                // 822 obf: bootstrap._tkq
                field_1168: boolean;

                // 822 obf: bootstrap._lvw
                method_343: () => { method_665: () => number };

                // 822 obf: bootstrap._rt
                method_196: (arg0: boolean) => unknown;

                // 822 obf: bootstrap._jk
                method_150: () => void;

                // 822 obf: bootstrap._buu
                getParticlesValue: () => { getSize: () => number };
            };
            var1 !== undefined;
            var1 = this.field_1183.method_475() as {
                // 822 obf: bootstrap._tkq
                field_1168: boolean;

                // 822 obf: bootstrap._lvw
                method_343: () => { method_665: () => number };

                // 822 obf: bootstrap._rt
                method_196: (arg0: boolean) => unknown;

                // 822 obf: bootstrap._jk
                method_150: () => void;

                // 822 obf: bootstrap._buu
                getParticlesValue: () => { getSize: () => number };
            }
        ) {
            if (var1.field_1168) {
                for (let var2 = 0; var2 < var1.method_343().method_665(); var2++) {
                    var1.method_196(true);
                }
                var1.field_1168 = false;
            }
        }
        for (let var3 = this.field_1183.method_474(); var3 !== undefined; var3 = this.field_1183.method_475()) {
            const var4 = var3.method_196(false);
            if (var4) {
                this.field_1183.remove();
                var3.method_150();
            } else {
                this.field_1184 += var3.getParticlesValue().getSize();
            }
        }
    }

    // 822 obf: bootstrap.ri._jd
    method_334(arg0: DrawableQueueManager, arg1: unknown): undefined {
        if (!this.method_1178(arg1)) {
            return;
        }
        const var1 = EffectManager.getEffectState();
        const var2 = var1!.method_285(EffectId.field_148);
        let var3: unknown = undefined;
        if (var2) {
            var3 = this.method_1180();
        } else {
            var3 = this.method_1181();
        }
        if (var3 === undefined) {
            return;
        }
        if (arg0.isDrawGathering(arg0.drawRenderPassType)) {
            (
                this.method_965 as ((arg0_2: typeof arg0, arg1_2: number, arg2: typeof arg1, arg3: typeof var3) => void) &
                    typeof this.method_965
            )(arg0, arg0.drawRenderPassType, arg1, var3);
        }
        if (arg0.drawRenderPassType !== RenderPassType.field_148 && arg0.isDrawGathering(RenderPassType.field_148)) {
            var3 = this.method_1180();
            if (var3 !== undefined) {
                (
                    this.method_965 as ((arg0_2: typeof arg0, arg1_2: number, arg2: typeof arg1, arg3: typeof var3) => void) &
                        typeof this.method_965
                )(arg0, RenderPassType.field_148, arg1, var3);
            }
        }
    }

    // 822 obf: bootstrap.ri._brj
    method_965(
        arg0: DrawableQueueManager,
        arg1: number,
        arg2: unknown,
        arg3:
            | {
                  // 822 obf: bootstrap._bfm
                  getID: () => unknown;
              }
            | undefined
    ): void;
    method_965(
        this: ParticleSystem,
        arg0: DrawableQueueManager,
        arg1: number,
        arg2: unknown,
        arg3:
            | {
                  // 822 obf: bootstrap._bfm
                  getID: () => unknown;
              }
            | undefined
    ): void {
        const var1 = DrawCommandPool.allocate(DrawCommandType.field_441, method_4478);
        const var2 = EffectManager.getEffectState();
        const var3 = var2!.method_212(EffectId.field_383);
        const var4 = var3.method_520();
        (var1 as { shaderTypeID: unknown }).shaderTypeID = arg3!.getID();
        (var1 as { drawEyeDepth: number }).drawEyeDepth = arg0.drawEyeDepth;
        (var1 as { field_483: unknown }).field_483 = arg0.method_738();
        (var1 as { field_1179: ParticleSystem }).field_1179 = this;
        (
            var1 as {
                field_236: {
                    gl: WebGLRenderingContext;
                    setBlendState: (arg0: boolean) => void;
                    method_327: () => void;
                    method_328: () => void;
                    method_1190: () => void;
                    method_1191: (arg0: number) => void;
                    method_1192: () => void;
                    field_696: unknown;
                    method_596: () => void;
                    method_597: (arg0: number) => void;
                    method_1193: (arg0: number) => void;
                    method_1194: () => void;
                };
            }
        ).field_236 = this.field_236;
        (var1 as { field_698: unknown }).field_698 = var3;
        (var1 as { field_1180: unknown }).field_1180 = var4;
        (var1 as { field_495: unknown }).field_495 = arg2;
        (
            var1 as {
                field_1181:
                    | {
                          // 822 obf: bootstrap._bfm
                          getID: () => unknown;
                      }
                    | undefined;
            }
        ).field_1181 = arg3;
        arg0.append2(arg1, var1);
    }

    // 822 obf: bootstrap.ri._jh
    method_1178(arg0?: unknown): boolean {
        if (this.field_1182) {
            this.method_1184();
            this.field_1182 = false;
        }
        return true;
    }

    // 822 obf: bootstrap.ri._tkt
    method_1179(arg0: number[]): boolean {
        field_5016 = Number.MAX_VALUE;
        field_5017 = -Number.MAX_VALUE;
        this.method_1185(arg0);
        if (field_5016 === Number.MAX_VALUE) {
            return false;
        }
        this.method_1186();
        return true;
    }

    // 822 obf: bootstrap.ri._tkv
    method_1180(): GLProgram | undefined {
        const var1 = this.field_236.gl;
        const var2 = EffectManager.getEffectState();
        field_5026.method_33();
        field_5026.enable(EffectType.field_148);
        if (this.textureAtlasesInfo !== undefined) {
            field_5026.enable(EffectType.field_124);
            if (this.textureAtlasesInfo.method_577()) {
                field_5026.enable(EffectType.field_125);
            }
        }
        const var3 = ShaderManager.getShader(ShaderType.field_456.id, field_5026);
        const var4 = var3.method_198();
        if (field_5026.isEnabled(EffectType.field_125) && var4.method_269(EffectType.field_125)) {
            return undefined;
        }
        return var3;
    }

    // 822 obf: bootstrap.ri._tkw
    method_1181(): GLProgram | undefined {
        const var1 = this.field_236.gl;
        const var2 = EffectManager.getEffectState();
        field_5026.method_33();
        if (this.textureAtlasesInfo !== undefined) {
            field_5026.enable(EffectType.field_124);
            if (this.textureAtlasesInfo.method_577()) {
                field_5026.enable(EffectType.field_125);
            }
        }
        if (var2!.method_538(EffectId.field_385)) {
            field_5026.enable(EffectType.field_131);
        }
        const var3 = ShaderManager.getShader(ShaderType.field_456.id, field_5026);
        const var4 = var3.method_198();
        if (field_5026.isEnabled(EffectType.field_125) && var4.method_269(EffectType.field_125)) {
            return undefined;
        }
        return var3;
    }

    // 822 obf: bootstrap.ri._jf
    mainDraw(arg0: ViewTransforms): undefined {
        if (!this.method_1178(arg0)) {
            return;
        }
        const var1 = EffectManager.getEffectState();
        const var2 = var1!.method_285(EffectId.field_148);
        let var3: unknown = undefined;
        if (var2) {
            var3 = this.method_1180();
        } else {
            var3 = this.method_1181();
        }
        if (var3 === undefined) {
            return;
        }
        (this.method_741 as ((arg0_2: typeof arg0, arg1: typeof var3) => void) & typeof this.method_741)(arg0, var3);
    }

    // 822 obf: bootstrap.ri._tkx
    method_1182(arg0?: unknown): void {
        this.field_236.setBlendState(true);
        this.field_236.method_327();
    }

    // 822 obf: bootstrap.ri._tkz
    method_1183(arg0?: unknown): void {
        this.field_236.method_328();
    }

    // 822 obf: bootstrap.ri._brr
    method_741(
        arg0: {
            // 822 obf: bootstrap._jgw
            viewMatrix: number[];

            // 822 obf: bootstrap._jhc
            method_618: (arg0: { method_198: () => { isEnabled: (arg0: unknown) => unknown } } | undefined) => void;
        },
        arg1:
            | {
                  // 822 obf: bootstrap._ueu
                  method_198: () => { isEnabled: (arg0: number) => unknown };
              }
            | undefined
    ): undefined {
        if (!this.method_1179(arg0.viewMatrix)) {
            return;
        }
        this.method_1182();
        (ShaderManager.method_324 as ((arg0: typeof arg1, arg1_2: boolean) => void) & typeof ShaderManager.method_324)(arg1, true);
        const var1 = arg1!.method_198();
        if (var1.isEnabled(EffectType.field_124)) {
            (
                TextureAtlasManager.method_206 as ((
                    arg0: { method_150: () => void; method_577: () => unknown; method_207: () => unknown; method_208: () => unknown },
                    arg1_2: typeof arg1
                ) => void) &
                    typeof TextureAtlasManager.method_206
            )(this.textureAtlasesInfo!, arg1);
        }
        if (var1.isEnabled(EffectType.field_131)) {
            const var2 = EffectManager.getEffectState();
            var2!.method_539(EffectId.field_385, arg1);
        }
        arg0.method_618(arg1 as { method_198: () => { isEnabled: (arg0: unknown) => unknown } } | undefined);
        let var3 = 0;
        let var4 = 0;
        for (let var5 = field_5015 - 1; var5 >= 0; var5--) {
            const var6 = field_5014[var5 * (field_5013 + 1)];
            for (let var7 = 0; var7 < var6; var7++) {
                const var8 = ParticleManager.method_922(field_5014[var5 * (field_5013 + 1) + 1 + var7]);
                const var9 = var8.position;
                const var10 = var8.size;
                const var11 = var8.materialRgba;
                const var12 = var8.field_516;
                const var13 = var8.field_520;
                const var14 = var10 * field_5027;
                for (let var15 = 0; var15 < 4; var15++) {
                    let var16 = (var3 * 4 + var15) * field_5020;
                    let var17 = var16 / 4;
                    field_5023![var17++] = var9[0];
                    field_5023![var17++] = var9[1];
                    field_5023![var17++] = var9[2];
                    field_5023![var17++] = var14;
                    field_5023![var17++] = var14;
                    field_5023![var17++] = (var12 as typeof var12 & { method_1163: () => number }).method_1163();
                    field_5023![var17++] = (var12 as typeof var12 & { method_1164: () => number }).method_1164();
                    var16 += 28;
                    field_5024![var16++] = (var11 >> 24) & 255;
                    field_5024![var16++] = (var11 >> 16) & 255;
                    field_5024![var16++] = (var11 >> 8) & 255;
                    field_5024![var16++] = var11 & 255;
                    field_5024![var16++] = (var12 as typeof var12 & { method_1165: () => unknown }).method_1165() ? 1 : 0;
                    let var18 = (var13 * 256) / field_5019;
                    if (var15 === 0) {
                        var18 = (var18 + 160) % 256;
                    } else if (var15 === 1) {
                        var18 = (var18 + 224) % 256;
                    } else if (var15 === 2) {
                        var18 = (var18 + 32) % 256;
                    } else if (var15 === 3) {
                        var18 = (var18 + 96) % 256;
                    }

                    field_5024![var16++] = var18;
                    if (var15 === 0 || var15 === 3) {
                        field_5024![var16++] = 0;
                    } else {
                        field_5024![var16++] = 1;
                    }
                    if (var15 === 0 || var15 === 1) {
                        field_5024![var16++] = 0;
                    } else {
                        field_5024![var16++] = 1;
                    }
                }
                var3++;
                if (var3 === field_5018) {
                    (
                        this.method_1187 as ((arg0_2: GLProgram | undefined, arg1: number, arg2: typeof arg0) => void) &
                            typeof this.method_1187
                    )(arg1 as GLProgram | undefined, var3, arg0);
                    var4 += var3;
                    var3 = 0;
                }
            }
        }
        if (var3 > 0) {
            (this.method_1187 as ((arg0_2: GLProgram | undefined, arg1: number, arg2: typeof arg0) => void) & typeof this.method_1187)(
                arg1 as GLProgram | undefined,
                var3,
                arg0
            );
            var4 += var3;
            var3 = 0;
        }
        this.method_1183();
        this.field_236.method_1190();
        this.field_236.method_1191(this.field_1184 - var4);
    }

    // 822 obf: bootstrap.ri._tla
    method_1184(): void {
        field_5011 = 0;
        for (
            let var1 = this.field_1183.method_474() as {
                // 822 obf: bootstrap._lvw
                method_343: () => { method_587: () => number };

                // 822 obf: bootstrap._xoq
                method_1166: (arg0: unknown, arg1: unknown, arg2: unknown) => void;
            };
            var1 !== undefined;
            var1 = this.field_1183.method_475() as {
                // 822 obf: bootstrap._lvw
                method_343: () => { method_587: () => number };

                // 822 obf: bootstrap._xoq
                method_1166: (arg0: unknown, arg1: unknown, arg2: unknown) => void;
            }
        ) {
            const var2 = var1.method_343().method_587();
            let var3: class_149 | undefined = undefined;
            if (var2 !== -1) {
                var3 = MaterialManager.method_195(var2);
            }
            if (var3 !== undefined) {
                (field_5010[field_5011++] as class_149 | undefined) = var3;
            }
        }
        field_5010.length = field_5011;
        if (this.textureAtlasesInfo !== undefined) {
            this.textureAtlasesInfo.method_150();
        }
        this.textureAtlasesInfo = TextureAtlasManager.method_202(field_5010) as
            { method_150: () => void; method_577: () => unknown; method_207: () => unknown; method_208: () => unknown } | undefined;
        for (
            let var4 = this.field_1183.method_474() as {
                // 822 obf: bootstrap._lvw
                method_343: () => { method_587: () => number };

                // 822 obf: bootstrap._xoq
                method_1166: (arg0: unknown, arg1: unknown, arg2: unknown) => void;
            };
            var4 !== undefined;
            var4 = this.field_1183.method_475() as {
                // 822 obf: bootstrap._lvw
                method_343: () => { method_587: () => number };

                // 822 obf: bootstrap._xoq
                method_1166: (arg0: unknown, arg1: unknown, arg2: unknown) => void;
            }
        ) {
            const var5 = var4.method_343().method_587();
            let var6: class_149 | undefined = undefined;
            if (var5 !== -1) {
                var6 = MaterialManager.method_195(var5);
            }
            if (var6 !== undefined) {
                const var7 = var6.method_48();
                let var8 = this.textureAtlasesInfo!.method_207();
                if (var6.method_106() && TextureManager.method_158()) {
                    var8 = this.textureAtlasesInfo!.method_208();
                }
                var4.method_1166(
                    (var8 as { method_184: (arg0: unknown) => unknown }).method_184(var7),
                    (var8 as { method_185: (arg0: unknown) => unknown }).method_185(var7),
                    (var8 as { method_166: () => unknown }).method_166()
                );
            } else {
                var4.method_1166(0, 0, true);
            }
        }
    }

    // 822 obf: bootstrap.ri._tlb
    method_1185(arg0: number[]): void {
        for (let var1 = this.field_1183.method_474(); var1 !== undefined; var1 = this.field_1183.method_475()) {
            const var2 = var1.getParticlesValue();
            for (
                let var3 = (var2 as { method_474: () => unknown }).method_474();
                var3 !== undefined;
                var3 = (var2 as { method_475: () => unknown }).method_475()
            ) {
                const var4 = (var3 as typeof var3 & { method_347: () => unknown }).method_347();
                (var3 as typeof var3 & { field_525: number }).field_525 = -(
                    arg0[2] * (var4 as number[])[0] +
                    arg0[6] * (var4 as number[])[1] +
                    arg0[10] * (var4 as number[])[2] +
                    arg0[14]
                );
                if ((var3 as typeof var3 & { field_525: number }).field_525 !== Infinity && (var3 as typeof var3 & { field_525: number }).field_525 > 0) {
                    if ((var3 as typeof var3 & { field_525: number }).field_525 < field_5016) {
                        field_5016 = (var3 as typeof var3 & { field_525: number }).field_525;
                    }
                    if ((var3 as typeof var3 & { field_525: number }).field_525 > field_5017) {
                        field_5017 = (var3 as typeof var3 & { field_525: number }).field_525;
                    }
                }
            }
        }
    }

    // 822 obf: bootstrap.ri._tlc
    method_1186(): void {
        const var1 = Math.max(1, Math.ceil((field_5017 - field_5016) / (field_5012 - 1)));
        for (let var2 = 0; var2 < field_5015; var2++) {
            field_5014[var2 * (field_5013 + 1)] = 0;
        }
        for (let var3 = this.field_1183.method_474(); var3 !== undefined; var3 = this.field_1183.method_475()) {
            this.field_236.method_1192();
            const var4 = var3.getParticlesValue();
            for (let var5 = var4.method_474(); var5 !== undefined; var5 = var4.method_475()) {
                if (var5.field_525 !== Infinity && var5.field_525 > 0) {
                    const var6 = Math.floor((var5.field_525 - field_5016) / var1);
                    const var7 = field_5014[var6 * (field_5013 + 1)];
                    if (var7 < field_5013) {
                        field_5014[var6 * (field_5013 + 1)]++;
                        field_5014[var6 * (field_5013 + 1) + 1 + var7] = var5.getID();
                    }
                }
            }
        }
        field_5015 = Math.ceil((field_5017 - field_5016) / var1);
    }

    // 822 obf: bootstrap.ri._tld
    method_1187(arg0: GLProgram | undefined, arg1: number, arg2?: ViewTransforms): void {
        const var1 = this.field_236.gl;
        const var2 = arg0!.method_198();
        var1.bindBuffer(var1.ARRAY_BUFFER, field_5021);
        var1.bufferData(this.field_236.gl.ARRAY_BUFFER, field_5022, this.field_236.gl.DYNAMIC_DRAW);
        var1.vertexAttribPointer(arg0!.method_312(ShaderElement.field_362.id), 3, var1.FLOAT, false, field_5020, 0);
        var1.vertexAttribPointer(arg0!.method_312(ShaderElement.field_364.id), 4, var1.UNSIGNED_BYTE, true, field_5020, 28);
        if (var2.isEnabled(EffectType.field_124)) {
            var1.vertexAttribPointer(arg0!.method_312(ShaderElement.field_369.id), 4, var1.FLOAT, false, field_5020, 12);
            var1.vertexAttribPointer(arg0!.method_312(ShaderElement.field_378.id), 4, var1.UNSIGNED_BYTE, false, field_5020, 32);
        }
        var1.bindBuffer(var1.ELEMENT_ARRAY_BUFFER, field_5025);
        var1.drawElements(this.field_236.field_696 as number, arg1 * 6, var1.UNSIGNED_SHORT, 0);
        this.field_236.method_596();
        this.field_236.method_597(arg1 * 2);
        this.field_236.method_1193(arg1);
        this.field_236.method_1194();
    }

    // 822 obf: bootstrap.ri._tle
    method_943(arg0: unknown, arg1: number[], arg2: number[], arg3: number[], arg4?: boolean): undefined {
        if (!ParticleManager.method_918()) {
            return;
        }
        let var1: ParticleEmitter | undefined = undefined;
        for (let var2 = this.field_1183.method_474(); var2 !== undefined; var2 = this.field_1183.method_475()) {
            if (var2.method_1162() === arg0) {
                var1 = var2;
                break;
            }
        }
        if (var1 === undefined) {
            var1 = ParticleEmitter({ field_1158: arg0 });
            this.field_1183.method_914(var1);
            this.field_1182 = true;
        }
        if (arg4 !== undefined && arg4 === true) {
            var1.method_1167();
        }
        var1.method_1176(arg1, arg2, arg3);
    }

    // 822 obf: bootstrap.ri._tlg
    method_1188(arg0?: unknown, arg1?: unknown): void {}

    // 822 obf: bootstrap.ri._tlh
    method_1189(): void {
        for (let var1 = this.field_1183.method_474(); var1 !== undefined; var1 = this.field_1183.method_475()) {
            var1.method_150();
            (this.field_1183.remove as ((arg0: typeof var1) => void) & typeof this.field_1183.remove)(var1);
        }
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
// 822 obf: bootstrap.ri.b
class ParticleSystemBInstanceImpl {
    // 822 obf: bootstrap.ri.b._jpp
    field_1179: { method_741: (arg0: undefined, arg1: undefined) => void } | undefined;
    // 822 obf: bootstrap.ri.b._bi
    field_236: { method_329: () => void } | undefined;
    // 822 obf: bootstrap.ri.b._bql
    field_698: { method_522: (arg0: undefined) => void } | undefined;
    // 822 obf: bootstrap.ri.b._tkr
    field_1180: undefined;
    // 822 obf: bootstrap.ri.b._bqo
    field_495: undefined;
    // 822 obf: bootstrap.ri.b._tks
    field_1181: undefined;
    // 822 obf: bootstrap.nf._bqi
    shaderTypeID: unknown;
    // 822 obf: bootstrap.nf._dxe
    field_480: unknown;
    // 822 obf: bootstrap.nf._brl
    drawEyeDepth!: number;
    // 822 obf: bootstrap.nf._gbt
    field_482!: boolean;
    // 822 obf: bootstrap.nf._osy
    field_483!: number;
    // 822 obf: bootstrap.nf._gbu
    field_484!: boolean;

    // 822 obf: bootstrap.ri.b.<init>
    constructor() {
        (BrowserRuntime.method_16 as (arg0: ParticleSystemBInstance, arg1: typeof DrawCommand) => void)(this, DrawCommand);
        this.field_1179 = undefined;
        this.field_236 = undefined;
        this.field_698 = undefined;
        this.field_1180 = undefined;
        this.field_495 = undefined;
        this.field_1181 = undefined;
    }

    // 822 obf: bootstrap.ri.b._bcg
    execute(): void {
        this.field_698!.method_522(this.field_1180);
        this.field_1179!.method_741(this.field_495, this.field_1181);
        this.field_236!.method_329();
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

// 822 obf: bootstrap.ri.c
const method_4478 = () => {
    return new ParticleSystemBInstanceImpl();
};
