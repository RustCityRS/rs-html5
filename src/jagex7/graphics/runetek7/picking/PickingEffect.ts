import type { Texture2D } from '../../../hal/render/textures/Texture2D';
import type { Framebuffer } from '../../../hal/render/rendertargets/Framebuffer';
import { Effect } from '../effects/Effect';
import { EffectId } from '../effects/EffectId';

// 858 obf: bootstrap.bvh.a
// 858 obf: bootstrap.bvh
export class PickingEffect extends Effect {
    // 858 obf: bootstrap._dnv
    readonly method_411: () => {
        decRefCount: () => void;
        getWidth: () => number;
        getHeight: () => number;
        incRefCount: () => void;
        getColorTexture: () => Texture2D | undefined;
    } | null;

    // 858 obf: bootstrap._dnw
    readonly method_412: () => Uint8Array | null;

    // 858 obf: bootstrap._dny
    readonly method_413: () => Float32Array;

    // 858 obf: bootstrap._doa
    override readonly enableInner: () => void;

    // 858 obf: bootstrap._doc
    override readonly disableInner: () => void;

    // 858 obf: bootstrap._czs
    override readonly clearInner: () => void;

    // 858 obf: bootstrap._czt
    readonly method_204: () => void;

    // 858 obf: bootstrap._doe
    override readonly method_182: (arg0?: unknown) => void;

    // 858 obf: bootstrap._dog
    override readonly method_184: () => void;

    // 858 obf: bootstrap._doh
    readonly method_414: () => unknown;

    // 858 obf: bootstrap.bvh.<init>
    constructor(arg0: {
        // 858 obf: bootstrap._bg
        field_33: {
            viewportWidth: number;
            viewportHeight: number;
            method_193: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;
            bindOnscreenFramebuffer: (arg0: Framebuffer | null) => void;
            setViewport: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
            gl: WebGLRenderingContext;
        };
    }) {
        if (arg0.field_33 === undefined) {
            throw new Error('941 ');
        }

        let var2: typeof arg0.field_33;
        super({ field_339: EffectId.field_348 });
        var2 = arg0.field_33;

        let var3: number;
        let var4: number;
        let var5: Framebuffer | null = null;
        this.method_411 = () => {
            return var5;
        };
        let var6: Uint8Array | null = null;
        this.method_412 = () => {
            return var6;
        };
        const var7 = new Float32Array([0, 0, 0]);
        this.method_413 = () => {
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

        this.enableInner = (): void => {};

        this.disableInner = (): void => {
            this.clearInner();
        };

        this.clearInner = (): void => {
            var5!.decRefCount();
            var5 = null;
        };

        this.method_204 = (): void => {};

        this.method_182 = (arg0?: unknown): void => {
            if (!this.isEnabled()) {
                throw new Error('942 ');
            }
            var3 = Math.floor(var2.viewportWidth / 4);
            var4 = Math.floor(var2.viewportHeight / 4);
            if (var5 === null || var5.getWidth() !== var3 || var5.getHeight() !== var4) {
                if (var5 !== null) {
                    var5.decRefCount();
                }
                var5 = var2.method_193(var3, var4, true, false, false);
                var5.incRefCount();
                var6 = new Uint8Array(var3 * var4 * 4);
            }
            var2.bindOnscreenFramebuffer(var5);
            var2.setViewport(0, 0, var5.getWidth(), var5.getHeight());
            var2.gl.clear(var2.gl.COLOR_BUFFER_BIT | var2.gl.DEPTH_BUFFER_BIT);
            var7[0] = 0;
            var7[1] = 0;
            var7[2] = 0;
        };

        this.method_184 = (): void => {
            if (!this.isEnabled()) {
                throw new Error('943 ');
            }
            var2.gl.readPixels(0, 0, var3, var4, var2.gl.RGBA, var2.gl.UNSIGNED_BYTE, var6);
            var2.bindOnscreenFramebuffer(null);
        };

        this.method_414 = () => {
            if (var5 === null) {
                return null;
            } else {
                return var5.getColorTexture();
            }
        };
    }
}
