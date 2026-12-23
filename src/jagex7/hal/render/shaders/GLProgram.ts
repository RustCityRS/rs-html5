// 858 f.egv, g.eqq, bootstrap.fu (module 67)
import type { ViewTransforms } from '../../../graphics/view/ViewTransforms';
import type { EffectList } from '../../../graphics/runetek7/effects/EffectList';
import type { RT7Core } from '../../../graphics/runetek7/RT7Core';
import { GLType } from '../GLType';
import type { ShaderDefinition } from '../../../graphics/runetek7/materials/shaders/ShaderManager';

interface ProgramOptions extends ShaderDefinition {
    rt7Core: typeof RT7Core;
    effectList$0: EffectList;
}

interface GLValueType {
    id: number;
    member127(): Float32Array | Int32Array | undefined;
    member128(storage: Float32Array | Int32Array | undefined, value: number | ArrayLike<number>): void;
    member129(storage: Float32Array | Int32Array | undefined, value: number | ArrayLike<number>): boolean;
}

export interface ShaderInput {
    id: number;
    name: string;
    isAttribute?: boolean;
    type?: GLValueType;
}

interface UniformBinding {
    uniformLocation: WebGLUniformLocation | null;
    glType: GLValueType;
    setter:
        | ((location: WebGLUniformLocation | null, value: number) => void)
        | ((location: WebGLUniformLocation | null, value: Float32List) => void)
        | ((location: WebGLUniformLocation | null, value: Int32List) => void)
        | ((location: WebGLUniformLocation | null, transpose: boolean, value: Float32List) => void);
    member464: boolean;
    member466: Float32Array | Int32Array | undefined;
}

export class GLProgram {
    private vertexSource: string;
    private fragmentSource: string;

    member426: number = 0;
    member437: number = 0;
    member438: number = 0;

    readonly uniforms: (UniformBinding | undefined)[] = [];

    member441: ViewTransforms | undefined;

    readonly attribLocations: number[] = new Array(0);

    highestAttributeLocation: number = -1;
    id: number;
    rt7Core: typeof RT7Core;
    effectList$0: EffectList;
    member436: WebGLProgram;

    constructor(options: ProgramOptions) {
        this.init(options);
    }

    getID() {
        return this.id;
    }

    getEffectList() {
        return this.effectList$0;
    }

    member446() {
        return this.member436;
    }

    getVertexSource() {
        return this.vertexSource;
    }

    getFragmentSource() {
        return this.fragmentSource;
    }

    member449() {
        this.member426 = Date.now();
    }

    member450(c: number) {
        this.member426 = c;
    }

    member451() {
        return this.member426;
    }

    member452() {
        this.member437 = 0;
        this.member438 = 0;
    }

    member453() {
        return this.member437;
    }

    member454() {
        this.member437++;
    }

    member455() {
        return this.member438;
    }

    member456() {
        this.member438++;
    }

    getUniformLocation(c: number) {
        if (this.uniforms[c] === undefined) {
            return undefined;
        } else {
            return this.uniforms[c].uniformLocation;
        }
    }

    getAttributeLocations() {
        return this.attribLocations;
    }

    getAttributeLocation(c: number) {
        return this.attribLocations[c];
    }

    getHighestAttributeLocation() {
        return this.highestAttributeLocation;
    }

