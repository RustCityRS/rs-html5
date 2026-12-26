import { BrowserRuntime } from '../../../core/platform/BrowserRuntime';
import type { GLProgram } from '../../../hal/render/shaders/GLProgram';

import type { class_145 } from '../../../unidentified/class_145';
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

// 789 obf: bootstrap.xv.b
type ParticleSystemBInstance = ParticleSystemBInstanceImpl;

// Candidate method: _ir = gatherDrawCommands
// Candidate method: _jc = destroy
// Candidate method: _rm = mainLogic

// 789 obf: bootstrap.xv.e
const field_5264 = new Array<undefined>(100);
// 789 obf: bootstrap.xv.v
let field_5265 = 0;
// 789 obf: bootstrap.xv.f
const field_5266 = 8192;
// 789 obf: bootstrap.xv.h
const field_5267 = 256;
// 789 obf: bootstrap.xv.q
const field_5268 = new Uint16Array(field_5266 * (field_5267 + 1));
// 789 obf: bootstrap.xv.n
let field_5269 = 0;
// 789 obf: bootstrap.xv.i
let field_5270 = Number.MAX_VALUE;
let field_5271 = -Number.MAX_VALUE;
// 789 obf: bootstrap.xv.s
const field_5272 = Math.max(ParticleManager.field_1041 / 16, 256);
// 789 obf: bootstrap.xv.a
const field_5273 = 2 * Math.PI;
// 789 obf: bootstrap.xv.r
let field_5274 = 0;
field_5274 += 12;
field_5274 += 4;
field_5274 += 16;
field_5274 += 2;
field_5274 += 2;
// 789 obf: bootstrap.xv.m
let field_5275 = -1;
// 789 obf: bootstrap.xv.o
let field_5276: ArrayBuffer | null = null;
// 789 obf: bootstrap.xv.u
let field_5277: Float32Array | null = null;
// 789 obf: bootstrap.xv.x
let field_5278: Uint8Array | null = null;
// 789 obf: bootstrap.xv.j
let field_5279 = -1;
// 789 obf: bootstrap.xv.k
const field_5280 = new EffectList();
// 789 obf: bootstrap.xv.t
const field_5281 = Math.sqrt(2);
// 789 obf: bootstrap.xv
export class ParticleSystem {
    // 789 obf: bootstrap.xv._bj
    field_259: {
        gl: WebGLRenderingContext;
        setBlendState: (arg0: boolean) => void;
        method_641: () => void;
        method_642: () => void;
        method_1349: () => void;
        method_1347: (arg0: number) => void;
        method_1351: () => void;
        field_854: unknown;
        method_865: () => void;
        method_866: (arg0: number) => void;
        method_1344: (arg0: number) => void;
        method_1345: () => void;
    };
    // 789 obf: bootstrap.xv._swr
    private field_1654: boolean;
    // 789 obf: bootstrap.xv._bnm
    textureAtlasesInfo:
        { method_135: () => void; method_559: () => unknown; method_553: () => unknown; method_554: () => unknown } | undefined;
    // 789 obf: bootstrap.xv._swt
    private readonly field_1655: IndexedList<ParticleEmitter>;
    // 789 obf: bootstrap.xv._swu
    private field_1656: number;

    // 789 obf: bootstrap.xv.<init>
    constructor(arg0: {
        // 789 obf: bootstrap._bj
        field_259: unknown;
    }) {
        this.field_259 = arg0.field_259 as {
            gl: WebGLRenderingContext;
            setBlendState: (arg0: boolean) => void;
            method_641: () => void;
            method_642: () => void;
            method_1349: () => void;
            method_1347: (arg0: number) => void;
            method_1351: () => void;
            field_854: unknown;
            method_865: () => void;
            method_866: (arg0: number) => void;
            method_1344: (arg0: number) => void;
            method_1345: () => void;
        };
        this.field_1654 = false;
        this.textureAtlasesInfo = undefined;
        this.field_1655 = new IndexedList<ParticleEmitter>();
        this.field_1656 = 0;
        ParticleManager.method_967(this);
        this.method_1611();
    }

