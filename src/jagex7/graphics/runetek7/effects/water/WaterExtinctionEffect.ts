// 858 f.eeu, g.evj, bootstrap.hd (module 107)
import type { GLProgram } from '../../../../hal/render/shaders/GLProgram';
import type { RT7Core } from '../../RT7Core';
import { Effect, type EffectParameters } from '../Effect';
import { EffectId } from '../EffectId';
import { ShaderElement } from '../../materials/shaders/ShaderElement';

export class WaterExtinctionEffect extends Effect {
    private readonly rt7Core: typeof RT7Core;

    private h: number;
    private e: number;
    private b: number;
    private j = false;
    private c: GLProgram | null = null;

    constructor(options: EffectParameters) {
        super({
            member526: EffectId.member504
        });
        this.rt7Core = options.rt7Core;
    }

    enableInner() {
        this.j = false;
    }

    disableInner() {
        this.j = false;
    }

    clearInner() {
        this.c = null;
        this.j = false;
    }

    member583() {
        this.c = null;
        this.j = false;
    }

    member912(k: number) {
        if (this.h !== k) {
            this.h = k;
            this.j = false;
        }
    }

    member913(m: number, k: number) {
        if (this.e !== m || this.b !== k) {
            this.e = m;
            this.b = k;
            this.j = false;
        }
    }

    bind(program: GLProgram) {
        if (this.isEnabled()) {
            if (program !== this.c || !this.j) {
                this.rt7Core.gl.uniform3f(
                    program.getUniformLocation(ShaderElement.member210.id),
                    ((this.h >> 16) & 255) / 255,
                    ((this.h >> 8) & 255) / 255,
                    (this.h & 255) / 255
                );
                this.rt7Core.gl.uniform1f(program.getUniformLocation(ShaderElement.member211.id), this.e);
                this.rt7Core.gl.uniform1f(program.getUniformLocation(ShaderElement.member212.id), this.b);
                this.c = program;
                this.j = true;
            }
        } else if (program !== this.c || !this.j) {
            this.rt7Core.gl.uniform1f(program.getUniformLocation(ShaderElement.member211.id), -999999999);
            this.rt7Core.gl.uniform1f(program.getUniformLocation(ShaderElement.member212.id), -999999999);
            this.c = program;
            this.j = true;
        }
    }
}
