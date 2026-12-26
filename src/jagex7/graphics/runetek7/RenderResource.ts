import { RenderResourceTracker } from './RenderResourceTracker';

// 789 obf: bootstrap.bim
export interface RenderResource {
    // 789 obf: bootstrap.bim._fsu
    method_165(): number;

    // 789 obf: bootstrap.bim._jxe
    method_166(): void;

    // 789 obf: bootstrap.bim._jxf
    method_167(): void;

    // 789 obf: bootstrap.bim._jxh
    method_168(): number;

    // 789 obf: bootstrap.bim._jc
    method_135(): never;

    // 789 obf: bootstrap.bim._eun
    method_162(): number;

    // 789 obf: bootstrap.bim._bnu
    method_163(): number;

    // 789 obf: bootstrap.bim._eiq
    method_164(): number;
    // 789 obf: bootstrap.bim._jwz
    field_233: number | undefined;
    // 789 obf: bootstrap.bim._jxb
    field_234: number;
    // 789 obf: bootstrap.bim._frx
    field_235: number;
    // 789 obf: bootstrap.bim._jxc
    field_236: boolean;
}

// 789 obf: bootstrap.bim

// 789 obf: bootstrap.bim.<init>
// 789 obf: bootstrap.bim
export const RenderResource = function RenderResourceInitializer(this: RenderResource, arg0: number): void {
    this.field_233 = undefined;
    if (RenderResourceTracker.method_158()) {
        this.field_233 = RenderResourceTracker.method_159(this);
    }
    this.field_234 = 0;
    this.field_235 = arg0;
    this.field_236 = false;
} as {
    // 789 obf: bootstrap.bim.<init>
    new (arg0: number): RenderResource;

    // 789 obf: bootstrap.bim.<init>
    (this: RenderResource, arg0: number): void;
    // 789 obf: bootstrap.bim.prototype
    prototype: Pick<
        RenderResource,
        'method_165' | 'method_166' | 'method_167' | 'method_168' | 'method_135' | 'method_162' | 'method_163' | 'method_164'
    >;
};
// 789 obf: bootstrap.bim
class RenderResourceMethods {
    // 789 obf: bootstrap.bim._fsu
    method_165(this: RenderResource): number {
        return this.field_235;
    }

    // 789 obf: bootstrap.bim._jxe
    method_166(this: RenderResource): void {
        if (this.field_236) {
            throw new Error('765 ');
        }
        this.field_234++;
    }

    // 789 obf: bootstrap.bim._jxf
    method_167(this: RenderResource): void {
        if (this.field_234 < 1) {
            throw new Error('766 ');
        }
        this.field_234--;
        if (this.field_234 < 1) {
            this.method_135();
            this.field_236 = true;
            RenderResourceTracker.method_160(this.field_233!);
        }
    }

    // 789 obf: bootstrap.bim._jxh
    method_168(this: RenderResource): number {
        return this.field_234;
    }

    // 789 obf: bootstrap.bim._jc
    method_135(): never {
        throw new Error('767 ');
    }

    // 789 obf: bootstrap.bim._eun
    method_162(): number {
        return 0;
    }

    // 789 obf: bootstrap.bim._bnu
    method_163(): number {
        return 0;
    }

    // 789 obf: bootstrap.bim._eiq
    method_164(): number {
        return 0;
    }
    static {
        for (const [key, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(this.prototype))) {
            if (key !== 'constructor') Object.defineProperty(RenderResource.prototype, key, { ...descriptor, enumerable: true });
        }
    }
}
