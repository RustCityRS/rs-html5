import type { Texture2D } from '../hal/render/textures/Texture2D';
import type { Framebuffer } from '../hal/render/rendertargets/Framebuffer';
import { Effect } from '../graphics/runetek7/effects/Effect';
import { EffectId } from '../graphics/runetek7/effects/EffectId';

// 855 obf: bootstrap.ei.a
// 855 obf: bootstrap.ei
export class class_75 extends Effect {
    // 855 obf: bootstrap._dmw
    readonly method_591: () => {
        method_91: () => void;
        getWidth: () => number;
        getHeight: () => number;
        method_90: () => void;
        method_428: () => Texture2D | undefined;
    } | null;

    // 855 obf: bootstrap._dmx
    readonly method_592: () => Uint8Array | null;

    // 855 obf: bootstrap._dmz
    readonly method_593: () => Float32Array;

    // 855 obf: bootstrap._dnb
    override readonly method_371: () => void;

    // 855 obf: bootstrap._dnc
    override readonly method_372: () => void;

    // 855 obf: bootstrap._czb
    override readonly clearInner: () => void;

    // 855 obf: bootstrap._czc
    readonly method_441: () => void;

    // 855 obf: bootstrap._dne
    override readonly method_376: (arg0?: unknown) => void;

    // 855 obf: bootstrap._dng
    override readonly method_378: () => void;

    // 855 obf: bootstrap._dnh
    readonly method_594: () => unknown;

    // 855 obf: bootstrap.ei.<init>
    constructor(arg0: {
        // 855 obf: bootstrap._bi
        field_129: {
            viewportWidth: number;
            viewportHeight: number;
            method_180: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;
            bindOnscreenFramebuffer: (arg0: Framebuffer | null) => void;
            method_203: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
            gl: WebGLRenderingContext;
        };
    }) {
        if (arg0.field_129 === undefined) {
            throw new Error('868 ');
        }

        let var2: typeof arg0.field_129;
        super({ field_662: EffectId.field_747 });
        var2 = arg0.field_129;

        let var3: number;
        let var4: number;
        let var5: Framebuffer | null = null;
        this.method_591 = () => {
            return var5;
        };
        let var6: Uint8Array | null = null;
        this.method_592 = () => {
            return var6;
        };
        const var7 = new Float32Array([0, 0, 0]);
        this.method_593 = () => {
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

        this.method_371 = (): void => {};

        this.method_372 = (): void => {
            this.clearInner();
        };

        this.clearInner = (): void => {
            var5!.method_91();
            var5 = null;
        };

        this.method_441 = (): void => {};

        this.method_376 = (arg0?: unknown): void => {
            if (!this.isEnabled()) {
                throw new Error('869 ');
            }
            var3 = Math.floor(var2.viewportWidth / 4);
            var4 = Math.floor(var2.viewportHeight / 4);
            if (var5 === null || var5.getWidth() !== var3 || var5.getHeight() !== var4) {
                if (var5 !== null) {
                    var5.method_91();
                }
                var5 = var2.method_180(var3, var4, true, false, false);
                var5.method_90();
                var6 = new Uint8Array(var3 * var4 * 4);
            }
            var2.bindOnscreenFramebuffer(var5);
            var2.method_203(0, 0, var5.getWidth(), var5.getHeight());
            var2.gl.clear(var2.gl.COLOR_BUFFER_BIT | var2.gl.DEPTH_BUFFER_BIT);
            var7[0] = 0;
            var7[1] = 0;
            var7[2] = 0;
        };

        this.method_378 = (): void => {
            if (!this.isEnabled()) {
                throw new Error('870 ');
            }
            var2.gl.readPixels(0, 0, var3, var4, var2.gl.RGBA, var2.gl.UNSIGNED_BYTE, var6);
            var2.bindOnscreenFramebuffer(null);
        };

        this.method_594 = () => {
            if (var5 === null) {
                return null;
            } else {
                return var5.method_428();
            }
        };
    }
}
