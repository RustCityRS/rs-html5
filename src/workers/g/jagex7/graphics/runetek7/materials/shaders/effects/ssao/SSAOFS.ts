import { ShaderElement, type ShaderConstant } from '../../ShaderElement';

// 780 obf: g.fba.a
// 780 obf: g.fba
export class SSAOFS {
    private constructor() {}

    // 780 obf: g.fba._oi
    static method_6198(): string {
        return '';
    }

    // 780 obf: g.fba._om
    static getSource<T>(arg0: T): string {
        return 'precision mediump float;\n\nvarying vec2 _iw;\n\nuniform sampler2D _cs;\nuniform sampler2D _cu;\nuniform float _bw;\n\n#define SAMPLES 16\nconst float _rp = 1.38;\nconst float _rq = -_rp/16.0;\nconst float _js = 18.0;\nconst float _rr = 0.007;\nconst float _rs = 0.0000002;\nconst float _rt = 40.;\nvoid main(void) {\n	vec3 _ru[16];\n		_ru[0]=vec3(0.53812504, 0.18565957, -0.43192);\n		_ru[1]=vec3(0.13790712, 0.24864247, 0.44301823);\n		_ru[2]=vec3(0.33715037, 0.56794053, -0.005789503);\n		_ru[3]=vec3(-0.6999805, -0.04511441, -0.0019965635);\n		_ru[4]=vec3(0.06896307, -0.15983082, -0.85477847);\n		_ru[5]=vec3(0.056099437, 0.006954967, -0.1843352);\n		_ru[6]=vec3(-0.014653638, 0.14027752, 0.0762037);\n		_ru[7]=vec3(0.010019933, -0.1924225, -0.034443386);\n		_ru[8]=vec3(-0.35775623, -0.5301969, -0.43581226);\n		_ru[9]=vec3(-0.3169221, 0.106360726, 0.015860917);\n		_ru[10]=vec3(0.010350345, -0.58698344, 0.0046293875);\n		_ru[11]=vec3(-0.08972908, -0.49408212, 0.3287904);\n		_ru[12]=vec3(0.7119986, -0.0154690035, -0.09183723);\n		_ru[13]=vec3(-0.053382345, 0.059675813, -0.5411899);\n		_ru[14]=vec3(0.035267662, -0.063188605, 0.54602677);\n		_ru[15]=vec3(-0.47761092, 0.2847911, -0.0271716);\n	vec3 _rw = normalize((texture2D(_cu,_iw*_js).xyz*2.0) - vec3(1.0, 1.0, 1.0));\n	vec4 _rx=texture2D(_cs,_iw);\n	_rx.xyz=_rx.xyz*2.0 - vec3(1.0, 1.0, 1.0);\n	vec3 _ry=vec3(_iw.xy, _rx.a);\n	float _sa=_bw*_rt/_rx.a;\n	float _sb=0.0;\n	for(int _sd = 0; _sd < SAMPLES; ++_sd) {\n		vec3 _se=_sa*reflect(_ru[_sd], _rw);\n		vec4 _sf=texture2D(_cs, _ry.xy + sign(dot(_se,_rx.xyz) )*_se.xy);\n		_sf.xyz=_sf.xyz*2.0 - vec3(1.0, 1.0, 1.0);\n		float _sh = _rx.a-_sf.a;\n		_sb+=step(_rs,_sh)*(1.0-dot(_sf.xyz,_rx.xyz))*(1.0-smoothstep(_rs,_rr,_sh));\n	}\n	_sb=max(0.3, 1.0+_sb*_rq);\n	gl_FragColor=vec4(_sb, _sb, _sb, 1.0);\n}';
    }

    // 780 obf: g.fba._oq
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.uColorTexture);
        var1.push(ShaderElement.uWobbleTexture);
        var1.push(ShaderElement.field_8221);
        return var1;
    }
}
