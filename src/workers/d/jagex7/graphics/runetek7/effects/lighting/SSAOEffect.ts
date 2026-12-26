import type { GLProgram } from '../../../../hal/render/shaders/GLProgram';
import { mat4_ } from '../../../../glMatrix/mat4';
import { vec3 } from '../../../../glMatrix/vec3';
import { Texture2D } from '../../../../hal/render/textures/Texture2D';
import { ShaderElement } from '../../materials/shaders/ShaderElement';
import { ShaderManager } from '../../materials/shaders/ShaderManager';
import { ShaderType } from '../../materials/shaders/ShaderType';
import { TextureUnits } from '../../materials/textures/TextureUnits';
import { ScreenQuad } from '../../renderer/ScreenQuad';
import { Effect } from '../Effect';
import { EffectId } from '../EffectId';
import { EffectList } from '../EffectList';
import { EffectType } from '../EffectType';

// 831 obf: d.eao.a
// 831 obf: d.eao
export class SSAOEffect extends Effect {
    // 831 obf: d._qcu
    readonly method_5646: () => number;

    // 831 obf: d._qcw
    readonly method_5647: () => number;

    // 831 obf: d._qcx
    readonly method_5648: () => unknown;

    // 831 obf: d._qcy
    readonly method_5649: () => { getColorTexture: () => unknown; incRefCount: () => void; decRefCount: () => void } | null;

    // 831 obf: d._qcz
    readonly method_5650: () => unknown;

    // 831 obf: d._qdb
    readonly method_5651: () => unknown;

    // 831 obf: d._qdd
    readonly method_5652: () => boolean;

    // 831 obf: d._ehy
    readonly method_5512: () => unknown;

    // 831 obf: d._ehz
    readonly method_5513: (arg0: unknown) => void;

    // 831 obf: d._bfc
    readonly mainLogic: (arg0: number) => void;

    // 831 obf: d._efo
    override readonly method_5496: () => void;

    // 831 obf: d._efq
    override readonly method_5498: (arg0?: unknown) => void;

    // 831 obf: d._efk
    override readonly enableInner: () => void;

    // 831 obf: d._efm
    override readonly disableInner: () => void;

    // 831 obf: d._cjr
    override readonly clearInner: () => void;

    // 831 obf: d._cjs
    readonly method_5514: () => void;

    // 831 obf: d._internal_cju
    readonly perform: (
        arg0: {
            // 831 obf: d._gbs
            getTextureId: () => unknown;
        },
        arg1: unknown,
        arg2?: unknown,
        arg3?: unknown
    ) => void;

