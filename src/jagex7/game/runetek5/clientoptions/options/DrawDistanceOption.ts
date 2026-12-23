// 858 bootstrap.bux (module 259)
import { ClientOption } from '../ClientOption';

export class DrawDistanceOption extends ClientOption {
    static readonly MIN = 0;
    static readonly LOW = 1;
    static readonly MEDIUM = 2;
    static readonly HIGH = 3;
    static readonly MAX = 4;

    getDefaultValue(): number {
        return DrawDistanceOption.MIN;
    }
}
