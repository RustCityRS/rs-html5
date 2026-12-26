import { RenderResourceTracker } from './RenderResourceTracker';

// 855 obf: h.fnv
export interface RenderResource {
    // 855 obf: h.fnv._hre
    getEntityType(): number;

    // 855 obf: h.fnv._qcr
    incRefCount(): void;

    // 855 obf: h.fnv._qcs
    decRefCount(): void;

    // 855 obf: h.fnv._qct
    getRefCount(): number;

    // 855 obf: h.fnv._kb
    destroy(): never;

    // 855 obf: h.fnv._gxd
    getTexMemoryUsage(): number;

    // 855 obf: h.fnv._cak
    getVboMemoryUsage(): number;

    // 855 obf: h.fnv._kp
    getFboMemoryUsage(): number;
    // 855 obf: h.fnv._qco
    trackerResourceID: number | undefined;
    // 855 obf: h.fnv._qcp
    referenceCount: number;
    // 855 obf: h.fnv._hqj
    entityType: number;
    // 855 obf: h.fnv._llj
    destroyed: boolean;
}

// 855 obf: h.fnv

// 855 obf: h.fnv.<init>
// 855 obf: h.fnv
export const RenderResource = function RenderResourceInitializer(this: RenderResource, arg0: number): void {
    this.trackerResourceID = undefined;
    if (RenderResourceTracker.hasResourceAllocator()) {
        this.trackerResourceID = RenderResourceTracker.allocateResource(this);
    }
    this.referenceCount = 0;
    this.entityType = arg0;
    this.destroyed = false;
} as {
    // 855 obf: h.fnv.<init>
    new (arg0: number): RenderResource;

    // 855 obf: h.fnv.<init>
    (this: RenderResource, arg0: number): void;
    // 855 obf: h.fnv.prototype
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
// 855 obf: h.fnv
class RenderResourceMethods {
    // 855 obf: h.fnv._hre
    getEntityType(this: RenderResource): number {
        return this.entityType;
    }

    // 855 obf: h.fnv._qcr
    incRefCount(this: RenderResource): void {
        if (this.destroyed) {
            throw new Error('2778 ');
        }
        this.referenceCount++;
    }

    // 855 obf: h.fnv._qcs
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

    // 855 obf: h.fnv._qct
    getRefCount(this: RenderResource): number {
        return this.referenceCount;
    }

    // 855 obf: h.fnv._kb
    destroy(): never {
        throw new Error('2780 ');
    }

    // 855 obf: h.fnv._gxd
    getTexMemoryUsage(): number {
        return 0;
    }

    // 855 obf: h.fnv._cak
    getVboMemoryUsage(): number {
        return 0;
    }

    // 855 obf: h.fnv._kp
    getFboMemoryUsage(): number {
        return 0;
    }
    static {
        for (const [key, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(this.prototype))) {
            if (key !== 'constructor') Object.defineProperty(RenderResource.prototype, key, { ...descriptor, enumerable: true });
        }
    }
}
