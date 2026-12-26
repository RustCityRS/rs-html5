import { ShaderElement, type ShaderConstant } from '../../runetek7/materials/shaders/ShaderElement';

// 822 obf: bootstrap.ka.a
// 822 obf: bootstrap.ka
export class ColourCorrection3FS {
    private constructor() {}

    // 822 obf: bootstrap.ka._nc
    static method_214(): string {
        return '';
    }

    // 822 obf: bootstrap.ka._ng
    static getSource<T>(arg0: T): string {
        return 'precision mediump float;\n\nvarying vec2 _il;\n\nuniform sampler2D _cr;\nuniform sampler2D _dd;\nuniform sampler2D _de;\nuniform sampler2D _df;\nuniform vec4 _db;\n\nvec3 _ne(sampler2D _ni, vec3 _ng) {\n	vec2 _jd=vec2(0.5/256.0, 0.5/16.0);\n	float _nk=15.0/16.0;\n	float _nl=floor(_ng.b*14.9999)/16.0;\n	float _nm=(_ng.b*15.0)-(_nl*16.0);\n	float _no=_nl+(_ng.r*_nk/16.0);\n	float _np=_ng.g*_nk;\n	vec3 _nr=texture2D(_ni,_jd+vec2(_no,_np) ).rgb;\n	vec3 _nt=texture2D(_ni,_jd+vec2(_no+(1.0/16.0),_np) ).rgb;\n	return mix(_nr,_nt,_nm);\n}\n\nvoid main(void) {\n	vec3 _nu=clamp(texture2D(_cr,_il).rgb,0.0,1.0);\n	vec3 _nv=_nu*_db.x;\n	_nv+=_ne(_dd,_nu)*_db.y;\n	_nv+=_ne(_de,_nu)*_db.z;\n	_nv+=_ne(_df,_nu)*_db.w;\n	gl_FragColor=vec4(_nv,1.0);\n}';
    }

    // 822 obf: bootstrap.ka._ni
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.field_290);
        var1.push(ShaderElement.field_298);
        var1.push(ShaderElement.field_299);
        var1.push(ShaderElement.field_300);
        var1.push(ShaderElement.uColourRemapWeightings);
        return var1;
    }
}