    // 789 obf: bootstrap.xv._swv
    method_1611(): undefined {
        if (field_5276 !== null) {
            return;
        }
        field_5275 = this.field_259.gl.createBuffer() as number;
        field_5276 = new ArrayBuffer(field_5272 * 4 * field_5274);
        field_5277 = new Float32Array(field_5276);
        field_5278 = new Uint8Array(field_5276);
        field_5279 = this.field_259.gl.createBuffer() as number;
        let var1: ArrayBuffer | undefined = new ArrayBuffer(field_5272 * 6 * 2);
        let var2: Uint16Array<ArrayBuffer> | undefined = new Uint16Array(var1);
        for (let var3 = 0; var3 < field_5272; var3++) {
            var2[var3 * 6 + 0] = var3 * 4 + 0;
            var2[var3 * 6 + 1] = var3 * 4 + 1;
            var2[var3 * 6 + 2] = var3 * 4 + 2;
            var2[var3 * 6 + 3] = var3 * 4 + 0;
            var2[var3 * 6 + 4] = var3 * 4 + 2;
            var2[var3 * 6 + 5] = var3 * 4 + 3;
            this.field_259.gl.bindBuffer(this.field_259.gl.ELEMENT_ARRAY_BUFFER, field_5279);
            this.field_259.gl.bufferData(this.field_259.gl.ELEMENT_ARRAY_BUFFER, var1, this.field_259.gl.STATIC_DRAW);
        }
        var1 = undefined;
        var2 = undefined;
    }

    // 789 obf: bootstrap.xv._ipg
    method_913(): number {
        return this.field_1655.getSize();
    }

    // 789 obf: bootstrap.xv._lzp
    method_972(): number {
        return this.field_1656;
    }

    // 789 obf: bootstrap.xv._jc
    method_135(): void;
    method_135(this: ParticleSystem): void {
        ParticleManager.method_968(this);
        if (this.textureAtlasesInfo !== undefined) {
            this.textureAtlasesInfo.method_135();
        }
        for (let var1 = this.field_1655.method_150(); var1 !== undefined; var1 = this.field_1655.method_151()) {
            var1.method_135();
        }
    }

    // 789 obf: bootstrap.xv._rm
    method_142(): void {
        this.field_1656 = 0;
        for (
            let var1 = this.field_1655.method_150() as {
                // 789 obf: bootstrap._sww
                field_1640: boolean;

                // 789 obf: bootstrap._lqs
                method_774: () => { method_747: () => number };

                // 789 obf: bootstrap._rm
                method_142: (arg0: boolean) => unknown;

                // 789 obf: bootstrap._jc
                method_135: () => void;

                // 789 obf: bootstrap._bus
                getParticlesValue: () => { getSize: () => number };
            };
            var1 !== undefined;
            var1 = this.field_1655.method_151() as {
                // 789 obf: bootstrap._sww
                field_1640: boolean;

                // 789 obf: bootstrap._lqs
                method_774: () => { method_747: () => number };

                // 789 obf: bootstrap._rm
                method_142: (arg0: boolean) => unknown;

                // 789 obf: bootstrap._jc
                method_135: () => void;

                // 789 obf: bootstrap._bus
                getParticlesValue: () => { getSize: () => number };
            }
        ) {
            if (var1.field_1640) {
                for (let var2 = 0; var2 < var1.method_774().method_747(); var2++) {
                    var1.method_142(true);
                }
                var1.field_1640 = false;
            }
        }
        for (let var3 = this.field_1655.method_150(); var3 !== undefined; var3 = this.field_1655.method_151()) {
            const var4 = var3.method_142(false);
            if (var4) {
                this.field_1655.remove();
                var3.method_135();
            } else {
                this.field_1656 += var3.getParticlesValue().getSize();
            }
        }
    }

