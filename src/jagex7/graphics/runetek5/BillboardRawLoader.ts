// 858 f.dit, g.fju, bootstrap.hk (module 173)
import type { Js5ArchiveSettings } from '../../js5/Js5ArchiveSettings';
import type { Js5ResourceProvider } from '../../js5/Js5ResourceProvider';
import { Js5FetchPriority } from '../../constants/Js5FetchPriority';
import { BillboardRaw } from './BillboardRaw';

export class BillboardRawLoader {
    static member1709() {
        return billboardCount;
    }

    static member1894() {
        return groupFileArrayLength;
    }

    static member1895() {
        return billboards;
    }

    static init(provider: typeof Js5ResourceProvider, settings: Js5ArchiveSettings) {
        resources = provider;
        archive = settings;
    }

    static destroy() {
        billboardCount = 0;
        groupFileArrayLength = 0;
        billboards = null;
    }

    static member1896(id: number) {
        return billboards[id];
    }

    static service() {
        if (!resources.indexReady(archive)) {
            return false;
        }
        if (billboards === null) {
            const groupReady = resources.groupReady(archive, 0);
            if (groupReady) {
                groupFileArrayLength = resources.getIndex(archive).getGroupFileArrayLength(0);
                billboards = new Array(groupFileArrayLength + 1);
                for (let i = 0; i < groupFileArrayLength; i++) {
                    const file = resources.getFile(archive, 0, i, Js5FetchPriority.COPY);
                    if (file !== undefined) {
                        billboards[i] = new BillboardRaw(file);
                        billboardCount++;
                    }
                }
                return true;
            }
        }
        return false;
    }
}
let resources: typeof Js5ResourceProvider;
let archive: Js5ArchiveSettings;
let billboardCount = 0;
let groupFileArrayLength = 0;
let billboards: (BillboardRaw | undefined)[] | null = null;
