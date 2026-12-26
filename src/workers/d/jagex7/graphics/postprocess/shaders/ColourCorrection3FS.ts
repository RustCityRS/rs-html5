import { ShaderElement, type ShaderConstant } from '../../runetek7/materials/shaders/ShaderElement';

// 831 obf: d.ecp.a
// 831 obf: d.ecp
export class ColourCorrection3FS {
    private constructor() {}

    // 831 obf: d.ecp._oi
    static method_5448(): string {
        return '';
    }

    // 831 obf: d.ecp._om
    static getSource<T>(arg0: T): string {
        return 'precision mediump float;\n\nvarying vec2 _jc;\n\nuniform sampler2D _cw;\nuniform sampler2D _dj;\nuniform sampler2D _dl;\nuniform sampler2D _dm;\nuniform vec4 _di;\n\nvec3 _po(sampler2D _pr, vec3 _pp) {\n	vec2 _jz=vec2(0.5/256.0, 0.5/16.0);\n	float _ps=15.0/16.0;\n	float _pt=floor(_pp.b*14.9999)/16.0;\n	float _pu=(_pp.b*15.0)-(_pt*16.0);\n	float _pv=_pt+(_pp.r*_ps/16.0);\n	float _px=_pp.g*_ps;\n	vec3 _pz=texture2D(_pr,_jz+vec2(_pv,_px) ).rgb;\n	vec3 _qb=texture2D(_pr,_jz+vec2(_pv+(1.0/16.0),_px) ).rgb;\n	return mix(_pz,_qb,_pu);\n}\n\nvoid main(void) {\n	vec3 _qd=clamp(texture2D(_cw,_jc).rgb,0.0,1.0);\n	vec3 _qe=_qd*_di.x;\n	_qe+=_po(_dj,_qd)*_di.y;\n	_qe+=_po(_dl,_qd)*_di.z;\n	_qe+=_po(_dm,_qd)*_di.w;\n	gl_FragColor=vec4(_qe,1.0);\n}';
    }

    // 831 obf: d.ecp._oq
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
