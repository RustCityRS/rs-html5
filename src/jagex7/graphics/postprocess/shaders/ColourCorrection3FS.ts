import { ShaderElement, type ShaderConstant } from '../../runetek7/materials/shaders/ShaderElement';

// 854 obf: bootstrap.bxz.a
// 854 obf: bootstrap.bxz
export class ColourCorrection3FS {
    private constructor() {}

    // 854 obf: bootstrap.bxz._nk
    static method_241(): string {
        return '';
    }

    // 854 obf: bootstrap.bxz._no
    static getSource<T>(arg0: T): string {
        return 'precision mediump float;\n\nvarying vec2 _iu;\n\nuniform sampler2D _cs;\nuniform sampler2D _dg;\nuniform sampler2D _di;\nuniform sampler2D _dk;\nuniform vec4 _df;\n\nvec3 _nj(sampler2D _nm, vec3 _nk) {\n	vec2 _jo=vec2(0.5/256.0, 0.5/16.0);\n	float _no=15.0/16.0;\n	float _nq=floor(_nk.b*14.9999)/16.0;\n	float _nr=(_nk.b*15.0)-(_nq*16.0);\n	float _nt=_nq+(_nk.r*_no/16.0);\n	float _nv=_nk.g*_no;\n	vec3 _nw=texture2D(_nm,_jo+vec2(_nt,_nv) ).rgb;\n	vec3 _ny=texture2D(_nm,_jo+vec2(_nt+(1.0/16.0),_nv) ).rgb;\n	return mix(_nw,_ny,_nr);\n}\n\nvoid main(void) {\n	vec3 _oa=clamp(texture2D(_cs,_iu).rgb,0.0,1.0);\n	vec3 _oc=_oa*_df.x;\n	_oc+=_nj(_dg,_oa)*_df.y;\n	_oc+=_nj(_di,_oa)*_df.z;\n	_oc+=_nj(_dk,_oa)*_df.w;\n	gl_FragColor=vec4(_oc,1.0);\n}';
    }

    // 854 obf: bootstrap.bxz._nq
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.field_148);
        var1.push(ShaderElement.field_156);
        var1.push(ShaderElement.field_157);
        var1.push(ShaderElement.field_158);
        var1.push(ShaderElement.uColourRemapWeightings);
        return var1;
    }
}