    // 789 obf: bootstrap.xv._ir
    method_647(arg0: DrawableQueueManager, arg1: unknown): undefined {
        if (!this.method_1414(arg1)) {
            return;
        }
        const var1 = EffectManager.method_715();
        const var2 = var1!.method_459(EffectId.field_552);
        let var3: unknown = undefined;
        if (var2) {
            var3 = this.method_1613();
        } else {
            var3 = this.method_1614();
        }
        if (var3 === undefined) {
            return;
        }
        if (arg0.isDrawGathering(arg0.field_1093)) {
            (
                this.method_1031 as ((arg0_2: typeof arg0, arg1_2: number, arg2: typeof arg1, arg3: typeof var3) => void) &
                    typeof this.method_1031
            )(arg0, arg0.field_1093, arg1, var3);
        }
        if (arg0.field_1093 !== RenderPassType.field_552 && arg0.isDrawGathering(RenderPassType.field_552)) {
            var3 = this.method_1613();
            if (var3 !== undefined) {
                (
                    this.method_1031 as ((arg0_2: typeof arg0, arg1_2: number, arg2: typeof arg1, arg3: typeof var3) => void) &
                        typeof this.method_1031
                )(arg0, RenderPassType.field_552, arg1, var3);
            }
        }
    }

    // 789 obf: bootstrap.xv._brh
    method_1031(
        arg0: DrawableQueueManager,
        arg1: number,
        arg2: unknown,
        arg3:
            | {
                  // 789 obf: bootstrap._ber
                  getID: () => unknown;
              }
            | undefined
    ): void;
    method_1031(
        this: ParticleSystem,
        arg0: DrawableQueueManager,
        arg1: number,
        arg2: unknown,
        arg3:
            | {
                  // 789 obf: bootstrap._ber
                  getID: () => unknown;
              }
            | undefined
    ): void {
        const var1 = DrawCommandPool.allocate(DrawCommandType.field_724, method_4538);
        const var2 = EffectManager.method_715();
        const var3 = var2!.method_643(EffectId.field_540);
        const var4 = var3.method_629();
        (var1 as { shaderTypeID: unknown }).shaderTypeID = arg3!.getID();
        (var1 as { drawEyeDepth: number }).drawEyeDepth = arg0.drawEyeDepth;
        (var1 as { field_738: unknown }).field_738 = arg0.method_976();
        (var1 as { field_1651: ParticleSystem }).field_1651 = this;
        (
            var1 as {
                field_259: {
                    gl: WebGLRenderingContext;
                    setBlendState: (arg0: boolean) => void;
                    method_641: () => void;
                    method_642: () => void;
                    method_1349: () => void;
                    method_1347: (arg0: number) => void;
                    method_1351: () => void;
                    field_854: unknown;
                    method_865: () => void;
                    method_866: (arg0: number) => void;
                    method_1344: (arg0: number) => void;
                    method_1345: () => void;
                };
            }
        ).field_259 = this.field_259;
        (var1 as { field_886: unknown }).field_886 = var3;
        (var1 as { field_1652: unknown }).field_1652 = var4;
        (var1 as { field_699: unknown }).field_699 = arg2;
        (
            var1 as {
                field_1653:
                    | {
                          // 789 obf: bootstrap._ber
                          getID: () => unknown;
                      }
                    | undefined;
            }
        ).field_1653 = arg3;
        arg0.method_1034(arg1, var1);
    }

    // 789 obf: bootstrap.xv._iv
    method_1414(arg0?: unknown): boolean {
        if (this.field_1654) {
            this.method_1617();
            this.field_1654 = false;
        }
        return true;
    }

    // 789 obf: bootstrap.xv._sxb
    method_1612(arg0: number[]): boolean {
        field_5270 = Number.MAX_VALUE;
        field_5271 = -Number.MAX_VALUE;
        this.method_1618(arg0);
        if (field_5270 === Number.MAX_VALUE) {
            return false;
        }
        this.method_1619();
        return true;
    }

    // 789 obf: bootstrap.xv._sxd
    method_1613(): GLProgram | undefined {
        const var1 = this.field_259.gl;
        const var2 = EffectManager.method_715();
        field_5280.method_444();
        field_5280.enable(EffectType.field_552);
        if (this.textureAtlasesInfo !== undefined) {
            field_5280.enable(EffectType.field_597);
            if (this.textureAtlasesInfo.method_559()) {
                field_5280.enable(EffectType.field_598);
            }
        }
        const var3 = ShaderManager.getShader(ShaderType.field_667.id, field_5280);
        const var4 = var3.method_476();
        if (field_5280.isEnabled(EffectType.field_598) && var4.method_450(EffectType.field_598)) {
            return undefined;
        }
        return var3;
    }

