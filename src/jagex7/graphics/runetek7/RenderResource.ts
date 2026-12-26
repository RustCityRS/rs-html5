import { RenderResourceTracker } from './RenderResourceTracker';

// 855 obf: bootstrap.bhq
export interface RenderResource {
    // 855 obf: bootstrap.bhq._fuk
    method_89(): number;

    // 855 obf: bootstrap.bhq._kfo
    method_90(): void;

    // 855 obf: bootstrap.bhq._kfp
    method_91(): void;

    // 855 obf: bootstrap.bhq._kfr
    method_92(): number;

    // 855 obf: bootstrap.bhq._jd
    method_93(): never;

    // 855 obf: bootstrap.bhq._etz
    method_86(): number;

    // 855 obf: bootstrap.bhq._boa
    method_87(): number;

    // 855 obf: bootstrap.bhq._eib
    method_88(): number;
    // 855 obf: bootstrap.bhq._kfk
    field_125: number | undefined;
    // 855 obf: bootstrap.bhq._kfl
    field_126: number;
    // 855 obf: bootstrap.bhq._ftj
    field_127: number;
    // 855 obf: bootstrap.bhq._kfn
    field_128: boolean;
}

// 855 obf: bootstrap.bhq

// 855 obf: bootstrap.bhq.<init>
// 855 obf: bootstrap.bhq
export const RenderResource = function RenderResourceInitializer(this: RenderResource, arg0: number): void {
    this.field_125 = undefined;
    if (RenderResourceTracker.method_82()) {
        this.field_125 = RenderResourceTracker.method_83(this);
    }
    this.field_126 = 0;
    this.field_127 = arg0;
    this.field_128 = false;
} as {
    // 855 obf: bootstrap.bhq.<init>
    new (arg0: number): RenderResource;

    // 855 obf: bootstrap.bhq.<init>
    (this: RenderResource, arg0: number): void;
    // 855 obf: bootstrap.bhq.prototype
    prototype: Pick<
        RenderResource,
        'method_89' | 'method_90' | 'method_91' | 'method_92' | 'method_93' | 'method_86' | 'method_87' | 'method_88'
    >;
};
// 855 obf: bootstrap.bhq
class RenderResourceMethods {
    // 855 obf: bootstrap.bhq._fuk
    method_89(this: RenderResource): number {
        return this.field_127;
    }

    // 855 obf: bootstrap.bhq._kfo
    method_90(this: RenderResource): void {
        if (this.field_128) {
            throw new Error('1128 ');
        }
        this.field_126++;
    }

    // 855 obf: bootstrap.bhq._kfp
    method_91(this: RenderResource): void {
        if (this.field_126 < 1) {
            throw new Error('1129 ');
        }
        this.field_126--;
        if (this.field_126 < 1) {
            this.method_93();
            this.field_128 = true;
            RenderResourceTracker.method_84(this.field_125!);
        }
    }

    // 855 obf: bootstrap.bhq._kfr
    method_92(this: RenderResource): number {
        return this.field_126;
    }

    // 855 obf: bootstrap.bhq._jd
    method_93(): never {
        throw new Error('1130 ');
    }

    // 855 obf: bootstrap.bhq._etz
    method_86(): number {
        return 0;
    }

    // 855 obf: bootstrap.bhq._boa
    method_87(): number {
        return 0;
    }

    // 855 obf: bootstrap.bhq._eib
    method_88(): number {
        return 0;
    }
    static {
        for (const [key, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(this.prototype))) {
            if (key !== 'constructor') Object.defineProperty(RenderResource.prototype, key, { ...descriptor, enumerable: true });
        }
    }
}
