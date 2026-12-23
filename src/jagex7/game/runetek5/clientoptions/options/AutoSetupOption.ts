// 858 bootstrap.dc (module 306)
import { ClientOption } from '../ClientOption';

export class AutoSetupOption extends ClientOption {
    static readonly ULTRA$1 = 5;
    static readonly HIGH = 4;
    static readonly MEDIUM = 3;
    static readonly LOW = 2;
    static readonly MIN = 1;
    static readonly AUTOSETUP_CUSTOM = 0;

    getDefaultValue(): number {
        return AutoSetupOption.LOW;
    }
}
