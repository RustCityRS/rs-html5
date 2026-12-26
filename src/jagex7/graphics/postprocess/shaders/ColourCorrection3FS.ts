import { ShaderElement, type ShaderConstant } from '../../runetek7/materials/shaders/ShaderElement';

// 858 obf: bootstrap.btd.a
// 858 obf: bootstrap.btd
export class ColourCorrection3FS {
    private constructor() {}

    // 858 obf: bootstrap.btd._mz
    static method_86(): string {
        return '';
    }

    // 858 obf: bootstrap.btd._nc
    static getSource<T>(arg0: T): string {
        return 'precision mediump float;\n\nvarying vec2 _jf;\n\nuniform sampler2D _dc;\nuniform sampler2D _dq;\nuniform sampler2D _dr;\nuniform sampler2D _ds;\nuniform vec4 _dp;\n\nvec3 _nt(sampler2D _nv, vec3 _nu) {\n	vec2 _jx=vec2(0.5/256.0, 0.5/16.0);\n	float _nx=15.0/16.0;\n	float _ny=floor(_nu.b*14.9999)/16.0;\n	float _nz=(_nu.b*15.0)-(_ny*16.0);\n	float _oa=_ny+(_nu.r*_nx/16.0);\n	float _ob=_nu.g*_nx;\n	vec3 _oc=texture2D(_nv,_jx+vec2(_oa,_ob) ).rgb;\n	vec3 _od=texture2D(_nv,_jx+vec2(_oa+(1.0/16.0),_ob) ).rgb;\n	return mix(_oc,_od,_nz);\n}\n\nvoid main(void) {\n	vec3 _of=clamp(texture2D(_dc,_jf).rgb,0.0,1.0);\n	vec3 _og=_of*_dp.x;\n	_og+=_nt(_dq,_of)*_dp.y;\n	_og+=_nt(_dr,_of)*_dp.z;\n	_og+=_nt(_ds,_of)*_dp.w;\n	gl_FragColor=vec4(_og,1.0);\n}';
    }

    // 858 obf: bootstrap.btd._ng
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.uColorTexture);
        var1.push(ShaderElement.sColourRemapTex1);
        var1.push(ShaderElement.sColourRemapTex2);
        var1.push(ShaderElement.sColourRemapTex3);
        var1.push(ShaderElement.uColourRemapWeightings);
        return var1;
    }
}
