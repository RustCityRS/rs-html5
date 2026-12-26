import type { Texture2D } from '../hal/render/textures/Texture2D';
import type { Framebuffer } from '../hal/render/rendertargets/Framebuffer';
import { Effect } from '../graphics/runetek7/effects/Effect';
import { EffectId } from '../graphics/runetek7/effects/EffectId';

// 783 obf: bootstrap.uk.a
// 783 obf: bootstrap.uk
export class class_152 extends Effect {
    // 783 obf: bootstrap._dnc
    readonly method_973: () => {
        method_66: () => void;
        getWidth: () => number;
        getHeight: () => number;
        method_65: () => void;
        method_718: () => Texture2D | undefined;
    } | null;

    // 783 obf: bootstrap._dne
    readonly method_974: () => Uint8Array | null;

    // 783 obf: bootstrap._dng
    readonly method_975: () => Float32Array;

    // 783 obf: bootstrap._dnh
    override readonly method_699: () => void;

    // 783 obf: bootstrap._dnj
    override readonly method_700: () => void;

    // 783 obf: bootstrap._cxk
    override readonly clearInner: () => void;

    // 783 obf: bootstrap._cxl
    readonly method_722: () => void;

    // 783 obf: bootstrap._dnk
    override readonly method_704: (arg0?: unknown) => void;

    // 783 obf: bootstrap._dnm
    override readonly method_706: () => void;

    // 783 obf: bootstrap._dno
    readonly method_976: () => unknown;

    // 783 obf: bootstrap.uk.<init>
    constructor(arg0: {
        // 783 obf: bootstrap._bh
        field_159: {
            viewportWidth: number;
            viewportHeight: number;
            method_709: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;
            bindOnscreenFramebuffer: (arg0: Framebuffer | null) => void;
            method_710: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
            gl: WebGLRenderingContext;
        };
    }) {
        if (arg0.field_159 === undefined) {
            throw new Error('979 ');
        }

        let var2: typeof arg0.field_159;
        super({ field_916: EffectId.field_377 });
        var2 = arg0.field_159;

        let var3: number;
        let var4: number;
        let var5: Framebuffer | null = null;
        this.method_973 = () => {
            return var5;
        };
        let var6: Uint8Array | null = null;
        this.method_974 = () => {
            return var6;
        };
        const var7 = new Float32Array([0, 0, 0]);
        this.method_975 = () => {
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

        this.method_699 = (): void => {};

        this.method_700 = (): void => {
            this.clearInner();
        };

        this.clearInner = (): void => {
            var5!.method_66();
            var5 = null;
        };

        this.method_722 = (): void => {};

        this.method_704 = (arg0?: unknown): void => {
            if (!this.isEnabled()) {
                throw new Error('980 ');
            }
            var3 = Math.floor(var2.viewportWidth / 4);
            var4 = Math.floor(var2.viewportHeight / 4);
            if (var5 === null || var5.getWidth() !== var3 || var5.getHeight() !== var4) {
                if (var5 !== null) {
                    var5.method_66();
                }
                var5 = var2.method_709(var3, var4, true, false, false);
                var5.method_65();
                var6 = new Uint8Array(var3 * var4 * 4);
            }
            var2.bindOnscreenFramebuffer(var5);
            var2.method_710(0, 0, var5.getWidth(), var5.getHeight());
            var2.gl.clear(var2.gl.COLOR_BUFFER_BIT | var2.gl.DEPTH_BUFFER_BIT);
            var7[0] = 0;
            var7[1] = 0;
            var7[2] = 0;
        };

        this.method_706 = (): void => {
            if (!this.isEnabled()) {
                throw new Error('981 ');
            }
            var2.gl.readPixels(0, 0, var3, var4, var2.gl.RGBA, var2.gl.UNSIGNED_BYTE, var6);
            var2.bindOnscreenFramebuffer(null);
        };

        this.method_976 = () => {
            if (var5 === null) {
                return null;
            } else {
                return var5.method_718();
            }
        };
    }
}
