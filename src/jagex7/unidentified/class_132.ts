import { ShaderElement, type ShaderConstant } from '../graphics/runetek7/materials/shaders/ShaderElement';

// 780 obf: bootstrap.kp.a
// 780 obf: bootstrap.kp
export class class_132 {
    private constructor() {}

    // 780 obf: bootstrap.kp._mp
    static method_135(): string {
        return '';
    }

    // 780 obf: bootstrap.kp._mq
    static getSource<T>(arg0: T): string {
        return 'precision mediump float;\n\nvarying vec2 _im;\n\nuniform sampler2D _ct;\nuniform sampler2D _cu;\nuniform float _bx;\n\n#define SAMPLES 16\nconst float _md = 1.38;\nconst float _me = -_md/16.0;\nconst float _jf = 18.0;\nconst float _mg = 0.007;\nconst float _mh = 0.0000002;\nconst float _mi = 40.;\nvoid main(void) {\n	vec3 _mk[16];\n		_mk[0]=vec3(0.53812504, 0.18565957, -0.43192);\n		_mk[1]=vec3(0.13790712, 0.24864247, 0.44301823);\n		_mk[2]=vec3(0.33715037, 0.56794053, -0.005789503);\n		_mk[3]=vec3(-0.6999805, -0.04511441, -0.0019965635);\n		_mk[4]=vec3(0.06896307, -0.15983082, -0.85477847);\n		_mk[5]=vec3(0.056099437, 0.006954967, -0.1843352);\n		_mk[6]=vec3(-0.014653638, 0.14027752, 0.0762037);\n		_mk[7]=vec3(0.010019933, -0.1924225, -0.034443386);\n		_mk[8]=vec3(-0.35775623, -0.5301969, -0.43581226);\n		_mk[9]=vec3(-0.3169221, 0.106360726, 0.015860917);\n		_mk[10]=vec3(0.010350345, -0.58698344, 0.0046293875);\n		_mk[11]=vec3(-0.08972908, -0.49408212, 0.3287904);\n		_mk[12]=vec3(0.7119986, -0.0154690035, -0.09183723);\n		_mk[13]=vec3(-0.053382345, 0.059675813, -0.5411899);\n		_mk[14]=vec3(0.035267662, -0.063188605, 0.54602677);\n		_mk[15]=vec3(-0.47761092, 0.2847911, -0.0271716);\n	vec3 _ml = normalize((texture2D(_cu,_im*_jf).xyz*2.0) - vec3(1.0, 1.0, 1.0));\n	vec4 _mm=texture2D(_ct,_im);\n	_mm.xyz=_mm.xyz*2.0 - vec3(1.0, 1.0, 1.0);\n	vec3 _mo=vec3(_im.xy, _mm.a);\n	float _mq=_bx*_mi/_mm.a;\n	float _mr=0.0;\n	for(int _mt = 0; _mt < SAMPLES; ++_mt) {\n		vec3 _mu=_mq*reflect(_mk[_mt], _ml);\n		vec4 _mv=texture2D(_ct, _mo.xy + sign(dot(_mu,_mm.xyz) )*_mu.xy);\n		_mv.xyz=_mv.xyz*2.0 - vec3(1.0, 1.0, 1.0);\n		float _mx = _mm.a-_mv.a;\n		_mr+=step(_mh,_mx)*(1.0-dot(_mv.xyz,_mm.xyz))*(1.0-smoothstep(_mh,_mg,_mx));\n	}\n	_mr=max(0.3, 1.0+_mr*_me);\n	gl_FragColor=vec4(_mr, _mr, _mr, 1.0);\n}';
    }

    // 780 obf: bootstrap.kp._mu
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.field_110);
        var1.push(ShaderElement.field_111);
        var1.push(ShaderElement.field_96);
        return var1;
    }
}
