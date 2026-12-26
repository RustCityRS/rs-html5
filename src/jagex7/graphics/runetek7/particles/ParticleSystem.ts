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

// 858 obf: bootstrap.tj.b
type ParticleSystemBInstance = ParticleSystemBInstanceImpl;

// 858 obf: bootstrap.tj.m
const field_3088 = new Array<undefined>(100);
// 858 obf: bootstrap.tj.v
let field_3089 = 0;
// 858 obf: bootstrap.tj.e
const field_3090 = 8192;
// 858 obf: bootstrap.tj.g
const field_3091 = 256;
// 858 obf: bootstrap.tj.i
const field_3092 = new Uint16Array(field_3090 * (field_3091 + 1));
// 858 obf: bootstrap.tj.h
let field_3093 = 0;
// 858 obf: bootstrap.tj.o
let field_3094 = Number.MAX_VALUE;
let field_3095 = -Number.MAX_VALUE;
// 858 obf: bootstrap.tj.k
const field_3096 = Math.max(ParticleManager.field_547 / 16, 256);
// 858 obf: bootstrap.tj.a
const field_3097 = 2 * Math.PI;
// 858 obf: bootstrap.tj.j
let field_3098 = 0;
field_3098 += 12;
field_3098 += 4;
field_3098 += 16;
field_3098 += 2;
field_3098 += 2;
// 858 obf: bootstrap.tj.r
let field_3099 = -1;
// 858 obf: bootstrap.tj.t
let field_3100: ArrayBuffer | null = null;
// 858 obf: bootstrap.tj.u
let field_3101: Float32Array | null = null;
// 858 obf: bootstrap.tj.x
let field_3102: Uint8Array | null = null;
// 858 obf: bootstrap.tj.y
let field_3103 = -1;
// 858 obf: bootstrap.tj.s
const field_3104 = new EffectList();
// 858 obf: bootstrap.tj.q
const field_3105 = Math.sqrt(2);
// 858 obf: bootstrap.tj
export class ParticleSystem {
    // 858 obf: bootstrap.tj._bg
    field_33: {
        gl: WebGLRenderingContext;
        setBlendState: (arg0: boolean) => void;
        disableDepthMask: () => void;
        enableDepthMask: () => void;
        method_818: () => void;
        method_819: (arg0: number) => void;
        method_820: () => void;
        polygonMode: unknown;
        incrementActiveBatchesCount: () => void;
        incrementTrianglesCount: (arg0: number) => void;
        method_821: (arg0: number) => void;
        method_822: () => void;
    };
    // 858 obf: bootstrap.tj._tul
    private field_843: boolean;
    // 858 obf: bootstrap.tj._bol
    textureAtlasesInfo:
        | {
              destroy: () => void;
              hasSecondaryTextureInfos: () => unknown;
              getPrimaryTextureAtlas: () => unknown;
              getSecondaryTextureAtlas: () => unknown;
          }
        | undefined;
    // 858 obf: bootstrap.tj._tun
    private readonly field_844: IndexedList<ParticleEmitter>;
    // 858 obf: bootstrap.tj._tup
    private field_845: number;

    // 858 obf: bootstrap.tj.<init>
    constructor(arg0: {
        // 858 obf: bootstrap._bg
        field_33: unknown;
    }) {
        this.field_33 = arg0.field_33 as {
            gl: WebGLRenderingContext;
            setBlendState: (arg0: boolean) => void;
            disableDepthMask: () => void;
            enableDepthMask: () => void;
            method_818: () => void;
            method_819: (arg0: number) => void;
            method_820: () => void;
            polygonMode: unknown;
            incrementActiveBatchesCount: () => void;
            incrementTrianglesCount: (arg0: number) => void;
            method_821: (arg0: number) => void;
            method_822: () => void;
        };
        this.field_843 = false;
        this.textureAtlasesInfo = undefined;
        this.field_844 = new IndexedList<ParticleEmitter>();
        this.field_845 = 0;
        ParticleManager.method_503(this);
        this.method_805();
    }

