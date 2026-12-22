// 858 bootstrap.bhg (module 582)
import { ClientScriptOpCode } from '../../../game/runetek5/script/ClientScriptOpCode';
import { HardCodedSprites } from '../../draw/HardCodedSprites';
import { FontRenderer } from '../../../graphics/runetek7/fonts/FontRenderer';
import { PlayerGender } from '../../../game/runetek5/player/PlayerGender';
import { StringTools } from '../../../core/stringtools/StringTools';
export const Strings = {} as { init: typeof h; member8969: typeof g };
let a;
let c;
const b = '<'.charCodeAt(0);
const e = '>'.charCodeAt(0);
const h = function (i, j) {
    a = i;
    c = j;
};
Strings.init = h;
ClientScriptOpCode._append_num.execute = function (state) {
    const i = state.objectStack[--state.objectStackPointer];
    const k = state.intStack[--state.intStackPointer];
    state.objectStack[state.objectStackPointer++] = i + k;
};
ClientScriptOpCode._append.execute = function (state) {
    state.objectStackPointer -= 2;
    const k = state.objectStack[state.objectStackPointer];
    const j = state.objectStack[state.objectStackPointer + 1];
    state.objectStack[state.objectStackPointer++] = k + j;
};
ClientScriptOpCode._append_signnum.execute = function (state) {
    const i = state.objectStack[--state.objectStackPointer];
    const k = state.intStack[--state.intStackPointer];
    state.objectStack[state.objectStackPointer++] = i + k;
};
ClientScriptOpCode._tostring.execute = function (state) {
    const i = state.intStack[--state.intStackPointer];
    state.objectStack[state.objectStackPointer++] = '' + i;
};
ClientScriptOpCode._compare.execute = function (state) {
    state.objectStackPointer -= 2;
    state.intStack[state.intStackPointer++] = state.objectStack[state.objectStackPointer].localeCompare(
        state.objectStack[state.objectStackPointer + 1]
    );
};
ClientScriptOpCode._paraheight.execute = function (state) {
    const o = state.objectStack[--state.objectStackPointer];
    state.intStackPointer -= 2;
    const m = state.intStack[state.intStackPointer];
    const j = state.intStack[state.intStackPointer + 1];
    const i = c.member3610(j);
    if (i === null) {
        state.objectStackPointer++;
        state.intStackPointer += 2;
        return true;
    }
    let n;
    n = HardCodedSprites.member6013(HardCodedSprites.member5998.modicon);
    if (n === null) {
        n = null;
    }
    state.intStack[state.intStackPointer++] = FontRenderer.member3581(o, m, i, n);
};
ClientScriptOpCode._parawidth.execute = function (state) {
    const o = state.objectStack[--state.objectStackPointer];
    state.intStackPointer -= 2;
    const m = state.intStack[state.intStackPointer];
    const j = state.intStack[state.intStackPointer + 1];
    const i = c.member3610(j);
    if (i === null) {
        state.objectStackPointer++;
        state.intStackPointer += 2;
        return true;
    }
    let n;
    n = HardCodedSprites.member6013(HardCodedSprites.member5998.modicon);
    if (n === null) {
        n = null;
    }
    state.intStack[state.intStackPointer++] = FontRenderer.member3584(o, m, i, n);
};
ClientScriptOpCode._paraline.execute = function (state) {
    const q = state.objectStack[--state.objectStackPointer];
    state.intStackPointer -= 3;
    const m = state.intStack[state.intStackPointer];
    const j = state.intStack[state.intStackPointer + 1];
    const o = state.intStack[state.intStackPointer + 2];
    const i = c.member3610(j);
    if (i === null) {
        state.objectStackPointer++;
        state.intStackPointer += 3;
        return true;
    }
    let n;
    n = HardCodedSprites.member6013(HardCodedSprites.member5998.modicon);
    if (n === null) {
        n = null;
    }
    const r = FontRenderer.member3582(q, m, i, n, o);
    state.objectStack[state.objectStackPointer++] = r !== undefined ? r : '';
};
ClientScriptOpCode._text_switch.execute = function (state) {
    state.objectStackPointer -= 2;
    const k = state.objectStack[state.objectStackPointer];
    const i = state.objectStack[state.objectStackPointer + 1];
    if (state.intStack[--state.intStackPointer] === 1) {
        state.objectStack[state.objectStackPointer++] = k;
    } else {
        state.objectStack[state.objectStackPointer++] = i;
    }
};
ClientScriptOpCode._text_gender.execute = function (state) {
    state.objectStackPointer -= 2;
    const j = state.objectStack[state.objectStackPointer];
    const m = state.objectStack[state.objectStackPointer + 1];
    let o;
    let gender;
    const userDetails = a.getUserDetails();
    if (userDetails !== undefined) {
        const player = userDetails.getPlayer();
        if (player !== undefined) {
            o = player.member7019();
            if (o !== null) {
                gender = o.member7800();
            }
        } else {
            gender = userDetails.getGender();
        }
    }
    if (gender === PlayerGender.FEMALE) {
        state.objectStack[state.objectStackPointer++] = m;
    } else {
        state.objectStack[state.objectStackPointer++] = j;
    }
};
ClientScriptOpCode._escape.execute = function (state) {
    const j = state.objectStack[--state.objectStackPointer];
    state.objectStack[state.objectStackPointer++] = FontRenderer.member3585(j);
};
ClientScriptOpCode._append_char.execute = function (state) {
    const k = state.objectStack[--state.objectStackPointer];
    const j = state.intStack[--state.intStackPointer];
    if (j === -1) {
        throw new Error('910 ');
    }
    state.objectStack[state.objectStackPointer++] = k + String.fromCharCode(j);
};
ClientScriptOpCode._char_isprintable.execute = function (state) {
    const j = state.intStack[--state.intStackPointer];
    state.intStack[state.intStackPointer++] = StringTools.member3696(j) ? 1 : 0;
};
ClientScriptOpCode._char_isalphanumeric.execute = function (state) {
    const j = state.intStack[--state.intStackPointer];
    state.intStack[state.intStackPointer++] = StringTools.member3694(j) ? 1 : 0;
};
ClientScriptOpCode._char_isalpha.execute = function (state) {
    const j = state.intStack[--state.intStackPointer];
    state.intStack[state.intStackPointer++] = StringTools.member3692(j) ? 1 : 0;
};
ClientScriptOpCode._char_isnumeric.execute = function (state) {
    const j = state.intStack[--state.intStackPointer];
    state.intStack[state.intStackPointer++] = StringTools.member3693(j) ? 1 : 0;
};
ClientScriptOpCode._string_length.execute = function (state) {
    const i = state.objectStack[--state.objectStackPointer];
    if (i !== null) {
        state.intStack[state.intStackPointer++] = i.length;
    } else {
        state.intStack[state.intStackPointer++] = 0;
    }
};
ClientScriptOpCode._substring.execute = function (state) {
    const i = state.objectStack[--state.objectStackPointer];
    state.intStackPointer -= 2;
    const k = state.intStack[state.intStackPointer];
    const j = state.intStack[state.intStackPointer + 1];
    state.objectStack[state.objectStackPointer++] = i.substring(k, j);
};
ClientScriptOpCode._removetags.execute = function (state) {
    const i = state.objectStack[--state.objectStackPointer];
    state.objectStack[state.objectStackPointer++] = g(i);
};
var g = function (i) {
    let j = '';
    let o = false;
    for (let m = 0; m < i.length; m++) {
        const k = i.charAt(m);
        if (k === '<') {
            o = true;
        } else if (k === '>') {
            o = false;
        } else if (!o) {
            j += k;
        }
    }
    return j;
};
Strings.member8969 = g;
ClientScriptOpCode._string_indexof_char.execute = function (state) {
    const i = state.objectStack[--state.objectStackPointer];
    state.intStackPointer -= 2;
    const k = String.fromCharCode(state.intStack[state.intStackPointer]);
    const m = state.intStack[state.intStackPointer + 1];
    state.intStack[state.intStackPointer++] = i.indexOf(k, m);
};
ClientScriptOpCode._string_indexof_string.execute = function (state) {
    state.objectStackPointer -= 2;
    const i = state.objectStack[state.objectStackPointer];
    const j = state.objectStack[state.objectStackPointer + 1];
    const m = state.intStack[--state.intStackPointer];
    state.intStack[state.intStackPointer++] = i.indexOf(j, m);
};
ClientScriptOpCode._char_tolowercase.execute = function (state) {
    const j = state.intStack[--state.intStackPointer];
    state.intStack[state.intStackPointer++] = String.fromCharCode(j).toLowerCase().charCodeAt(0);
};
ClientScriptOpCode._char_touppercase.execute = function (state) {
    const j = state.intStack[--state.intStackPointer];
    state.intStack[state.intStackPointer++] = String.fromCharCode(j).toUpperCase().charCodeAt(0);
};
ClientScriptOpCode._tostring_localised.execute = function (state) {
    const i = state.intStack[--state.intStackPointer] !== 0;
    const k = state.intStack[--state.intStackPointer];
    state.objectStack[state.objectStackPointer++] = StringTools.member3697(k, 0, i, a.clientParameters.LANG.value.id);
};
ClientScriptOpCode._stringwidth.execute = function (state) {
    const n = state.objectStack[--state.objectStackPointer];
    const j = state.intStack[--state.intStackPointer];
    const i = c.member3610(j);
    if (i === null) {
        state.intStackPointer++;
        state.objectStackPointer++;
        return true;
    }
    let m;
    m = HardCodedSprites.member6013(HardCodedSprites.member5998.modicon);
    if (m === null) {
        m = null;
    }
    state.intStack[state.intStackPointer++] = FontRenderer.member3580(n, i, m);
};
ClientScriptOpCode._string_distance.execute = function (state) {
    state.objectStackPointer -= 2;
    const j = state.objectStack[state.objectStackPointer];
    const i = state.objectStack[state.objectStackPointer + 1];
    state.intStack[state.intStackPointer++] = StringTools.member3700(j, i);
};
ClientScriptOpCode._get_col_tag.execute = function (state) {
    const i = state.intStack[--state.intStackPointer];
    state.objectStack[state.objectStackPointer++] = '<col=' + i.toString(16) + '>';
};
ClientScriptOpCode._lowercase.execute = function (state) {
    const j = state.objectStack[--state.objectStackPointer];
    state.objectStack[state.objectStackPointer++] = j.toLowerCase();
};
