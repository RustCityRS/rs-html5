// 858 f.drc, g.fqi, bootstrap.bsf (module 4)
import type { RenderResource } from './RenderResource';

export class RenderResourceTracker {
    static readonly member60: number = 1;
    static readonly member61: number = 2;
    static readonly member62: number = 3;
    static readonly member63: number = 10;
    static readonly member64: number = 11;
    static readonly TYPE_FRAMEBUFFER: number = 20;

    static service() {}

    static member66() {
        return allocatedResourceCount;
    }

    static hasResourceAllocator() {
        return trackedResources !== null;
    }

    static init() {
        trackedResources = new Array(10000);
    }

    static allocateResource(resource: RenderResource) {
        trackedResources[resourceCounter] = resource;
        allocatedResourceCount++;
        return resourceCounter++;
    }

    static deallocateResource(resourceID: number) {
        trackedResources[resourceID] = undefined;
        allocatedResourceCount--;
    }

    static getStats() {
        stats.allocatedResourceCount = allocatedResourceCount;
        stats.totalMemoryUsage = 0;
        stats.texMemoryUsage = 0;
        stats.member71 = 0;
        stats.member72 = 0;
        stats.vboMemoryUsage = 0;
        stats.member74 = 0;
        stats.member75 = 0;
        stats.member76 = 0;
        stats.fboMemoryUsage = 0;
        stats.allocatedFramebufferCount = 0;
        for (let i = 0; i < resourceCounter; i++) {
            const resource = trackedResources[i];
            if (resource !== undefined) {
                const texMemoryUsage = resource.getTexMemoryUsage();
                const vboMemoryUsage = resource.getVboMemoryUsage();
                const fboMemoryUsage = resource.getFboMemoryUsage();
                stats.texMemoryUsage += texMemoryUsage;
                if (resource.getEntityType() === RenderResourceTracker.member63) {
                    stats.member71 += texMemoryUsage;
                } else if (resource.getEntityType() === RenderResourceTracker.member64) {
                    stats.member72 += texMemoryUsage;
                }
                stats.vboMemoryUsage += vboMemoryUsage;
                if (resource.getEntityType() === RenderResourceTracker.member60) {
                    stats.member74 += vboMemoryUsage;
                } else if (resource.getEntityType() === RenderResourceTracker.member61) {
                    stats.member75 += vboMemoryUsage;
                } else if (resource.getEntityType() === RenderResourceTracker.member62) {
                    stats.member76 += vboMemoryUsage;
                }
                if (resource.getEntityType() === RenderResourceTracker.TYPE_FRAMEBUFFER) {
                    stats.allocatedFramebufferCount++;
                }
                stats.fboMemoryUsage += fboMemoryUsage;
                stats.totalMemoryUsage += texMemoryUsage + vboMemoryUsage + fboMemoryUsage;
            }
        }
        return stats;
    }
}

let resourceCounter = 1;
let allocatedResourceCount = 0;
let trackedResources: (RenderResource | undefined)[] | null = null;
const stats = {
    allocatedResourceCount: 0,
    allocatedFramebufferCount: 0,
    member68: 0,
    totalMemoryUsage: 0,
    texMemoryUsage: 0,
    member71: 0,
    member72: 0,
    vboMemoryUsage: 0,
    member74: 0,
    member75: 0,
    member76: 0,
    fboMemoryUsage: 0
};
