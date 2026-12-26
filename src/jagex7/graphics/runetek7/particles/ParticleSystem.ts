import { BrowserRuntime } from '../../../core/platform/BrowserRuntime';
import type { GLProgram } from '../../../hal/render/shaders/GLProgram';

import type { class_114 } from '../../../unidentified/class_114';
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

// 783 obf: bootstrap.bds.b
type ParticleSystemBInstance = ParticleSystemBInstanceImpl;

// Candidate method: _il = gatherDrawCommands
// Candidate method: _it = destroy
// Candidate method: _rq = mainLogic

// 783 obf: bootstrap.bds.t
const field_5399 = new Array<undefined>(100);
// 783 obf: bootstrap.bds.v
let field_5400 = 0;
// 783 obf: bootstrap.bds.f
const field_5401 = 8192;
// 783 obf: bootstrap.bds.g
const field_5402 = 256;
// 783 obf: bootstrap.bds.n
const field_5403 = new Uint16Array(field_5401 * (field_5402 + 1));
// 783 obf: bootstrap.bds.k
let field_5404 = 0;
// 783 obf: bootstrap.bds.r
let field_5405 = Number.MAX_VALUE;
let field_5406 = -Number.MAX_VALUE;
// 783 obf: bootstrap.bds.q
const field_5407 = Math.max(ParticleManager.field_1392 / 16, 256);
// 783 obf: bootstrap.bds.a
const field_5408 = 2 * Math.PI;
// 783 obf: bootstrap.bds.h
let field_5409 = 0;
field_5409 += 12;
field_5409 += 4;
field_5409 += 16;
field_5409 += 2;
field_5409 += 2;
// 783 obf: bootstrap.bds.j
let field_5410 = -1;
// 783 obf: bootstrap.bds.m
let field_5411: ArrayBuffer | null = null;
// 783 obf: bootstrap.bds.u
let field_5412: Float32Array | null = null;
// 783 obf: bootstrap.bds.x
let field_5413: Uint8Array | null = null;
// 783 obf: bootstrap.bds.i
let field_5414 = -1;
// 783 obf: bootstrap.bds.e
const field_5415 = new EffectList();
// 783 obf: bootstrap.bds.s
const field_5416 = Math.sqrt(2);
// 783 obf: bootstrap.bds
export class ParticleSystem {
    // 783 obf: bootstrap.bds._bh
    field_159: {
        gl: WebGLRenderingContext;
        setBlendState: (arg0: boolean) => void;
        method_1004: () => void;
        method_1005: () => void;
        method_1573: () => void;
        method_1571: (arg0: number) => void;
        method_1575: () => void;
        field_1178: unknown;
        method_1096: () => void;
        method_1097: (arg0: number) => void;
        method_1568: (arg0: number) => void;
        method_1569: () => void;
    };
    // 783 obf: bootstrap.bds._snc
    private field_2336: boolean;
    // 783 obf: bootstrap.bds._bnm
    textureAtlasesInfo:
        { method_68: () => void; method_1069: () => unknown; method_1063: () => unknown; method_1064: () => unknown } | undefined;
    // 783 obf: bootstrap.bds._snd
    private readonly field_2337: IndexedList<ParticleEmitter>;
    // 783 obf: bootstrap.bds._sne
    private field_2338: number;

    // 783 obf: bootstrap.bds.<init>
    constructor(arg0: {
        // 783 obf: bootstrap._bh
        field_159: unknown;
    }) {
        this.field_159 = arg0.field_159 as {
            gl: WebGLRenderingContext;
            setBlendState: (arg0: boolean) => void;
            method_1004: () => void;
            method_1005: () => void;
            method_1573: () => void;
            method_1571: (arg0: number) => void;
            method_1575: () => void;
            field_1178: unknown;
            method_1096: () => void;
            method_1097: (arg0: number) => void;
            method_1568: (arg0: number) => void;
            method_1569: () => void;
        };
        this.field_2336 = false;
        this.textureAtlasesInfo = undefined;
        this.field_2337 = new IndexedList<ParticleEmitter>();
        this.field_2338 = 0;
        ParticleManager.method_1268(this);
        this.method_1989();
    }

