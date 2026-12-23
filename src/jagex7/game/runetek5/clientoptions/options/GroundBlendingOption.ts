// 858 bootstrap.ji (module 342)
import { ClientOption } from '../ClientOption';

export class GroundBlendingOption extends ClientOption {
    static readonly OFF = 0;
    static readonly ON = 1;

    getDefaultValue(): number {
        return GroundBlendingOption.ON;
    }
}
