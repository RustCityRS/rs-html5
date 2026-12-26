import { Effect } from '../effects/Effect';
import { EffectId } from '../effects/EffectId';

// 858 obf: g.eug.a
// 858 obf: g.eug
export class PickingEffect extends Effect {
    // 858 obf: g._efe
    readonly method_5369: () => {
        decRefCount: () => void;
        getWidth: () => unknown;
        getHeight: () => unknown;
        incRefCount: () => void;
        getColorTexture: () => unknown;
    } | null;

    // 858 obf: g._efg
    readonly method_5370: () => Uint8Array | null;

    // 858 obf: g._efi
    readonly method_5371: () => Float32Array;

    // 858 obf: g._efk
    override readonly enableInner: () => void;

    // 858 obf: g._efm
    override readonly disableInner: () => void;

    // 858 obf: g._cjr
    override readonly clearInner: () => void;

    // 858 obf: g._cjs
    readonly method_5372: () => void;

    // 858 obf: g._efo
    override readonly method_5365: (arg0?: unknown) => void;

    // 858 obf: g._efq
    override readonly method_5367: () => void;

    // 858 obf: g._efr
    readonly method_5373: () => unknown;

    // 858 obf: g.eug.<init>
    constructor(arg0: {
        // 858 obf: g._bi
        field_6982: {
            viewportWidth: number;
            viewportHeight: number;
            method_5274: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => unknown;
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
        if (arg0.field_6982 === undefined) {
            throw new Error('2405 ');
        }

        let var2: typeof arg0.field_6982;
        super({ field_7124: EffectId.field_7003 });
        var2 = arg0.field_6982;

        let var3: number;
        let var4: number;
        let var5: {
            // 858 obf: g._qcs
            decRefCount: () => void;

            // 858 obf: g._ke
            getWidth: () => number;

            // 858 obf: g._kg
            getHeight: () => number;

            // 858 obf: g._qcr
            incRefCount: () => void;

            // 858 obf: g._fpv
            getColorTexture: () => unknown;
        } | null = null;
        this.method_5369 = () => {
            return var5;
        };
        let var6: Uint8Array | null = null;
        this.method_5370 = () => {
            return var6;
        };
        const var7 = new Float32Array([0, 0, 0]);
        this.method_5371 = () => {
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

        this.method_5372 = (): void => {};

        this.method_5365 = (arg0?: unknown): void => {
            if (!this.isEnabled()) {
                throw new Error('2406 ');
            }
            var3 = Math.floor(var2.viewportWidth / 4);
            var4 = Math.floor(var2.viewportHeight / 4);
            if (var5 === null || var5.getWidth() !== var3 || var5.getHeight() !== var4) {
                if (var5 !== null) {
                    var5.decRefCount();
                }
                var5 = var2.method_5274(var3, var4, true, false, false) as {
                    // 858 obf: g._qcs
                    decRefCount: () => void;

                    // 858 obf: g._ke
                    getWidth: () => number;

                    // 858 obf: g._kg
                    getHeight: () => number;

                    // 858 obf: g._qcr
                    incRefCount: () => void;

                    // 858 obf: g._fpv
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

        this.method_5367 = (): void => {
            if (!this.isEnabled()) {
                throw new Error('2407 ');
            }
            var2.gl.readPixels(0, 0, var3, var4, var2.gl.RGBA, var2.gl.UNSIGNED_BYTE, var6);
            var2.bindOnscreenFramebuffer(null);
        };

        this.method_5373 = () => {
            if (var5 === null) {
                return null;
            } else {
                return var5.getColorTexture();
            }
        };
    }
}