    // 783 obf: bootstrap.bds._sng
    method_1989(): undefined {
        if (field_5411 !== null) {
            return;
        }
        field_5410 = this.field_159.gl.createBuffer() as number;
        field_5411 = new ArrayBuffer(field_5407 * 4 * field_5409);
        field_5412 = new Float32Array(field_5411);
        field_5413 = new Uint8Array(field_5411);
        field_5414 = this.field_159.gl.createBuffer() as number;
        let var1: ArrayBuffer | undefined = new ArrayBuffer(field_5407 * 6 * 2);
        let var2: Uint16Array<ArrayBuffer> | undefined = new Uint16Array(var1);
        for (let var3 = 0; var3 < field_5407; var3++) {
            var2[var3 * 6 + 0] = var3 * 4 + 0;
            var2[var3 * 6 + 1] = var3 * 4 + 1;
            var2[var3 * 6 + 2] = var3 * 4 + 2;
            var2[var3 * 6 + 3] = var3 * 4 + 0;
            var2[var3 * 6 + 4] = var3 * 4 + 2;
            var2[var3 * 6 + 5] = var3 * 4 + 3;
            this.field_159.gl.bindBuffer(this.field_159.gl.ELEMENT_ARRAY_BUFFER, field_5414);
            this.field_159.gl.bufferData(this.field_159.gl.ELEMENT_ARRAY_BUFFER, var1, this.field_159.gl.STATIC_DRAW);
        }
        var1 = undefined;
        var2 = undefined;
    }

    // 783 obf: bootstrap.bds._inm
    method_1191(): number {
        return this.field_2337.getSize();
    }

    // 783 obf: bootstrap.bds._luu
    method_1273(): number {
        return this.field_2338;
    }

    // 783 obf: bootstrap.bds._it
    method_68(): void;
    method_68(this: ParticleSystem): void {
        ParticleManager.method_1269(this);
        if (this.textureAtlasesInfo !== undefined) {
            this.textureAtlasesInfo.method_68();
        }
        for (let var1 = this.field_2337.method_386(); var1 !== undefined; var1 = this.field_2337.method_387()) {
            var1.method_68();
        }
    }

    // 783 obf: bootstrap.bds._rq
    method_698(): void {
        this.field_2338 = 0;
        for (
            let var1 = this.field_2337.method_386() as {
                // 783 obf: bootstrap._snh
                field_2322: boolean;

                // 783 obf: bootstrap._llu
                method_1231: () => { method_1182: () => number };

                // 783 obf: bootstrap._rq
                method_698: (arg0: boolean) => unknown;

                // 783 obf: bootstrap._it
                method_68: () => void;

                // 783 obf: bootstrap._buj
                getParticlesValue: () => { getSize: () => number };
            };
            var1 !== undefined;
            var1 = this.field_2337.method_387() as {
                // 783 obf: bootstrap._snh
                field_2322: boolean;

                // 783 obf: bootstrap._llu
                method_1231: () => { method_1182: () => number };

                // 783 obf: bootstrap._rq
                method_698: (arg0: boolean) => unknown;

                // 783 obf: bootstrap._it
                method_68: () => void;

                // 783 obf: bootstrap._buj
                getParticlesValue: () => { getSize: () => number };
            }
        ) {
            if (var1.field_2322) {
                for (let var2 = 0; var2 < var1.method_1231().method_1182(); var2++) {
                    var1.method_698(true);
                }
                var1.field_2322 = false;
            }
        }
        for (let var3 = this.field_2337.method_386(); var3 !== undefined; var3 = this.field_2337.method_387()) {
            const var4 = var3.method_698(false);
            if (var4) {
                this.field_2337.remove();
                var3.method_68();
            } else {
                this.field_2338 += var3.getParticlesValue().getSize();
            }
        }
    }

