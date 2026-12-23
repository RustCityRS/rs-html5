// 858 bootstrap.bos (module 511)
import type { PlayerModel } from '../player/PlayerModel';
import { Model } from '../../../graphics/runetek5/model/Model';
import type { ConfigProvider } from '../../../client/config/ConfigProvider';
import type { InvType } from '../config/invtype/InvType';
import { Js5ConfigGroup } from '../config/Js5ConfigGroup';

export class Inventory {
    private readonly configProvider: typeof ConfigProvider;
    private readonly objTypeIDs: Array<number | undefined>;
    private readonly objTypeCounts: Array<number | undefined>;

    constructor(options: { configProvider: typeof ConfigProvider; inventoryId: number }) {
        this.objTypeIDs = new Array(0);
        this.objTypeCounts = new Array(0);
        this.configProvider = options.configProvider;
    }

    getSlotItem(r: number) {
        if (r < 0 || r > this.objTypeIDs.length) {
            return -1;
        } else if (this.objTypeIDs[r] === undefined) {
            return -1;
        } else {
            return this.objTypeIDs[r];
        }
    }

    getSlotTotal(r: number) {
        if (r < 0 || r > this.objTypeCounts.length) {
            return 0;
        } else if (this.objTypeCounts[r] === undefined) {
            return 0;
        } else {
            return this.objTypeCounts[r];
        }
    }

    getTotalCat(u: number) {
        let s = 0;
        let t = true;
        for (let v = 0; v < this.objTypeIDs.length; v++) {
            if (this.objTypeIDs[v] === -1 || this.objTypeIDs[v] === undefined) {
                continue;
            }
            const configType = this.configProvider.getConfigType(Js5ConfigGroup.OBJTYPE.groupId, this.objTypeIDs[v]);
            if (configType === null) {
                t = false;
                continue;
            }
            if (configType.getCategory() === u) {
                s += this.objTypeCounts[v];
            }
        }
        if (!t) {
            return null;
        }
        return s;
    }

    getTotalParam(t: number, s: boolean) {
        let u = 0;
        let v = true;
        const configType = this.configProvider.getConfigType(Js5ConfigGroup.PARAMTYPE.groupId, t);
        if (configType === null) {
            return null;
        }
        for (let y = 0; y < this.objTypeIDs.length; y++) {
            if (this.objTypeIDs[y] === -1 || this.objTypeIDs[y] === undefined) {
                continue;
            }
            const r = this.configProvider.getConfigType(Js5ConfigGroup.OBJTYPE.groupId, this.objTypeIDs[y]);
            if (r === null) {
                v = false;
                continue;
            }
            const param = r.getParam(t, configType.getDefaultInt());
            if (param !== undefined) {
                if (s) {
                    u += param * this.objTypeCounts[y];
                } else {
                    u += param;
                }
            }
        }
        if (!v) {
            return null;
        }
        return u;
    }

    getFreeSpace(r: InvType) {
        let s = 0;
        for (let t = 0; t < this.objTypeIDs.length; t++) {
            if (this.objTypeIDs[t] === -1 || this.objTypeIDs[t] === undefined) {
                s++;
            }
        }
        s += r.getSize() - this.objTypeIDs.length;
        return s;
    }

    getUsedSpace() {
        let r = 0;
        for (let s = 0; s < this.objTypeIDs.length; s++) {
            if (this.objTypeIDs[s] !== -1 && this.objTypeIDs[s] !== undefined) {
                r++;
            }
        }
        return r;
    }

    getItemCount(r: number) {
        if (r === -1) {
            return 0;
        }
        let s = 0;
        for (let t = 0; t < this.objTypeCounts.length; t++) {
            if (this.objTypeIDs[t] === r) {
                s += this.objTypeCounts[t];
            }
        }
        return s;
    }

    updateSlot(t: number, s: number, r: number) {
        this.objTypeIDs[t] = s;
        this.objTypeCounts[t] = r;
    }

    getBodyModel(female: boolean, appearance?: PlayerModel): Model | null {
        let ready = true;
        for (const id of this.objTypeIDs) {
            if (id === -1 || id === undefined) {
                continue;
            }
            const type = this.configProvider.getConfigType(Js5ConfigGroup.OBJTYPE.groupId, id);
            if (type === null || !type.isBodyModelReady(female)) {
                ready = false;
            }
        }
        if (!ready) {
            return null;
        }
        const parts: (Model | null)[] = [];
        for (const id of this.objTypeIDs) {
            if (id !== -1 && id !== undefined) {
                const type = this.configProvider.getConfigType(Js5ConfigGroup.OBJTYPE.groupId, id);
                parts.push(type.getBodyModel(female));
            }
        }
        const model = new Model(undefined, parts);
        if (appearance !== undefined && appearance !== null) {
            appearance.applyRecolours(model);
            appearance.applyRetextures(model);
        }
        return model;
    }
}
