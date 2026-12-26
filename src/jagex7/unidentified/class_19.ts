import { ShaderElement, type ShaderConstant } from '../graphics/runetek7/materials/shaders/ShaderElement';

// 780 obf: bootstrap.beu.a
// 780 obf: bootstrap.beu
export class class_19 {
    private constructor() {}

    // 780 obf: bootstrap.beu._mp
    static method_135(): string {
        return '';
    }

    // 780 obf: bootstrap.beu._mq
    static getSource<T>(arg0: T): string {
        return 'precision mediump float;\n\nvarying vec2 _im;\n\nuniform sampler2D _ct;\nuniform float _db;\nuniform vec4 _dd;\n\nvec3 _lq(vec3 _lr, float _lo, float _lp) {\n	return clamp((_lr - _lo) / (_lp - _lo),0.0,1.0);\n}\nvec3 _lw(vec3 _lr, float _ls, float _lu) {\n	return mix(vec3(_ls,_ls,_ls), vec3(_lu,_lu,_lu), _lr);\n}\nvec3 _ly(vec3 _lr, float _lx, float _lo, float _lp, float _ls, float _lu) {\n	vec3 _ma = _lq(_lr, _lo, _lp);\n	vec3 _mc = clamp(pow(_ma, vec3(_lx,_lx,_lx)),0.0,1.0);\n	return _lw(_mc, _ls, _lu);\n}\n\nvoid main(void) {\n	vec3 _lr=clamp(texture2D(_ct,_im).rgb,0.0,1.0);\n	_lr=_ly(_lr,_db,_dd.x,_dd.y,_dd.z,_dd.w);\n	gl_FragColor=vec4(_lr,1.0);\n}';
    }

    // 780 obf: bootstrap.beu._mu
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.field_110);
        var1.push(ShaderElement.field_116);
        var1.push(ShaderElement.field_117);
        return var1;
    }
}
