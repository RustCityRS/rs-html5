// 858 f.eam, g.fnv, bootstrap.fh (module 73)
import { RenderResourceTracker } from './RenderResourceTracker';

export class RenderResource {
    trackerResourceID: number | undefined;
    referenceCount: number;
    entityType: number;
    destroyed: boolean;

    protected initRenderResource(entityType: number) {
        this.trackerResourceID = undefined;
        if (RenderResourceTracker.hasResourceAllocator()) {
            this.trackerResourceID = RenderResourceTracker.allocateResource(this);
        }
        this.referenceCount = 0;
        this.entityType = entityType;
        this.destroyed = false;
    }

    getEntityType() {
        return this.entityType;
    }

    incRefCount() {
        if (this.destroyed) {
            throw new Error('1201 ');
        }
        this.referenceCount++;
    }

    decRefCount() {
        if (this.referenceCount < 1) {
            throw new Error('1202 ');
        }
        this.referenceCount--;
        if (this.referenceCount < 1) {
            this.destroy();
            this.destroyed = true;
            RenderResourceTracker.deallocateResource(this.trackerResourceID);
        }
    }

    getRefCount() {
        return this.referenceCount;
    }

    destroy() {
        throw new Error('1203 ');
    }

    getTexMemoryUsage() {
        return 0;
    }

    getVboMemoryUsage() {
        return 0;
    }

    getFboMemoryUsage() {
        return 0;
    }
}