    // 783 obf: bootstrap.bds._il
    method_1009(arg0: DrawableQueueManager, arg1: unknown): undefined {
        if (!this.method_1648(arg1)) {
            return;
        }
        const var1 = EffectManager.method_1055();
        const var2 = var1!.method_707(EffectId.field_381);
        let var3: unknown = undefined;
        if (var2) {
            var3 = this.method_1991();
        } else {
            var3 = this.method_1992();
        }
        if (var3 === undefined) {
            return;
        }
        if (arg0.isDrawGathering(arg0.field_1409)) {
            (
                this.method_1313 as ((arg0_2: typeof arg0, arg1_2: number, arg2: typeof arg1, arg3: typeof var3) => void) &
                    typeof this.method_1313
            )(arg0, arg0.field_1409, arg1, var3);
        }
        if (arg0.field_1409 !== RenderPassType.field_381 && arg0.isDrawGathering(RenderPassType.field_381)) {
            var3 = this.method_1991();
            if (var3 !== undefined) {
                (
                    this.method_1313 as ((arg0_2: typeof arg0, arg1_2: number, arg2: typeof arg1, arg3: typeof var3) => void) &
                        typeof this.method_1313
                )(arg0, RenderPassType.field_381, arg1, var3);
            }
        }
    }

    // 783 obf: bootstrap.bds._bra
    method_1313(
        arg0: DrawableQueueManager,
        arg1: number,
        arg2: unknown,
        arg3:
            | {
                  // 783 obf: bootstrap._bev
                  getID: () => unknown;
              }
            | undefined
    ): void;
    method_1313(
        this: ParticleSystem,
        arg0: DrawableQueueManager,
        arg1: number,
        arg2: unknown,
        arg3:
            | {
                  // 783 obf: bootstrap._bev
                  getID: () => unknown;
              }
            | undefined
    ): void {
        const var1 = DrawCommandPool.allocate(DrawCommandType.field_1193, method_4461);
        const var2 = EffectManager.method_1055();
        const var3 = var2!.method_642(EffectId.field_368);
        const var4 = var3.method_1034();
        (var1 as { shaderTypeID: unknown }).shaderTypeID = arg3!.getID();
        (var1 as { drawEyeDepth: number }).drawEyeDepth = arg0.drawEyeDepth;
        (var1 as { field_1198: unknown }).field_1198 = arg0.method_1093();
        (var1 as { field_2333: ParticleSystem }).field_2333 = this;
        (
            var1 as {
                field_159: {
                    gl: WebGLRenderingContext;
                    setBlendState: (arg0: boolean) => void;
                    method_1004: () => void;
                    method_1005: () => void;
                    method_1573: () => void;
                    method_1571: (arg0: number) => void;
                    method_1575: () => void;
                    field_1178: unknown;
                    method_1096: () => void;
                    method_1097: (arg0: number) => void;
                    method_1568: (arg0: number) => void;
                    method_1569: () => void;
                };
            }
        ).field_159 = this.field_159;
        (var1 as { field_1244: unknown }).field_1244 = var3;
        (var1 as { field_2334: unknown }).field_2334 = var4;
        (var1 as { field_842: unknown }).field_842 = arg2;
        (
            var1 as {
                field_2335:
                    | {
                          // 783 obf: bootstrap._bev
                          getID: () => unknown;
                      }
                    | undefined;
            }
        ).field_2335 = arg3;
        arg0.method_1316(arg1, var1);
    }

    // 783 obf: bootstrap.bds._ir
    method_1648(arg0?: unknown): boolean {
        if (this.field_2336) {
            this.method_1995();
            this.field_2336 = false;
        }
        return true;
    }

    // 783 obf: bootstrap.bds._snm
    method_1990(arg0: number[]): boolean {
        field_5405 = Number.MAX_VALUE;
        field_5406 = -Number.MAX_VALUE;
        this.method_1996(arg0);
        if (field_5405 === Number.MAX_VALUE) {
            return false;
        }
        this.method_1997();
        return true;
    }

    // 783 obf: bootstrap.bds._snn
    method_1991(): GLProgram | undefined {
        const var1 = this.field_159.gl;
        const var2 = EffectManager.method_1055();
        field_5415.method_388();
        field_5415.enable(EffectType.field_381);
        if (this.textureAtlasesInfo !== undefined) {
            field_5415.enable(EffectType.field_400);
            if (this.textureAtlasesInfo.method_1069()) {
                field_5415.enable(EffectType.field_401);
            }
        }
        const var3 = ShaderManager.method_682(ShaderType.field_885.id, field_5415);
        const var4 = var3.method_646();
        if (field_5415.isEnabled(EffectType.field_401) && var4.method_673(EffectType.field_401)) {
            return undefined;
        }
        return var3;
    }

