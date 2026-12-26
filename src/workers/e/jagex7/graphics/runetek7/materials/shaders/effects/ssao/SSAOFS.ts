import { ShaderElement, type ShaderConstant } from '../../ShaderElement';

// 780 obf: e.drb.a
// 780 obf: e.drb
export class SSAOFS {
    private constructor() {}

    // 780 obf: e.drb._oi
    static method_5204(): string {
        return '';
    }

    // 780 obf: e.drb._om
    static getSource<T>(arg0: T): string {
        return 'precision mediump float;\n\nvarying vec2 _jc;\n\nuniform sampler2D _cw;\nuniform sampler2D _cy;\nuniform float _cc;\n\n#define SAMPLES 16\nconst float _se = 1.38;\nconst float _sg = -_se/16.0;\nconst float _jz = 18.0;\nconst float _sh = 0.007;\nconst float _sj = 0.0000002;\nconst float _sl = 40.;\nvoid main(void) {\n	vec3 _sm[16];\n		_sm[0]=vec3(0.53812504, 0.18565957, -0.43192);\n		_sm[1]=vec3(0.13790712, 0.24864247, 0.44301823);\n		_sm[2]=vec3(0.33715037, 0.56794053, -0.005789503);\n		_sm[3]=vec3(-0.6999805, -0.04511441, -0.0019965635);\n		_sm[4]=vec3(0.06896307, -0.15983082, -0.85477847);\n		_sm[5]=vec3(0.056099437, 0.006954967, -0.1843352);\n		_sm[6]=vec3(-0.014653638, 0.14027752, 0.0762037);\n		_sm[7]=vec3(0.010019933, -0.1924225, -0.034443386);\n		_sm[8]=vec3(-0.35775623, -0.5301969, -0.43581226);\n		_sm[9]=vec3(-0.3169221, 0.106360726, 0.015860917);\n		_sm[10]=vec3(0.010350345, -0.58698344, 0.0046293875);\n		_sm[11]=vec3(-0.08972908, -0.49408212, 0.3287904);\n		_sm[12]=vec3(0.7119986, -0.0154690035, -0.09183723);\n		_sm[13]=vec3(-0.053382345, 0.059675813, -0.5411899);\n		_sm[14]=vec3(0.035267662, -0.063188605, 0.54602677);\n		_sm[15]=vec3(-0.47761092, 0.2847911, -0.0271716);\n	vec3 _sn = normalize((texture2D(_cy,_jc*_jz).xyz*2.0) - vec3(1.0, 1.0, 1.0));\n	vec4 _sp=texture2D(_cw,_jc);\n	_sp.xyz=_sp.xyz*2.0 - vec3(1.0, 1.0, 1.0);\n	vec3 _sq=vec3(_jc.xy, _sp.a);\n	float _sr=_cc*_sl/_sp.a;\n	float _st=0.0;\n	for(int _su = 0; _su < SAMPLES; ++_su) {\n		vec3 _sw=_sr*reflect(_sm[_su], _sn);\n		vec4 _sx=texture2D(_cw, _sq.xy + sign(dot(_sw,_sp.xyz) )*_sw.xy);\n		_sx.xyz=_sx.xyz*2.0 - vec3(1.0, 1.0, 1.0);\n		float _sz = _sp.a-_sx.a;\n		_st+=step(_sj,_sz)*(1.0-dot(_sx.xyz,_sp.xyz))*(1.0-smoothstep(_sj,_sh,_sz));\n	}\n	_st=max(0.3, 1.0+_st*_sg);\n	gl_FragColor=vec4(_st, _st, _st, 1.0);\n}';
    }

    // 780 obf: e.drb._oq
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.uColorTexture);
        var1.push(ShaderElement.uWobbleTexture);
        var1.push(ShaderElement.field_6891);
        return var1;
    }
}