    // 858 obf: bootstrap.tj._tur
    method_805(): undefined {
        if (field_3100 !== null) {
            return;
        }
        field_3099 = this.field_33.gl.createBuffer() as number;
        field_3100 = new ArrayBuffer(field_3096 * 4 * field_3098);
        field_3101 = new Float32Array(field_3100);
        field_3102 = new Uint8Array(field_3100);
        field_3103 = this.field_33.gl.createBuffer() as number;
        let var1: ArrayBuffer | undefined = new ArrayBuffer(field_3096 * 6 * 2);
        let var2: Uint16Array<ArrayBuffer> | undefined = new Uint16Array(var1);
        for (let var3 = 0; var3 < field_3096; var3++) {
            var2[var3 * 6 + 0] = var3 * 4 + 0;
            var2[var3 * 6 + 1] = var3 * 4 + 1;
            var2[var3 * 6 + 2] = var3 * 4 + 2;
            var2[var3 * 6 + 3] = var3 * 4 + 0;
            var2[var3 * 6 + 4] = var3 * 4 + 2;
            var2[var3 * 6 + 5] = var3 * 4 + 3;
            this.field_33.gl.bindBuffer(this.field_33.gl.ELEMENT_ARRAY_BUFFER, field_3103);
            this.field_33.gl.bufferData(this.field_33.gl.ELEMENT_ARRAY_BUFFER, var1, this.field_33.gl.STATIC_DRAW);
        }
        var1 = undefined;
        var2 = undefined;
    }

    // 858 obf: bootstrap.tj._ixy
    method_77(): number {
        return this.field_844.getSize();
    }

    // 858 obf: bootstrap.tj._mkg
    method_508(): number {
        return this.field_845;
    }

    // 858 obf: bootstrap.tj._iv
    destroy(): void;
    destroy(this: ParticleSystem): void {
        ParticleManager.method_504(this);
        if (this.textureAtlasesInfo !== undefined) {
            this.textureAtlasesInfo.destroy();
        }
        for (let var1 = this.field_844.getFirst(); var1 !== undefined; var1 = this.field_844.getNext()) {
            var1.destroy();
        }
    }

    // 858 obf: bootstrap.tj._rv
    mainLogic(): void {
        this.field_845 = 0;
        for (
            let var1 = this.field_844.getFirst() as {
                // 858 obf: bootstrap._tut
                field_828: boolean;

                // 858 obf: bootstrap._maz
                method_356: () => { method_65: () => number };

                // 858 obf: bootstrap._rv
                mainLogic: (arg0: boolean) => unknown;

                // 858 obf: bootstrap._iv
                destroy: () => void;

                // 858 obf: bootstrap._bvr
                getParticlesValue: () => { getSize: () => number };
            };
            var1 !== undefined;
            var1 = this.field_844.getNext() as {
                // 858 obf: bootstrap._tut
                field_828: boolean;

                // 858 obf: bootstrap._maz
                method_356: () => { method_65: () => number };

                // 858 obf: bootstrap._rv
                mainLogic: (arg0: boolean) => unknown;

                // 858 obf: bootstrap._iv
                destroy: () => void;

                // 858 obf: bootstrap._bvr
                getParticlesValue: () => { getSize: () => number };
            }
        ) {
            if (var1.field_828) {
                for (let var2 = 0; var2 < var1.method_356().method_65(); var2++) {
                    var1.mainLogic(true);
                }
                var1.field_828 = false;
            }
        }
        for (let var3 = this.field_844.getFirst(); var3 !== undefined; var3 = this.field_844.getNext()) {
            const var4 = var3.mainLogic(false);
            if (var4) {
                this.field_844.remove();
                var3.destroy();
            } else {
                this.field_845 += var3.getParticlesValue().getSize();
            }
        }
    }

