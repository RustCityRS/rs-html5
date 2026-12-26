import { ShaderElement, type ShaderConstant } from '../../runetek7/materials/shaders/ShaderElement';

// 783 obf: bootstrap.bvn.a
// 783 obf: bootstrap.bvn
export class ColourCorrection3FS {
    private constructor() {}

    // 783 obf: bootstrap.bvn._mw
    static method_201(): string {
        return '';
    }

    // 783 obf: bootstrap.bvn._mz
    static getSource<T>(arg0: T): string {
        return 'precision mediump float;\n\nvarying vec2 _iv;\n\nuniform sampler2D _cw;\nuniform sampler2D _dn;\nuniform sampler2D _do;\nuniform sampler2D _dq;\nuniform vec4 _dl;\n\nvec3 _np(sampler2D _ns, vec3 _nq) {\n	vec2 _jn=vec2(0.5/256.0, 0.5/16.0);\n	float _nu=15.0/16.0;\n	float _nw=floor(_nq.b*14.9999)/16.0;\n	float _ny=(_nq.b*15.0)-(_nw*16.0);\n	float _nz=_nw+(_nq.r*_nu/16.0);\n	float _oa=_nq.g*_nu;\n	vec3 _ob=texture2D(_ns,_jn+vec2(_nz,_oa) ).rgb;\n	vec3 _oc=texture2D(_ns,_jn+vec2(_nz+(1.0/16.0),_oa) ).rgb;\n	return mix(_ob,_oc,_ny);\n}\n\nvoid main(void) {\n	vec3 _od=clamp(texture2D(_cw,_iv).rgb,0.0,1.0);\n	vec3 _oe=_od*_dl.x;\n	_oe+=_np(_dn,_od)*_dl.y;\n	_oe+=_np(_do,_od)*_dl.z;\n	_oe+=_np(_dq,_od)*_dl.w;\n	gl_FragColor=vec4(_oe,1.0);\n}';
    }

    // 783 obf: bootstrap.bvn._nf
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.field_276);
        var1.push(ShaderElement.field_284);
        var1.push(ShaderElement.field_285);
        var1.push(ShaderElement.field_286);
        var1.push(ShaderElement.uColourRemapWeightings);
        return var1;
    }
}
