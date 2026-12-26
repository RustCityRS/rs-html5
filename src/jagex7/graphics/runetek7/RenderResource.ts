import { RenderResourceTracker } from './RenderResourceTracker';

// 783 obf: bootstrap.bgw
export interface RenderResource {
    // 783 obf: bootstrap.bgw._fqh
    method_53(): number;

    // 783 obf: bootstrap.bgw._juq
    method_65(): void;

    // 783 obf: bootstrap.bgw._jus
    method_66(): void;

    // 783 obf: bootstrap.bgw._juu
    method_67(): number;

    // 783 obf: bootstrap.bgw._it
    method_68(): never;

    // 783 obf: bootstrap.bgw._esd
    method_50(): number;

    // 783 obf: bootstrap.bgw._bnu
    method_51(): number;

    // 783 obf: bootstrap.bgw._ege
    method_52(): number;
    // 783 obf: bootstrap.bgw._jum
    field_81: number | undefined;
    // 783 obf: bootstrap.bgw._juo
    field_82: number;
    // 783 obf: bootstrap.bgw._fpn
    field_83: number;
    // 783 obf: bootstrap.bgw._jup
    field_84: boolean;
}

// 783 obf: bootstrap.bgw

// 783 obf: bootstrap.bgw.<init>
// 783 obf: bootstrap.bgw
export const RenderResource = function RenderResourceInitializer(this: RenderResource, arg0: number): void {
    this.field_81 = undefined;
    if (RenderResourceTracker.method_45()) {
        this.field_81 = RenderResourceTracker.method_47(this);
    }
    this.field_82 = 0;
    this.field_83 = arg0;
    this.field_84 = false;
} as {
    // 783 obf: bootstrap.bgw.<init>
    new (arg0: number): RenderResource;

    // 783 obf: bootstrap.bgw.<init>
    (this: RenderResource, arg0: number): void;
    // 783 obf: bootstrap.bgw.prototype
    prototype: Pick<
        RenderResource,
        'method_53' | 'method_65' | 'method_66' | 'method_67' | 'method_68' | 'method_50' | 'method_51' | 'method_52'
    >;
};
// 783 obf: bootstrap.bgw
class RenderResourceMethods {
    // 783 obf: bootstrap.bgw._fqh
    method_53(this: RenderResource): number {
        return this.field_83;
    }

    // 783 obf: bootstrap.bgw._juq
    method_65(this: RenderResource): void {
        if (this.field_84) {
            throw new Error('1227 ');
        }
        this.field_82++;
    }

    // 783 obf: bootstrap.bgw._jus
    method_66(this: RenderResource): void {
        if (this.field_82 < 1) {
            throw new Error('1228 ');
        }
        this.field_82--;
        if (this.field_82 < 1) {
            this.method_68();
            this.field_84 = true;
            RenderResourceTracker.method_48(this.field_81!);
        }
    }

    // 783 obf: bootstrap.bgw._juu
    method_67(this: RenderResource): number {
        return this.field_82;
    }

    // 783 obf: bootstrap.bgw._it
    method_68(): never {
        throw new Error('1229 ');
    }

    // 783 obf: bootstrap.bgw._esd
    method_50(): number {
        return 0;
    }

    // 783 obf: bootstrap.bgw._bnu
    method_51(): number {
        return 0;
    }

    // 783 obf: bootstrap.bgw._ege
    method_52(): number {
        return 0;
    }
    static {
        for (const [key, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(this.prototype))) {
            if (key !== 'constructor') Object.defineProperty(RenderResource.prototype, key, { ...descriptor, enumerable: true });
        }
    }
}