    // 789 obf: bootstrap.xv._sxf
    method_1614(): GLProgram | undefined {
        const var1 = this.field_259.gl;
        const var2 = EffectManager.method_715();
        field_5280.method_444();
        if (this.textureAtlasesInfo !== undefined) {
            field_5280.enable(EffectType.field_597);
            if (this.textureAtlasesInfo.method_559()) {
                field_5280.enable(EffectType.field_598);
            }
        }
        if (var2!.method_711(EffectId.field_543)) {
            field_5280.enable(EffectType.field_602);
        }
        const var3 = ShaderManager.getShader(ShaderType.field_667.id, field_5280);
        const var4 = var3.method_476();
        if (field_5280.isEnabled(EffectType.field_598) && var4.method_450(EffectType.field_598)) {
            return undefined;
        }
        return var3;
    }

    // 789 obf: bootstrap.xv._it
    mainDraw(arg0: ViewTransforms): undefined {
        if (!this.method_1414(arg0)) {
            return;
        }
        const var1 = EffectManager.method_715();
        const var2 = var1!.method_459(EffectId.field_552);
        let var3: unknown = undefined;
        if (var2) {
            var3 = this.method_1613();
        } else {
            var3 = this.method_1614();
        }
        if (var3 === undefined) {
            return;
        }
        (this.method_979 as ((arg0_2: typeof arg0, arg1: typeof var3) => void) & typeof this.method_979)(arg0, var3);
    }

    // 789 obf: bootstrap.xv._sxg
    method_1615(arg0?: unknown): void {
        this.field_259.setBlendState(true);
        this.field_259.method_641();
    }

    // 789 obf: bootstrap.xv._sxi
    method_1616(arg0?: unknown): void {
        this.field_259.method_642();
    }

    // 789 obf: bootstrap.xv._brp
    method_979(
        arg0: {
            // 789 obf: bootstrap._jbq
            field_943: number[];

            // 789 obf: bootstrap._jbw
            method_887: (arg0: { method_476: () => { isEnabled: (arg0: unknown) => unknown } } | undefined) => void;
        },
        arg1:
            | {
                  // 789 obf: bootstrap._tpw
                  method_476: () => { isEnabled: (arg0: number) => unknown };
              }
            | undefined
    ): undefined {
        if (!this.method_1612(arg0.field_943)) {
            return;
        }
        this.method_1615();
        (ShaderManager.method_507 as ((arg0: typeof arg1, arg1_2: boolean) => void) & typeof ShaderManager.method_507)(arg1, true);
        const var1 = arg1!.method_476();
        if (var1.isEnabled(EffectType.field_597)) {
            (
                TextureAtlasManager.method_552 as ((
                    arg0: { method_135: () => void; method_559: () => unknown; method_553: () => unknown; method_554: () => unknown },
                    arg1_2: typeof arg1
                ) => void) &
                    typeof TextureAtlasManager.method_552
            )(this.textureAtlasesInfo!, arg1);
        }
        if (var1.isEnabled(EffectType.field_602)) {
            const var2 = EffectManager.method_715();
            var2!.method_712(EffectId.field_543, arg1);
        }
        arg0.method_887(arg1 as { method_476: () => { isEnabled: (arg0: unknown) => unknown } } | undefined);
        let var3 = 0;
        let var4 = 0;
        for (let var5 = field_5269 - 1; var5 >= 0; var5--) {
            const var6 = field_5268[var5 * (field_5267 + 1)];
            for (let var7 = 0; var7 < var6; var7++) {
                const var8 = ParticleManager.method_969(field_5268[var5 * (field_5267 + 1) + 1 + var7]);
                const var9 = var8.position;
                const var10 = var8.size;
                const var11 = var8.materialRgba;
                const var12 = var8.field_840;
                const var13 = var8.field_844;
                const var14 = var10 * field_5281;
                for (let var15 = 0; var15 < 4; var15++) {
                    let var16 = (var3 * 4 + var15) * field_5274;
                    let var17 = var16 / 4;
                    field_5277![var17++] = var9[0];
                    field_5277![var17++] = var9[1];
                    field_5277![var17++] = var9[2];
                    field_5277![var17++] = var14;
                    field_5277![var17++] = var14;
                    field_5277![var17++] = (var12 as typeof var12 & { method_1597: () => number }).method_1597();
                    field_5277![var17++] = (var12 as typeof var12 & { method_1598: () => number }).method_1598();
                    var16 += 28;
                    field_5278![var16++] = (var11 >> 24) & 255;
                    field_5278![var16++] = (var11 >> 16) & 255;
                    field_5278![var16++] = (var11 >> 8) & 255;
                    field_5278![var16++] = var11 & 255;
                    field_5278![var16++] = (var12 as typeof var12 & { method_1599: () => unknown }).method_1599() ? 1 : 0;
                    let var18 = (var13 * 256) / field_5273;
                    if (var15 === 0) {
                        var18 = (var18 + 160) % 256;
                    } else if (var15 === 1) {
                        var18 = (var18 + 224) % 256;
                    } else if (var15 === 2) {
                        var18 = (var18 + 32) % 256;
                    } else if (var15 === 3) {
                        var18 = (var18 + 96) % 256;
                    }

                    field_5278![var16++] = var18;
                    if (var15 === 0 || var15 === 3) {
                        field_5278![var16++] = 0;
                    } else {
                        field_5278![var16++] = 1;
                    }
                    if (var15 === 0 || var15 === 1) {
                        field_5278![var16++] = 0;
                    } else {
                        field_5278![var16++] = 1;
                    }
                }
                var3++;
                if (var3 === field_5272) {
                    (
                        this.method_1620 as ((arg0_2: GLProgram | undefined, arg1: number, arg2: typeof arg0) => void) &
                            typeof this.method_1620
                    )(arg1 as GLProgram | undefined, var3, arg0);
                    var4 += var3;
                    var3 = 0;
                }
            }
        }
        if (var3 > 0) {
            (this.method_1620 as ((arg0_2: GLProgram | undefined, arg1: number, arg2: typeof arg0) => void) & typeof this.method_1620)(
                arg1 as GLProgram | undefined,
                var3,
                arg0
            );
            var4 += var3;
            var3 = 0;
        }
        this.method_1616();
        this.field_259.method_1349();
        this.field_259.method_1347(this.field_1656 - var4);
    }