    // 831 obf: d.eao.<init>
    constructor(arg0: {
        // 831 obf: d._bi
        field_7452: {
            method_5505: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => unknown;
            gl: WebGLRenderingContext;
            viewportWidth: number;
            viewportHeight: number;
            bindOnscreenFramebuffer: (
                arg0: { getColorTexture: () => unknown; incRefCount: () => void; decRefCount: () => void } | null
            ) => void;
            setViewport: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
            enableDepth: () => void;
            disableDepth: () => void;
            bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;
            method_5506: () => void;
            getCanvasWidth: () => number;
            getCanvasHeight: () => number;
            setBlendState: (arg0: boolean) => void;
        };
    }) {
        if (arg0.field_7452 === undefined) {
            throw new Error('2057 ');
        }

        let method_8072: (
            arg0: Texture2D,
            arg1: { getColorTexture: () => unknown; incRefCount: () => void; decRefCount: () => void } | null
        ) => void;
        let method_8073: (
            arg0: {
                // 831 obf: d._gbs
                getTextureId: () => unknown;
            },
            arg1: unknown,
            arg2: number,
            arg3: number
        ) => void;
        let method_8074: (
            arg0: {
                // 831 obf: d._gbs
                getTextureId: () => unknown;
            },
            arg1: {
                // 831 obf: d._gbs
                getTextureId: () => unknown;
            },
            arg2: unknown
        ) => void;

        let var5: typeof arg0.field_7452;
        let var6 = 0;
        super({ field_7473: EffectId.field_7256 });
        var5 = arg0.field_7452;

        let var7 = -1;
        let var8 = -1;
        this.method_5646 = (): number => {
            return var7;
        };

        this.method_5647 = (): number => {
            return var8;
        };
        let var9: {
            // 831 obf: d._fpv
            getColorTexture: () => unknown;

            // 831 obf: d._qcr
            incRefCount: () => void;

            // 831 obf: d._qcs
            decRefCount: () => void;
        } | null = null;
        let var10: {
            // 831 obf: d._fpv
            getColorTexture: () => unknown;

            // 831 obf: d._qcr
            incRefCount: () => void;

            // 831 obf: d._qcs
            decRefCount: () => void;
        } | null = null;
        let var11: {
            // 831 obf: d._fpv
            getColorTexture: () => unknown;

            // 831 obf: d._qcr
            incRefCount: () => void;

            // 831 obf: d._qcs
            decRefCount: () => void;
        } | null = null;
        let var12: {
            // 831 obf: d._qcr
            incRefCount: () => void;

            // 831 obf: d._qcs
            decRefCount: () => void;

            // 831 obf: d._fpv
            getColorTexture: () => { getTextureId: () => unknown };
        } | null = null;
        let var13: Texture2D | null = null;
        this.method_5648 = () => {
            if (var9 === null) {
                return null;
            }
            return var9.getColorTexture();
        };

        this.method_5649 = () => {
            return var9;
        };

        this.method_5650 = () => {
            if (var10 === null) {
                return null;
            }
            return var10.getColorTexture();
        };

        this.method_5651 = () => {
            if (var11 === null) {
                return null;
            }
            return var11.getColorTexture();
        };
        let var14: number[] | Float32Array<ArrayBufferLike> | null = null;
        const var15 = null;
        let var16: ScreenQuad | undefined = undefined;
        let var17: ScreenQuad | undefined = undefined;
        let var18 = false;
        this.method_5652 = (): boolean => {
            return var18;
        };
        const var19 = new EffectList([]);
        this.method_5512 = () => {
            return var19.isEnabled(EffectType.SSAO);
        };

        this.method_5513 = (arg0: unknown): void => {
            if (arg0) {
                var19.enable(EffectType.SSAO);
            } else {
                var19.disable(EffectType.SSAO);
            }
        };

        this.mainLogic = (arg0: number): void => {
            var6 = arg0;
        };

        const method_8071 = (arg0: number, arg1: number, arg2?: unknown): void => {
            const var1 = Math.floor(arg0);
            const var2 = Math.floor(arg1);
            let var3 = var9 === null || var10 === null || var11 === null || var12 === null;
            if (var7 !== var1 || var8 !== var2) {
                var7 = var1;
                var8 = var2;
                var3 = true;
            }
            if (var3) {
                this.disableInner();
                var9 = var5.method_5505(var7, var8, true, false, true) as {
                    // 831 obf: d._fpv
                    getColorTexture: () => unknown;

                    // 831 obf: d._qcr
                    incRefCount: () => void;

                    // 831 obf: d._qcs
                    decRefCount: () => void;
                } | null;
                var9!.incRefCount();
                var10 = var5.method_5505(var7, var8, true, false, false) as {
                    // 831 obf: d._fpv
                    getColorTexture: () => unknown;

                    // 831 obf: d._qcr
                    incRefCount: () => void;

                    // 831 obf: d._qcs
                    decRefCount: () => void;
                } | null;
                var10!.incRefCount();
                var11 = var5.method_5505(var7 * 0.75, var8 * 0.75, true, false, false) as {
                    // 831 obf: d._fpv
                    getColorTexture: () => unknown;

                    // 831 obf: d._qcr
                    incRefCount: () => void;

                    // 831 obf: d._qcs
                    decRefCount: () => void;
                } | null;
                var11!.incRefCount();
                var12 = var5.method_5505(var7 * 0.75, var8 * 0.75, true, false, false) as {
                    // 831 obf: d._qcr
                    incRefCount: () => void;

                    // 831 obf: d._qcs
                    decRefCount: () => void;

                    // 831 obf: d._fpv
                    getColorTexture: () => { getTextureId: () => unknown };
                } | null;
                var12!.incRefCount();
                var14 = mat4_.ortho(0, var7, 0, var8, 0.1, 5e3, var14);
                if (var16 === undefined) {
                    var16 = new ScreenQuad(var5);
                }
                (var16.set as ((arg0: number, arg1: number, arg2: number, arg3: number) => void) & typeof var16.set)(0, 0, var7, var8);
            }
            if (var13 === null) {
                const var4_2 = new Uint8Array(65536);
                const var5_2 = vec3.create();
                for (let var6 = 0; var6 < 16384; var6++) {
                    var5_2[0] = Math.random();
                    var5_2[1] = Math.random();
                    var5_2[2] = Math.random();
                    vec3.normalize(var5_2);
                    var4_2[var6 * 4 + 0] = var5_2[0] * 255;
                    var4_2[var6 * 4 + 1] = var5_2[1] * 255;
                    var4_2[var6 * 4 + 2] = var5_2[2] * 255;
                    var4_2[var6 * 4 + 3] = 255;
                }
                var13 = new (
                    Texture2D as (new (arg0: typeof var5, arg1: number, arg2: number, arg3: typeof var4_2, arg4: boolean) => Texture2D) &
                        typeof Texture2D
                )(var5, 128, 128, var4_2, false);
                var13.uploadState(var5.gl.REPEAT);
            }
        };

        this.method_5496 = (): void => {
            if (!this.isEnabled()) {
                throw new Error('2058 ');
            }
            method_8071(var5.viewportWidth, var5.viewportHeight);
            var5.bindOnscreenFramebuffer(var9);
            var5.setViewport(0, 0, var7, var8);
            var5.gl.clearColor(0, 0, 0, 0);
            var5.gl.clear(var5.gl.COLOR_BUFFER_BIT);
            var5.gl.depthFunc(var5.gl.LEQUAL);
            var18 = true;
        };

        this.method_5498 = (arg0?: unknown): void => {
            if (!this.isEnabled()) {
                throw new Error('2059 ');
            }
            var5.gl.depthFunc(var5.gl.LESS);
            var5.bindOnscreenFramebuffer(null);
            var18 = false;
        };

        this.enableInner = (): void => {};

        this.disableInner = (): void => {
            this.clearInner();
            if (var9 !== null) {
                var9.decRefCount();
                var9 = null;
                var10!.decRefCount();
                var10 = null;
                var11!.decRefCount();
                var11 = null;
                var12!.decRefCount();
                var12 = null;
            }
        };

        this.clearInner = (): void => {
            var18 = false;
        };

        this.method_5514 = (): void => {
            var18 = false;
        };

        this.perform = (arg0, arg1: unknown, arg2?: unknown, arg3?: unknown): void => {
            var5.enableDepth();
            method_8072(var9!.getColorTexture() as Texture2D, var10);
            method_8073(
                var10!.getColorTexture() as {
                    // 831 obf: d._gbs
                    getTextureId: () => unknown;
                },
                var11,
                1 / (var10!.getColorTexture() as { getWidth: () => number }).getWidth(),
                0
            );
            method_8073(
                var11!.getColorTexture() as {
                    // 831 obf: d._gbs
                    getTextureId: () => unknown;
                },
                var12,
                0,
                1 / (var11!.getColorTexture() as { getHeight: () => number }).getHeight()
            );
            method_8074(arg0, var12!.getColorTexture(), arg1);
            var5.disableDepth();
        };

        method_8072 = (
            arg0: Texture2D,
            arg1: { getColorTexture: () => unknown; incRefCount: () => void; decRefCount: () => void } | null
        ): void => {
            const var1 = ShaderManager.getShader(ShaderType.field_7256.id, undefined);
            ShaderManager.bindShader(var1, true);
            const var2 = var5.bindTexture(TextureUnits.field_7481, arg0.getTextureId(), var5.gl.TEXTURE_2D);
            var5.gl.uniform1i(var1.method_5477(ShaderElement.uColorTexture.id)!, var2);
            const var3 = var5.bindTexture(TextureUnits.field_7482, var13!.getTextureId(), var5.gl.TEXTURE_2D);
            var5.gl.uniform1i(var1.method_5477(ShaderElement.uWobbleTexture.id)!, var3);
            const var4 = 1 / Math.max(arg0.getWidth(), arg0.getHeight());
            var5.gl.uniform1f(var1.method_5477(ShaderElement.field_7300.id)!, var4);
            (method_8075 as ((arg0: {}, arg1_2: typeof arg1, arg2: typeof var14) => void) & typeof method_8075)(var1, arg1, var14);
            var5.method_5506();
        };

        method_8073 = (arg0, arg1: unknown, arg2: number, arg3: number): void => {
            const var1 = ShaderManager.getShader(ShaderType.field_7432.id, undefined);
            ShaderManager.bindShader(var1, true);
            const var2 = var5.bindTexture(TextureUnits.field_7481, arg0.getTextureId(), var5.gl.TEXTURE_2D);
            var5.gl.uniform1i(var1.method_5477(ShaderElement.uColorTexture.id)!, var2);
            var5.gl.uniform2f(var1.method_5477(ShaderElement.uTextureStep.id)!, arg2, arg3);
            (method_8075 as ((arg0: {}, arg1_2: typeof arg1, arg2: typeof var14) => void) & typeof method_8075)(var1, arg1, var14);
            var5.method_5506();
        };

        method_8074 = (arg0, arg1, arg2: unknown): void => {
            const var1 = ShaderManager.getShader(ShaderType.field_7444.id, var19);
            ShaderManager.bindShader(var1, true);
            const var2 = var5.bindTexture(TextureUnits.field_7481, arg0.getTextureId(), var5.gl.TEXTURE_2D);
            var5.gl.uniform1i(var1.method_5477(ShaderElement.uColorTexture.id)!, var2);
            const var3 = var5.bindTexture(TextureUnits.field_7482, arg1.getTextureId(), var5.gl.TEXTURE_2D);
            var5.gl.uniform1i(var1.method_5477(ShaderElement.uWobbleTexture.id)!, var3);
            (method_8075 as ((arg0: {}, arg1: typeof arg2, arg2_2: typeof var14) => void) & typeof method_8075)(var1, arg2, var14);
            var5.method_5506();
        };

        const method_8075 = (arg0: GLProgram, arg1: unknown, arg2: number[] | Float32Array, arg3?: number[], arg4?: number[]): void => {
            var5.bindOnscreenFramebuffer(
                arg1 as { getColorTexture: () => unknown; incRefCount: () => void; decRefCount: () => void } | null
            );
            const var1 = var5.getCanvasWidth();
            const var2 = var5.getCanvasHeight();
            var5.setViewport(0, 0, var1, var2);
            if (arg4 !== undefined) {
                if (var17 === undefined) {
                    var17 = new ScreenQuad(var5);
                }
                const var3 = var7;
                const var4 = var8;
                arg4[1] = var2 - (arg4[1] + arg4[3]);

                if (arg3 !== undefined && (arg3[0] !== 0 || arg3[1] !== 0 || arg3[2] !== var3 || arg3[3] !== var4)) {
                    arg3[1] = var4 - (arg3[1] + arg3[3]);
                    const var5_2 = arg3[0] / var3;
                    const var6 = arg3[1] / var4;
                    const var7_2 = (arg3[0] + arg3[2]) / var3;
                    const var8_2 = (arg3[1] + arg3[3]) / var4;
                    var17.set(arg4[0], arg4[1], arg4[2], arg4[3], var5_2, var6, var7_2, var8_2);
                } else {
                    (var17.set as ((arg0: number, arg1: number, arg2: number, arg3: number) => void) & typeof var17.set)(
                        arg4[0],
                        arg4[1],
                        arg4[2],
                        arg4[3]
                    );
                }
                var17.bind();
                arg2 = mat4_.ortho(0, var1, 0, var2, 0.1, 5e3, var15);
            } else {
                var16!.bind();
            }
            var5.setBlendState(false);
            var5.gl.uniformMatrix4fv(arg0.method_5477(ShaderElement.uProjectionMatrix.id)!, false, arg2);
            var5.gl.vertexAttribPointer(arg0.getAttributeLocation(ShaderElement.aVertexPosition.id), 2, var5.gl.FLOAT, false, 16, 0);
            var5.gl.vertexAttribPointer(arg0.getAttributeLocation(ShaderElement.uTextureAtlas.id), 2, var5.gl.FLOAT, false, 16, 8);
            var5.gl.drawElements(var5.gl.TRIANGLES, 6, var5.gl.UNSIGNED_SHORT, 0);
        };
    }
}
