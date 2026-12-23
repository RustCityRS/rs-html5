// 858 bootstrap.cb (module 274)
import { ClientOption } from '../ClientOption';

export class VolumeOption extends ClientOption {
    static readonly member2845 = 0;
    static readonly ENUM_SIZE = 255;

    getDefaultValue(): number {
        // The sliders, CS2 integer stack and login packet all use whole bytes.
        return Math.round(VolumeOption.ENUM_SIZE / 2);
    }
}
