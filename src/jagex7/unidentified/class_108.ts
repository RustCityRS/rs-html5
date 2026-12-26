import { ShaderElement, type ShaderConstant } from '../graphics/runetek7/materials/shaders/ShaderElement';

// 822 obf: bootstrap.iq.a
// 822 obf: bootstrap.iq
export class class_108 {
    private constructor() {}

    // 822 obf: bootstrap.iq._nc
    static method_214(): string {
        return '';
    }

    // 822 obf: bootstrap.iq._ng
    static getSource<T>(arg0: T): string {
        return 'precision mediump float;\n\nvarying vec2 _il;\n\nuniform sampler2D _cr;\nuniform sampler2D _ct;\nuniform float _bx;\n\n#define SAMPLES 16\nconst float _mf = 1.38;\nconst float _mh = -_mf/16.0;\nconst float _jd = 18.0;\nconst float _mi = 0.007;\nconst float _mk = 0.0000002;\nconst float _mm = 40.;\nvoid main(void) {\n	vec3 _mn[16];\n		_mn[0]=vec3(0.53812504, 0.18565957, -0.43192);\n		_mn[1]=vec3(0.13790712, 0.24864247, 0.44301823);\n		_mn[2]=vec3(0.33715037, 0.56794053, -0.005789503);\n		_mn[3]=vec3(-0.6999805, -0.04511441, -0.0019965635);\n		_mn[4]=vec3(0.06896307, -0.15983082, -0.85477847);\n		_mn[5]=vec3(0.056099437, 0.006954967, -0.1843352);\n		_mn[6]=vec3(-0.014653638, 0.14027752, 0.0762037);\n		_mn[7]=vec3(0.010019933, -0.1924225, -0.034443386);\n		_mn[8]=vec3(-0.35775623, -0.5301969, -0.43581226);\n		_mn[9]=vec3(-0.3169221, 0.106360726, 0.015860917);\n		_mn[10]=vec3(0.010350345, -0.58698344, 0.0046293875);\n		_mn[11]=vec3(-0.08972908, -0.49408212, 0.3287904);\n		_mn[12]=vec3(0.7119986, -0.0154690035, -0.09183723);\n		_mn[13]=vec3(-0.053382345, 0.059675813, -0.5411899);\n		_mn[14]=vec3(0.035267662, -0.063188605, 0.54602677);\n		_mn[15]=vec3(-0.47761092, 0.2847911, -0.0271716);\n	vec3 _mo = normalize((texture2D(_ct,_il*_jd).xyz*2.0) - vec3(1.0, 1.0, 1.0));\n	vec4 _mp=texture2D(_cr,_il);\n	_mp.xyz=_mp.xyz*2.0 - vec3(1.0, 1.0, 1.0);\n	vec3 _mq=vec3(_il.xy, _mp.a);\n	float _mr=_bx*_mm/_mp.a;\n	float _mt=0.0;\n	for(int _mu = 0; _mu < SAMPLES; ++_mu) {\n		vec3 _mv=_mr*reflect(_mn[_mu], _mo);\n		vec4 _mx=texture2D(_cr, _mq.xy + sign(dot(_mv,_mp.xyz) )*_mv.xy);\n		_mx.xyz=_mx.xyz*2.0 - vec3(1.0, 1.0, 1.0);\n		float _mz = _mp.a-_mx.a;\n		_mt+=step(_mk,_mz)*(1.0-dot(_mx.xyz,_mp.xyz))*(1.0-smoothstep(_mk,_mi,_mz));\n	}\n	_mt=max(0.3, 1.0+_mt*_mh);\n	gl_FragColor=vec4(_mt, _mt, _mt, 1.0);\n}';
    }

    // 822 obf: bootstrap.iq._ni
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.field_290);
        var1.push(ShaderElement.field_291);
        var1.push(ShaderElement.field_276);
        return var1;
    }
}
