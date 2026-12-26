import { ShaderElement } from '../../materials/shaders/ShaderElement';
import { Effect } from '../Effect';
import { EffectId } from '../EffectId';

// 822 obf: g.evj.a
// 822 obf: g.evj
export class WaterExtinctionEffect extends Effect {
    // 822 obf: g._efk
    override readonly enableInner: () => void;

    // 822 obf: g._efm
    override readonly disableInner: () => void;

    // 822 obf: g._cjr
    override readonly clearInner: () => void;

    // 822 obf: g._cjs
    readonly method_6571: () => void;

    // 822 obf: g._qhs
    readonly method_6647: (arg0: number) => void;

    // 822 obf: g._qhu
    readonly method_6648: (arg0: number, arg1: number) => void;

    // 822 obf: g.bind
    readonly bind: (arg0: {
        // 822 obf: g._nke
        method_6523: (arg0: number) => WebGLUniformLocation | null;
    }) => void;

    // 822 obf: g.evj.<init>
    constructor(arg0: {
        // 822 obf: g._bi
        field_8725: {
            gl: WebGLRenderingContext;
        };
    }) {
        if (arg0.field_8725 === undefined) {
            throw new Error('2792 ');
        }

        let var2: typeof arg0.field_8725;
        let var3: number;
        let var4: number;
        let var5: number;
        let var6 = false;
        let var7: {
            // 822 obf: g._nke
            method_6523: (arg0: number) => WebGLUniformLocation | null;
        } | null = null;
        super({ field_8867: EffectId.field_8745 });
        var2 = arg0.field_8725;

        this.enableInner = (): void => {
            var6 = false;
        };

        this.disableInner = (): void => {
            var6 = false;
        };

        this.clearInner = (): void => {
            var7 = null;
            var6 = false;
        };

        this.method_6571 = (): void => {
            var7 = null;
            var6 = false;
        };

        this.method_6647 = (arg0: number): void => {
            if (var3 !== arg0) {
                var3 = arg0;
                var6 = false;
            }
        };

        this.method_6648 = (arg0: number, arg1: number): void => {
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
                        arg0.method_6523(ShaderElement.field_8607.id),
                        ((var3 >> 16) & 255) / 255,
                        ((var3 >> 8) & 255) / 255,
                        (var3 & 255) / 255
                    );
                    var2.gl.uniform1f(arg0.method_6523(ShaderElement.field_8608.id), var4);
                    var2.gl.uniform1f(arg0.method_6523(ShaderElement.field_8609.id), var5);
                    var7 = arg0;
                    var6 = true;
                }
            } else if (arg0 !== var7 || !var6) {
                var2.gl.uniform1f(arg0.method_6523(ShaderElement.field_8608.id), -999999999);
                var2.gl.uniform1f(arg0.method_6523(ShaderElement.field_8609.id), -999999999);
                var7 = arg0;
                var6 = true;
            }
        };
    }
}
