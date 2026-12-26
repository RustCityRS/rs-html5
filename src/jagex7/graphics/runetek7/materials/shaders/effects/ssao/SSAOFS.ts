import { ShaderElement, type ShaderConstant } from '../../ShaderElement';

// 858 obf: bootstrap.bus.a
// 858 obf: bootstrap.bus
export class SSAOFS {
    private constructor() {}

    // 858 obf: bootstrap.bus._mz
    static method_86(): string {
        return '';
    }

    // 858 obf: bootstrap.bus._nc
    static getSource<T>(arg0: T): string {
        return 'precision mediump float;\n\nvarying vec2 _jf;\n\nuniform sampler2D _dc;\nuniform sampler2D _de;\nuniform float _cc;\n\n#define SAMPLES 16\nconst float _mq = 1.38;\nconst float _mr = -_mq/16.0;\nconst float _jx = 18.0;\nconst float _mt = 0.007;\nconst float _mv = 0.0000002;\nconst float _mw = 40.;\nvoid main(void) {\n	vec3 _my[16];\n		_my[0]=vec3(0.53812504, 0.18565957, -0.43192);\n		_my[1]=vec3(0.13790712, 0.24864247, 0.44301823);\n		_my[2]=vec3(0.33715037, 0.56794053, -0.005789503);\n		_my[3]=vec3(-0.6999805, -0.04511441, -0.0019965635);\n		_my[4]=vec3(0.06896307, -0.15983082, -0.85477847);\n		_my[5]=vec3(0.056099437, 0.006954967, -0.1843352);\n		_my[6]=vec3(-0.014653638, 0.14027752, 0.0762037);\n		_my[7]=vec3(0.010019933, -0.1924225, -0.034443386);\n		_my[8]=vec3(-0.35775623, -0.5301969, -0.43581226);\n		_my[9]=vec3(-0.3169221, 0.106360726, 0.015860917);\n		_my[10]=vec3(0.010350345, -0.58698344, 0.0046293875);\n		_my[11]=vec3(-0.08972908, -0.49408212, 0.3287904);\n		_my[12]=vec3(0.7119986, -0.0154690035, -0.09183723);\n		_my[13]=vec3(-0.053382345, 0.059675813, -0.5411899);\n		_my[14]=vec3(0.035267662, -0.063188605, 0.54602677);\n		_my[15]=vec3(-0.47761092, 0.2847911, -0.0271716);\n	vec3 _mz = normalize((texture2D(_de,_jf*_jx).xyz*2.0) - vec3(1.0, 1.0, 1.0));\n	vec4 _na=texture2D(_dc,_jf);\n	_na.xyz=_na.xyz*2.0 - vec3(1.0, 1.0, 1.0);\n	vec3 _nc=vec3(_jf.xy, _na.a);\n	float _ne=_cc*_mw/_na.a;\n	float _ng=0.0;\n	for(int _nh = 0; _nh < SAMPLES; ++_nh) {\n		vec3 _nj=_ne*reflect(_my[_nh], _mz);\n		vec4 _nl=texture2D(_dc, _nc.xy + sign(dot(_nj,_na.xyz) )*_nj.xy);\n		_nl.xyz=_nl.xyz*2.0 - vec3(1.0, 1.0, 1.0);\n		float _nn = _na.a-_nl.a;\n		_ng+=step(_mv,_nn)*(1.0-dot(_nl.xyz,_na.xyz))*(1.0-smoothstep(_mv,_mt,_nn));\n	}\n	_ng=max(0.3, 1.0+_ng*_mr);\n	gl_FragColor=vec4(_ng, _ng, _ng, 1.0);\n}';
    }

    // 858 obf: bootstrap.bus._ng
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.uColorTexture);
        var1.push(ShaderElement.uWobbleTexture);
        var1.push(ShaderElement.field_118);
        return var1;
    }
}