    init(s: ProgramOptions) {
        this.id = s.id;
        this.rt7Core = s.rt7Core;
        const t = s.vertexShader;
        const r = s.fragmentShader;
        this.effectList$0 = s.effectList$0;
        const gl = this.rt7Core.gl;
        const k = gl.createShader(gl.VERTEX_SHADER);
        const n = (this.vertexSource = t.getSource(this.effectList$0));
        gl.shaderSource(k, n);
        gl.compileShader(k);
        const g = gl.createShader(gl.FRAGMENT_SHADER);
        const o = (this.fragmentSource = r.getSource(this.effectList$0));
        gl.shaderSource(g, o);
        gl.compileShader(g);
        this.member436 = gl.createProgram();
        gl.attachShader(this.member436, k);
        gl.attachShader(this.member436, g);
        gl.linkProgram(this.member436);
        gl.deleteShader(k);
        gl.deleteShader(g);
        const shaderConstants = t.getShaderConstants(this.effectList$0);
        for (let j = 0; j < shaderConstants.length; j++) {
            const attribute = shaderConstants[j];
            if (!attribute.isAttribute) {
                const location = gl.getUniformLocation(this.member436, attribute.name);
                if (location === undefined) {
                    throw new Error('1674 ' + attribute.name + '1674 ' + t.member283());
                }
                this.uniforms[attribute.id] = {
                    uniformLocation: location,
                    glType: attribute.type,
                    setter: this.getSetterForType(attribute),
                    member464: this.isMatrixType(attribute),
                    member466: attribute.type !== undefined ? attribute.type.member127() : undefined
                };
            } else {
                const location = gl.getAttribLocation(this.member436, attribute.name);
                if (location === -1) {
                    throw new Error('1675 ' + attribute.name + '1675 ' + t.member283());
                }
                this.attribLocations[attribute.id] = location;
                if (location > this.highestAttributeLocation) {
                    this.highestAttributeLocation = location;
                }
            }
        }
        const q = r.getShaderConstants(this.effectList$0);
        for (let d = 0; d < q.length; d++) {
            const h = q[d];
            if (h === undefined) {
                throw new Error('1676 ' + d + '1676 ' + r.member283());
            }
            if (!h.isAttribute) {
                const uniformLocation = gl.getUniformLocation(this.member436, h.name);
                if (uniformLocation === undefined) {
                    throw new Error('1677 ' + h.name + '1677 ' + r.member283());
                }
                this.uniforms[h.id] = {
                    uniformLocation: uniformLocation,
                    glType: h.type,
                    setter: this.getSetterForType(h),
                    member464: this.isMatrixType(h),
                    member466: h.type !== undefined ? h.type.member127() : undefined
                };
                if (uniformLocation === null) {
                }
            } else {
                throw new Error('1678 ' + h.name + '1678 ' + r.member283());
            }
        }
    }

    getSetterForType(c: ShaderInput) {
        if (c.type === GLType.MAT3 || c.type === GLType.member130) {
            return this.rt7Core.gl.uniformMatrix3fv;
        }
        if (c.type === GLType.MAT4 || c.type === GLType.member132) {
            return this.rt7Core.gl.uniformMatrix4fv;
        }
        if (c.type === GLType.FLOAT) {
            return this.rt7Core.gl.uniform1f;
        }
        if (c.type === GLType.VEC2) {
            return this.rt7Core.gl.uniform2fv;
        }
        if (c.type === GLType.VEC3 || c.type === GLType.member139) {
            return this.rt7Core.gl.uniform3fv;
        }
        if (c.type === GLType.VEC4 || c.type === GLType.member138) {
            return this.rt7Core.gl.uniform4fv;
        }
        if (c.type === GLType.SAMPLER2D) {
            return this.rt7Core.gl.uniform1i;
        }
        if (c.type === GLType.member141) {
            return this.rt7Core.gl.uniform1iv;
        }
    }

    isMatrixType(c: ShaderInput) {
        if (c.type === GLType.MAT3 || c.type === GLType.MAT4) {
            return true;
        }
        if (c.type === GLType.member130 || c.type === GLType.member132) {
            return true;
        } else {
            return false;
        }
    }

    setUniform(name: { id: number }, value: number | ArrayLike<number>) {
        const uniform = this.uniforms[name.id];
        if (uniform === undefined || uniform.uniformLocation === null) {
            return;
        }
        if (uniform.glType.member129(uniform.member466, value)) {
            return;
        }
        if (uniform.member464) {
            uniform.setter.call(this.rt7Core.gl, uniform.uniformLocation, false, value);
        } else {
            uniform.setter.call(this.rt7Core.gl, uniform.uniformLocation, value);
        }
        this.rt7Core.member468();
    }

    member469(name: { id: number }, value: number | ArrayLike<number>) {
        const uniform = this.uniforms[name.id];
        if (uniform === undefined || uniform.uniformLocation === null) {
            return;
        }
        uniform.glType.member128(uniform.member466, value);
        if (uniform.member464) {
            uniform.setter.call(this.rt7Core.gl, uniform.uniformLocation, false, value);
        } else {
            uniform.setter.call(this.rt7Core.gl, uniform.uniformLocation, value);
        }
        this.rt7Core.member468();
    }
}
