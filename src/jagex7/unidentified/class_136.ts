import { ShaderElement, type ShaderConstant } from '../graphics/runetek7/materials/shaders/ShaderElement';

// 831 obf: bootstrap.zi.a
// 831 obf: bootstrap.zi
export class class_136 {
    private constructor() {}

    // 831 obf: bootstrap.zi._nj
    static method_347(): string {
        return '';
    }

    // 831 obf: bootstrap.zi._nv
    static getSource<T>(arg0: T): string {
        return 'precision mediump float;\n\nvarying vec2 _jd;\n\nuniform sampler2D _cv;\nuniform vec2 _cz;\n\nvoid main(void) {\n	vec4 _oz=vec4(0.0,0.0,0.0,0.0);\n	_oz+=texture2D(_cv,_jd+_cz*0.5);\n	gl_FragColor=vec4(_oz.rgb,1.0);\n}';
    }

    // 831 obf: bootstrap.zi._oa
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.field_755);
        var1.push(ShaderElement.field_758);
        return var1;
    }
}
