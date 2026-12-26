import type { Framebuffer } from '../../../../hal/render/rendertargets/Framebuffer';
import type { GLProgram } from '../../../../hal/render/shaders/GLProgram';
import type { EffectState } from '../EffectState';
import { mat4 } from '../../../../glMatrix/mat4';
import { ShaderElement } from '../../materials/shaders/ShaderElement';
import { ShaderManager } from '../../materials/shaders/ShaderManager';
import { ShaderType } from '../../materials/shaders/ShaderType';
import { TextureUnits } from '../../materials/textures/TextureUnits';
import { ScreenQuad } from '../../renderer/ScreenQuad';
import { Effect } from '../Effect';
import { EffectId } from '../EffectId';
import { ShadowQuality } from './ShadowQuality';

// 783 obf: bootstrap.ug.b
// 783 obf: bootstrap.ug
export class SunLightShadows extends Effect {
    // 783 obf: bootstrap._ecr
    readonly method_978: () => number;

    // 783 obf: bootstrap._ect
    readonly method_979: (arg0: number) => void;

    // 783 obf: bootstrap._ecu
    readonly method_980: (arg0: number) => void;

    // 783 obf: bootstrap._ecv
    readonly method_981: (arg0: number) => void;

    // 783 obf: bootstrap._ecx
    readonly method_982: () => number;

    // 783 obf: bootstrap._ecy
    readonly method_983: (arg0: number) => void;

    // 783 obf: bootstrap._ecz
    readonly method_984: () => number;

    // 783 obf: bootstrap._edb
    readonly method_985: (arg0: number) => void;

    // 783 obf: bootstrap._edd
    readonly method_986: (arg0: number) => void;

    // 783 obf: bootstrap._ede
    readonly method_987: (arg0: number) => void;

    // 783 obf: bootstrap._edg
    readonly method_988: () => number;

    // 783 obf: bootstrap._edh
    readonly method_989: () => number;

    // 783 obf: bootstrap._edi
    readonly method_990: (arg0: number) => void;

    // 783 obf: bootstrap._edm
    readonly field_1187: number;

    // 783 obf: bootstrap._edo
    readonly field_1188: number;

    // 783 obf: bootstrap._edp
    readonly field_1189: number;

    // 783 obf: bootstrap._edq
    readonly method_991: () => number;

    // 783 obf: bootstrap._eds
    readonly method_643: (arg0: number) => void;

    // 783 obf: bootstrap._edt
    readonly method_992: () => boolean;

    // 783 obf: bootstrap._edv
    readonly method_993: () => unknown;

    // 783 obf: bootstrap._edx
    readonly method_994: () => unknown;

    // 783 obf: bootstrap._edy
    readonly method_995: () => Float32Array;

    // 783 obf: bootstrap._edz
    readonly method_996: () => void;

    // 783 obf: bootstrap._eeb
    readonly method_997: () => void;

    // 783 obf: bootstrap._dnh
    override readonly method_699: () => void;

    // 783 obf: bootstrap._dnj
    override readonly method_700: () => void;

    // 783 obf: bootstrap._cxk
    override readonly clearInner: () => void;

    // 783 obf: bootstrap._cxl
    readonly method_722: () => void;

    // 783 obf: bootstrap._dnk
    override readonly method_704: (arg0: {
        // 783 obf: bootstrap._eed
        field_1185: unknown;
        // 783 obf: bootstrap._eef
        field_1186: Float32Array | number[];
    }) => void;

    // 783 obf: bootstrap._eeh
    readonly method_998: (arg0: GLProgram) => void;

    // 783 obf: bootstrap._eel
    readonly method_999: (
        arg0: {
            // 783 obf: bootstrap.bindTexture
            bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;
            // 783 obf: bootstrap.gl
            gl: WebGLRenderingContext;

            // 783 obf: bootstrap._lua
            method_713: () => void;

            // 783 obf: bootstrap._lty
            bindOnscreenFramebuffer: (arg0: unknown) => void;

            // 783 obf: bootstrap._lsd
            getCanvasWidth: () => number;

            // 783 obf: bootstrap._lse
            getCanvasHeight: () => number;

            // 783 obf: bootstrap._lsm
            method_710: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

            // 783 obf: bootstrap._lsk
            setBlendState: (arg0: boolean) => void;
        },
        arg1: {
            // 783 obf: bootstrap._esf
            method_180: () => unknown;
        },
        arg2: unknown,
        arg3: number,
        arg4: number,
        arg5: number,
        arg6: number
    ) => void;

    // 783 obf: bootstrap._dnm
    override readonly method_706: () => void;

    // 783 obf: bootstrap._eem
    readonly method_1000: () => unknown;

