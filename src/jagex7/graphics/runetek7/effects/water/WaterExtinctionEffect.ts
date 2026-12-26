import { ShaderElement } from '../../materials/shaders/ShaderElement';
import { Effect } from '../Effect';
import { EffectId } from '../EffectId';

// 831 obf: bootstrap.bqz.a
// 831 obf: bootstrap.bqz
export class WaterExtinctionEffect extends Effect {
    // 831 obf: bootstrap._dpy
    override readonly method_348: () => void;

    // 831 obf: bootstrap._dqa
    override readonly method_349: () => void;

    // 831 obf: bootstrap._czc
    override readonly clearInner: () => void;

    // 831 obf: bootstrap._cze
    readonly method_363: () => void;

    // 831 obf: bootstrap._kko
    readonly method_482: (arg0: number) => void;

    // 831 obf: bootstrap._kkp
    readonly method_483: (arg0: number, arg1: number) => void;

    // 831 obf: bootstrap.bind
    readonly bind: (arg0: {
        // 831 obf: bootstrap._upo
        method_410: (arg0: number) => WebGLUniformLocation | null;
    }) => void;

    // 831 obf: bootstrap.bqz.<init>
    constructor(arg0: {
        // 831 obf: bootstrap._bh
        field_936: {
            gl: WebGLRenderingContext;
        };
    }) {
        if (arg0.field_936 === undefined) {
            throw new Error('347 ');
        }

        let var2: typeof arg0.field_936;
        let var3: number;
        let var4: number;
        let var5: number;
        let var6 = false;
        let var7: {
            // 831 obf: bootstrap._upo
            method_410: (arg0: number) => WebGLUniformLocation | null;
        } | null = null;
        super({ field_934: EffectId.field_652 });
        var2 = arg0.field_936;

        this.method_348 = (): void => {
            var6 = false;
        };

        this.method_349 = (): void => {
            var6 = false;
        };

        this.clearInner = (): void => {
            var7 = null;
            var6 = false;
        };

        this.method_363 = (): void => {
            var7 = null;
            var6 = false;
        };

        this.method_482 = (arg0: number): void => {
            if (var3 !== arg0) {
                var3 = arg0;
                var6 = false;
            }
        };

        this.method_483 = (arg0: number, arg1: number): void => {
            if (var4 !== arg0 || var5 !== arg1) {
                var4 = arg0;
                var5 = arg1;
                var6 = false;
            }
        };

        this.bind = (arg0): void => {
            if (this.isEnabled()) {
                if (arg0 !== var7 || !var6) {
                    var2.gl.uniform3f(
                        arg0.method_410(ShaderElement.field_775.id),
                        ((var3 >> 16) & 255) / 255,
                        ((var3 >> 8) & 255) / 255,
                        (var3 & 255) / 255
                    );
                    var2.gl.uniform1f(arg0.method_410(ShaderElement.field_776.id), var4);
                    var2.gl.uniform1f(arg0.method_410(ShaderElement.field_777.id), var5);
                    var7 = arg0;
                    var6 = true;
                }
            } else if (arg0 !== var7 || !var6) {
                var2.gl.uniform1f(arg0.method_410(ShaderElement.field_776.id), -999999999);
                var2.gl.uniform1f(arg0.method_410(ShaderElement.field_777.id), -999999999);
                var7 = arg0;
                var6 = true;
            }
        };
    }
}
