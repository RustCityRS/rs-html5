import { Effect } from '../effects/Effect';
import { EffectId } from '../effects/EffectId';

// 831 obf: f.eug.a
// 831 obf: f.eug
export class PickingEffect extends Effect {
    // 831 obf: f._efe
    readonly method_6545: () => {
        decRefCount: () => void;
        getWidth: () => unknown;
        getHeight: () => unknown;
        incRefCount: () => void;
        getColorTexture: () => unknown;
    } | null;

    // 831 obf: f._efg
    readonly method_6546: () => Uint8Array | null;

    // 831 obf: f._efi
    readonly method_6547: () => Float32Array;

    // 831 obf: f._efk
    override readonly enableInner: () => void;

    // 831 obf: f._efm
    override readonly disableInner: () => void;

    // 831 obf: f._cjr
    override readonly clearInner: () => void;

    // 831 obf: f._cjs
    readonly method_6548: () => void;

    // 831 obf: f._efo
    override readonly method_6541: (arg0?: unknown) => void;

    // 831 obf: f._efq
    override readonly method_6543: () => void;

    // 831 obf: f._efr
    readonly method_6549: () => unknown;

    // 831 obf: f.eug.<init>
    constructor(arg0: {
        // 831 obf: f._bi
        field_8768: {
            viewportWidth: number;
            viewportHeight: number;
            method_6450: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => unknown;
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
        if (arg0.field_8768 === undefined) {
            throw new Error('2405 ');
        }

        let var2: typeof arg0.field_8768;
        super({ field_8910: EffectId.field_8789 });
        var2 = arg0.field_8768;

        let var3: number;
        let var4: number;
        let var5: {
            // 831 obf: f._qcs
            decRefCount: () => void;

            // 831 obf: f._ke
            getWidth: () => number;

            // 831 obf: f._kg
            getHeight: () => number;

            // 831 obf: f._qcr
            incRefCount: () => void;

            // 831 obf: f._fpv
            getColorTexture: () => unknown;
        } | null = null;
        this.method_6545 = () => {
            return var5;
        };
        let var6: Uint8Array | null = null;
        this.method_6546 = () => {
            return var6;
        };
        const var7 = new Float32Array([0, 0, 0]);
        this.method_6547 = () => {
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

        this.method_6548 = (): void => {};

        this.method_6541 = (arg0?: unknown): void => {
            if (!this.isEnabled()) {
                throw new Error('2406 ');
            }
            var3 = Math.floor(var2.viewportWidth / 4);
            var4 = Math.floor(var2.viewportHeight / 4);
            if (var5 === null || var5.getWidth() !== var3 || var5.getHeight() !== var4) {
                if (var5 !== null) {
                    var5.decRefCount();
                }
                var5 = var2.method_6450(var3, var4, true, false, false) as {
                    // 831 obf: f._qcs
                    decRefCount: () => void;

                    // 831 obf: f._ke
                    getWidth: () => number;

                    // 831 obf: f._kg
                    getHeight: () => number;

                    // 831 obf: f._qcr
                    incRefCount: () => void;

                    // 831 obf: f._fpv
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

        this.method_6543 = (): void => {
            if (!this.isEnabled()) {
                throw new Error('2407 ');
            }
            var2.gl.readPixels(0, 0, var3, var4, var2.gl.RGBA, var2.gl.UNSIGNED_BYTE, var6);
            var2.bindOnscreenFramebuffer(null);
        };

        this.method_6549 = () => {
            if (var5 === null) {
                return null;
            } else {
                return var5.getColorTexture();
            }
        };
    }
}
