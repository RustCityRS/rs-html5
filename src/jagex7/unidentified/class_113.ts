import { ShaderElement, type ShaderConstant } from '../graphics/runetek7/materials/shaders/ShaderElement';

// 831 obf: bootstrap.qg.a
// 831 obf: bootstrap.qg
export class class_113 {
    private constructor() {}

    // 831 obf: bootstrap.qg._nj
    static method_347(): string {
        return '';
    }

    // 831 obf: bootstrap.qg._nv
    static getSource<T>(arg0: T): string {
        return 'precision mediump float;\n\nvarying vec2 _jd;\n\nuniform sampler2D _cv;\nuniform sampler2D _cw;\nuniform float _db;\nuniform float _dd;\n\nconst vec3 _jf=vec3(0.2126,0.7152,0.0722);\n\nvoid main(void) {\n	vec4 _jg=texture2D(_cv,_jd);\n	vec4 _ji=texture2D(_cw,_jd);\n	float _jj=0.99*dot(_jf,_ji.rgb)+0.01;\n	float _jl=_jj*(1.0+(_jj/_dd))/(_jj+1.0);\n	gl_FragColor=_ji*(_jl/_jj)+_jg*_db;\n}';
    }

    // 831 obf: bootstrap.qg._oa
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.field_755);
        var1.push(ShaderElement.field_756);
        var1.push(ShaderElement.field_759);
        var1.push(ShaderElement.field_760);
        return var1;
    }
}
