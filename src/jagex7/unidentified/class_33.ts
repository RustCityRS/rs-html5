import type { Texture2D } from '../hal/render/textures/Texture2D';
import type { Framebuffer } from '../hal/render/rendertargets/Framebuffer';
import { Effect } from '../graphics/runetek7/effects/Effect';
import { EffectId } from '../graphics/runetek7/effects/EffectId';

// 789 obf: bootstrap.bgs.a
// 789 obf: bootstrap.bgs
export class class_33 extends Effect {
    // 789 obf: bootstrap._doe
    readonly method_618: () => {
        method_167: () => void;
        getWidth: () => number;
        getHeight: () => number;
        method_166: () => void;
        method_518: () => Texture2D | undefined;
    } | null;

    // 789 obf: bootstrap._dog
    readonly method_619: () => Uint8Array | null;

    // 789 obf: bootstrap._doi
    readonly method_620: () => Float32Array;

    // 789 obf: bootstrap._dok
    override readonly method_451: () => void;

    // 789 obf: bootstrap._don
    override readonly method_452: () => void;

    // 789 obf: bootstrap._cyj
    override readonly clearInner: () => void;

    // 789 obf: bootstrap._cyk
    readonly method_515: () => void;

    // 789 obf: bootstrap._dop
    override readonly method_456: (arg0?: unknown) => void;

    // 789 obf: bootstrap._dor
    override readonly method_458: () => void;

    // 789 obf: bootstrap._dos
    readonly method_621: () => unknown;

    // 789 obf: bootstrap.bgs.<init>
    constructor(arg0: {
        // 789 obf: bootstrap._bj
        field_259: {
            viewportWidth: number;
            viewportHeight: number;
            method_188: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;
            bindOnscreenFramebuffer: (arg0: Framebuffer | null) => void;
            method_248: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
            gl: WebGLRenderingContext;
        };
    }) {
        if (arg0.field_259 === undefined) {
            throw new Error('517 ');
        }

        let var2: typeof arg0.field_259;
        super({ field_628: EffectId.field_548 });
        var2 = arg0.field_259;

        let var3: number;
        let var4: number;
        let var5: Framebuffer | null = null;
        this.method_618 = () => {
            return var5;
        };
        let var6: Uint8Array | null = null;
        this.method_619 = () => {
            return var6;
        };
        const var7 = new Float32Array([0, 0, 0]);
        this.method_620 = () => {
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

        this.method_451 = (): void => {};

        this.method_452 = (): void => {
            this.clearInner();
        };

        this.clearInner = (): void => {
            var5!.method_167();
            var5 = null;
        };

        this.method_515 = (): void => {};

        this.method_456 = (arg0?: unknown): void => {
            if (!this.isEnabled()) {
                throw new Error('518 ');
            }
            var3 = Math.floor(var2.viewportWidth / 4);
            var4 = Math.floor(var2.viewportHeight / 4);
            if (var5 === null || var5.getWidth() !== var3 || var5.getHeight() !== var4) {
                if (var5 !== null) {
                    var5.method_167();
                }
                var5 = var2.method_188(var3, var4, true, false, false);
                var5.method_166();
                var6 = new Uint8Array(var3 * var4 * 4);
            }
            var2.bindOnscreenFramebuffer(var5);
            var2.method_248(0, 0, var5.getWidth(), var5.getHeight());
            var2.gl.clear(var2.gl.COLOR_BUFFER_BIT | var2.gl.DEPTH_BUFFER_BIT);
            var7[0] = 0;
            var7[1] = 0;
            var7[2] = 0;
        };

        this.method_458 = (): void => {
            if (!this.isEnabled()) {
                throw new Error('519 ');
            }
            var2.gl.readPixels(0, 0, var3, var4, var2.gl.RGBA, var2.gl.UNSIGNED_BYTE, var6);
            var2.bindOnscreenFramebuffer(null);
        };

        this.method_621 = () => {
            if (var5 === null) {
                return null;
            } else {
                return var5.method_518();
            }
        };
    }
}
