// 858 bootstrap.bbu (module 313)
import { ClientOption } from '../ClientOption';
import { ReflectionManager } from '../../../../graphics/runetek7/reflection/ReflectionManager';
export class WaterDetailOption extends ClientOption {
    static readonly LOW = 0;
    static readonly HIGH = 1;
    applyValue(d, c) {
        if (this.value === WaterDetailOption.LOW) {
            ReflectionManager.member1022();
        } else {
            ReflectionManager.member1021();
        }
    }
    getDefaultValue(): number {
        return WaterDetailOption.LOW;
    }
}
