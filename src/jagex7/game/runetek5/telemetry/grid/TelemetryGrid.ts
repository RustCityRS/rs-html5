// 858 bootstrap.pz (module 605)
const i = 5;
export class TelemetryGrid {
    static member9168() {
        return b;
    }
    static member9169(k) {
        for (let j = 0; j < b.length; j++) {
            if (b[j].id === k) {
                return j;
            }
        }
        return -1;
    }
    static member3966(j) {
        if (j < 0 || j >= b.length || j === undefined || j === null) {
            throw new Error('927 ');
        }
        return b[j];
    }
    static member9170(k, j?: any) {
        if (j < -1 || j > b.length) {
            throw new Error('928 ');
        }
        if (b.length === i) {
            throw new Error('929 ');
        }
        if (TelemetryGrid.member9169(k.id) !== -1) {
            throw new Error('930 ' + k.id);
        }
        if (j === undefined || j === null || j === -1) {
            j = b.length;
        }
        b.splice(j, 0, k);
        return j;
    }
    static member9171(j) {
        if (j < 0 || j >= b.length || j === undefined || j === null) {
            throw new Error('931 ');
        }
        b.splice(j, 1);
    }
    static clear() {
        b = [];
    }
}
var b = [];
