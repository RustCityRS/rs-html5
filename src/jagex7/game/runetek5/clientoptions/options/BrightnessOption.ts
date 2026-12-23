// 858 bootstrap.bop (module 341)
import { ClientOption } from '../ClientOption';

export class BrightnessOption extends ClientOption {
    static readonly member3902 = 0;
    static readonly member3903 = 1;
    static readonly member3904 = 2;
    static readonly member3901 = 3;
    static readonly member3905 = 4;

    getDefaultValue(): number {
        return BrightnessOption.member3901;
    }
}
