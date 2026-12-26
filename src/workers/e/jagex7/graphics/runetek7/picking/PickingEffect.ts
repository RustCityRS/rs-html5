import { Effect } from '../effects/Effect';
import { EffectId } from '../effects/EffectId';

// 789 obf: e.dnp.a
// 789 obf: e.dnp
export class PickingEffect extends Effect {
    // 789 obf: e._efe
    readonly method_5466: () => {
        decRefCount: () => void;
        getWidth: () => unknown;
        getHeight: () => unknown;
        incRefCount: () => void;
        getColorTexture: () => unknown;
    } | null;

    // 789 obf: e._efg
    readonly method_5467: () => Uint8Array | null;

    // 789 obf: e._efi
    readonly method_5468: () => Float32Array;

    // 789 obf: e._efk
    override readonly enableInner: () => void;

    // 789 obf: e._efm
    override readonly disableInner: () => void;

    // 789 obf: e._cjr
    override readonly clearInner: () => void;

    // 789 obf: e._cjs
    readonly method_5384: () => void;

    // 789 obf: e._efo
    override readonly method_5367: (arg0?: unknown) => void;

    // 789 obf: e._efq
    override readonly method_5369: () => void;

    // 789 obf: e._efr
    readonly method_5469: () => unknown;

    // 789 obf: e.dnp.<init>
    constructor(arg0: {
        // 789 obf: e._bi
        field_7184: {
            viewportWidth: number;
            viewportHeight: number;
            method_5376: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => unknown;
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
        if (arg0.field_7184 === undefined) {
            throw new Error('1681 ');
        }

        let var2: typeof arg0.field_7184;
        super({ field_7206: EffectId.field_7205 });
        var2 = arg0.field_7184;

        let var3: number;
        let var4: number;
        let var5: {
            // 789 obf: e._qcs
            decRefCount: () => void;

            // 789 obf: e._ke
            getWidth: () => number;

            // 789 obf: e._kg
            getHeight: () => number;

            // 789 obf: e._qcr
            incRefCount: () => void;

            // 789 obf: e._fpv
            getColorTexture: () => unknown;
        } | null = null;
        this.method_5466 = () => {
            return var5;
        };
        let var6: Uint8Array | null = null;
        this.method_5467 = () => {
            return var6;
        };
        const var7 = new Float32Array([0, 0, 0]);
        this.method_5468 = () => {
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

        this.method_5384 = (): void => {};

        this.method_5367 = (arg0?: unknown): void => {
            if (!this.isEnabled()) {
                throw new Error('1682 ');
            }
            var3 = Math.floor(var2.viewportWidth / 4);
            var4 = Math.floor(var2.viewportHeight / 4);
            if (var5 === null || var5.getWidth() !== var3 || var5.getHeight() !== var4) {
                if (var5 !== null) {
                    var5.decRefCount();
                }
                var5 = var2.method_5376(var3, var4, true, false, false) as {
                    // 789 obf: e._qcs
                    decRefCount: () => void;

                    // 789 obf: e._ke
                    getWidth: () => number;

                    // 789 obf: e._kg
                    getHeight: () => number;

                    // 789 obf: e._qcr
                    incRefCount: () => void;

                    // 789 obf: e._fpv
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

        this.method_5369 = (): void => {
            if (!this.isEnabled()) {
                throw new Error('1683 ');
            }
            var2.gl.readPixels(0, 0, var3, var4, var2.gl.RGBA, var2.gl.UNSIGNED_BYTE, var6);
            var2.bindOnscreenFramebuffer(null);
        };

        this.method_5469 = () => {
            if (var5 === null) {
                return null;
            } else {
                return var5.getColorTexture();
            }
        };
    }
}
