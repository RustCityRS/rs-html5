// 858 bootstrap.buc (module 290)
import { ClientOption } from '../ClientOption';

export class AnimationDetailOption extends ClientOption {
    static readonly LOW = 0;
    static readonly HIGH = 1;

    getDefaultValue(): number {
        return AnimationDetailOption.HIGH;
    }
}
