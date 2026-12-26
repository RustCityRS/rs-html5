import { Effect } from '../effects/Effect';
import { EffectId } from '../effects/EffectId';

// 854 obf: f.dnp.a
// 854 obf: f.dnp
export class PickingEffect extends Effect {
    // 854 obf: f._efe
    readonly method_5606: () => {
        decRefCount: () => void;
        getWidth: () => unknown;
        getHeight: () => unknown;
        incRefCount: () => void;
        getColorTexture: () => unknown;
    } | null;

    // 854 obf: f._efg
    readonly method_5607: () => Uint8Array | null;

    // 854 obf: f._efi
    readonly method_5608: () => Float32Array;

    // 854 obf: f._efk
    override readonly enableInner: () => void;

    // 854 obf: f._efm
    override readonly disableInner: () => void;

    // 854 obf: f._cjr
    override readonly clearInner: () => void;

    // 854 obf: f._cjs
    readonly method_5524: () => void;

    // 854 obf: f._efo
    override readonly method_5506: (arg0?: unknown) => void;

    // 854 obf: f._efq
    override readonly method_5508: () => void;

    // 854 obf: f._efr
    readonly method_5609: () => unknown;

    // 854 obf: f.dnp.<init>
    constructor(arg0: {
        // 854 obf: f._bi
        field_7384: {
            viewportWidth: number;
            viewportHeight: number;
            method_5515: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => unknown;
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
        if (arg0.field_7384 === undefined) {
            throw new Error('1681 ');
        }

        let var2: typeof arg0.field_7384;
        super({ field_7406: EffectId.field_7405 });
        var2 = arg0.field_7384;

        let var3: number;
        let var4: number;
        let var5: {
            // 854 obf: f._qcs
            decRefCount: () => void;

            // 854 obf: f._ke
            getWidth: () => number;

            // 854 obf: f._kg
            getHeight: () => number;

            // 854 obf: f._qcr
            incRefCount: () => void;

            // 854 obf: f._fpv
            getColorTexture: () => unknown;
        } | null = null;
        this.method_5606 = () => {
            return var5;
        };
        let var6: Uint8Array | null = null;
        this.method_5607 = () => {
            return var6;
        };
        const var7 = new Float32Array([0, 0, 0]);
        this.method_5608 = () => {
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

        this.method_5524 = (): void => {};

        this.method_5506 = (arg0?: unknown): void => {
            if (!this.isEnabled()) {
                throw new Error('1682 ');
            }
            var3 = Math.floor(var2.viewportWidth / 4);
            var4 = Math.floor(var2.viewportHeight / 4);
            if (var5 === null || var5.getWidth() !== var3 || var5.getHeight() !== var4) {
                if (var5 !== null) {
                    var5.decRefCount();
                }
                var5 = var2.method_5515(var3, var4, true, false, false) as {
                    // 854 obf: f._qcs
                    decRefCount: () => void;

                    // 854 obf: f._ke
                    getWidth: () => number;

                    // 854 obf: f._kg
                    getHeight: () => number;

                    // 854 obf: f._qcr
                    incRefCount: () => void;

                    // 854 obf: f._fpv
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

        this.method_5508 = (): void => {
            if (!this.isEnabled()) {
                throw new Error('1683 ');
            }
            var2.gl.readPixels(0, 0, var3, var4, var2.gl.RGBA, var2.gl.UNSIGNED_BYTE, var6);
            var2.bindOnscreenFramebuffer(null);
        };

        this.method_5609 = () => {
            if (var5 === null) {
                return null;
            } else {
                return var5.getColorTexture();
            }
        };
    }
}
