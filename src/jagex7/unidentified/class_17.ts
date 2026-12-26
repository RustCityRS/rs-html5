import { ShaderElement, type ShaderConstant } from '../graphics/runetek7/materials/shaders/ShaderElement';

// 854 obf: bootstrap.bge.a
// 854 obf: bootstrap.bge
export class class_17 {
    private constructor() {}

    // 854 obf: bootstrap.bge._nk
    static method_241(): string {
        return '';
    }

    // 854 obf: bootstrap.bge._no
    static getSource<T>(arg0: T): string {
        return 'precision mediump float;\n\nvarying vec2 _iu;\n\nuniform sampler2D _cs;\nuniform sampler2D _cu;\nuniform float _bw;\n\n#define SAMPLES 16\nconst float _mi = 1.38;\nconst float _mk = -_mi/16.0;\nconst float _jo = 18.0;\nconst float _ml = 0.007;\nconst float _mm = 0.0000002;\nconst float _mo = 40.;\nvoid main(void) {\n	vec3 _mq[16];\n		_mq[0]=vec3(0.53812504, 0.18565957, -0.43192);\n		_mq[1]=vec3(0.13790712, 0.24864247, 0.44301823);\n		_mq[2]=vec3(0.33715037, 0.56794053, -0.005789503);\n		_mq[3]=vec3(-0.6999805, -0.04511441, -0.0019965635);\n		_mq[4]=vec3(0.06896307, -0.15983082, -0.85477847);\n		_mq[5]=vec3(0.056099437, 0.006954967, -0.1843352);\n		_mq[6]=vec3(-0.014653638, 0.14027752, 0.0762037);\n		_mq[7]=vec3(0.010019933, -0.1924225, -0.034443386);\n		_mq[8]=vec3(-0.35775623, -0.5301969, -0.43581226);\n		_mq[9]=vec3(-0.3169221, 0.106360726, 0.015860917);\n		_mq[10]=vec3(0.010350345, -0.58698344, 0.0046293875);\n		_mq[11]=vec3(-0.08972908, -0.49408212, 0.3287904);\n		_mq[12]=vec3(0.7119986, -0.0154690035, -0.09183723);\n		_mq[13]=vec3(-0.053382345, 0.059675813, -0.5411899);\n		_mq[14]=vec3(0.035267662, -0.063188605, 0.54602677);\n		_mq[15]=vec3(-0.47761092, 0.2847911, -0.0271716);\n	vec3 _ms = normalize((texture2D(_cu,_iu*_jo).xyz*2.0) - vec3(1.0, 1.0, 1.0));\n	vec4 _mt=texture2D(_cs,_iu);\n	_mt.xyz=_mt.xyz*2.0 - vec3(1.0, 1.0, 1.0);\n	vec3 _mv=vec3(_iu.xy, _mt.a);\n	float _mx=_bw*_mo/_mt.a;\n	float _mz=0.0;\n	for(int _nb = 0; _nb < SAMPLES; ++_nb) {\n		vec3 _nc=_mx*reflect(_mq[_nb], _ms);\n		vec4 _nd=texture2D(_cs, _mv.xy + sign(dot(_nc,_mt.xyz) )*_nc.xy);\n		_nd.xyz=_nd.xyz*2.0 - vec3(1.0, 1.0, 1.0);\n		float _nf = _mt.a-_nd.a;\n		_mz+=step(_mm,_nf)*(1.0-dot(_nd.xyz,_mt.xyz))*(1.0-smoothstep(_mm,_ml,_nf));\n	}\n	_mz=max(0.3, 1.0+_mz*_mk);\n	gl_FragColor=vec4(_mz, _mz, _mz, 1.0);\n}';
    }

    // 854 obf: bootstrap.bge._nq
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.field_148);
        var1.push(ShaderElement.field_149);
        var1.push(ShaderElement.field_134);
        return var1;
    }
}
