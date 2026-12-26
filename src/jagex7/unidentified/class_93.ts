import type { Texture2D } from '../hal/render/textures/Texture2D';
import type { Framebuffer } from '../hal/render/rendertargets/Framebuffer';
import { Effect } from '../graphics/runetek7/effects/Effect';
import { EffectId } from '../graphics/runetek7/effects/EffectId';

// 822 obf: bootstrap.cg.a
// 822 obf: bootstrap.cg
export class class_93 extends Effect {
    // 822 obf: bootstrap._dpy
    readonly method_510: () => {
        method_156: () => void;
        getWidth: () => number;
        getHeight: () => number;
        method_155: () => void;
        method_379: () => Texture2D | undefined;
    } | null;

    // 822 obf: bootstrap._dqa
    readonly method_511: () => Uint8Array | null;

    // 822 obf: bootstrap._dqb
    readonly method_512: () => Float32Array;

    // 822 obf: bootstrap._dqd
    override readonly method_277: () => void;

    // 822 obf: bootstrap._dqf
    override readonly method_278: () => void;

    // 822 obf: bootstrap._cyt
    override readonly clearInner: () => void;

    // 822 obf: bootstrap._cyu
    readonly method_292: () => void;

    // 822 obf: bootstrap._dqh
    override readonly method_282: (arg0?: unknown) => void;

    // 822 obf: bootstrap._dqi
    override readonly method_284: () => void;

    // 822 obf: bootstrap._dqj
    readonly method_513: () => unknown;

    // 822 obf: bootstrap.cg.<init>
    constructor(arg0: {
        // 822 obf: bootstrap._bi
        field_236: {
            viewportWidth: number;
            viewportHeight: number;
            method_173: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;
            bindOnscreenFramebuffer: (arg0: Framebuffer | null) => void;
            method_380: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
            gl: WebGLRenderingContext;
        };
    }) {
        if (arg0.field_236 === undefined) {
            throw new Error('814 ');
        }

        let var2: typeof arg0.field_236;
        super({ field_477: EffectId.field_391 });
        var2 = arg0.field_236;

        let var3: number;
        let var4: number;
        let var5: Framebuffer | null = null;
        this.method_510 = () => {
            return var5;
        };
        let var6: Uint8Array | null = null;
        this.method_511 = () => {
            return var6;
        };
        const var7 = new Float32Array([0, 0, 0]);
        this.method_512 = () => {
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

        this.method_277 = (): void => {};

        this.method_278 = (): void => {
            this.clearInner();
        };

        this.clearInner = (): void => {
            var5!.method_156();
            var5 = null;
        };

        this.method_292 = (): void => {};

        this.method_282 = (arg0?: unknown): void => {
            if (!this.isEnabled()) {
                throw new Error('815 ');
            }
            var3 = Math.floor(var2.viewportWidth / 4);
            var4 = Math.floor(var2.viewportHeight / 4);
            if (var5 === null || var5.getWidth() !== var3 || var5.getHeight() !== var4) {
                if (var5 !== null) {
                    var5.method_156();
                }
                var5 = var2.method_173(var3, var4, true, false, false);
                var5.method_155();
                var6 = new Uint8Array(var3 * var4 * 4);
            }
            var2.bindOnscreenFramebuffer(var5);
            var2.method_380(0, 0, var5.getWidth(), var5.getHeight());
            var2.gl.clear(var2.gl.COLOR_BUFFER_BIT | var2.gl.DEPTH_BUFFER_BIT);
            var7[0] = 0;
            var7[1] = 0;
            var7[2] = 0;
        };

        this.method_284 = (): void => {
            if (!this.isEnabled()) {
                throw new Error('816 ');
            }
            var2.gl.readPixels(0, 0, var3, var4, var2.gl.RGBA, var2.gl.UNSIGNED_BYTE, var6);
            var2.bindOnscreenFramebuffer(null);
        };

        this.method_513 = () => {
            if (var5 === null) {
                return null;
            } else {
                return var5.method_379();
            }
        };
    }
}
