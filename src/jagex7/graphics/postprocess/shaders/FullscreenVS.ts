import { ShaderElement, type ShaderConstant } from '../../runetek7/materials/shaders/ShaderElement';

// 789 obf: bootstrap.cy.a
// 789 obf: bootstrap.cy
export class FullscreenVS {
    private constructor() {}

    // 789 obf: bootstrap.cy._mz
    static method_461(): string {
        return '';
    }

    // 789 obf: bootstrap.cy._nf
    static getSource<T>(arg0: T): string {
        return 'attribute vec2 _hb;\nattribute vec2 _hl;\n\nuniform mat4 _c;\n\nvarying vec2 _is;\n\nvoid main(void) {\n	gl_Position=_c*vec4(_hb,-1.0,1.0);\n	_is=_hl;\n}';
    }

    // 789 obf: bootstrap.cy._ng
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.field_459);
        var1.push(ShaderElement.field_466);
        var1.push(ShaderElement.field_340);
        return var1;
    }
}
