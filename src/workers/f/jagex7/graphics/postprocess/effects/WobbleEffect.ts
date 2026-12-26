import type { GLProgram } from '../../../hal/render/shaders/GLProgram';
import { mat4_ } from '../../../glMatrix/mat4';
import { Effect } from '../../runetek7/effects/Effect';
import { EffectId } from '../../runetek7/effects/EffectId';
import { EffectList } from '../../runetek7/effects/EffectList';
import { EffectType } from '../../runetek7/effects/EffectType';
import { ShaderElement } from '../../runetek7/materials/shaders/ShaderElement';
import { ShaderManager } from '../../runetek7/materials/shaders/ShaderManager';
import { ShaderType } from '../../runetek7/materials/shaders/ShaderType';
import { TextureUnits } from '../../runetek7/materials/textures/TextureUnits';
import { ScreenQuad } from '../../runetek7/renderer/ScreenQuad';

// 789 obf: f.ffy.a
// 789 obf: f.ffy
export class WobbleEffect extends Effect {
    // 789 obf: f._ehp
    readonly method_6500: () => number;

    // 789 obf: f._ehr
    readonly method_6501: () => number;

    // 789 obf: f._eht
    readonly method_6502: () => unknown;

    // 789 obf: f._ehv
    readonly method_6503: () => { getColorTexture: () => unknown; incRefCount: () => void; decRefCount: () => void } | null;

    // 789 obf: f._ehw
    readonly method_6504: () => boolean;

    // 789 obf: f._ehy
    readonly method_6436: () => unknown;

    // 789 obf: f._ehz
    readonly method_6437: (arg0: unknown) => void;

    // 789 obf: f._bfc
    readonly mainLogic: (arg0: number) => void;

    // 789 obf: f._efo
    override readonly method_6409: (arg0?: unknown) => void;

    // 789 obf: f._efq
    override readonly method_6411: (arg0?: unknown) => void;

    // 789 obf: f._efk
    override readonly enableInner: () => void;

    // 789 obf: f._efm
    override readonly disableInner: () => void;

    // 789 obf: f._cjr
    override readonly clearInner: () => void;

    // 789 obf: f._cjs
    readonly method_6416: () => void;

    // 789 obf: f._cju
    readonly perform: (
        arg0: {
            // 789 obf: f._gbs
            getTextureId: () => unknown;
        },
        arg1: unknown,
        arg2?: unknown,
        arg3?: unknown
    ) => void;

