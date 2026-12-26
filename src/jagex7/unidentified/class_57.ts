import { ShaderElement, type ShaderConstant } from '../graphics/runetek7/materials/shaders/ShaderElement';

// 780 obf: bootstrap.bnh.a
// 780 obf: bootstrap.bnh
export class class_57 {
    private constructor() {}

    // 780 obf: bootstrap.bnh._mp
    static method_135(): string {
        return '';
    }

    // 780 obf: bootstrap.bnh._mq
    static getSource<T>(arg0: T): string {
        return 'precision mediump float;\n\nvarying vec2 _im;\n\nuniform sampler2D _ct;\nuniform sampler2D _cu;\nuniform vec2 _gl;\nuniform vec2 _gm;\nuniform float _go;\nuniform float _gq;\n\nvoid main(void) {\n	vec2 _qn=_gl/_gm;\n	_qn=vec2(_im.x*_qn.x, _im.y*_qn.y+1.0-_qn.y);\n	vec2 _qo=vec2(1.0,1.0)/_gm;\n	vec2 _qp=_qo*0.5;\n	vec4 _qq=vec4(0,0,0,0);\n	_qq+=texture2D(_ct,_qn-_qp*_go)*8.0;\n	_qq+=texture2D(_ct,_qn-_qp*_go+_qo*vec2(-1.0,0.0))*(-1.0);\n	_qq+=texture2D(_ct,_qn-_qp*_go+_qo*vec2(1.0,0.0))*(-1.0);\n	_qq+=texture2D(_ct,_qn-_qp*_go+_qo*vec2(0.0,-1.0))*(-1.0);\n	_qq+=texture2D(_ct,_qn-_qp*_go+_qo*vec2(0.0,1.0))*(-1.0);\n	_qq/=4.0;\n	vec4 _qr=vec4(0,0,0,0);\n	_qr+=texture2D(_cu,_qn+_qp*_go)*8.0;\n	_qr+=texture2D(_cu,_qn+_qp*_go+_qo*vec2(-1.0,0.0))*(-1.0);\n	_qr+=texture2D(_cu,_qn+_qp*_go+_qo*vec2(1.0,0.0))*(-1.0);\n	_qr+=texture2D(_cu,_qn+_qp*_go+_qo*vec2(0.0,-1.0))*(-1.0);\n	_qr+=texture2D(_cu,_qn+_qp*_go+_qo*vec2(0.0,1.0))*(-1.0);\n	_qr/=4.0;\n	gl_FragColor=vec4(mix(_qq.rgb, _qr.rgb, _gq),1.0);\n}';
    }

    // 780 obf: bootstrap.bnh._mu
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.field_110);
        var1.push(ShaderElement.field_111);
        var1.push(ShaderElement.field_176);
        var1.push(ShaderElement.field_177);
        var1.push(ShaderElement.field_178);
        var1.push(ShaderElement.field_179);
        return var1;
    }
}
