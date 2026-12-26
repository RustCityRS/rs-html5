import { Effect } from '../effects/Effect';
import { EffectId } from '../effects/EffectId';

// 855 obf: h.eug.a
// 855 obf: h.eug
export class PickingEffect extends Effect {
    // 855 obf: h._efe
    readonly method_6557: () => {
        decRefCount: () => void;
        getWidth: () => unknown;
        getHeight: () => unknown;
        incRefCount: () => void;
        getColorTexture: () => unknown;
    } | null;

    // 855 obf: h._efg
    readonly method_6558: () => Uint8Array | null;

    // 855 obf: h._efi
    readonly method_6559: () => Float32Array;

    // 855 obf: h._efk
    override readonly enableInner: () => void;

    // 855 obf: h._efm
    override readonly disableInner: () => void;

    // 855 obf: h._cjr
    override readonly clearInner: () => void;

    // 855 obf: h._cjs
    readonly method_6560: () => void;

    // 855 obf: h._efo
    override readonly method_6553: (arg0?: unknown) => void;

    // 855 obf: h._efq
    override readonly method_6555: () => void;

    // 855 obf: h._efr
    readonly method_6561: () => unknown;

    // 855 obf: h.eug.<init>
    constructor(arg0: {
        // 855 obf: h._bi
        field_8698: {
            viewportWidth: number;
            viewportHeight: number;
            method_6462: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => unknown;
            bindOnscreenFramebuffer: (
                arg0: {
                    decRefCount: () => void;
                    getWidth: () => unknown;
                    getHeight: () => unknown;
                    incRefCount: () => void;
                    getColorTexture: () => unknown;
                } | null
            ) => void;
            setViewport: (arg0: number, arg1: number, arg2: unknown, arg3: unknown) => void;
            gl: WebGLRenderingContext;
        };
    }) {
        if (arg0.field_8698 === undefined) {
            throw new Error('2405 ');
        }

        let var2: typeof arg0.field_8698;
        super({ field_8840: EffectId.field_8719 });
        var2 = arg0.field_8698;

        let var3: number;
        let var4: number;
        let var5: {
            // 855 obf: h._qcs
            decRefCount: () => void;

            // 855 obf: h._ke
            getWidth: () => number;

            // 855 obf: h._kg
            getHeight: () => number;

            // 855 obf: h._qcr
            incRefCount: () => void;

            // 855 obf: h._fpv
            getColorTexture: () => unknown;
        } | null = null;
        this.method_6557 = () => {
            return var5;
        };
        let var6: Uint8Array | null = null;
        this.method_6558 = () => {
            return var6;
        };
        const var7 = new Float32Array([0, 0, 0]);
        this.method_6559 = () => {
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

        this.method_6560 = (): void => {};

        this.method_6553 = (arg0?: unknown): void => {
            if (!this.isEnabled()) {
                throw new Error('2406 ');
            }
            var3 = Math.floor(var2.viewportWidth / 4);
            var4 = Math.floor(var2.viewportHeight / 4);
            if (var5 === null || var5.getWidth() !== var3 || var5.getHeight() !== var4) {
                if (var5 !== null) {
                    var5.decRefCount();
                }
                var5 = var2.method_6462(var3, var4, true, false, false) as {
                    // 855 obf: h._qcs
                    decRefCount: () => void;

                    // 855 obf: h._ke
                    getWidth: () => number;

                    // 855 obf: h._kg
                    getHeight: () => number;

                    // 855 obf: h._qcr
                    incRefCount: () => void;

                    // 855 obf: h._fpv
                    getColorTexture: () => unknown;
                } | null;
                var5!.incRefCount();
                var6 = new Uint8Array(var3 * var4 * 4);
            }
            var2.bindOnscreenFramebuffer(var5);
            var2.setViewport(0, 0, var5!.getWidth(), var5!.getHeight());
            var2.gl.clear(var2.gl.COLOR_BUFFER_BIT | var2.gl.DEPTH_BUFFER_BIT);
            var7[0] = 0;
            var7[1] = 0;
            var7[2] = 0;
        };

        this.method_6555 = (): void => {
            if (!this.isEnabled()) {
                throw new Error('2407 ');
            }
            var2.gl.readPixels(0, 0, var3, var4, var2.gl.RGBA, var2.gl.UNSIGNED_BYTE, var6);
            var2.bindOnscreenFramebuffer(null);
        };

        this.method_6561 = () => {
            if (var5 === null) {
                return null;
            } else {
                return var5.getColorTexture();
            }
        };
    }
}