    // 783 obf: bootstrap.bds._snp
    method_1992(): GLProgram | undefined {
        const var1 = this.field_159.gl;
        const var2 = EffectManager.method_1055();
        field_5415.method_388();
        if (this.textureAtlasesInfo !== undefined) {
            field_5415.enable(EffectType.field_400);
            if (this.textureAtlasesInfo.method_1069()) {
                field_5415.enable(EffectType.field_401);
            }
        }
        if (var2!.method_1051(EffectId.field_371)) {
            field_5415.enable(EffectType.field_405);
        }
        const var3 = ShaderManager.method_682(ShaderType.field_885.id, field_5415);
        const var4 = var3.method_646();
        if (field_5415.isEnabled(EffectType.field_401) && var4.method_673(EffectType.field_401)) {
            return undefined;
        }
        return var3;
    }

    // 783 obf: bootstrap.bds._io
    mainDraw(arg0: ViewTransforms): undefined {
        if (!this.method_1648(arg0)) {
            return;
        }
        const var1 = EffectManager.method_1055();
        const var2 = var1!.method_707(EffectId.field_381);
        let var3: unknown = undefined;
        if (var2) {
            var3 = this.method_1991();
        } else {
            var3 = this.method_1992();
        }
        if (var3 === undefined) {
            return;
        }
        (this.method_1101 as ((arg0_2: typeof arg0, arg1: typeof var3) => void) & typeof this.method_1101)(arg0, var3);
    }

    // 783 obf: bootstrap.bds._snq
    method_1993(arg0?: unknown): void {
        this.field_159.setBlendState(true);
        this.field_159.method_1004();
    }

    // 783 obf: bootstrap.bds._sns
    method_1994(arg0?: unknown): void {
        this.field_159.method_1005();
    }

