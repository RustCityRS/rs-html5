import { RenderResourceTracker } from './RenderResourceTracker';

// 789 obf: f.fnv
export interface RenderResource {
    // 789 obf: f.fnv._hre
    getEntityType(): number;

    // 789 obf: f.fnv._qcr
    incRefCount(): void;

    // 789 obf: f.fnv._qcs
    decRefCount(): void;

    // 789 obf: f.fnv._qct
    getRefCount(): number;

    // 789 obf: f.fnv._kb
    destroy(): never;

    // 789 obf: f.fnv._gxd
    getTexMemoryUsage(): number;

    // 789 obf: f.fnv._cak
    getVboMemoryUsage(): number;

    // 789 obf: f.fnv._kp
    getFboMemoryUsage(): number;
    // 789 obf: f.fnv._qco
    trackerResourceID: number | undefined;
    // 789 obf: f.fnv._qcp
    referenceCount: number;
    // 789 obf: f.fnv._hqj
    entityType: number;
    // 789 obf: f.fnv._llj
    destroyed: boolean;
}

// 789 obf: f.fnv

// 789 obf: f.fnv.<init>
// 789 obf: f.fnv
export const RenderResource = function RenderResourceInitializer(this: RenderResource, arg0: number): void {
    this.trackerResourceID = undefined;
    if (RenderResourceTracker.hasResourceAllocator()) {
        this.trackerResourceID = RenderResourceTracker.allocateResource(this);
    }
    this.referenceCount = 0;
    this.entityType = arg0;
    this.destroyed = false;
} as {
    // 789 obf: f.fnv.<init>
    new (arg0: number): RenderResource;

    // 789 obf: f.fnv.<init>
    (this: RenderResource, arg0: number): void;
    // 789 obf: f.fnv.prototype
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
// 789 obf: f.fnv
class RenderResourceMethods {
    // 789 obf: f.fnv._hre
    getEntityType(this: RenderResource): number {
        return this.entityType;
    }

    // 789 obf: f.fnv._qcr
    incRefCount(this: RenderResource): void {
        if (this.destroyed) {
            throw new Error('2778 ');
        }
        this.referenceCount++;
    }

    // 789 obf: f.fnv._qcs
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

    // 789 obf: f.fnv._qct
    getRefCount(this: RenderResource): number {
        return this.referenceCount;
    }

    // 789 obf: f.fnv._kb
    destroy(): never {
        throw new Error('2780 ');
    }

    // 789 obf: f.fnv._gxd
    getTexMemoryUsage(): number {
        return 0;
    }

    // 789 obf: f.fnv._cak
    getVboMemoryUsage(): number {
        return 0;
    }

    // 789 obf: f.fnv._kp
    getFboMemoryUsage(): number {
        return 0;
    }
    static {
        for (const [key, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(this.prototype))) {
            if (key !== 'constructor') Object.defineProperty(RenderResource.prototype, key, { ...descriptor, enumerable: true });
        }
    }
}
