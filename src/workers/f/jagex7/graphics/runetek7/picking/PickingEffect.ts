import { Effect } from '../effects/Effect';
import { EffectId } from '../effects/EffectId';

// 858 obf: f.dnp.a
// 858 obf: f.dnp
export class PickingEffect extends Effect {
    // 858 obf: f._efe
    readonly method_4414: () => {
        decRefCount: () => void;
        getWidth: () => unknown;
        getHeight: () => unknown;
        incRefCount: () => void;
        getColorTexture: () => unknown;
    } | null;

    // 858 obf: f._efg
    readonly method_4415: () => Uint8Array | null;

    // 858 obf: f._efi
    readonly method_4416: () => Float32Array;

    // 858 obf: f._efk
    override readonly enableInner: () => void;

    // 858 obf: f._efm
    override readonly disableInner: () => void;

    // 858 obf: f._cjr
    override readonly clearInner: () => void;

    // 858 obf: f._cjs
    readonly method_4332: () => void;

    // 858 obf: f._efo
    override readonly method_4314: (arg0?: unknown) => void;

    // 858 obf: f._efq
    override readonly method_4316: () => void;

    // 858 obf: f._efr
    readonly method_4417: () => unknown;

    // 858 obf: f.dnp.<init>
    constructor(arg0: {
        // 858 obf: f._bi
        field_5656: {
            viewportWidth: number;
            viewportHeight: number;
            method_4323: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => unknown;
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
        if (arg0.field_5656 === undefined) {
            throw new Error('1681 ');
        }

        let var2: typeof arg0.field_5656;
        super({ field_5678: EffectId.field_5677 });
        var2 = arg0.field_5656;

        let var3: number;
        let var4: number;
        let var5: {
            // 858 obf: f._qcs
            decRefCount: () => void;

            // 858 obf: f._ke
            getWidth: () => number;

            // 858 obf: f._kg
            getHeight: () => number;

            // 858 obf: f._qcr
            incRefCount: () => void;

            // 858 obf: f._fpv
            getColorTexture: () => unknown;
        } | null = null;
        this.method_4414 = () => {
            return var5;
        };
        let var6: Uint8Array | null = null;
        this.method_4415 = () => {
            return var6;
        };
        const var7 = new Float32Array([0, 0, 0]);
        this.method_4416 = () => {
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

        this.method_4332 = (): void => {};

        this.method_4314 = (arg0?: unknown): void => {
            if (!this.isEnabled()) {
                throw new Error('1682 ');
            }
            var3 = Math.floor(var2.viewportWidth / 4);
            var4 = Math.floor(var2.viewportHeight / 4);
            if (var5 === null || var5.getWidth() !== var3 || var5.getHeight() !== var4) {
                if (var5 !== null) {
                    var5.decRefCount();
                }
                var5 = var2.method_4323(var3, var4, true, false, false) as {
                    // 858 obf: f._qcs
                    decRefCount: () => void;

                    // 858 obf: f._ke
                    getWidth: () => number;

                    // 858 obf: f._kg
                    getHeight: () => number;

                    // 858 obf: f._qcr
                    incRefCount: () => void;

                    // 858 obf: f._fpv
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

        this.method_4316 = (): void => {
            if (!this.isEnabled()) {
                throw new Error('1683 ');
            }
            var2.gl.readPixels(0, 0, var3, var4, var2.gl.RGBA, var2.gl.UNSIGNED_BYTE, var6);
            var2.bindOnscreenFramebuffer(null);
        };

        this.method_4417 = () => {
            if (var5 === null) {
                return null;
            } else {
                return var5.getColorTexture();
            }
        };
    }
}
