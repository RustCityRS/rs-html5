import { ShaderElement, type ShaderConstant } from '../graphics/runetek7/materials/shaders/ShaderElement';

// 854 obf: bootstrap.wr.a
// 854 obf: bootstrap.wr
export class class_117 {
    private constructor() {}

    // 854 obf: bootstrap.wr._nk
    static method_241(): string {
        return '';
    }

    // 854 obf: bootstrap.wr._no
    static getSource<T>(arg0: T): string {
        return 'precision mediump float;\n\nvarying vec2 _iu;\n\nuniform sampler2D _cs;\nuniform vec2 _cy;\n\nvoid main(void) {\n	vec4 _oo=vec4(0.0,0.0,0.0,0.0);\n	_oo+=texture2D(_cs,_iu+_cy*0.5);\n	gl_FragColor=vec4(_oo.rgb,1.0);\n}';
    }

    // 854 obf: bootstrap.wr._nq
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.field_148);
        var1.push(ShaderElement.field_151);
        return var1;
    }
}
