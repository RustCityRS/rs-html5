import { ShaderElement, type ShaderConstant } from '../graphics/runetek7/materials/shaders/ShaderElement';

// 822 obf: bootstrap.et.a
// 822 obf: bootstrap.et
export class class_99 {
    private constructor() {}

    // 822 obf: bootstrap.et._nc
    static method_214(): string {
        return '';
    }

    // 822 obf: bootstrap.et._ng
    static getSource<T>(arg0: T): string {
        return 'precision mediump float;\n\nvarying vec2 _il;\n\nuniform sampler2D _cr;\nuniform float _cz;\nuniform vec4 _da;\n\nvec3 _lp(vec3 _lr, float _lm, float _lo) {\n	return clamp((_lr - _lm) / (_lo - _lm),0.0,1.0);\n}\nvec3 _lw(vec3 _lr, float _lt, float _lv) {\n	return mix(vec3(_lt,_lt,_lt), vec3(_lv,_lv,_lv), _lr);\n}\nvec3 _ma(vec3 _lr, float _ly, float _lm, float _lo, float _lt, float _lv) {\n	vec3 _mc = _lp(_lr, _lm, _lo);\n	vec3 _md = clamp(pow(_mc, vec3(_ly,_ly,_ly)),0.0,1.0);\n	return _lw(_md, _lt, _lv);\n}\n\nvoid main(void) {\n	vec3 _lr=clamp(texture2D(_cr,_il).rgb,0.0,1.0);\n	_lr=_ma(_lr,_cz,_da.x,_da.y,_da.z,_da.w);\n	gl_FragColor=vec4(_lr,1.0);\n}';
    }

    // 822 obf: bootstrap.et._ni
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.field_290);
        var1.push(ShaderElement.field_296);
        var1.push(ShaderElement.field_297);
        return var1;
    }
}