    // 783 obf: bootstrap.bds._brf
    method_1101(
        arg0: {
            // 783 obf: bootstrap._izl
            field_1357: number[];

            // 783 obf: bootstrap._izr
            method_1098: (arg0: { method_646: () => { isEnabled: (arg0: unknown) => unknown } } | undefined) => void;
        },
        arg1:
            | {
                  // 783 obf: bootstrap._tfa
                  method_646: () => { isEnabled: (arg0: number) => unknown };
              }
            | undefined
    ): undefined {
        if (!this.method_1990(arg0.field_1357)) {
            return;
        }
        this.method_1993();
        (ShaderManager.method_695 as ((arg0: typeof arg1, arg1_2: boolean) => void) & typeof ShaderManager.method_695)(arg1, true);
        const var1 = arg1!.method_646();
        if (var1.isEnabled(EffectType.field_400)) {
            (
                TextureAtlasManager.method_1062 as ((
                    arg0: { method_68: () => void; method_1069: () => unknown; method_1063: () => unknown; method_1064: () => unknown },
                    arg1_2: typeof arg1
                ) => void) &
                    typeof TextureAtlasManager.method_1062
            )(this.textureAtlasesInfo!, arg1);
        }
        if (var1.isEnabled(EffectType.field_405)) {
            const var2 = EffectManager.method_1055();
            var2!.method_1052(EffectId.field_371, arg1);
        }
        arg0.method_1098(arg1 as { method_646: () => { isEnabled: (arg0: unknown) => unknown } } | undefined);
        let var3 = 0;
        let var4 = 0;
        for (let var5 = field_5404 - 1; var5 >= 0; var5--) {
            const var6 = field_5403[var5 * (field_5402 + 1)];
            for (let var7 = 0; var7 < var6; var7++) {
                const var8 = ParticleManager.method_1270(field_5403[var5 * (field_5402 + 1) + 1 + var7]);
                const var9 = var8.position;
                const var10 = var8.size;
                const var11 = var8.materialRgba;
                const var12 = var8.field_1375;
                const var13 = var8.field_1379;
                const var14 = var10 * field_5416;
                for (let var15 = 0; var15 < 4; var15++) {
                    let var16 = (var3 * 4 + var15) * field_5409;
                    let var17 = var16 / 4;
                    field_5412![var17++] = var9[0];
                    field_5412![var17++] = var9[1];
                    field_5412![var17++] = var9[2];
                    field_5412![var17++] = var14;
                    field_5412![var17++] = var14;
                    field_5412![var17++] = (var12 as typeof var12 & { method_1975: () => number }).method_1975();
                    field_5412![var17++] = (var12 as typeof var12 & { method_1976: () => number }).method_1976();
                    var16 += 28;
                    field_5413![var16++] = (var11 >> 24) & 255;
                    field_5413![var16++] = (var11 >> 16) & 255;
                    field_5413![var16++] = (var11 >> 8) & 255;
                    field_5413![var16++] = var11 & 255;
                    field_5413![var16++] = (var12 as typeof var12 & { method_1977: () => unknown }).method_1977() ? 1 : 0;
                    let var18 = (var13 * 256) / field_5408;
                    if (var15 === 0) {
                        var18 = (var18 + 160) % 256;
                    } else if (var15 === 1) {
                        var18 = (var18 + 224) % 256;
                    } else if (var15 === 2) {
                        var18 = (var18 + 32) % 256;
                    } else if (var15 === 3) {
                        var18 = (var18 + 96) % 256;
                    }

                    field_5413![var16++] = var18;
                    if (var15 === 0 || var15 === 3) {
                        field_5413![var16++] = 0;
                    } else {
                        field_5413![var16++] = 1;
                    }
                    if (var15 === 0 || var15 === 1) {
                        field_5413![var16++] = 0;
                    } else {
                        field_5413![var16++] = 1;
                    }
                }
                var3++;
                if (var3 === field_5407) {
                    (
                        this.method_1998 as ((arg0_2: GLProgram | undefined, arg1: number, arg2: typeof arg0) => void) &
                            typeof this.method_1998
                    )(arg1 as GLProgram | undefined, var3, arg0);
                    var4 += var3;
                    var3 = 0;
                }
            }
        }
        if (var3 > 0) {
            (this.method_1998 as ((arg0_2: GLProgram | undefined, arg1: number, arg2: typeof arg0) => void) & typeof this.method_1998)(
                arg1 as GLProgram | undefined,
                var3,
                arg0
            );
            var4 += var3;
            var3 = 0;
        }
        this.method_1994();
        this.field_159.method_1573();
        this.field_159.method_1571(this.field_2338 - var4);
    }

    // 783 obf: bootstrap.bds._snu
    method_1995(): void {
        field_5400 = 0;
        for (
            let var1 = this.field_2337.method_386() as {
                // 783 obf: bootstrap._llu
                method_1231: () => { method_300: () => number };

                // 783 obf: bootstrap._wji
                method_1978: (arg0: unknown, arg1: unknown, arg2: unknown) => void;
            };
            var1 !== undefined;
            var1 = this.field_2337.method_387() as {
                // 783 obf: bootstrap._llu
                method_1231: () => { method_300: () => number };

                // 783 obf: bootstrap._wji
                method_1978: (arg0: unknown, arg1: unknown, arg2: unknown) => void;
            }
        ) {
            const var2 = var1.method_1231().method_300();
            let var3: class_114 | undefined = undefined;
            if (var2 !== -1) {
                var3 = MaterialManager.method_901(var2);
            }
            if (var3 !== undefined) {
                (field_5399[field_5400++] as class_114 | undefined) = var3;
            }
        }
        field_5399.length = field_5400;
        if (this.textureAtlasesInfo !== undefined) {
            this.textureAtlasesInfo.method_68();
        }
        this.textureAtlasesInfo = TextureAtlasManager.method_1059(field_5399) as
            { method_68: () => void; method_1069: () => unknown; method_1063: () => unknown; method_1064: () => unknown } | undefined;
        for (
            let var4 = this.field_2337.method_386() as {
                // 783 obf: bootstrap._llu
                method_1231: () => { method_300: () => number };

                // 783 obf: bootstrap._wji
                method_1978: (arg0: unknown, arg1: unknown, arg2: unknown) => void;
            };
            var4 !== undefined;
            var4 = this.field_2337.method_387() as {
                // 783 obf: bootstrap._llu
                method_1231: () => { method_300: () => number };

                // 783 obf: bootstrap._wji
                method_1978: (arg0: unknown, arg1: unknown, arg2: unknown) => void;
            }
        ) {
            const var5 = var4.method_1231().method_300();
            let var6: class_114 | undefined = undefined;
            if (var5 !== -1) {
                var6 = MaterialManager.method_901(var5);
            }
            if (var6 !== undefined) {
                const var7 = var6.method_822();
                let var8 = this.textureAtlasesInfo!.method_1063();
                if (var6.method_879() && TextureManager.method_173()) {
                    var8 = this.textureAtlasesInfo!.method_1064();
                }
                var4.method_1978(
                    (var8 as { method_813: (arg0: unknown) => unknown }).method_813(var7),
                    (var8 as { method_814: (arg0: unknown) => unknown }).method_814(var7),
                    (var8 as { method_181: () => unknown }).method_181()
                );
            } else {
                var4.method_1978(0, 0, true);
            }
        }
    }

