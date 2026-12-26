import { ShaderElement, type ShaderConstant } from '../graphics/runetek7/materials/shaders/ShaderElement';

// 855 obf: bootstrap.brg.a
// 855 obf: bootstrap.brg
export class class_39 {
    private constructor() {}

    // 855 obf: bootstrap.brg._ni
    static method_357(): string {
        return '';
    }

    // 855 obf: bootstrap.brg._nk
    static getSource<T>(arg0: T): string {
        return 'precision mediump float;\n\nvarying vec2 _ix;\n\nuniform sampler2D _cx;\nuniform sampler2D _cy;\nuniform float _cb;\n\n#define SAMPLES 16\nconst float _ml = 1.38;\nconst float _mn = -_ml/16.0;\nconst float _js = 18.0;\nconst float _mo = 0.007;\nconst float _mq = 0.0000002;\nconst float _mr = 40.;\nvoid main(void) {\n	vec3 _mt[16];\n		_mt[0]=vec3(0.53812504, 0.18565957, -0.43192);\n		_mt[1]=vec3(0.13790712, 0.24864247, 0.44301823);\n		_mt[2]=vec3(0.33715037, 0.56794053, -0.005789503);\n		_mt[3]=vec3(-0.6999805, -0.04511441, -0.0019965635);\n		_mt[4]=vec3(0.06896307, -0.15983082, -0.85477847);\n		_mt[5]=vec3(0.056099437, 0.006954967, -0.1843352);\n		_mt[6]=vec3(-0.014653638, 0.14027752, 0.0762037);\n		_mt[7]=vec3(0.010019933, -0.1924225, -0.034443386);\n		_mt[8]=vec3(-0.35775623, -0.5301969, -0.43581226);\n		_mt[9]=vec3(-0.3169221, 0.106360726, 0.015860917);\n		_mt[10]=vec3(0.010350345, -0.58698344, 0.0046293875);\n		_mt[11]=vec3(-0.08972908, -0.49408212, 0.3287904);\n		_mt[12]=vec3(0.7119986, -0.0154690035, -0.09183723);\n		_mt[13]=vec3(-0.053382345, 0.059675813, -0.5411899);\n		_mt[14]=vec3(0.035267662, -0.063188605, 0.54602677);\n		_mt[15]=vec3(-0.47761092, 0.2847911, -0.0271716);\n	vec3 _mv = normalize((texture2D(_cy,_ix*_js).xyz*2.0) - vec3(1.0, 1.0, 1.0));\n	vec4 _mw=texture2D(_cx,_ix);\n	_mw.xyz=_mw.xyz*2.0 - vec3(1.0, 1.0, 1.0);\n	vec3 _my=vec3(_ix.xy, _mw.a);\n	float _na=_cb*_mr/_mw.a;\n	float _nb=0.0;\n	for(int _nd = 0; _nd < SAMPLES; ++_nd) {\n		vec3 _nf=_na*reflect(_mt[_nd], _mv);\n		vec4 _nh=texture2D(_cx, _my.xy + sign(dot(_nf,_mw.xyz) )*_nf.xy);\n		_nh.xyz=_nh.xyz*2.0 - vec3(1.0, 1.0, 1.0);\n		float _nj = _mw.a-_nh.a;\n		_nb+=step(_mq,_nj)*(1.0-dot(_nh.xyz,_mw.xyz))*(1.0-smoothstep(_mq,_mo,_nj));\n	}\n	_nb=max(0.3, 1.0+_nb*_mn);\n	gl_FragColor=vec4(_nb, _nb, _nb, 1.0);\n}';
    }

    // 855 obf: bootstrap.brg._nq
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.field_218);
        var1.push(ShaderElement.field_219);
        var1.push(ShaderElement.field_204);
        return var1;
    }
}
