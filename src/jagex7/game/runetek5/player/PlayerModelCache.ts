// 858 bootstrap.ws (module 478)
import type { ObjTypeCustomisation } from '../config/objtype/ObjTypeCustomisation';
import type { ModelRT7 } from '../../../graphics/runetek7/model/ModelRT7';
import type { Model } from '../../../graphics/runetek5/model/Model';

export interface PlayerEquipment {
    member7353?: number;
    member7790?: number;
}

export interface PlayerModelSettings {
    gender: number;
    equipment: (PlayerEquipment | undefined)[];
    customisations: (ObjTypeCustomisation | undefined)[];
    colours: number[];
    textures: number[];
}

interface PlayerModelCacheEntry {
    renderModel: ModelRT7;
    member2603: Model;
    settings: PlayerModelSettings;
}

export class PlayerModelCache {
    private readonly capacity: number = 4;
    private readonly entries: (PlayerModelCacheEntry | undefined)[];

    constructor() {
        this.entries = new Array(this.capacity);
    }

    member7783(s: ModelRT7 | null, o: Model | null, q: PlayerModelSettings) {
        if (s === null || o === null) {
            return;
        }
        for (let n = 0; n < this.entries.length; n++) {
            if (this.entries[n] !== undefined && this.matches(this.entries[n].settings, q)) {
                this.moveToFront(n);
                return;
            }
        }
        let r = this.entries.length;
        if (r < this.capacity) {
            r++;
        } else if (this.entries[r - 1] !== undefined) {
            this.entries[r - 1].renderModel.decRefCount();
        }
        this.shiftEntries(r - 1);
        s.incRefCount();
        this.entries[0] = {
            renderModel: s,
            member2603: o,
            settings: q
        };
    }

    member7784(o: PlayerModelSettings): PlayerModelCacheEntry | null {
        for (let n = 0; n < this.entries.length; n++) {
            if (this.entries[n] !== undefined) {
                if (this.matches(this.entries[n].settings, o)) {
                    this.moveToFront(n);
                    return this.entries[0];
                }
            }
        }
        return null;
    }

    member7791() {
        for (let n = 0; n < this.entries.length; n++) {
            if (this.entries[n] !== undefined) {
                this.entries[n].renderModel.decRefCount();
            }
        }
        this.entries.length = 0;
    }

    destroy() {
        this.member7791();
    }

    private matches(o: PlayerModelSettings, n: PlayerModelSettings) {
        if (o.gender !== n.gender) {
            return false;
        }
        if (!this.sameEquipment(o.equipment, n.equipment)) {
            return false;
        }
        if (!this.sameCustomisations(o.customisations, n.customisations)) {
            return false;
        }
        if (!this.sameValues(o.colours, n.colours)) {
            return false;
        }
        if (!this.sameValues(o.textures, n.textures)) {
            return false;
        }
        return true;
    }

    private moveToFront(o: number) {
        if (o === 0) {
            return;
        }
        const n = this.entries[o];
        this.shiftEntries(o);
        this.entries[0] = n;
    }

    private shiftEntries(o: number) {
        for (let n = o; n > 0; n--) {
            this.entries[n] = this.entries[n - 1];
        }
    }

    private sameCustomisations(
        q: (ObjTypeCustomisation | undefined)[] | null | undefined,
        o: (ObjTypeCustomisation | undefined)[] | null | undefined
    ) {
        if (q === undefined) {
            return o === undefined;
        }
        if (o === undefined) {
            return false;
        }
        if (q === null) {
            return o === null;
        }
        if (o === null) {
            return false;
        }
        if (q.length !== o.length) {
            return false;
        }
        for (let n = 0; n < q.length; n++) {
            if (q[n] === undefined || q[n] === null || o[n] === undefined || o[n] === null) {
                if (q[n] !== o[n]) {
                    return false;
                }
            } else if (!q[n].equals(o[n])) {
                return false;
            }
        }
        return true;
    }

    private sameValues(q: number[] | null | undefined, o: number[] | null | undefined) {
        if (q === undefined) {
            return o === undefined;
        }
        if (o === undefined) {
            return false;
        }
        if (q === null) {
            return o === null;
        }
        if (o === null) {
            return false;
        }
        if (q.length !== o.length) {
            return false;
        }
        for (let n = 0; n < q.length; n++) {
            if (q[n] !== o[n]) {
                return false;
            }
        }
        return true;
    }

    private sameEquipment(q: (PlayerEquipment | undefined)[] | null | undefined, o: (PlayerEquipment | undefined)[] | null | undefined) {
        if (q === undefined) {
            return o === undefined;
        }
        if (o === undefined) {
            return false;
        }
        if (q === null) {
            return o === null;
        }
        if (o === null) {
            return false;
        }
        if (q.length !== o.length) {
            return false;
        }
        for (let n = 0; n < q.length; n++) {
            if (q[n] === undefined) {
                if (o[n] !== undefined) {
                    return false;
                } else {
                    continue;
                }
            }
            if (o[n] === undefined) {
                return false;
            }
            if (q[n].member7790 !== o[n].member7790) {
                return false;
            }
            if (q[n].member7353 !== o[n].member7353) {
                return false;
            }
        }
        return true;
    }
}
