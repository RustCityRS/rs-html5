import { ShaderElement, type ShaderConstant } from '../../runetek7/materials/shaders/ShaderElement';

// 831 obf: bootstrap.bfb.a
// 831 obf: bootstrap.bfb
export class ColourCorrection3FS {
    private constructor() {}

    // 831 obf: bootstrap.bfb._nj
    static method_347(): string {
        return '';
    }

    // 831 obf: bootstrap.bfb._nv
    static getSource<T>(arg0: T): string {
        return 'precision mediump float;\n\nvarying vec2 _jd;\n\nuniform sampler2D _cv;\nuniform sampler2D _dj;\nuniform sampler2D _dk;\nuniform sampler2D _dm;\nuniform vec4 _dh;\n\nvec3 _nv(sampler2D _ny, vec3 _nx) {\n	vec2 _jy=vec2(0.5/256.0, 0.5/16.0);\n	float _oa=15.0/16.0;\n	float _oc=floor(_nx.b*14.9999)/16.0;\n	float _oe=(_nx.b*15.0)-(_oc*16.0);\n	float _of=_oc+(_nx.r*_oa/16.0);\n	float _og=_nx.g*_oa;\n	vec3 _oi=texture2D(_ny,_jy+vec2(_of,_og) ).rgb;\n	vec3 _oj=texture2D(_ny,_jy+vec2(_of+(1.0/16.0),_og) ).rgb;\n	return mix(_oi,_oj,_oe);\n}\n\nvoid main(void) {\n	vec3 _ok=clamp(texture2D(_cv,_jd).rgb,0.0,1.0);\n	vec3 _ol=_ok*_dh.x;\n	_ol+=_nv(_dj,_ok)*_dh.y;\n	_ol+=_nv(_dk,_ok)*_dh.z;\n	_ol+=_nv(_dm,_ok)*_dh.w;\n	gl_FragColor=vec4(_ol,1.0);\n}';
    }

    // 831 obf: bootstrap.bfb._oa
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.field_755);
        var1.push(ShaderElement.field_763);
        var1.push(ShaderElement.field_764);
        var1.push(ShaderElement.field_765);
        var1.push(ShaderElement.uColourRemapWeightings);
        return var1;
    }
}