    // 858 obf: bootstrap.tj._ij
    gatherDrawCommands(arg0: DrawableQueueManager, arg1: unknown): undefined {
        if (!this.method_806(arg1)) {
            return;
        }
        const var1 = EffectManager.getEffectState();
        const var2 = var1!.method_185(EffectId.field_223);
        let var3: unknown = undefined;
        if (var2) {
            var3 = this.method_808();
        } else {
            var3 = this.method_809();
        }
        if (var3 === undefined) {
            return;
        }
        if (arg0.isDrawGathering(arg0.drawRenderPassType)) {
            (
                this.method_557 as ((arg0_2: typeof arg0, arg1_2: number, arg2: typeof arg1, arg3: typeof var3) => void) &
                    typeof this.method_557
            )(arg0, arg0.drawRenderPassType, arg1, var3);
        }
        if (arg0.drawRenderPassType !== RenderPassType.field_223 && arg0.isDrawGathering(RenderPassType.field_223)) {
            var3 = this.method_808();
            if (var3 !== undefined) {
                (
                    this.method_557 as ((arg0_2: typeof arg0, arg1_2: number, arg2: typeof arg1, arg3: typeof var3) => void) &
                        typeof this.method_557
                )(arg0, RenderPassType.field_223, arg1, var3);
            }
        }
    }

    // 858 obf: bootstrap.tj._bsd
    method_557(
        arg0: DrawableQueueManager,
        arg1: number,
        arg2: unknown,
        arg3:
            | {
                  // 858 obf: bootstrap._bfv
                  getID: () => unknown;
              }
            | undefined
    ): void;
    method_557(
        this: ParticleSystem,
        arg0: DrawableQueueManager,
        arg1: number,
        arg2: unknown,
        arg3:
            | {
                  // 858 obf: bootstrap._bfv
                  getID: () => unknown;
              }
            | undefined
    ): void {
        const var1 = DrawCommandPool.allocate(DrawCommandType.field_469, method_3145);
        const var2 = EffectManager.getEffectState();
        const var3 = var2!.getEffect(EffectId.POINTLIGHT);
        const var4 = var3.method_369();
        (var1 as { shaderTypeID: unknown }).shaderTypeID = arg3!.getID();
        (var1 as { drawEyeDepth: number }).drawEyeDepth = arg0.drawEyeDepth;
        (var1 as { field_413: unknown }).field_413 = arg0.method_464();
        (var1 as { field_840: ParticleSystem }).field_840 = this;
        (
            var1 as {
                field_33: {
                    gl: WebGLRenderingContext;
                    setBlendState: (arg0: boolean) => void;
                    disableDepthMask: () => void;
                    enableDepthMask: () => void;
                    method_818: () => void;
                    method_819: (arg0: number) => void;
                    method_820: () => void;
                    polygonMode: unknown;
                    incrementActiveBatchesCount: () => void;
                    incrementTrianglesCount: (arg0: number) => void;
                    method_821: (arg0: number) => void;
                    method_822: () => void;
                };
            }
        ).field_33 = this.field_33;
        (var1 as { field_519: unknown }).field_519 = var3;
        (var1 as { field_841: unknown }).field_841 = var4;
        (var1 as { field_336: unknown }).field_336 = arg2;
        (
            var1 as {
                field_842:
                    | {
                          // 858 obf: bootstrap._bfv
                          getID: () => unknown;
                      }
                    | undefined;
            }
        ).field_842 = arg3;
        arg0.append2(arg1, var1);
    }

    // 858 obf: bootstrap.tj._ir
    method_806(arg0?: unknown): boolean {
        if (this.field_843) {
            this.method_812();
            this.field_843 = false;
        }
        return true;
    }

    // 858 obf: bootstrap.tj._tux
    method_807(arg0: number[]): boolean {
        field_3094 = Number.MAX_VALUE;
        field_3095 = -Number.MAX_VALUE;
        this.method_813(arg0);
        if (field_3094 === Number.MAX_VALUE) {
            return false;
        }
        this.method_814();
        return true;
    }

