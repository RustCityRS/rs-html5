import { ShaderElement, type ShaderConstant } from '../graphics/runetek7/materials/shaders/ShaderElement';

// 854 obf: bootstrap.bsp.a
// 854 obf: bootstrap.bsp
export class class_52 {
    private constructor() {}

    // 854 obf: bootstrap.bsp._nk
    static method_241(): string {
        return '';
    }

    // 854 obf: bootstrap.bsp._no
    static getSource<T>(arg0: T): string {
        return 'precision mediump float;\n\nvarying vec2 _iu;\n\nuniform sampler2D _cs;\nuniform float _dd;\nuniform vec4 _de;\n\nvec3 _lv(vec3 _lx, float _lr, float _lt) {\n	return clamp((_lx - _lr) / (_lt - _lr),0.0,1.0);\n}\nvec3 _mc(vec3 _lx, float _lz, float _ma) {\n	return mix(vec3(_lz,_lz,_lz), vec3(_ma,_ma,_ma), _lx);\n}\nvec3 _me(vec3 _lx, float _md, float _lr, float _lt, float _lz, float _ma) {\n	vec3 _mf = _lv(_lx, _lr, _lt);\n	vec3 _mg = clamp(pow(_mf, vec3(_md,_md,_md)),0.0,1.0);\n	return _mc(_mg, _lz, _ma);\n}\n\nvoid main(void) {\n	vec3 _lx=clamp(texture2D(_cs,_iu).rgb,0.0,1.0);\n	_lx=_me(_lx,_dd,_de.x,_de.y,_de.z,_de.w);\n	gl_FragColor=vec4(_lx,1.0);\n}';
    }

    // 854 obf: bootstrap.bsp._nq
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.field_148);
        var1.push(ShaderElement.field_154);
        var1.push(ShaderElement.field_155);
        return var1;
    }
}
