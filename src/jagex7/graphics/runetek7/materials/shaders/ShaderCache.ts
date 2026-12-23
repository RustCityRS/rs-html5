// 858 f.dnh, g.esq, bootstrap.byl (module 64)
import { ShaderType } from './ShaderType';
import type { GLProgram } from '../../../../hal/render/shaders/GLProgram';
import type { EffectList } from '../../effects/EffectList';

interface ShaderBranch {
    [word: number]: ShaderBranch | GLProgram;
}

export class ShaderCache {
    member419: (ShaderBranch | undefined)[];
    member420: GLProgram[];

    constructor() {
        this.clear();
    }

    clear(): void {
        this.member419 = new Array(ShaderType.member417());
        this.member420 = [];
    }

    getShader(id: number, effects: EffectList): GLProgram | undefined {
        const flags = effects.getFlags();
        let branch = this.member419[id];
        if (branch === undefined) {
            return undefined;
        }
        for (let i = 0; i < flags.length - 1; i++) {
            branch = branch[flags[i]] as ShaderBranch | undefined;
            if (branch == null) {
                return undefined;
            }
        }
        return branch[flags[flags.length - 1]] as GLProgram | undefined;
    }

    addShader(id: number, effects: EffectList, program: GLProgram): void {
        const flags = effects.getFlags();
        let branch = (this.member419[id] ??= {});
        for (let i = 0; i < flags.length - 1; i++) {
            branch = (branch[flags[i]] ??= {}) as ShaderBranch;
        }
        branch[flags[flags.length - 1]] = program;
        this.member420.push(program);
    }

    getShaders(): GLProgram[] {
        return this.member420;
    }
}
