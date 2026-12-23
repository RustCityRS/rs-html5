// 858 f.eaf, g.fpa, bootstrap.bgc (module 94)
import { ClientOption } from '../ClientOption';

export class DiskCacheSizeOption extends ClientOption {
    static readonly member799 = -3;
    static readonly member798 = -2;
    static readonly member800 = -1;

    static minDiskCacheSize = 512;
    static recommendedDiskCacheSize: number;
    static maxDiskCacheSize: number;

    getDefaultValue(): number {
        return DiskCacheSizeOption.member798;
    }
}
DiskCacheSizeOption.recommendedDiskCacheSize = 2 * 1024;
DiskCacheSizeOption.maxDiskCacheSize = 4 * 1024;
