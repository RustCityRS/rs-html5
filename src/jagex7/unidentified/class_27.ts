import { ShaderElement, type ShaderConstant } from '../graphics/runetek7/materials/shaders/ShaderElement';

// 822 obf: bootstrap.biu.a
// 822 obf: bootstrap.biu
export class class_27 {
    private constructor() {}

    // 822 obf: bootstrap.biu._nc
    static method_214(): string {
        return '';
    }

    // 822 obf: bootstrap.biu._ng
    static getSource<T>(arg0: T): string {
        return 'precision mediump float;\n\nvarying vec2 _il;\n\nuniform sampler2D _cr;\nuniform sampler2D _ct;\nuniform vec2 _gk;\nuniform vec2 _gl;\nuniform float _gm;\nuniform float _go;\n\nvoid main(void) {\n	vec2 _qo=_gk/_gl;\n	_qo=vec2(_il.x*_qo.x, _il.y*_qo.y+1.0-_qo.y);\n	vec2 _qq=vec2(1.0,1.0)/_gl;\n	vec2 _qs=_qq*0.5;\n	vec4 _qu=vec4(0,0,0,0);\n	_qu+=texture2D(_cr,_qo-_qs*_gm)*8.0;\n	_qu+=texture2D(_cr,_qo-_qs*_gm+_qq*vec2(-1.0,0.0))*(-1.0);\n	_qu+=texture2D(_cr,_qo-_qs*_gm+_qq*vec2(1.0,0.0))*(-1.0);\n	_qu+=texture2D(_cr,_qo-_qs*_gm+_qq*vec2(0.0,-1.0))*(-1.0);\n	_qu+=texture2D(_cr,_qo-_qs*_gm+_qq*vec2(0.0,1.0))*(-1.0);\n	_qu/=4.0;\n	vec4 _qv=vec4(0,0,0,0);\n	_qv+=texture2D(_ct,_qo+_qs*_gm)*8.0;\n	_qv+=texture2D(_ct,_qo+_qs*_gm+_qq*vec2(-1.0,0.0))*(-1.0);\n	_qv+=texture2D(_ct,_qo+_qs*_gm+_qq*vec2(1.0,0.0))*(-1.0);\n	_qv+=texture2D(_ct,_qo+_qs*_gm+_qq*vec2(0.0,-1.0))*(-1.0);\n	_qv+=texture2D(_ct,_qo+_qs*_gm+_qq*vec2(0.0,1.0))*(-1.0);\n	_qv/=4.0;\n	gl_FragColor=vec4(mix(_qu.rgb, _qv.rgb, _go),1.0);\n}';
    }

    // 822 obf: bootstrap.biu._ni
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.field_290);
        var1.push(ShaderElement.field_291);
        var1.push(ShaderElement.field_356);
        var1.push(ShaderElement.field_357);
        var1.push(ShaderElement.field_358);
        var1.push(ShaderElement.field_359);
        return var1;
    }
}