    // 789 obf: bootstrap.xv._sxk
    method_1617(): void {
        field_5265 = 0;
        for (
            let var1 = this.field_1655.method_150() as {
                // 789 obf: bootstrap._lqs
                method_774: () => { method_735: () => number };

                // 789 obf: bootstrap._wwv
                method_1600: (arg0: unknown, arg1: unknown, arg2: unknown) => void;
            };
            var1 !== undefined;
            var1 = this.field_1655.method_151() as {
                // 789 obf: bootstrap._lqs
                method_774: () => { method_735: () => number };

                // 789 obf: bootstrap._wwv
                method_1600: (arg0: unknown, arg1: unknown, arg2: unknown) => void;
            }
        ) {
            const var2 = var1.method_774().method_735();
            let var3: class_145 | undefined = undefined;
            if (var2 !== -1) {
                var3 = MaterialManager.method_141(var2);
            }
            if (var3 !== undefined) {
                (field_5264[field_5265++] as class_145 | undefined) = var3;
            }
        }
        field_5264.length = field_5265;
        if (this.textureAtlasesInfo !== undefined) {
            this.textureAtlasesInfo.method_135();
        }
        this.textureAtlasesInfo = TextureAtlasManager.method_549(field_5264) as
            { method_135: () => void; method_559: () => unknown; method_553: () => unknown; method_554: () => unknown } | undefined;
        for (
            let var4 = this.field_1655.method_150() as {
                // 789 obf: bootstrap._lqs
                method_774: () => { method_735: () => number };

                // 789 obf: bootstrap._wwv
                method_1600: (arg0: unknown, arg1: unknown, arg2: unknown) => void;
            };
            var4 !== undefined;
            var4 = this.field_1655.method_151() as {
                // 789 obf: bootstrap._lqs
                method_774: () => { method_735: () => number };

                // 789 obf: bootstrap._wwv
                method_1600: (arg0: unknown, arg1: unknown, arg2: unknown) => void;
            }
        ) {
            const var5 = var4.method_774().method_735();
            let var6: class_145 | undefined = undefined;
            if (var5 !== -1) {
                var6 = MaterialManager.method_141(var5);
            }
            if (var6 !== undefined) {
                const var7 = var6.method_49();
                let var8 = this.textureAtlasesInfo!.method_553();
                if (var6.method_120() && TextureManager.method_171()) {
                    var8 = this.textureAtlasesInfo!.method_554();
                }
                var4.method_1600(
                    (var8 as { method_200: (arg0: unknown) => unknown }).method_200(var7),
                    (var8 as { method_201: (arg0: unknown) => unknown }).method_201(var7),
                    (var8 as { method_179: () => unknown }).method_179()
                );
            } else {
                var4.method_1600(0, 0, true);
            }
        }
    }