    // 783 obf: bootstrap.bds._snw
    method_1996(arg0: number[]): void {
        for (let var1 = this.field_2337.method_386(); var1 !== undefined; var1 = this.field_2337.method_387()) {
            const var2 = var1.getParticlesValue();
            for (
                let var3 = (var2 as { method_386: () => unknown }).method_386();
                var3 !== undefined;
                var3 = (var2 as { method_387: () => unknown }).method_387()
            ) {
                const var4 = (var3 as typeof var3 & { method_745: () => unknown }).method_745();
                (var3 as typeof var3 & { field_1384: number }).field_1384 = -(
                    arg0[2] * (var4 as number[])[0] +
                    arg0[6] * (var4 as number[])[1] +
                    arg0[10] * (var4 as number[])[2] +
                    arg0[14]
                );
                if ((var3 as typeof var3 & { field_1384: number }).field_1384 !== Infinity && (var3 as typeof var3 & { field_1384: number }).field_1384 > 0) {
                    if ((var3 as typeof var3 & { field_1384: number }).field_1384 < field_5405) {
                        field_5405 = (var3 as typeof var3 & { field_1384: number }).field_1384;
                    }
                    if ((var3 as typeof var3 & { field_1384: number }).field_1384 > field_5406) {
                        field_5406 = (var3 as typeof var3 & { field_1384: number }).field_1384;
                    }
                }
            }
        }
    }

    // 783 obf: bootstrap.bds._sny
    method_1997(): void {
        const var1 = Math.max(1, Math.ceil((field_5406 - field_5405) / (field_5401 - 1)));
        for (let var2 = 0; var2 < field_5404; var2++) {
            field_5403[var2 * (field_5402 + 1)] = 0;
        }
        for (let var3 = this.field_2337.method_386(); var3 !== undefined; var3 = this.field_2337.method_387()) {
            this.field_159.method_1575();
            const var4 = var3.getParticlesValue();
            for (let var5 = var4.method_386(); var5 !== undefined; var5 = var4.method_387()) {
                if (var5.field_1384 !== Infinity && var5.field_1384 > 0) {
                    const var6 = Math.floor((var5.field_1384 - field_5405) / var1);
                    const var7 = field_5403[var6 * (field_5402 + 1)];
                    if (var7 < field_5402) {
                        field_5403[var6 * (field_5402 + 1)]++;
                        field_5403[var6 * (field_5402 + 1) + 1 + var7] = var5.getID();
                    }
                }
            }
        }
        field_5404 = Math.ceil((field_5406 - field_5405) / var1);
    }

