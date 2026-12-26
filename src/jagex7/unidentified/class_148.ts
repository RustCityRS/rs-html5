import { ShaderElement, type ShaderConstant } from '../graphics/runetek7/materials/shaders/ShaderElement';

// 783 obf: bootstrap.ta.a
// 783 obf: bootstrap.ta
export class class_148 {
    private constructor() {}

    // 783 obf: bootstrap.ta._mw
    static method_201(): string {
        return '';
    }

    // 783 obf: bootstrap.ta._mz
    static getSource<T>(arg0: T): string {
        return 'precision mediump float;\n\nvarying vec2 _iv;\n\nuniform sampler2D _cw;\nuniform sampler2D _cy;\nuniform float _cd;\n\n#define SAMPLES 16\nconst float _mo = 1.38;\nconst float _mq = -_mo/16.0;\nconst float _jn = 18.0;\nconst float _ms = 0.007;\nconst float _mt = 0.0000002;\nconst float _mu = 40.;\nvoid main(void) {\n	vec3 _mv[16];\n		_mv[0]=vec3(0.53812504, 0.18565957, -0.43192);\n		_mv[1]=vec3(0.13790712, 0.24864247, 0.44301823);\n		_mv[2]=vec3(0.33715037, 0.56794053, -0.005789503);\n		_mv[3]=vec3(-0.6999805, -0.04511441, -0.0019965635);\n		_mv[4]=vec3(0.06896307, -0.15983082, -0.85477847);\n		_mv[5]=vec3(0.056099437, 0.006954967, -0.1843352);\n		_mv[6]=vec3(-0.014653638, 0.14027752, 0.0762037);\n		_mv[7]=vec3(0.010019933, -0.1924225, -0.034443386);\n		_mv[8]=vec3(-0.35775623, -0.5301969, -0.43581226);\n		_mv[9]=vec3(-0.3169221, 0.106360726, 0.015860917);\n		_mv[10]=vec3(0.010350345, -0.58698344, 0.0046293875);\n		_mv[11]=vec3(-0.08972908, -0.49408212, 0.3287904);\n		_mv[12]=vec3(0.7119986, -0.0154690035, -0.09183723);\n		_mv[13]=vec3(-0.053382345, 0.059675813, -0.5411899);\n		_mv[14]=vec3(0.035267662, -0.063188605, 0.54602677);\n		_mv[15]=vec3(-0.47761092, 0.2847911, -0.0271716);\n	vec3 _mw = normalize((texture2D(_cy,_iv*_jn).xyz*2.0) - vec3(1.0, 1.0, 1.0));\n	vec4 _mx=texture2D(_cw,_iv);\n	_mx.xyz=_mx.xyz*2.0 - vec3(1.0, 1.0, 1.0);\n	vec3 _mz=vec3(_iv.xy, _mx.a);\n	float _nb=_cd*_mu/_mx.a;\n	float _nd=0.0;\n	for(int _nf = 0; _nf < SAMPLES; ++_nf) {\n		vec3 _ng=_nb*reflect(_mv[_nf], _mw);\n		vec4 _nh=texture2D(_cw, _mz.xy + sign(dot(_ng,_mx.xyz) )*_ng.xy);\n		_nh.xyz=_nh.xyz*2.0 - vec3(1.0, 1.0, 1.0);\n		float _ni = _mx.a-_nh.a;\n		_nd+=step(_mt,_ni)*(1.0-dot(_nh.xyz,_mx.xyz))*(1.0-smoothstep(_mt,_ms,_ni));\n	}\n	_nd=max(0.3, 1.0+_nd*_mq);\n	gl_FragColor=vec4(_nd, _nd, _nd, 1.0);\n}';
    }

    // 783 obf: bootstrap.ta._nf
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.field_276);
        var1.push(ShaderElement.field_277);
        var1.push(ShaderElement.field_262);
        return var1;
    }
}