    // 783 obf: bootstrap.ug.<init>
    constructor(arg0: {
        // 783 obf: bootstrap._bh
        field_159: {
            method_709: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;
            method_809: () => void;
            bindOnscreenFramebuffer: (arg0: Framebuffer | null) => void;
            method_710: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
            gl: WebGLRenderingContext;
            method_956: () => boolean;
            bindTexture: (arg0: unknown, arg1: undefined, arg2: number) => number;
        };
        // 783 obf: bootstrap._ecp
        field_1184: EffectState;
    }) {
        if (arg0.field_159 === undefined) {
            throw new Error('1018 ');
        }

        let var2: typeof arg0.field_159;
        let var3: EffectState;
        super({ field_916: EffectId.field_370 });
        const var1 = this;
        var2 = arg0.field_159;
        var3 = arg0.field_1184;

        let var4 = 2048;
        this.method_978 = (): number => var4;

        this.method_979 = function method_4247(arg0: number): void {
            var4 = arg0;
            this.method_997();
            this.method_996();
        };
        let var5: number;
        let var6: Framebuffer | null = null;
        let var7 = 0.5;
        this.method_980 = (arg0: number): void => {
            var7 = arg0;
        };
        let var8: number;
        this.method_981 = (arg0: number): void => {
            var8 = arg0;
        };

        this.method_982 = (): number => var8;
        let var9: number;
        this.method_983 = (arg0: number): void => {
            var9 = arg0;
        };

        this.method_984 = (): number => {
            return var9;
        };
        let var10 = 0.008;
        this.method_985 = (arg0: number): void => {
            var10 = arg0;
        };
        let var11 = 1.1;
        this.method_986 = (arg0: number): void => {
            var11 = arg0;
        };
        let var12 = 4;
        this.method_987 = (arg0: number): void => {
            var12 = arg0;
        };
        const var13 = new Float32Array(4);
        this.method_988 = (): number => {
            return ShadowQuality.field_1182;
        };
        let var14 = ShadowQuality.field_1182;
        this.method_989 = (): number => var14;

        this.method_990 = (arg0: number): void => {
            const selector = arg0;
            if (selector === ShadowQuality.LOW) {
                this.method_979(1024);
            } else if (selector === ShadowQuality.field_1182 || selector === ShadowQuality.HIGH) {
                this.method_979(2048);
            } else if (selector === (ShadowQuality as typeof ShadowQuality & { field_1190: number }).field_1190) {
                this.method_979(4096);
            } else {
                var14 = ShadowQuality.field_1182;
                this.method_979(2048);
            }
            var14 = arg0;
        };
        this.field_1187 = 0;
        this.field_1188 = 1;
        this.field_1189 = 2;
        let var15 = this.field_1189;
        this.method_991 = (): number => var15;

        this.method_643 = (arg0: number): void => {
            var15 = arg0;
        };
        let var16 = false;
        this.method_992 = (): boolean => {
            return var16;
        };
        let var17: unknown;
        this.method_993 = () => {
            return var17;
        };
        let var18: Float32Array | number[];
        this.method_994 = () => {
            return var18;
        };
        const var19 = mat4.create();
        this.method_995 = () => var19;
        let var20: GLProgram | null = null;
        this.method_996 = function method_4248(): void {
            if (var4 !== var5) {
                this.method_997();
                var5 = var4;
                var6 = var2.method_709(var5, var5, true, false, false);
                var6.method_65();
            }
        };

        this.method_997 = (): void => {
            var5 = -1;
            if (var6 !== null) {
                var6.method_66();
                var6 = null;
            }
        };

        this.method_699 = function method_4249(): void {
            this.method_996();
        };

        this.method_700 = function method_4250(): void {
            this.method_997();
            var1.clearInner();
        };
        let baseQuadBuffer: ScreenQuad | undefined;
        const filterProjection = mat4.create();
        this.clearInner = (): void => {
            baseQuadBuffer?.releaseResources();
            baseQuadBuffer = undefined;
            var20 = null;
        };

        this.method_722 = (): void => {
            var20 = null;
        };

        this.method_704 = (arg0): void => {
            if (!this.isEnabled() || var16) {
                throw new Error('1019 ');
            }
            var2.method_809();
            var2.bindOnscreenFramebuffer(var6);
            var2.method_710(0, 0, var5, var5);
            var2.gl.clearColor(1, 1, 1, 1);
            var2.gl.clear(var2.gl.COLOR_BUFFER_BIT | var2.gl.DEPTH_BUFFER_BIT);
            var3.method_1001();
            var17 = arg0.field_1185;
            var18 = arg0.field_1186;
            (
                mat4.method_598 as ((
                    arg0: Float32Array<ArrayBufferLike> | number[],
                    arg1: typeof var17,
                    arg2: typeof var19
                ) => number[] | Float32Array<ArrayBufferLike>) &
                    typeof mat4.method_598
            )(var18, var17, var19);
            var16 = true;
            var2.gl.enable(var2.gl.POLYGON_OFFSET_FILL);
            var2.gl.polygonOffset(var11, var12);
            var2.gl.enable(var2.gl.DEPTH_TEST);
            if (var2.method_956()) {
                var2.gl.colorMask(false, false, false, false);
            }
        };

        this.method_998 = function method_4251(arg0: GLProgram): void {
            if (arg0 !== var20) {
                const var1 = this.method_1000();
                const var2_2 = (
                    var2.bindTexture as ((
                        arg0: { readonly field_140: 8 },
                        arg1: unknown,
                        arg2: number
                    ) => ReturnType<typeof var2.bindTexture>) &
                        typeof var2.bindTexture
                )(TextureUnits.field_151, var1 ? (var1 as { method_180: () => unknown }).method_180() : undefined, var2.gl.TEXTURE_2D);
                arg0.method_664(ShaderElement.field_253, var2_2);
                arg0.method_664(ShaderElement.field_251, var7);
                var13[0] = var8;
                var13[1] = 1 / var9;
                var13[2] = var10;
                var13[3] = 1 / var4;
                arg0.method_664(ShaderElement.field_254, var13);
                var20 = arg0;
            }
        };

        const method_7470 = (
            arg0: {
                // 783 obf: bootstrap._lty
                bindOnscreenFramebuffer: (arg0: unknown) => void;

                // 783 obf: bootstrap._lsd
                getCanvasWidth: () => number;

                // 783 obf: bootstrap._lse
                getCanvasHeight: () => number;

                // 783 obf: bootstrap._lsm
                method_710: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

                // 783 obf: bootstrap._lsk
                setBlendState: (arg0: boolean) => void;
                // 783 obf: bootstrap.gl
                gl: WebGLRenderingContext;
            },
            arg1: GLProgram,
            arg2: unknown
        ): void => {
            arg0.bindOnscreenFramebuffer(arg2);
            const var1 = arg0.getCanvasWidth();
            const var2 = arg0.getCanvasHeight();
            arg0.method_710(0, 0, var1, var2);
            baseQuadBuffer ??= new ScreenQuad(arg0);
            baseQuadBuffer.set(0, 0, var1, var2, 0, 0, 1, 1);
            baseQuadBuffer.bind();
            const var3 = mat4.ortho(0, var1, 0, var2, 0.1, 5e3, filterProjection);
            arg0.setBlendState(false);
            arg0.gl.uniformMatrix4fv(arg1.method_658(ShaderElement.field_229.id)!, false, var3);
            arg0.gl.vertexAttribPointer(arg1.method_660(ShaderElement.field_348.id), 2, arg0.gl.FLOAT, false, 16, 0);
            arg0.gl.vertexAttribPointer(arg1.method_660(ShaderElement.field_355.id), 2, arg0.gl.FLOAT, false, 16, 8);
            arg0.gl.drawElements(arg0.gl.TRIANGLES, 6, arg0.gl.UNSIGNED_SHORT, 0);
        };

        this.method_999 = (arg0, arg1, arg2: unknown, arg3: number, arg4: number, arg5: number, arg6: number): void => {
            const var1 = ShaderManager.method_682(ShaderType.field_898.id, undefined);
            ShaderManager.method_695(var1, true);
            const var2 = arg0.bindTexture(TextureUnits.field_152, arg1.method_180(), arg0.gl.TEXTURE_2D);
            arg0.gl.uniform1i(var1.method_658(ShaderElement.field_276.id)!, var2);
            arg0.gl.uniform4f(var1.method_658(ShaderElement.field_308.id)!, arg4, arg3, arg5, arg6);
            method_7470(arg0, var1, arg2);
            arg0.method_713();
        };

        this.method_706 = (): void => {
            if (!this.isEnabled() || !var16) {
                throw new Error('1020 ');
            }
            var2.bindOnscreenFramebuffer(null);
            var16 = false;
            if (var2.method_956()) {
                var2.gl.colorMask(true, true, true, true);
            }
            var2.gl.enable(var2.gl.POLYGON_OFFSET_FILL);
            var2.gl.polygonOffset(0, 0);
        };

        this.method_1000 = () => {
            if (var6 === null) {
                return null;
            } else {
                let var1 = var6.method_957();
                if (var1 === undefined) {
                    var1 = var6.method_718();
                }
                return var1;
            }
        };
    }
}
