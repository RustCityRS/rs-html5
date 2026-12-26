import { ShaderElement, type ShaderConstant } from '../graphics/runetek7/materials/shaders/ShaderElement';

// 831 obf: bootstrap.oi.a
// 831 obf: bootstrap.oi
export class class_109 {
    private constructor() {}

    // 831 obf: bootstrap.oi._nj
    static method_347(): string {
        return '';
    }

    // 831 obf: bootstrap.oi._nv
    static getSource<T>(arg0: T): string {
        return 'precision mediump float;\n\nvarying vec2 _jd;\n\nuniform sampler2D _cv;\nuniform vec2 _ew;\nuniform vec2 _ey;\nuniform vec4 _fa;\n\nvoid main(void) {\n   vec4 _oy=texture2D(_cv,_jd);\n   float _td=_oy.a;\n   if (_td==0.0) {\n       _td+=texture2D(_cv,_jd+(1.0*_ew)).a;\n       _td+=texture2D(_cv,_jd+(-1.0*_ew)).a;\n       _td+=texture2D(_cv,_jd+(1.0*_ey)).a;\n       _td+=texture2D(_cv,_jd+(-1.0*_ey)).a;\n       if (_td!=0.0) {\n           _oy=_fa;\n       }\n   }\n   gl_FragColor=_oy;\n}';
    }

    // 831 obf: bootstrap.oi._oa
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.field_755);
        var1.push(ShaderElement.field_788);
        var1.push(ShaderElement.field_789);
        var1.push(ShaderElement.field_790);
        return var1;
    }
}
