import { RenderResourceTracker } from './RenderResourceTracker';

// 780 obf: bootstrap.bzj
export interface RenderResource {
    // 780 obf: bootstrap.bzj._fql
    method_604(): number;

    // 780 obf: bootstrap.bzj._juh
    method_574(): void;

    // 780 obf: bootstrap.bzj._juj
    method_582(): void;

    // 780 obf: bootstrap.bzj._juk
    method_606(): number;

    // 780 obf: bootstrap.bzj._iq
    method_607(): never;

    // 780 obf: bootstrap.bzj._ess
    method_601(): number;

    // 780 obf: bootstrap.bzj._bof
    method_602(): number;

    // 780 obf: bootstrap.bzj._egq
    method_603(): number;
    // 780 obf: bootstrap.bzj._jub
    field_853: number | undefined;
    // 780 obf: bootstrap.bzj._jud
    field_854: number;
    // 780 obf: bootstrap.bzj._fpm
    field_855: number;
    // 780 obf: bootstrap.bzj._juf
    field_856: boolean;
}

// 780 obf: bootstrap.bzj

// 780 obf: bootstrap.bzj.<init>
// 780 obf: bootstrap.bzj
export const RenderResource = function RenderResourceInitializer(this: RenderResource, arg0: number): void {
    this.field_853 = undefined;
    if (RenderResourceTracker.method_597()) {
        this.field_853 = RenderResourceTracker.method_598(this);
    }
    this.field_854 = 0;
    this.field_855 = arg0;
    this.field_856 = false;
} as {
    // 780 obf: bootstrap.bzj.<init>
    new (arg0: number): RenderResource;

    // 780 obf: bootstrap.bzj.<init>
    (this: RenderResource, arg0: number): void;
    // 780 obf: bootstrap.bzj.prototype
    prototype: Pick<
        RenderResource,
        'method_604' | 'method_574' | 'method_582' | 'method_606' | 'method_607' | 'method_601' | 'method_602' | 'method_603'
    >;
};
// 780 obf: bootstrap.bzj
class RenderResourceMethods {
    // 780 obf: bootstrap.bzj._fql
    method_604(this: RenderResource): number {
        return this.field_855;
    }

    // 780 obf: bootstrap.bzj._juh
    method_574(this: RenderResource): void {
        if (this.field_856) {
            throw new Error('950 ');
        }
        this.field_854++;
    }

    // 780 obf: bootstrap.bzj._juj
    method_582(this: RenderResource): void {
        if (this.field_854 < 1) {
            throw new Error('951 ');
        }
        this.field_854--;
        if (this.field_854 < 1) {
            this.method_607();
            this.field_856 = true;
            RenderResourceTracker.method_599(this.field_853!);
        }
    }

    // 780 obf: bootstrap.bzj._juk
    method_606(this: RenderResource): number {
        return this.field_854;
    }

    // 780 obf: bootstrap.bzj._iq
    method_607(): never {
        throw new Error('952 ');
    }

    // 780 obf: bootstrap.bzj._ess
    method_601(): number {
        return 0;
    }

    // 780 obf: bootstrap.bzj._bof
    method_602(): number {
        return 0;
    }

    // 780 obf: bootstrap.bzj._egq
    method_603(): number {
        return 0;
    }
    static {
        for (const [key, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(this.prototype))) {
            if (key !== 'constructor') Object.defineProperty(RenderResource.prototype, key, { ...descriptor, enumerable: true });
        }
    }
}
