// 858 bootstrap.rh (module 335)
import { ClientOption } from '../ClientOption';

export class CustomCursorsOption extends ClientOption {
    static readonly OFF = 0;
    static readonly ON = 1;

    getDefaultValue(): number {
        return CustomCursorsOption.ON;
    }
}