    // 858 obf: bootstrap.tj._tuz
    method_808(): GLProgram | undefined {
        const var1 = this.field_33.gl;
        const var2 = EffectManager.getEffectState();
        field_3104.reset();
        field_3104.enable(EffectType.field_223);
        if (this.textureAtlasesInfo !== undefined) {
            field_3104.enable(EffectType.TEXTURE_ATLAS);
            if (this.textureAtlasesInfo.hasSecondaryTextureInfos()) {
                field_3104.enable(EffectType.TEXTURE_ATLAS_SECONDARY);
            }
        }
        const var3 = ShaderManager.getShader(ShaderType.field_294.id, field_3104);
        const var4 = var3.getEffectList();
        if (field_3104.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY) && var4.isDisabled(EffectType.TEXTURE_ATLAS_SECONDARY)) {
            return undefined;
        }
        return var3;
    }

    // 858 obf: bootstrap.tj._tva
    method_809(): GLProgram | undefined {
        const var1 = this.field_33.gl;
        const var2 = EffectManager.getEffectState();
        field_3104.reset();
        if (this.textureAtlasesInfo !== undefined) {
            field_3104.enable(EffectType.TEXTURE_ATLAS);
            if (this.textureAtlasesInfo.hasSecondaryTextureInfos()) {
                field_3104.enable(EffectType.TEXTURE_ATLAS_SECONDARY);
            }
        }
        if (var2!.isEffectEnabled(EffectId.field_344)) {
            field_3104.enable(EffectType.DISTANCE_FOG);
        }
        const var3 = ShaderManager.getShader(ShaderType.field_294.id, field_3104);
        const var4 = var3.getEffectList();
        if (field_3104.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY) && var4.isDisabled(EffectType.TEXTURE_ATLAS_SECONDARY)) {
            return undefined;
        }
        return var3;
    }

    // 858 obf: bootstrap.tj._il
    mainDraw(arg0: ViewTransforms): undefined {
        if (!this.method_806(arg0)) {
            return;
        }
        const var1 = EffectManager.getEffectState();
        const var2 = var1!.method_185(EffectId.field_223);
        let var3: unknown = undefined;
        if (var2) {
            var3 = this.method_808();
        } else {
            var3 = this.method_809();
        }
        if (var3 === undefined) {
            return;
        }
        (this.method_468 as ((arg0_2: typeof arg0, arg1: typeof var3) => void) & typeof this.method_468)(arg0, var3);
    }

    // 858 obf: bootstrap.tj._tvc
    method_810(arg0?: unknown): void {
        this.field_33.setBlendState(true);
        this.field_33.disableDepthMask();
    }

    // 858 obf: bootstrap.tj._tvd
    method_811(arg0?: unknown): void {
        this.field_33.enableDepthMask();
    }

    // 858 obf: bootstrap.tj._bsj
    method_468(
        arg0: {
            // 858 obf: bootstrap._jko
            viewMatrix: number[];

            // 858 obf: bootstrap._jkt
            method_465: (arg0: { getEffectList: () => { isEnabled: (arg0: unknown) => unknown } } | undefined) => void;
        },
        arg1:
            | {
                  // 858 obf: bootstrap._uqi
                  getEffectList: () => { isEnabled: (arg0: number) => unknown };
              }
            | undefined
    ): undefined {
        if (!this.method_807(arg0.viewMatrix)) {
            return;
        }
        this.method_810();
        (ShaderManager.bindShader as ((arg0: typeof arg1, arg1_2: boolean) => void) & typeof ShaderManager.bindShader)(arg1, true);
        const var1 = arg1!.getEffectList();
        if (var1.isEnabled(EffectType.TEXTURE_ATLAS)) {
            (
                TextureAtlasManager.bindTextureAtlases as ((
                    arg0: {
                        destroy: () => void;
                        hasSecondaryTextureInfos: () => unknown;
                        getPrimaryTextureAtlas: () => unknown;
                        getSecondaryTextureAtlas: () => unknown;
                    },
                    arg1_2: typeof arg1
                ) => void) &
                    typeof TextureAtlasManager.bindTextureAtlases
            )(this.textureAtlasesInfo!, arg1);
        }
        if (var1.isEnabled(EffectType.DISTANCE_FOG)) {
            const var2 = EffectManager.getEffectState();
            var2!.method_446(EffectId.field_344, arg1);
        }
        arg0.method_465(arg1 as { getEffectList: () => { isEnabled: (arg0: unknown) => unknown } } | undefined);
        let var3 = 0;
        let var4 = 0;
        for (let var5 = field_3093 - 1; var5 >= 0; var5--) {
            const var6 = field_3092[var5 * (field_3091 + 1)];
            for (let var7 = 0; var7 < var6; var7++) {
                const var8 = ParticleManager.method_505(field_3092[var5 * (field_3091 + 1) + 1 + var7]);
                const var9 = var8.position;
                const var10 = var8.size;
                const var11 = var8.materialRgba;
                const var12 = var8.field_454;
                const var13 = var8.field_458;
                const var14 = var10 * field_3105;
                for (let var15 = 0; var15 < 4; var15++) {
                    let var16 = (var3 * 4 + var15) * field_3098;
                    let var17 = var16 / 4;
                    field_3101![var17++] = var9[0];
                    field_3101![var17++] = var9[1];
                    field_3101![var17++] = var9[2];
                    field_3101![var17++] = var14;
                    field_3101![var17++] = var14;
                    field_3101![var17++] = (var12 as typeof var12 & { method_791: () => number }).method_791();
                    field_3101![var17++] = (var12 as typeof var12 & { method_792: () => number }).method_792();
                    var16 += 28;
                    field_3102![var16++] = (var11 >> 24) & 255;
                    field_3102![var16++] = (var11 >> 16) & 255;
                    field_3102![var16++] = (var11 >> 8) & 255;
                    field_3102![var16++] = var11 & 255;
                    field_3102![var16++] = (var12 as typeof var12 & { method_793: () => unknown }).method_793() ? 1 : 0;
                    let var18 = (var13 * 256) / field_3097;
                    if (var15 === 0) {
                        var18 = (var18 + 160) % 256;
                    } else if (var15 === 1) {
                        var18 = (var18 + 224) % 256;
                    } else if (var15 === 2) {
                        var18 = (var18 + 32) % 256;
                    } else if (var15 === 3) {
                        var18 = (var18 + 96) % 256;
                    }

                    field_3102![var16++] = var18;
                    if (var15 === 0 || var15 === 3) {
                        field_3102![var16++] = 0;
                    } else {
                        field_3102![var16++] = 1;
                    }
                    if (var15 === 0 || var15 === 1) {
                        field_3102![var16++] = 0;
                    } else {
                        field_3102![var16++] = 1;
                    }
                }
                var3++;
                if (var3 === field_3096) {
                    (
                        this.method_815 as ((arg0_2: GLProgram | undefined, arg1: number, arg2: typeof arg0) => void) &
                            typeof this.method_815
                    )(arg1 as GLProgram | undefined, var3, arg0);
                    var4 += var3;
                    var3 = 0;
                }
            }
        }
        if (var3 > 0) {
            (this.method_815 as ((arg0_2: GLProgram | undefined, arg1: number, arg2: typeof arg0) => void) & typeof this.method_815)(
                arg1 as GLProgram | undefined,
                var3,
                arg0
            );
            var4 += var3;
            var3 = 0;
        }
        this.method_811();
        this.field_33.method_818();
        this.field_33.method_819(this.field_845 - var4);
    }

    // 858 obf: bootstrap.tj._tve
    method_812(): void {
        field_3089 = 0;
        for (
            let var1 = this.field_844.getFirst() as {
                // 858 obf: bootstrap._maz
                method_356: () => { getMaterialID: () => number };

                // 858 obf: bootstrap._ydl
                method_794: (arg0: unknown, arg1: unknown, arg2: unknown) => void;
            };
            var1 !== undefined;
            var1 = this.field_844.getNext() as {
                // 858 obf: bootstrap._maz
                method_356: () => { getMaterialID: () => number };

                // 858 obf: bootstrap._ydl
                method_794: (arg0: unknown, arg1: unknown, arg2: unknown) => void;
            }
        ) {
            const var2 = var1.method_356().getMaterialID();
            let var3: Material | undefined = undefined;
            if (var2 !== -1) {
                var3 = MaterialManager.getMaterial(var2);
            }
            if (var3 !== undefined) {
                (field_3088[field_3089++] as Material | undefined) = var3;
            }
        }
        field_3088.length = field_3089;
        if (this.textureAtlasesInfo !== undefined) {
            this.textureAtlasesInfo.destroy();
        }
        this.textureAtlasesInfo = TextureAtlasManager.createTextureAtlasesInfoFromMaterials(field_3088) as
            | {
                  destroy: () => void;
                  hasSecondaryTextureInfos: () => unknown;
                  getPrimaryTextureAtlas: () => unknown;
                  getSecondaryTextureAtlas: () => unknown;
              }
            | undefined;
        for (
            let var4 = this.field_844.getFirst() as {
                // 858 obf: bootstrap._maz
                method_356: () => { getMaterialID: () => number };

                // 858 obf: bootstrap._ydl
                method_794: (arg0: unknown, arg1: unknown, arg2: unknown) => void;
            };
            var4 !== undefined;
            var4 = this.field_844.getNext() as {
                // 858 obf: bootstrap._maz
                method_356: () => { getMaterialID: () => number };

                // 858 obf: bootstrap._ydl
                method_794: (arg0: unknown, arg1: unknown, arg2: unknown) => void;
            }
        ) {
            const var5 = var4.method_356().getMaterialID();
            let var6: Material | undefined = undefined;
            if (var5 !== -1) {
                var6 = MaterialManager.getMaterial(var5);
            }
            if (var6 !== undefined) {
                let var7 = this.textureAtlasesInfo!.getPrimaryTextureAtlas();
                if (var6.isHdr() && TextureManager.isTextureFloatSupported()) {
                    var7 = this.textureAtlasesInfo!.getSecondaryTextureAtlas();
                }
                var4.method_794(
                    (var7 as { getTextureSlotID: (arg0: number) => unknown }).getTextureSlotID(var5),
                    (var7 as { getTextureSize: (arg0: number) => unknown }).getTextureSize(var5),
                    (var7 as { isFloatTexture: () => unknown }).isFloatTexture()
                );
            } else {
                var4.method_794(0, 0, true);
            }
        }
    }

    // 858 obf: bootstrap.tj._tvf
    method_813(arg0: number[]): void {
        for (let var1 = this.field_844.getFirst(); var1 !== undefined; var1 = this.field_844.getNext()) {
            const var2 = var1.getParticlesValue();
            for (let var3 = var2.getFirst(); var3 !== undefined; var3 = var2.getNext()) {
                const var4 = var3.getPosition();
                var3.field_463 = -(arg0[2] * var4[0] + arg0[6] * var4[1] + arg0[10] * var4[2] + arg0[14]);
                if (var3.field_463 !== Infinity && var3.field_463 > 0) {
                    if (var3.field_463 < field_3094) {
                        field_3094 = var3.field_463;
                    }
                    if (var3.field_463 > field_3095) {
                        field_3095 = var3.field_463;
                    }
                }
            }
        }
    }

    // 858 obf: bootstrap.tj._tvg
    method_814(): void {
        const var1 = Math.max(1, Math.ceil((field_3095 - field_3094) / (field_3090 - 1)));
        for (let var2 = 0; var2 < field_3093; var2++) {
            field_3092[var2 * (field_3091 + 1)] = 0;
        }
        for (let var3 = this.field_844.getFirst(); var3 !== undefined; var3 = this.field_844.getNext()) {
            this.field_33.method_820();
            const var4 = var3.getParticlesValue();
            for (let var5 = var4.getFirst(); var5 !== undefined; var5 = var4.getNext()) {
                if (var5.field_463 !== Infinity && var5.field_463 > 0) {
                    const var6 = Math.floor((var5.field_463 - field_3094) / var1);
                    const var7 = field_3092[var6 * (field_3091 + 1)];
                    if (var7 < field_3091) {
                        field_3092[var6 * (field_3091 + 1)]++;
                        field_3092[var6 * (field_3091 + 1) + 1 + var7] = var5.getID();
                    }
                }
            }
        }
        field_3093 = Math.ceil((field_3095 - field_3094) / var1);
    }

    // 858 obf: bootstrap.tj._tvi
    method_815(arg0: GLProgram | undefined, arg1: number, arg2?: ViewTransforms): void {
        const var1 = this.field_33.gl;
        const var2 = arg0!.getEffectList();
        var1.bindBuffer(var1.ARRAY_BUFFER, field_3099);
        var1.bufferData(this.field_33.gl.ARRAY_BUFFER, field_3100, this.field_33.gl.DYNAMIC_DRAW);
        var1.vertexAttribPointer(arg0!.getAttributeLocation(ShaderElement.aVertexPosition.id), 3, var1.FLOAT, false, field_3098, 0);
        var1.vertexAttribPointer(arg0!.getAttributeLocation(ShaderElement.field_189.id), 4, var1.UNSIGNED_BYTE, true, field_3098, 28);
        if (var2.isEnabled(EffectType.TEXTURE_ATLAS)) {
            var1.vertexAttribPointer(arg0!.getAttributeLocation(ShaderElement.uTextureAtlas.id), 4, var1.FLOAT, false, field_3098, 12);
            var1.vertexAttribPointer(arg0!.getAttributeLocation(ShaderElement.field_202.id), 4, var1.UNSIGNED_BYTE, false, field_3098, 32);
        }
        var1.bindBuffer(var1.ELEMENT_ARRAY_BUFFER, field_3103);
        var1.drawElements(this.field_33.polygonMode as number, arg1 * 6, var1.UNSIGNED_SHORT, 0);
        this.field_33.incrementActiveBatchesCount();
        this.field_33.incrementTrianglesCount(arg1 * 2);
        this.field_33.method_821(arg1);
        this.field_33.method_822();
    }

    // 858 obf: bootstrap.tj._tvk
    method_537(arg0: unknown, arg1: number[], arg2: number[], arg3: number[], arg4?: boolean): undefined {
        if (!ParticleManager.method_501()) {
            return;
        }
        let var1: ParticleEmitter | undefined = undefined;
        for (let var2 = this.field_844.getFirst(); var2 !== undefined; var2 = this.field_844.getNext()) {
            if (var2.method_790() === arg0) {
                var1 = var2;
                break;
            }
        }
        if (var1 === undefined) {
            var1 = ParticleEmitter({ field_818: arg0 });
            this.field_844.method_499(var1);
            this.field_843 = true;
        }
        if (arg4 !== undefined && arg4 === true) {
            var1.method_795();
        }
        var1.method_804(arg1, arg2, arg3);
    }

    // 858 obf: bootstrap.tj._tvo
    method_816(arg0?: unknown, arg1?: unknown): void {}

    // 858 obf: bootstrap.tj._tvq
    method_817(): void {
        for (let var1 = this.field_844.getFirst(); var1 !== undefined; var1 = this.field_844.getNext()) {
            var1.destroy();
            (this.field_844.remove as ((arg0: typeof var1) => void) & typeof this.field_844.remove)(var1);
        }
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
// 858 obf: bootstrap.tj.b
class ParticleSystemBInstanceImpl {
    // 858 obf: bootstrap.tj.b._jtm
    field_840: { method_468: (arg0: undefined, arg1: undefined) => void } | undefined;
    // 858 obf: bootstrap.tj.b._bg
    field_33: { method_194: () => void } | undefined;
    // 858 obf: bootstrap.tj.b._bre
    field_519: { method_371: (arg0: undefined) => void } | undefined;
    // 858 obf: bootstrap.tj.b._tuu
    field_841: undefined;
    // 858 obf: bootstrap.tj.b._brh
    field_336: undefined;
    // 858 obf: bootstrap.tj.b._tuw
    field_842: undefined;
    // 858 obf: bootstrap.mp._brb
    shaderTypeID: unknown;
    // 858 obf: bootstrap.mp._duv
    field_312: unknown;
    // 858 obf: bootstrap.mp._bsf
    drawEyeDepth!: number;
    // 858 obf: bootstrap.mp._fzp
    field_412!: boolean;
    // 858 obf: bootstrap.mp._ozu
    field_413!: number;
    // 858 obf: bootstrap.mp._fzr
    field_414!: boolean;

    // 858 obf: bootstrap.tj.b.<init>
    constructor() {
        (BrowserRuntime.method_15 as (arg0: ParticleSystemBInstance, arg1: typeof DrawCommand) => void)(this, DrawCommand);
        this.field_840 = undefined;
        this.field_33 = undefined;
        this.field_519 = undefined;
        this.field_841 = undefined;
        this.field_336 = undefined;
        this.field_842 = undefined;
    }

    // 858 obf: bootstrap.tj.b._bcc
    execute(): void {
        this.field_519!.method_371(this.field_841);
        this.field_840!.method_468(this.field_336, this.field_842);
        this.field_33!.method_194();
    }
    static {
        Object.setPrototypeOf(this.prototype, DrawCommand.prototype);
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_9', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}

// 858 obf: bootstrap.tj.c
const method_3145 = () => {
    return new ParticleSystemBInstanceImpl();
};