    // 783 obf: bootstrap.bds._snz
    method_1998(arg0: GLProgram | undefined, arg1: number, arg2?: ViewTransforms): void {
        const var1 = this.field_159.gl;
        const var2 = arg0!.method_646();
        var1.bindBuffer(var1.ARRAY_BUFFER, field_5410);
        var1.bufferData(this.field_159.gl.ARRAY_BUFFER, field_5411, this.field_159.gl.DYNAMIC_DRAW);
        var1.vertexAttribPointer(arg0!.method_660(ShaderElement.field_348.id), 3, var1.FLOAT, false, field_5409, 0);
        var1.vertexAttribPointer(arg0!.method_660(ShaderElement.field_350.id), 4, var1.UNSIGNED_BYTE, true, field_5409, 28);
        if (var2.isEnabled(EffectType.field_400)) {
            var1.vertexAttribPointer(arg0!.method_660(ShaderElement.field_355.id), 4, var1.FLOAT, false, field_5409, 12);
            var1.vertexAttribPointer(arg0!.method_660(ShaderElement.field_364.id), 4, var1.UNSIGNED_BYTE, false, field_5409, 32);
        }
        var1.bindBuffer(var1.ELEMENT_ARRAY_BUFFER, field_5414);
        var1.drawElements(this.field_159.field_1178 as number, arg1 * 6, var1.UNSIGNED_SHORT, 0);
        this.field_159.method_1096();
        this.field_159.method_1097(arg1 * 2);
        this.field_159.method_1568(arg1);
        this.field_159.method_1569();
    }

    // 783 obf: bootstrap.bds._sob
    method_1291(arg0: unknown, arg1: number[], arg2: number[], arg3: number[], arg4?: boolean): undefined {
        if (!ParticleManager.method_1266()) {
            return;
        }
        let var1: ParticleEmitter | undefined = undefined;
        for (let var2 = this.field_2337.method_386(); var2 !== undefined; var2 = this.field_2337.method_387()) {
            if (var2.method_1974() === arg0) {
                var1 = var2;
                break;
            }
        }
        if (var1 === undefined) {
            var1 = ParticleEmitter({ field_2312: arg0 });
            this.field_2337.method_384(var1);
            this.field_2336 = true;
        }
        if (arg4 !== undefined && arg4 === true) {
            var1.method_1979();
        }
        var1.method_1988(arg1, arg2, arg3);
    }

    // 783 obf: bootstrap.bds._soe
    method_1999(arg0?: unknown, arg1?: unknown): void {}
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
// 783 obf: bootstrap.bds.b
class ParticleSystemBInstanceImpl {
    // 783 obf: bootstrap.bds.b._jin
    field_2333: { method_1101: (arg0: undefined, arg1: undefined) => void } | undefined;
    // 783 obf: bootstrap.bds.b._bh
    field_159: { method_713: () => void } | undefined;
    // 783 obf: bootstrap.bds.b._bqb
    field_1244: { method_1036: (arg0: undefined) => void } | undefined;
    // 783 obf: bootstrap.bds.b._snj
    field_2334: undefined;
    // 783 obf: bootstrap.bds.b._bqd
    field_842: undefined;
    // 783 obf: bootstrap.bds.b._snk
    field_2335: undefined;
    // 783 obf: bootstrap.bzt._bpz
    shaderTypeID: unknown;
    // 783 obf: bootstrap.bzt._duc
    field_912: unknown;
    // 783 obf: bootstrap.bzt._brb
    drawEyeDepth!: number;
    // 783 obf: bootstrap.bzt._fwb
    field_1197!: boolean;
    // 783 obf: bootstrap.bzt._oex
    field_1198!: number;
    // 783 obf: bootstrap.bzt._fwc
    field_1199!: boolean;

    // 783 obf: bootstrap.bds.b.<init>
    constructor() {
        (BrowserRuntime.method_16 as (arg0: ParticleSystemBInstance, arg1: typeof DrawCommand) => void)(this, DrawCommand);
        this.field_2333 = undefined;
        this.field_159 = undefined;
        this.field_1244 = undefined;
        this.field_2334 = undefined;
        this.field_842 = undefined;
        this.field_2335 = undefined;
    }

    // 783 obf: bootstrap.bds.b._bbq
    execute(): void {
        this.field_1244!.method_1036(this.field_2334);
        this.field_2333!.method_1101(this.field_842, this.field_2335);
        this.field_159!.method_713();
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

// 783 obf: bootstrap.bds.c
const method_4461 = () => {
    return new ParticleSystemBInstanceImpl();
};
