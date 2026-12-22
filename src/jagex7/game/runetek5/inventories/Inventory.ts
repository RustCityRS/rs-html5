// 858 bootstrap.bos (module 511)
import { Js5ConfigGroup } from '../config/Js5ConfigGroup';
import { ModelRaw } from '../../../graphics/runetek7/model/ModelRaw';
export function Inventory(q) {
    const h = {} as {
        getSlotItem: (r?: any) => any;
        getSlotTotal: (r?: any) => any;
        getTotalCat: (u?: any) => number;
        getTotalParam: (t?: any, s?: any) => number;
        getFreeSpace: (r?: any) => number;
        getUsedSpace: () => number;
        getItemCount: (r?: any) => number;
        member8360: (t?: any, s?: any, r?: any) => void;
        member7429: (u?: any, v?: any) => any;
    };
    let configProvider;
    let m;
    const objTypeIDs = new Array(0);
    const objTypeCounts = new Array(0);
    if (q.configProvider !== undefined && q.member8351 !== undefined) {
        configProvider = q.configProvider;
        m = q.member8351;
    } else {
        throw new Error('1356 ');
    }
    h.getSlotItem = function (r) {
        if (r < 0 || r > objTypeIDs.length) {
            return -1;
        } else if (objTypeIDs[r] === undefined) {
            return -1;
        } else {
            return objTypeIDs[r];
        }
    };
    const k = h.getSlotItem;
    h.getSlotTotal = function (r) {
        if (r < 0 || r > objTypeCounts.length) {
            return 0;
        } else if (objTypeCounts[r] === undefined) {
            return 0;
        } else {
            return objTypeCounts[r];
        }
    };
    const j = h.getSlotTotal;
    h.getTotalCat = function (u) {
        let s = 0;
        let t = true;
        for (let v = 0; v < objTypeIDs.length; v++) {
            if (objTypeIDs[v] === -1 || objTypeIDs[v] === undefined) {
                continue;
            }
            const configType = configProvider.getConfigType(Js5ConfigGroup.OBJTYPE.groupId, objTypeIDs[v]);
            if (configType === null) {
                t = false;
                continue;
            }
            if (configType.getCategory() === u) {
                s += objTypeCounts[v];
            }
        }
        if (!t) {
            return null;
        }
        return s;
    };
    const g = h.getTotalCat;
    h.getTotalParam = function (t, s) {
        let u = 0;
        let v = true;
        const configType = configProvider.getConfigType(Js5ConfigGroup.PARAMTYPE.groupId, t);
        if (configType === null) {
            return null;
        }
        for (let y = 0; y < objTypeIDs.length; y++) {
            if (objTypeIDs[y] === -1 || objTypeIDs[y] === undefined) {
                continue;
            }
            const r = configProvider.getConfigType(Js5ConfigGroup.OBJTYPE.groupId, objTypeIDs[y]);
            if (r === null) {
                v = false;
                continue;
            }
            const param = r.getParam(t, configType.getDefaultInt());
            if (param !== undefined) {
                if (s) {
                    u += param * objTypeCounts[y];
                } else {
                    u += param;
                }
            }
        }
        if (!v) {
            return null;
        }
        return u;
    };
    const e = h.getTotalParam;
    h.getFreeSpace = function (r) {
        let s = 0;
        for (let t = 0; t < objTypeIDs.length; t++) {
            if (objTypeIDs[t] === -1 || objTypeIDs[t] === undefined) {
                s++;
            }
        }
        s += r.getSize() - objTypeIDs.length;
        return s;
    };
    const d = h.getFreeSpace;
    h.getUsedSpace = function () {
        let r = 0;
        for (let s = 0; s < objTypeIDs.length; s++) {
            if (objTypeIDs[s] !== -1 && objTypeIDs[s] !== undefined) {
                r++;
            }
        }
        return r;
    };
    h.getItemCount = function (r) {
        if (r === -1) {
            return 0;
        }
        let s = 0;
        for (let t = 0; t < objTypeCounts.length; t++) {
            if (objTypeIDs[t] === r) {
                s += objTypeCounts[t];
            }
        }
        return s;
    };
    const c = h.getItemCount;
    h.member8360 = function (t, s, r) {
        objTypeIDs[t] = s;
        objTypeCounts[t] = r;
    };
    const b = h.member8360;
    h.member7429 = function (u, v) {
        let x = true;
        for (var s = 0; s < objTypeIDs.length; s++) {
            if (objTypeIDs[s] === undefined || objTypeIDs[s] === -1) {
                continue;
            }
            var r = configProvider.getConfigType(Js5ConfigGroup.OBJTYPE.groupId, objTypeIDs[s]);
            if (r === null || !r.member7545(u, 0, null)) {
                x = false;
                continue;
            }
        }
        if (!x) {
            return null;
        }
        const t = [];
        for (var s = 0; s < objTypeIDs.length; s++) {
            if (objTypeIDs[s] === undefined || objTypeIDs[s] === -1) {
                continue;
            }
            var r = configProvider.getConfigType(Js5ConfigGroup.OBJTYPE.groupId, objTypeIDs[s]);
            t.push(r.member7429(u, 0, null));
        }
        const y = ModelRaw({
            member1876: t
        });
        if (v !== undefined && v !== null) {
            v.member7802(y);
            v.member7805(y);
        }
        return y;
    };
    q = undefined;
    return h;
}