    // 789 obf: bootstrap.xv._sxl
    method_1618(arg0: number[]): void {
        for (let var1 = this.field_1655.method_150(); var1 !== undefined; var1 = this.field_1655.method_151()) {
            const var2 = var1.getParticlesValue();
            for (
                let var3 = (var2 as { method_150: () => unknown }).method_150();
                var3 !== undefined;
                var3 = (var2 as { method_151: () => unknown }).method_151()
            ) {
                const var4 = (var3 as typeof var3 & { method_573: () => unknown }).method_573();
                (var3 as typeof var3 & { field_849: number }).field_849 = -(
                    arg0[2] * (var4 as number[])[0] +
                    arg0[6] * (var4 as number[])[1] +
                    arg0[10] * (var4 as number[])[2] +
                    arg0[14]
                );
                if ((var3 as typeof var3 & { field_849: number }).field_849 !== Infinity && (var3 as typeof var3 & { field_849: number }).field_849 > 0) {
                    if ((var3 as typeof var3 & { field_849: number }).field_849 < field_5270) {
                        field_5270 = (var3 as typeof var3 & { field_849: number }).field_849;
                    }
                    if ((var3 as typeof var3 & { field_849: number }).field_849 > field_5271) {
                        field_5271 = (var3 as typeof var3 & { field_849: number }).field_849;
                    }
                }
            }
        }
    }

    // 789 obf: bootstrap.xv._sxm
    method_1619(): void {
        const var1 = Math.max(1, Math.ceil((field_5271 - field_5270) / (field_5266 - 1)));
        for (let var2 = 0; var2 < field_5269; var2++) {
            field_5268[var2 * (field_5267 + 1)] = 0;
        }
        for (let var3 = this.field_1655.method_150(); var3 !== undefined; var3 = this.field_1655.method_151()) {
            this.field_259.method_1351();
            const var4 = var3.getParticlesValue();
            for (let var5 = var4.method_150(); var5 !== undefined; var5 = var4.method_151()) {
                if (var5.field_849 !== Infinity && var5.field_849 > 0) {
                    const var6 = Math.floor((var5.field_849 - field_5270) / var1);
                    const var7 = field_5268[var6 * (field_5267 + 1)];
                    if (var7 < field_5267) {
                        field_5268[var6 * (field_5267 + 1)]++;
                        field_5268[var6 * (field_5267 + 1) + 1 + var7] = var5.getID();
                    }
                }
            }
        }
        field_5269 = Math.ceil((field_5271 - field_5270) / var1);
    }

    // 789 obf: bootstrap.xv._sxo
    method_1620(arg0: GLProgram | undefined, arg1: number, arg2?: ViewTransforms): void {
        const var1 = this.field_259.gl;
        const var2 = arg0!.method_476();
        var1.bindBuffer(var1.ARRAY_BUFFER, field_5275);
        var1.bufferData(this.field_259.gl.ARRAY_BUFFER, field_5276, this.field_259.gl.DYNAMIC_DRAW);
        var1.vertexAttribPointer(arg0!.method_490(ShaderElement.field_459.id), 3, var1.FLOAT, false, field_5274, 0);
        var1.vertexAttribPointer(arg0!.method_490(ShaderElement.field_461.id), 4, var1.UNSIGNED_BYTE, true, field_5274, 28);
        if (var2.isEnabled(EffectType.field_597)) {
            var1.vertexAttribPointer(arg0!.method_490(ShaderElement.field_466.id), 4, var1.FLOAT, false, field_5274, 12);
            var1.vertexAttribPointer(arg0!.method_490(ShaderElement.field_475.id), 4, var1.UNSIGNED_BYTE, false, field_5274, 32);
        }
        var1.bindBuffer(var1.ELEMENT_ARRAY_BUFFER, field_5279);
        var1.drawElements(this.field_259.field_854 as number, arg1 * 6, var1.UNSIGNED_SHORT, 0);
        this.field_259.method_865();
        this.field_259.method_866(arg1 * 2);
        this.field_259.method_1344(arg1);
        this.field_259.method_1345();
    }

