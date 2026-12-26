import { ShaderElement, type ShaderConstant } from '../graphics/runetek7/materials/shaders/ShaderElement';

// 831 obf: bootstrap.bua.a
// 831 obf: bootstrap.bua
export class class_59 {
    private constructor() {}

    // 831 obf: bootstrap.bua._nj
    static method_347(): string {
        return '';
    }

    // 831 obf: bootstrap.bua._nv
    static getSource<T>(arg0: T): string {
        return 'precision mediump float;\n\nvarying vec2 _jd;\n\nuniform sampler2D _cv;\nuniform sampler2D _cw;\nuniform float _ca;\n\n#define SAMPLES 16\nconst float _mv = 1.38;\nconst float _mx = -_mv/16.0;\nconst float _jy = 18.0;\nconst float _my = 0.007;\nconst float _na = 0.0000002;\nconst float _nb = 40.;\nvoid main(void) {\n	vec3 _nd[16];\n		_nd[0]=vec3(0.53812504, 0.18565957, -0.43192);\n		_nd[1]=vec3(0.13790712, 0.24864247, 0.44301823);\n		_nd[2]=vec3(0.33715037, 0.56794053, -0.005789503);\n		_nd[3]=vec3(-0.6999805, -0.04511441, -0.0019965635);\n		_nd[4]=vec3(0.06896307, -0.15983082, -0.85477847);\n		_nd[5]=vec3(0.056099437, 0.006954967, -0.1843352);\n		_nd[6]=vec3(-0.014653638, 0.14027752, 0.0762037);\n		_nd[7]=vec3(0.010019933, -0.1924225, -0.034443386);\n		_nd[8]=vec3(-0.35775623, -0.5301969, -0.43581226);\n		_nd[9]=vec3(-0.3169221, 0.106360726, 0.015860917);\n		_nd[10]=vec3(0.010350345, -0.58698344, 0.0046293875);\n		_nd[11]=vec3(-0.08972908, -0.49408212, 0.3287904);\n		_nd[12]=vec3(0.7119986, -0.0154690035, -0.09183723);\n		_nd[13]=vec3(-0.053382345, 0.059675813, -0.5411899);\n		_nd[14]=vec3(0.035267662, -0.063188605, 0.54602677);\n		_nd[15]=vec3(-0.47761092, 0.2847911, -0.0271716);\n	vec3 _ne = normalize((texture2D(_cw,_jd*_jy).xyz*2.0) - vec3(1.0, 1.0, 1.0));\n	vec4 _nf=texture2D(_cv,_jd);\n	_nf.xyz=_nf.xyz*2.0 - vec3(1.0, 1.0, 1.0);\n	vec3 _nh=vec3(_jd.xy, _nf.a);\n	float _ni=_ca*_nb/_nf.a;\n	float _nj=0.0;\n	for(int _nl = 0; _nl < SAMPLES; ++_nl) {\n		vec3 _nn=_ni*reflect(_nd[_nl], _ne);\n		vec4 _no=texture2D(_cv, _nh.xy + sign(dot(_nn,_nf.xyz) )*_nn.xy);\n		_no.xyz=_no.xyz*2.0 - vec3(1.0, 1.0, 1.0);\n		float _np = _nf.a-_no.a;\n		_nj+=step(_na,_np)*(1.0-dot(_no.xyz,_nf.xyz))*(1.0-smoothstep(_na,_my,_np));\n	}\n	_nj=max(0.3, 1.0+_nj*_mx);\n	gl_FragColor=vec4(_nj, _nj, _nj, 1.0);\n}';
    }

    // 831 obf: bootstrap.bua._oa
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.field_755);
        var1.push(ShaderElement.field_756);
        var1.push(ShaderElement.field_741);
        return var1;
    }
}
