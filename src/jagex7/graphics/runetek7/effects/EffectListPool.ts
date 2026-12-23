// 858 f.duy, g.ewy, bootstrap.can (module 161)
import { EffectList } from './EffectList';

export class EffectListPool {
    static init() {
        a = {
            data: new Array<EffectList>(),
            size: 0,
            poolSize: 0
        };
    }

    static resetPool() {
        a = {
            data: new Array<EffectList>(),
            size: 0,
            poolSize: 0
        };
    }

    static clearPool() {
        a.poolSize = 0;
    }

    static allocate(): EffectList {
        if (a.poolSize < a.size) {
            return a.data[a.poolSize++];
        }
        a.data[a.size++] = new EffectList();
        return a.data[a.poolSize++];
    }
}
let a = {
    data: new Array<EffectList>(),
    size: 0,
    poolSize: 0
};
