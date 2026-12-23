// 858 f.dfu, g.enc, bootstrap.mp (module 99)
import type { EffectList } from '../effects/EffectList';

export class DrawCommand {
    priority?: number;
    shaderTypeID: number | undefined;
    member425: EffectList | undefined;
    drawEyeDepth: number = 0;
    member864: boolean = false;
    member865: number;
    member866: boolean;

    constructor(shaderTypeID?: number, effects?: EffectList, blend?: boolean, sortKey?: number, depthMask?: boolean) {
        this.shaderTypeID = shaderTypeID;
        this.member425 = effects;
        if (blend !== undefined) {
            this.member864 = blend;
        }
        this.member865 = -1;
        if (sortKey !== undefined) {
            this.member865 = sortKey;
        }
        this.member866 = true;
        if (depthMask !== undefined) {
            this.member866 = depthMask;
        }
    }

    execute() {
        throw new Error('1546 ');
    }
}
