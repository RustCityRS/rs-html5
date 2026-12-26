import { ShaderElement, type ShaderConstant } from '../graphics/runetek7/materials/shaders/ShaderElement';

// 789 obf: bootstrap.bvc.a
// 789 obf: bootstrap.bvc
export class class_101 {
    private constructor() {}

    // 789 obf: bootstrap.bvc._mz
    static method_461(): string {
        return '';
    }

    // 789 obf: bootstrap.bvc._nf
    static getSource<T>(arg0: T): string {
        return 'precision mediump float;\n\nvarying vec2 _is;\n\nuniform sampler2D _cx;\nuniform vec2 _ew;\nuniform vec2 _ey;\nuniform vec4 _fa;\n\nvoid main(void) {\n   vec4 _oq=texture2D(_cx,_is);\n   float _sw=_oq.a;\n   if (_sw==0.0) {\n       _sw+=texture2D(_cx,_is+(1.0*_ew)).a;\n       _sw+=texture2D(_cx,_is+(-1.0*_ew)).a;\n       _sw+=texture2D(_cx,_is+(1.0*_ey)).a;\n       _sw+=texture2D(_cx,_is+(-1.0*_ey)).a;\n       if (_sw!=0.0) {\n           _oq=_fa;\n       }\n   }\n   gl_FragColor=_oq;\n}';
    }

    // 789 obf: bootstrap.bvc._ng
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.field_387);
        var1.push(ShaderElement.field_420);
        var1.push(ShaderElement.field_421);
        var1.push(ShaderElement.field_422);
        return var1;
    }
}
