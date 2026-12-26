import type { Texture2D } from '../hal/render/textures/Texture2D';
import type { Framebuffer } from '../hal/render/rendertargets/Framebuffer';
import { Effect } from '../graphics/runetek7/effects/Effect';
import { EffectId } from '../graphics/runetek7/effects/EffectId';

// 780 obf: bootstrap.ki.a
// 780 obf: bootstrap.ki
export class class_131 extends Effect {
    // 780 obf: bootstrap._doa
    readonly method_716: () => {
        method_582: () => void;
        getWidth: () => number;
        getHeight: () => number;
        method_574: () => void;
        method_575: () => Texture2D | undefined;
    } | null;

    // 780 obf: bootstrap._dob
    readonly method_717: () => Uint8Array | null;

    // 780 obf: bootstrap._doc
    readonly method_718: () => Float32Array;

    // 780 obf: bootstrap._doe
    override readonly method_170: () => void;

    // 780 obf: bootstrap._dog
    override readonly method_171: () => void;

    // 780 obf: bootstrap._cxi
    override readonly clearInner: () => void;

    // 780 obf: bootstrap._cxj
    readonly method_264: () => void;

    // 780 obf: bootstrap._doi
    override readonly method_175: (arg0?: unknown) => void;

    // 780 obf: bootstrap._dok
    override readonly method_177: () => void;

    // 780 obf: bootstrap._doo
    readonly method_719: () => unknown;

    // 780 obf: bootstrap.ki.<init>
    constructor(arg0: {
        // 780 obf: bootstrap._bk
        field_266: {
            viewportWidth: number;
            viewportHeight: number;
            method_568: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;
            bindOnscreenFramebuffer: (arg0: Framebuffer | null) => void;
            method_572: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
            gl: WebGLRenderingContext;
        };
    }) {
        if (arg0.field_266 === undefined) {
            throw new Error('703 ');
        }

        let var2: typeof arg0.field_266;
        super({ field_397: EffectId.field_393 });
        var2 = arg0.field_266;

        let var3: number;
        let var4: number;
        let var5: Framebuffer | null = null;
        this.method_716 = () => {
            return var5;
        };
        let var6: Uint8Array | null = null;
        this.method_717 = () => {
            return var6;
        };
        const var7 = new Float32Array([0, 0, 0]);
        this.method_718 = () => {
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

        this.method_170 = (): void => {};

        this.method_171 = (): void => {
            this.clearInner();
        };

        this.clearInner = (): void => {
            var5!.method_582();
            var5 = null;
        };

        this.method_264 = (): void => {};

        this.method_175 = (arg0?: unknown): void => {
            if (!this.isEnabled()) {
                throw new Error('704 ');
            }
            var3 = Math.floor(var2.viewportWidth / 4);
            var4 = Math.floor(var2.viewportHeight / 4);
            if (var5 === null || var5.getWidth() !== var3 || var5.getHeight() !== var4) {
                if (var5 !== null) {
                    var5.method_582();
                }
                var5 = var2.method_568(var3, var4, true, false, false);
                var5.method_574();
                var6 = new Uint8Array(var3 * var4 * 4);
            }
            var2.bindOnscreenFramebuffer(var5);
            var2.method_572(0, 0, var5.getWidth(), var5.getHeight());
            var2.gl.clear(var2.gl.COLOR_BUFFER_BIT | var2.gl.DEPTH_BUFFER_BIT);
            var7[0] = 0;
            var7[1] = 0;
            var7[2] = 0;
        };

        this.method_177 = (): void => {
            if (!this.isEnabled()) {
                throw new Error('705 ');
            }
            var2.gl.readPixels(0, 0, var3, var4, var2.gl.RGBA, var2.gl.UNSIGNED_BYTE, var6);
            var2.bindOnscreenFramebuffer(null);
        };

        this.method_719 = () => {
            if (var5 === null) {
                return null;
            } else {
                return var5.method_575();
            }
        };
    }
}
