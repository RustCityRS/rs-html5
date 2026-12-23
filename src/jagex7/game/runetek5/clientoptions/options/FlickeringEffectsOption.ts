// 858 bootstrap.jb (module 344)
import { ClientOption } from '../ClientOption';

export class FlickeringEffectsOption extends ClientOption {
    static readonly OFF = 0;
    static readonly ON = 1;

    getDefaultValue(): number {
        return FlickeringEffectsOption.ON;
    }
}
