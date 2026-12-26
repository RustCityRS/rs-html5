import { ShaderElement, type ShaderConstant } from '../../runetek7/materials/shaders/ShaderElement';

// 855 obf: bootstrap.can.a
// 855 obf: bootstrap.can
export class ColourCorrection3FS {
    private constructor() {}

    // 855 obf: bootstrap.can._ni
    static method_357(): string {
        return '';
    }

    // 855 obf: bootstrap.can._nk
    static getSource<T>(arg0: T): string {
        return 'precision mediump float;\n\nvarying vec2 _ix;\n\nuniform sampler2D _cx;\nuniform sampler2D _dj;\nuniform sampler2D _dl;\nuniform sampler2D _dn;\nuniform vec4 _di;\n\nvec3 _nn(sampler2D _nr, vec3 _np) {\n	vec2 _js=vec2(0.5/256.0, 0.5/16.0);\n	float _nt=15.0/16.0;\n	float _nu=floor(_np.b*14.9999)/16.0;\n	float _nv=(_np.b*15.0)-(_nu*16.0);\n	float _nw=_nu+(_np.r*_nt/16.0);\n	float _nx=_np.g*_nt;\n	vec3 _ny=texture2D(_nr,_js+vec2(_nw,_nx) ).rgb;\n	vec3 _nz=texture2D(_nr,_js+vec2(_nw+(1.0/16.0),_nx) ).rgb;\n	return mix(_ny,_nz,_nv);\n}\n\nvoid main(void) {\n	vec3 _oa=clamp(texture2D(_cx,_ix).rgb,0.0,1.0);\n	vec3 _ob=_oa*_di.x;\n	_ob+=_nn(_dj,_oa)*_di.y;\n	_ob+=_nn(_dl,_oa)*_di.z;\n	_ob+=_nn(_dn,_oa)*_di.w;\n	gl_FragColor=vec4(_ob,1.0);\n}';
    }

    // 855 obf: bootstrap.can._nq
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.field_218);
        var1.push(ShaderElement.field_226);
        var1.push(ShaderElement.field_227);
        var1.push(ShaderElement.field_228);
        var1.push(ShaderElement.uColourRemapWeightings);
        return var1;
    }
}
