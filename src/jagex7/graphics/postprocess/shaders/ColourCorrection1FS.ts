import { ShaderElement, type ShaderConstant } from '../../runetek7/materials/shaders/ShaderElement';

// 780 obf: bootstrap.bzu.a
// 780 obf: bootstrap.bzu
export class ColourCorrection1FS {
    private constructor() {}

    // 780 obf: bootstrap.bzu._mp
    static method_135(): string {
        return '';
    }

    // 780 obf: bootstrap.bzu._mq
    static getSource<T>(arg0: T): string {
        return 'precision mediump float;\n\nvarying vec2 _im;\n\nuniform sampler2D _ct;\nuniform sampler2D _dg;\nuniform vec4 _df;\n\nvec3 _ne(sampler2D _nh, vec3 _ng) {\n	vec2 _jf=vec2(0.5/256.0, 0.5/16.0);\n	float _ni=15.0/16.0;\n	float _nk=floor(_ng.b*14.9999)/16.0;\n	float _nl=(_ng.b*15.0)-(_nk*16.0);\n	float _nn=_nk+(_ng.r*_ni/16.0);\n	float _no=_ng.g*_ni;\n	vec3 _nq=texture2D(_nh,_jf+vec2(_nn,_no) ).rgb;\n	vec3 _nr=texture2D(_nh,_jf+vec2(_nn+(1.0/16.0),_no) ).rgb;\n	return mix(_nq,_nr,_nl);\n}\n\nvoid main(void) {\n	vec3 _nt=clamp(texture2D(_ct,_im).rgb,0.0,1.0);\n	vec3 _nv=_nt*_df.x;\n	_nv+=_ne(_dg,_nt)*_df.y;\n	gl_FragColor=vec4(_nv,1.0);\n}';
    }

    // 780 obf: bootstrap.bzu._mu
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.field_110);
        var1.push(ShaderElement.field_118);
        var1.push(ShaderElement.uColourRemapWeightings);
        return var1;
    }
}
