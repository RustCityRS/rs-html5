import { ShaderElement, type ShaderConstant } from '../graphics/runetek7/materials/shaders/ShaderElement';

// 789 obf: bootstrap.bhj.a
// 789 obf: bootstrap.bhj
export class class_39 {
    private constructor() {}

    // 789 obf: bootstrap.bhj._mz
    static method_461(): string {
        return '';
    }

    // 789 obf: bootstrap.bhj._nf
    static getSource<T>(arg0: T): string {
        return 'precision mediump float;\n\nvarying vec2 _is;\n\nuniform sampler2D _cx;\nuniform sampler2D _cy;\nuniform float _cb;\n\n#define SAMPLES 16\nconst float _mk = 1.38;\nconst float _mm = -_mk/16.0;\nconst float _jl = 18.0;\nconst float _mo = 0.007;\nconst float _mp = 0.0000002;\nconst float _mr = 40.;\nvoid main(void) {\n	vec3 _mt[16];\n		_mt[0]=vec3(0.53812504, 0.18565957, -0.43192);\n		_mt[1]=vec3(0.13790712, 0.24864247, 0.44301823);\n		_mt[2]=vec3(0.33715037, 0.56794053, -0.005789503);\n		_mt[3]=vec3(-0.6999805, -0.04511441, -0.0019965635);\n		_mt[4]=vec3(0.06896307, -0.15983082, -0.85477847);\n		_mt[5]=vec3(0.056099437, 0.006954967, -0.1843352);\n		_mt[6]=vec3(-0.014653638, 0.14027752, 0.0762037);\n		_mt[7]=vec3(0.010019933, -0.1924225, -0.034443386);\n		_mt[8]=vec3(-0.35775623, -0.5301969, -0.43581226);\n		_mt[9]=vec3(-0.3169221, 0.106360726, 0.015860917);\n		_mt[10]=vec3(0.010350345, -0.58698344, 0.0046293875);\n		_mt[11]=vec3(-0.08972908, -0.49408212, 0.3287904);\n		_mt[12]=vec3(0.7119986, -0.0154690035, -0.09183723);\n		_mt[13]=vec3(-0.053382345, 0.059675813, -0.5411899);\n		_mt[14]=vec3(0.035267662, -0.063188605, 0.54602677);\n		_mt[15]=vec3(-0.47761092, 0.2847911, -0.0271716);\n	vec3 _mu = normalize((texture2D(_cy,_is*_jl).xyz*2.0) - vec3(1.0, 1.0, 1.0));\n	vec4 _mv=texture2D(_cx,_is);\n	_mv.xyz=_mv.xyz*2.0 - vec3(1.0, 1.0, 1.0);\n	vec3 _mw=vec3(_is.xy, _mv.a);\n	float _mx=_cb*_mr/_mv.a;\n	float _mz=0.0;\n	for(int _nb = 0; _nb < SAMPLES; ++_nb) {\n		vec3 _nc=_mx*reflect(_mt[_nb], _mu);\n		vec4 _ne=texture2D(_cx, _mw.xy + sign(dot(_nc,_mv.xyz) )*_nc.xy);\n		_ne.xyz=_ne.xyz*2.0 - vec3(1.0, 1.0, 1.0);\n		float _nf = _mv.a-_ne.a;\n		_mz+=step(_mp,_nf)*(1.0-dot(_ne.xyz,_mv.xyz))*(1.0-smoothstep(_mp,_mo,_nf));\n	}\n	_mz=max(0.3, 1.0+_mz*_mm);\n	gl_FragColor=vec4(_mz, _mz, _mz, 1.0);\n}';
    }

    // 789 obf: bootstrap.bhj._ng
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.field_387);
        var1.push(ShaderElement.field_388);
        var1.push(ShaderElement.field_373);
        return var1;
    }
}
