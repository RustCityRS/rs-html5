// 858 f.duy, g.ewy, bootstrap.can (module 161)
import { EffectList } from './EffectList';
export class EffectListPool {
    static init(c?: any) {
        a = {
            data: new Array(),
            size: 0,
            poolSize: 0
        };
    }
    static resetPool() {
        a = {
            data: new Array(),
            size: 0,
            poolSize: 0
        };
    }
    static clearPool() {
        a.poolSize = 0;
    }
    static allocate(c?: any) {
        if (a.poolSize < a.size) {
            return a.data[a.poolSize++];
        }
        a.data[a.size++] = new EffectList();
        return a.data[a.poolSize++];
    }
}
var a = {
    data: new Array(),
    size: 0,
    poolSize: 0
};
