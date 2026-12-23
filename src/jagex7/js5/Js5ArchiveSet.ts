// 858 f.dwk, g.eyy, bootstrap.bwz (module 89)
import type { Js5ArchiveSettings } from './Js5ArchiveSettings';

export class Js5ArchiveSet {
    private maxId = -1;

    private readonly archives: (Js5ArchiveSettings | undefined)[] = [];

    private diskSize: number | undefined;

    private readonly listeners: ((size: number | undefined) => void)[] = [];

    private cursor: number | undefined;

    getMaxId() {
        return this.maxId;
    }

    addDiskSizeListener(i: (size: number | undefined) => void) {
        this.listeners.push(i);
    }

    notifyDiskSizeListeners() {
        for (let i = 0; i < this.listeners.length; i++) {
            this.listeners[i](this.diskSize);
        }
    }

    setDiskSize(i: number) {
        this.diskSize = i;
        this.notifyDiskSizeListeners();
    }

    getDiskSize() {
        return this.diskSize;
    }

    add(archive: Js5ArchiveSettings) {
        const id = archive.getID();
        if (this.archives[id] !== undefined) {
            throw new Error('1619 ' + archive.getID());
        }
        if (this.maxId < id) {
            this.maxId = id;
            this.archives.length = this.maxId + 1;
        }
        this.archives[id] = archive;
        return archive;
    }

    getByID(i: number) {
        return this.archives[i];
    }

    getFirst() {
        this.cursor = -1;
        return this.getNext();
    }

    getNext() {
        if (this.cursor === undefined) {
            throw new Error('1620 ');
        }
        for (let i = this.cursor + 1; i < this.archives.length; i++) {
            if (this.archives[i] !== undefined) {
                this.cursor = i;
                return this.archives[i];
            }
        }
        this.cursor = undefined;
        return undefined;
    }
}