    // 789 obf: bootstrap.xv._sxq
    method_1009(arg0: unknown, arg1: number[], arg2: number[], arg3: number[], arg4?: boolean): undefined {
        if (!ParticleManager.method_965()) {
            return;
        }
        let var1: ParticleEmitter | undefined = undefined;
        for (let var2 = this.field_1655.method_150(); var2 !== undefined; var2 = this.field_1655.method_151()) {
            if (var2.method_1596() === arg0) {
                var1 = var2;
                break;
            }
        }
        if (var1 === undefined) {
            var1 = ParticleEmitter({ field_1630: arg0 });
            this.field_1655.method_519(var1);
            this.field_1654 = true;
        }
        if (arg4 !== undefined && arg4 === true) {
            var1.method_1601();
        }
        var1.method_1610(arg1, arg2, arg3);
    }

    // 789 obf: bootstrap.xv._sxt
    method_1621(arg0?: unknown, arg1?: unknown): void {}

    // 789 obf: bootstrap.xv._sxv
    method_1622(): void {
        for (let var1 = this.field_1655.method_150(); var1 !== undefined; var1 = this.field_1655.method_151()) {
            var1.method_135();
            (this.field_1655.remove as ((arg0: typeof var1) => void) & typeof this.field_1655.remove)(var1);
        }
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
// 789 obf: bootstrap.xv.b
class ParticleSystemBInstanceImpl {
    // 789 obf: bootstrap.xv.b._jkv
    field_1651: { method_979: (arg0: undefined, arg1: undefined) => void } | undefined;
    // 789 obf: bootstrap.xv.b._bj
    field_259: { method_511: () => void } | undefined;
    // 789 obf: bootstrap.xv.b._bql
    field_886: { method_631: (arg0: undefined) => void } | undefined;
    // 789 obf: bootstrap.xv.b._swy
    field_1652: undefined;
    // 789 obf: bootstrap.xv.b._bqo
    field_699: undefined;
    // 789 obf: bootstrap.xv.b._swz
    field_1653: undefined;
    // 789 obf: bootstrap.bqf._bqh
    shaderTypeID: unknown;
    // 789 obf: bootstrap.bqf._dvk
    field_703: unknown;
    // 789 obf: bootstrap.bqf._brj
    drawEyeDepth!: number;
    // 789 obf: bootstrap.bqf._fzd
    field_737!: boolean;
    // 789 obf: bootstrap.bqf._olo
    field_738!: number;
    // 789 obf: bootstrap.bqf._fzf
    field_739!: boolean;

    // 789 obf: bootstrap.xv.b.<init>
    constructor() {
        (BrowserRuntime.method_36 as (arg0: ParticleSystemBInstance, arg1: typeof DrawCommand) => void)(this, DrawCommand);
        this.field_1651 = undefined;
        this.field_259 = undefined;
        this.field_886 = undefined;
        this.field_1652 = undefined;
        this.field_699 = undefined;
        this.field_1653 = undefined;
    }

    // 789 obf: bootstrap.xv.b._bbn
    execute(): void {
        this.field_886!.method_631(this.field_1652);
        this.field_1651!.method_979(this.field_699, this.field_1653);
        this.field_259!.method_511();
    }
    static {
        Object.setPrototypeOf(this.prototype, DrawCommand.prototype);
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_67', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}

// 789 obf: bootstrap.xv.c
const method_4538 = () => {
    return new ParticleSystemBInstanceImpl();
};
