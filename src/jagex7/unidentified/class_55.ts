import { ShaderElement, type ShaderConstant } from '../graphics/runetek7/materials/shaders/ShaderElement';

// 783 obf: bootstrap.bow.a
// 783 obf: bootstrap.bow
export class class_55 {
    private constructor() {}

    // 783 obf: bootstrap.bow._mw
    static method_201(): string {
        return '';
    }

    // 783 obf: bootstrap.bow._mz
    static getSource<T>(arg0: T): string {
        return 'precision mediump float;\n\nvarying vec2 _iv;\n\nuniform sampler2D _cw;\nuniform sampler2D _cy;\nuniform vec2 _gp;\nuniform vec2 _gq;\nuniform float _gs;\nuniform float _gt;\n\nvoid main(void) {\n	vec2 _qu=_gp/_gq;\n	_qu=vec2(_iv.x*_qu.x, _iv.y*_qu.y+1.0-_qu.y);\n	vec2 _qw=vec2(1.0,1.0)/_gq;\n	vec2 _qx=_qw*0.5;\n	vec4 _qz=vec4(0,0,0,0);\n	_qz+=texture2D(_cw,_qu-_qx*_gs)*8.0;\n	_qz+=texture2D(_cw,_qu-_qx*_gs+_qw*vec2(-1.0,0.0))*(-1.0);\n	_qz+=texture2D(_cw,_qu-_qx*_gs+_qw*vec2(1.0,0.0))*(-1.0);\n	_qz+=texture2D(_cw,_qu-_qx*_gs+_qw*vec2(0.0,-1.0))*(-1.0);\n	_qz+=texture2D(_cw,_qu-_qx*_gs+_qw*vec2(0.0,1.0))*(-1.0);\n	_qz/=4.0;\n	vec4 _ra=vec4(0,0,0,0);\n	_ra+=texture2D(_cy,_qu+_qx*_gs)*8.0;\n	_ra+=texture2D(_cy,_qu+_qx*_gs+_qw*vec2(-1.0,0.0))*(-1.0);\n	_ra+=texture2D(_cy,_qu+_qx*_gs+_qw*vec2(1.0,0.0))*(-1.0);\n	_ra+=texture2D(_cy,_qu+_qx*_gs+_qw*vec2(0.0,-1.0))*(-1.0);\n	_ra+=texture2D(_cy,_qu+_qx*_gs+_qw*vec2(0.0,1.0))*(-1.0);\n	_ra/=4.0;\n	gl_FragColor=vec4(mix(_qz.rgb, _ra.rgb, _gt),1.0);\n}';
    }

    // 783 obf: bootstrap.bow._nf
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.field_276);
        var1.push(ShaderElement.field_277);
        var1.push(ShaderElement.field_342);
        var1.push(ShaderElement.field_343);
        var1.push(ShaderElement.field_344);
        var1.push(ShaderElement.field_345);
        return var1;
    }
}