    // 789 obf: f.ffy.<init>
    constructor(arg0: {
        // 789 obf: f._bi
        field_8498: {
            method_6318: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => unknown;
            viewportWidth: number;
            viewportHeight: number;
            bindOnscreenFramebuffer: (arg0: unknown) => void;
            setViewport: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
            gl: WebGLRenderingContext;
            enableDepth: () => void;
            disableDepth: () => void;
            bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;
            method_6420: () => void;
            getCanvasWidth: () => number;
            getCanvasHeight: () => number;
            setBlendState: (arg0: boolean) => void;
        };
    }) {
        if (arg0.field_8498 === undefined) {
            throw new Error('2430 ');
        }

        let method_8038: (
            arg0: {
                // 789 obf: f._gbs
                getTextureId: () => unknown;
            },
            arg1: {
                // 789 obf: f._gbs
                getTextureId: () => unknown;
            },
            arg2: unknown
        ) => void;

        let var3: typeof arg0.field_8498;
        let var4 = 0;
        super({ field_8640: EffectId.field_8462 });
        var3 = arg0.field_8498;

        let var5 = -1;
        let var6 = -1;
        this.method_6500 = (): number => {
            return var5;
        };

        this.method_6501 = (): number => {
            return var6;
        };
        let var7: {
            // 789 obf: f._fpv
            getColorTexture: () => unknown;

            // 789 obf: f._qcr
            incRefCount: () => void;

            // 789 obf: f._qcs
            decRefCount: () => void;
        } | null = null;
        this.method_6502 = () => {
            if (var7 === null) {
                return null;
            }
            return var7.getColorTexture();
        };

        this.method_6503 = () => {
            return var7;
        };
        let var8: number[] | Float32Array<ArrayBufferLike> | null = null;
        const var9 = null;
        let var10: ScreenQuad | undefined = undefined;
        let var11: ScreenQuad | undefined = undefined;
        let var12 = false;
        this.method_6504 = (): boolean => {
            return var12;
        };
        const var13 = new EffectList([]);
        this.method_6436 = () => {
            return var13.isEnabled(EffectType.DEBUG_WOBBLE);
        };

        this.method_6437 = (arg0: unknown): void => {
            if (arg0) {
                var13.enable(EffectType.DEBUG_WOBBLE);
            } else {
                var13.disable(EffectType.DEBUG_WOBBLE);
            }
        };

        this.mainLogic = (arg0: number): void => {
            var4 = arg0;
        };

        const method_8037 = (arg0: number, arg1: number, arg2?: unknown): void => {
            const var1 = Math.floor(arg0);
            const var2_2 = Math.floor(arg1);
            let var3_2 = var7 === null;
            if (var5 !== var1 || var6 !== var2_2) {
                var5 = var1;
                var6 = var2_2;
                var3_2 = true;
            }
            if (var3_2) {
                this.disableInner();
                var7 = var3.method_6318(var5, var6, false, false, false) as {
                    // 789 obf: f._fpv
                    getColorTexture: () => unknown;

                    // 789 obf: f._qcr
                    incRefCount: () => void;

                    // 789 obf: f._qcs
                    decRefCount: () => void;
                } | null;
                var7!.incRefCount();
                var8 = mat4_.ortho(0, var5, 0, var6, 0.1, 5e3, var8);
                if (var10 === undefined) {
                    var10 = new ScreenQuad(var3);
                }
                (var10.set as ((arg0: number, arg1: number, arg2: number, arg3: number) => void) & typeof var10.set)(0, 0, var5, var6);
            }
        };

        this.method_6409 = (arg0?: unknown): void => {
            if (!this.isEnabled()) {
                throw new Error('2431 ');
            }
            method_8037(var3.viewportWidth, var3.viewportHeight);
            var3.bindOnscreenFramebuffer(var7);
            var3.setViewport(0, 0, var5, var6);
            var3.gl.clearColor(0, 0, 0, 0);
            var3.gl.clear(var3.gl.COLOR_BUFFER_BIT);
            var3.gl.depthFunc(var3.gl.LEQUAL);
            var12 = true;
        };

        this.method_6411 = (arg0?: unknown): void => {
            if (!this.isEnabled()) {
                throw new Error('2432 ');
            }
            var3.gl.depthFunc(var3.gl.LESS);
            var3.bindOnscreenFramebuffer(null);
            var12 = false;
        };

        this.enableInner = (): void => {};

        this.disableInner = (): void => {
            this.clearInner();
            if (var7 !== null) {
                var7.decRefCount();
                var7 = null;
            }
        };

        this.clearInner = (): void => {
            var12 = false;
        };

        this.method_6416 = (): void => {
            var12 = false;
        };

        this.perform = function perform(arg0, arg1: unknown, arg2?: unknown, arg3?: unknown): void {
            var3.enableDepth();
            (method_8038 as ((arg0_2: typeof arg0, arg1_2: unknown, arg2: typeof arg1) => void) & typeof method_8038)(
                arg0,
                this.method_6502(),
                arg1
            );
            var3.disableDepth();
        };

        method_8038 = (arg0, arg1, arg2: unknown): void => {
            const var1 = ShaderManager.getShader(ShaderType.field_8462.id, var13);
            ShaderManager.bindShader(var1, true);
            const var2 = var3.bindTexture(TextureUnits.field_8494, arg0.getTextureId(), var3.gl.TEXTURE_2D);
            var3.gl.uniform1i(var1.method_6368(ShaderElement.uColorTexture.id)!, var2);
            const var3_2 = var3.bindTexture(TextureUnits.field_8495, arg1.getTextureId(), var3.gl.TEXTURE_2D);
            var3.gl.uniform1i(var1.method_6368(ShaderElement.uWobbleTexture.id)!, var3_2);
            var3.gl.uniform1f(var1.method_6368(ShaderElement.uTime.id)!, var4);
            (method_8039 as ((arg0: {}, arg1: typeof arg2, arg2_2: typeof var8) => void) & typeof method_8039)(var1, arg2, var8);
            var3.method_6420();
        };

        const method_8039 = (arg0: GLProgram, arg1: unknown, arg2: number[] | Float32Array, arg3?: number[], arg4?: number[]): void => {
            var3.bindOnscreenFramebuffer(arg1);
            const var1 = var3.getCanvasWidth();
            const var2 = var3.getCanvasHeight();
            var3.setViewport(0, 0, var1, var2);
            if (arg4 !== undefined) {
                if (var11 === undefined) {
                    var11 = new ScreenQuad(var3);
                }
                const var3_2 = var5;
                const var4 = var6;
                arg4[1] = var2 - (arg4[1] + arg4[3]);

                if (arg3 !== undefined && (arg3[0] !== 0 || arg3[1] !== 0 || arg3[2] !== var3_2 || arg3[3] !== var4)) {
                    arg3[1] = var4 - (arg3[1] + arg3[3]);
                    const var5_2 = arg3[0] / var3_2;
                    const var6_2 = arg3[1] / var4;
                    const var7 = (arg3[0] + arg3[2]) / var3_2;
                    const var8 = (arg3[1] + arg3[3]) / var4;
                    var11.set(arg4[0], arg4[1], arg4[2], arg4[3], var5_2, var6_2, var7, var8);
                } else {
                    (var11.set as ((arg0: number, arg1: number, arg2: number, arg3: number) => void) & typeof var11.set)(
                        arg4[0],
                        arg4[1],
                        arg4[2],
                        arg4[3]
                    );
                }
                var11.bind();
                arg2 = mat4_.ortho(0, var1, 0, var2, 0.1, 5e3, var9);
            } else {
                var10!.bind();
            }
            var3.setBlendState(false);
            var3.gl.uniformMatrix4fv(arg0.method_6368(ShaderElement.uProjectionMatrix.id)!, false, arg2);
            var3.gl.vertexAttribPointer(arg0.getAttributeLocation(ShaderElement.aVertexPosition.id), 2, var3.gl.FLOAT, false, 16, 0);
            var3.gl.vertexAttribPointer(arg0.getAttributeLocation(ShaderElement.uTextureAtlas.id), 2, var3.gl.FLOAT, false, 16, 8);
            var3.gl.drawElements(var3.gl.TRIANGLES, 6, var3.gl.UNSIGNED_SHORT, 0);
        };
    }
}
