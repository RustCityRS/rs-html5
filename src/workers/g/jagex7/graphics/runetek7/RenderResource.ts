import { RenderResourceTracker } from './RenderResourceTracker';

// 780 obf: g.fnv
export interface RenderResource {
    // 780 obf: g.fnv._hre
    getEntityType(): number;

    // 780 obf: g.fnv._qcr
    incRefCount(): void;

    // 780 obf: g.fnv._qcs
    decRefCount(): void;

    // 780 obf: g.fnv._qct
    getRefCount(): number;

    // 780 obf: g.fnv._kb
    destroy(): never;

    // 780 obf: g.fnv._gxd
    getTexMemoryUsage(): number;

    // 780 obf: g.fnv._cak
    getVboMemoryUsage(): number;

    // 780 obf: g.fnv._kp
    getFboMemoryUsage(): number;
    // 780 obf: g.fnv._qco
    trackerResourceID: number | undefined;
    // 780 obf: g.fnv._qcp
    referenceCount: number;
    // 780 obf: g.fnv._hqj
    entityType: number;
    // 780 obf: g.fnv._llj
    destroyed: boolean;
}

// 780 obf: g.fnv

// 780 obf: g.fnv.<init>
// 780 obf: g.fnv
export const RenderResource = function RenderResourceInitializer(this: RenderResource, arg0: number): void {
    this.trackerResourceID = undefined;
    if (RenderResourceTracker.hasResourceAllocator()) {
        this.trackerResourceID = RenderResourceTracker.allocateResource(this);
    }
    this.referenceCount = 0;
    this.entityType = arg0;
    this.destroyed = false;
} as {
    // 780 obf: g.fnv.<init>
    new (arg0: number): RenderResource;

    // 780 obf: g.fnv.<init>
    (this: RenderResource, arg0: number): void;
    // 780 obf: g.fnv.prototype
    prototype: Pick<
        RenderResource,
        | 'getEntityType'
        | 'incRefCount'
        | 'decRefCount'
        | 'getRefCount'
        | 'destroy'
        | 'getTexMemoryUsage'
        | 'getVboMemoryUsage'
        | 'getFboMemoryUsage'
    >;
};
// 780 obf: g.fnv
class RenderResourceMethods {
    // 780 obf: g.fnv._hre
    getEntityType(this: RenderResource): number {
        return this.entityType;
    }

    // 780 obf: g.fnv._qcr
    incRefCount(this: RenderResource): void {
        if (this.destroyed) {
            throw new Error('2778 ');
        }
        this.referenceCount++;
    }

    // 780 obf: g.fnv._qcs
    decRefCount(this: RenderResource): void {
        if (this.referenceCount < 1) {
            throw new Error('2779 ');
        }
        this.referenceCount--;
        if (this.referenceCount < 1) {
            this.destroy();
            this.destroyed = true;
            RenderResourceTracker.deallocateResource(this.trackerResourceID!);
        }
    }

    // 780 obf: g.fnv._qct
    getRefCount(this: RenderResource): number {
        return this.referenceCount;
    }

    // 780 obf: g.fnv._kb
    destroy(): never {
        throw new Error('2780 ');
    }

    // 780 obf: g.fnv._gxd
    getTexMemoryUsage(): number {
        return 0;
    }

    // 780 obf: g.fnv._cak
    getVboMemoryUsage(): number {
        return 0;
    }

    // 780 obf: g.fnv._kp
    getFboMemoryUsage(): number {
        return 0;
    }
    static {
        for (const [key, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(this.prototype))) {
            if (key !== 'constructor') Object.defineProperty(RenderResource.prototype, key, { ...descriptor, enumerable: true });
        }
    }
}
