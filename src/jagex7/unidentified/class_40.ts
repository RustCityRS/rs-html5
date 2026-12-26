import type { Texture2D } from '../hal/render/textures/Texture2D';
import type { Framebuffer } from '../hal/render/rendertargets/Framebuffer';
import { Effect } from '../graphics/runetek7/effects/Effect';
import { EffectId } from '../graphics/runetek7/effects/EffectId';

// 831 obf: bootstrap.bnp.a
// 831 obf: bootstrap.bnp
export class class_40 extends Effect {
    // 831 obf: bootstrap._dpt
    readonly method_453: () => {
        method_418: () => void;
        getWidth: () => number;
        getHeight: () => number;
        method_417: () => void;
        method_451: () => Texture2D | undefined;
    } | null;

    // 831 obf: bootstrap._dpv
    readonly method_454: () => Uint8Array | null;

    // 831 obf: bootstrap._dpx
    readonly method_455: () => Float32Array;

    // 831 obf: bootstrap._dpy
    override readonly method_348: () => void;

    // 831 obf: bootstrap._dqa
    override readonly method_349: () => void;

    // 831 obf: bootstrap._czc
    override readonly clearInner: () => void;

    // 831 obf: bootstrap._cze
    readonly method_363: () => void;

    // 831 obf: bootstrap._dqb
    override readonly method_353: (arg0?: unknown) => void;

    // 831 obf: bootstrap._dqd
    override readonly method_355: () => void;

    // 831 obf: bootstrap._dqf
    readonly method_456: () => unknown;

    // 831 obf: bootstrap.bnp.<init>
    constructor(arg0: {
        // 831 obf: bootstrap._bh
        field_936: {
            viewportWidth: number;
            viewportHeight: number;
            method_450: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;
            bindOnscreenFramebuffer: (arg0: Framebuffer | null) => void;
            method_452: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
            gl: WebGLRenderingContext;
        };
    }) {
        if (arg0.field_936 === undefined) {
            throw new Error('77 ');
        }

        let var2: typeof arg0.field_936;
        super({ field_934: EffectId.field_653 });
        var2 = arg0.field_936;

        let var3: number;
        let var4: number;
        let var5: Framebuffer | null = null;
        this.method_453 = () => {
            return var5;
        };
        let var6: Uint8Array | null = null;
        this.method_454 = () => {
            return var6;
        };
        const var7 = new Float32Array([0, 0, 0]);
        this.method_455 = () => {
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

        this.method_348 = (): void => {};

        this.method_349 = (): void => {
            this.clearInner();
        };

        this.clearInner = (): void => {
            var5!.method_418();
            var5 = null;
        };

        this.method_363 = (): void => {};

        this.method_353 = (arg0?: unknown): void => {
            if (!this.isEnabled()) {
                throw new Error('78 ');
            }
            var3 = Math.floor(var2.viewportWidth / 4);
            var4 = Math.floor(var2.viewportHeight / 4);
            if (var5 === null || var5.getWidth() !== var3 || var5.getHeight() !== var4) {
                if (var5 !== null) {
                    var5.method_418();
                }
                var5 = var2.method_450(var3, var4, true, false, false);
                var5.method_417();
                var6 = new Uint8Array(var3 * var4 * 4);
            }
            var2.bindOnscreenFramebuffer(var5);
            var2.method_452(0, 0, var5.getWidth(), var5.getHeight());
            var2.gl.clear(var2.gl.COLOR_BUFFER_BIT | var2.gl.DEPTH_BUFFER_BIT);
            var7[0] = 0;
            var7[1] = 0;
            var7[2] = 0;
        };

        this.method_355 = (): void => {
            if (!this.isEnabled()) {
                throw new Error('79 ');
            }
            var2.gl.readPixels(0, 0, var3, var4, var2.gl.RGBA, var2.gl.UNSIGNED_BYTE, var6);
            var2.bindOnscreenFramebuffer(null);
        };

        this.method_456 = () => {
            if (var5 === null) {
                return null;
            } else {
                return var5.method_451();
            }
        };
    }
}
