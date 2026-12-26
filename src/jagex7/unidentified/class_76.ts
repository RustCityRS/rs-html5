import type { Texture2D } from '../hal/render/textures/Texture2D';
import type { Framebuffer } from '../hal/render/rendertargets/Framebuffer';
import { Effect } from '../graphics/runetek7/effects/Effect';
import { EffectId } from '../graphics/runetek7/effects/EffectId';

// 854 obf: bootstrap.byn.a
// 854 obf: bootstrap.byn
export class class_76 extends Effect {
    // 854 obf: bootstrap._dnp
    readonly method_667: () => {
        method_128: () => void;
        getWidth: () => number;
        getHeight: () => number;
        method_129: () => void;
        method_322: () => Texture2D | undefined;
    } | null;

    // 854 obf: bootstrap._dnq
    readonly method_668: () => Uint8Array | null;

    // 854 obf: bootstrap._dns
    readonly method_669: () => Float32Array;

    // 854 obf: bootstrap._dnt
    override readonly method_118: () => void;

    // 854 obf: bootstrap._dnv
    override readonly method_119: () => void;

    // 854 obf: bootstrap._czk
    override readonly clearInner: () => void;

    // 854 obf: bootstrap._czm
    readonly method_131: () => void;

    // 854 obf: bootstrap._dnw
    override readonly method_123: (arg0?: unknown) => void;

    // 854 obf: bootstrap._dnx
    override readonly method_125: () => void;

    // 854 obf: bootstrap._dnz
    readonly method_670: () => unknown;

    // 854 obf: bootstrap.byn.<init>
    constructor(arg0: {
        // 854 obf: bootstrap._bi
        field_261: {
            viewportWidth: number;
            viewportHeight: number;
            method_320: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;
            bindOnscreenFramebuffer: (arg0: Framebuffer | null) => void;
            method_323: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
            gl: WebGLRenderingContext;
        };
    }) {
        if (arg0.field_261 === undefined) {
            throw new Error('1077 ');
        }

        let var2: typeof arg0.field_261;
        super({ field_83: EffectId.field_95 });
        var2 = arg0.field_261;

        let var3: number;
        let var4: number;
        let var5: Framebuffer | null = null;
        this.method_667 = () => {
            return var5;
        };
        let var6: Uint8Array | null = null;
        this.method_668 = () => {
            return var6;
        };
        const var7 = new Float32Array([0, 0, 0]);
        this.method_669 = () => {
            var7[0]++;
            if (var7[0] === 255) {
                var7[0] = 0;
                var7[1]++;
                if (var7[1] === 255) {
                    var7[1] = 0;
                    var7[2]++;
                }
            }
            return var7;
        };

        this.method_118 = (): void => {};

        this.method_119 = (): void => {
            this.clearInner();
        };

        this.clearInner = (): void => {
            var5!.method_128();
            var5 = null;
        };

        this.method_131 = (): void => {};

        this.method_123 = (arg0?: unknown): void => {
            if (!this.isEnabled()) {
                throw new Error('1078 ');
            }
            var3 = Math.floor(var2.viewportWidth / 4);
            var4 = Math.floor(var2.viewportHeight / 4);
            if (var5 === null || var5.getWidth() !== var3 || var5.getHeight() !== var4) {
                if (var5 !== null) {
                    var5.method_128();
                }
                var5 = var2.method_320(var3, var4, true, false, false);
                var5.method_129();
                var6 = new Uint8Array(var3 * var4 * 4);
            }
            var2.bindOnscreenFramebuffer(var5);
            var2.method_323(0, 0, var5.getWidth(), var5.getHeight());
            var2.gl.clear(var2.gl.COLOR_BUFFER_BIT | var2.gl.DEPTH_BUFFER_BIT);
            var7[0] = 0;
            var7[1] = 0;
            var7[2] = 0;
        };

        this.method_125 = (): void => {
            if (!this.isEnabled()) {
                throw new Error('1079 ');
            }
            var2.gl.readPixels(0, 0, var3, var4, var2.gl.RGBA, var2.gl.UNSIGNED_BYTE, var6);
            var2.bindOnscreenFramebuffer(null);
        };

        this.method_670 = () => {
            if (var5 === null) {
                return null;
            } else {
                return var5.method_322();
            }
        };
    }
}
