// 858 bootstrap.bdx (module 314)
import { ClientOption } from '../ClientOption';

export class Option18 extends ClientOption {
    static readonly OFF = 0;
    static readonly ON = 1;

    getDefaultValue(): number {
        return Option18.OFF;
    }
}
