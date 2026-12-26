import { ShaderElement, type ShaderConstant } from '../../runetek7/materials/shaders/ShaderElement';

// 831 obf: d.eej.a
// 831 obf: d.eej
export class LevelsFS {
    private constructor() {}

    // 831 obf: d.eej._oi
    static method_5448(): string {
        return '';
    }

    // 831 obf: d.eej._om
    static getSource<T>(arg0: T): string {
        return 'precision mediump float;\n\nvarying vec2 _jc;\n\nuniform sampler2D _cw;\nuniform float _dg;\nuniform vec4 _dh;\n\nvec3 _qi(vec3 _qj, float _qf, float _qh) {\n	return clamp((_qj - _qf) / (_qh - _qf),0.0,1.0);\n}\nvec3 _qo(vec3 _qj, float _ql, float _qn) {\n	return mix(vec3(_ql,_ql,_ql), vec3(_qn,_qn,_qn), _qj);\n}\nvec3 _qq(vec3 _qj, float _qp, float _qf, float _qh, float _ql, float _qn) {\n	vec3 _qr = _qi(_qj, _qf, _qh);\n	vec3 _qt = clamp(pow(_qr, vec3(_qp,_qp,_qp)),0.0,1.0);\n	return _qo(_qt, _ql, _qn);\n}\n\nvoid main(void) {\n	vec3 _qj=clamp(texture2D(_cw,_jc).rgb,0.0,1.0);\n	_qj=_qq(_qj,_dg,_dh.x,_dh.y,_dh.z,_dh.w);\n	gl_FragColor=vec4(_qj,1.0);\n}';
    }

    // 831 obf: d.eej._oq
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.uColorTexture);
        var1.push(ShaderElement.field_7314);
        var1.push(ShaderElement.field_7315);
        return var1;
    }
}
