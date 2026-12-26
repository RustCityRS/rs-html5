// 789 mapped synthetic binding
const records = {
    // 789 obf: bootstrap.bee._dxl
    field_3822: { field_3823: 0 },
    // 789 obf: bootstrap.bee._dxp
    field_3824: { field_3823: 1 },
    // 789 obf: bootstrap.bee._dxq
    field_3825: { field_3823: 2 },
    // 789 obf: bootstrap.bee._dxs
    field_3826: { field_3823: 3 },
    // 789 obf: bootstrap.bee._dxu
    field_3827: { field_3823: 4 },
    // 789 obf: bootstrap.bee._dxw
    field_3828: { field_3823: 5 },
    // 789 obf: bootstrap.bee._dxy
    field_3829: { field_3823: 6 },
    // 789 obf: bootstrap.bee._dxz
    field_3830: { field_3823: 7 },
    // 789 obf: bootstrap.bee._dyb
    field_3831: { field_3823: 8 },
    // 789 obf: bootstrap.bee._dyd
    field_3832: { field_3823: 9 }
};
// 789 mapped synthetic type
type Entry = (typeof records)[keyof typeof records];
// 789 mapped synthetic binding
const entries: Record<string, Entry> = records;
// 789 mapped synthetic binding
const byId = new Array<Entry | undefined>(15);
// 789 mapped synthetic binding
const namesById = new Array<string | undefined>(15);
for (const key in entries) {
    const entry = entries[key];
    byId[entry.field_3823] = entry;
    namesById[entry.field_3823] = key;
}

// 789 obf: bootstrap.bee.e
// 789 obf: bootstrap.bee
export const class_23 = records as typeof records & {
    field_2151: (Entry | undefined)[];
    field_2152: (string | undefined)[];
};
// 789 obf: bootstrap.bee._dyf
class_23.field_2151 = byId;
// 789 obf: bootstrap.bee._dyh
class_23.field_2152 = namesById;
