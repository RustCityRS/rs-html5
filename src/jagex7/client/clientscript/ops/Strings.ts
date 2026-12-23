// 858 bootstrap.bhg (module 582)
import type { PlayerModel } from '../../../game/runetek5/player/PlayerModel';
import { client } from '../ScriptContext';
import { ClientScriptOpCode } from '../../../game/runetek5/script/ClientScriptOpCode';
import { type HeadIconSprite, HardCodedSprites } from '../../draw/HardCodedSprites';
import { FontRenderer } from '../../../graphics/runetek7/fonts/FontRenderer';
import { PlayerGender } from '../../../game/runetek5/player/PlayerGender';
import { StringTools } from '../../../core/stringtools/StringTools';

export const Strings = {
    member8969: g
};

ClientScriptOpCode._append_num.execute = (state) => {
    const i = state.popString();
    const k = state.intStack[--state.intStackPointer];
    state.objectStack[state.objectStackPointer++] = i + k;
};
ClientScriptOpCode._append.execute = (state) => {
    state.objectStackPointer -= 2;
    const k = state.stringAt(state.objectStackPointer);
    const j = state.stringAt(state.objectStackPointer + 1);
    state.objectStack[state.objectStackPointer++] = k + j;
};
ClientScriptOpCode._append_signnum.execute = (state) => {
    const i = state.popString();
    const k = state.intStack[--state.intStackPointer];
    state.objectStack[state.objectStackPointer++] = i + k;
};
ClientScriptOpCode._tostring.execute = (state) => {
    const i = state.intStack[--state.intStackPointer];
    state.objectStack[state.objectStackPointer++] = '' + i;
};
ClientScriptOpCode._compare.execute = (state) => {
    state.objectStackPointer -= 2;
    state.intStack[state.intStackPointer++] = state
        .stringAt(state.objectStackPointer)
        .localeCompare(state.stringAt(state.objectStackPointer + 1));
};
ClientScriptOpCode._paraheight.execute = (state) => {
    const o = state.popString();
    state.intStackPointer -= 2;
    const m = state.intStack[state.intStackPointer];
    const j = state.intStack[state.intStackPointer + 1];
    const i = client.fontProvider.member3610(j);
    if (i === null) {
        state.objectStackPointer++;
        state.intStackPointer += 2;
        return true;
    }
    let n: HeadIconSprite[] | undefined | null;
    n = HardCodedSprites.member6013(HardCodedSprites.member5998.modicon);
    if (n === null) {
        n = null;
    }
    state.intStack[state.intStackPointer++] = FontRenderer.member3581(o, m, i, n);
};
ClientScriptOpCode._parawidth.execute = (state) => {
    const o = state.popString();
    state.intStackPointer -= 2;
    const m = state.intStack[state.intStackPointer];
    const j = state.intStack[state.intStackPointer + 1];
    const i = client.fontProvider.member3610(j);
    if (i === null) {
        state.objectStackPointer++;
        state.intStackPointer += 2;
        return true;
    }
    let n: HeadIconSprite[] | undefined | null;
    n = HardCodedSprites.member6013(HardCodedSprites.member5998.modicon);
    if (n === null) {
        n = null;
    }
    state.intStack[state.intStackPointer++] = FontRenderer.member3584(o, m, i, n);
};
ClientScriptOpCode._paraline.execute = (state) => {
    const q = state.popString();
    state.intStackPointer -= 3;
    const m = state.intStack[state.intStackPointer];
    const j = state.intStack[state.intStackPointer + 1];
    const o = state.intStack[state.intStackPointer + 2];
    const i = client.fontProvider.member3610(j);
    if (i === null) {
        state.objectStackPointer++;
        state.intStackPointer += 3;
        return true;
    }
    let n: HeadIconSprite[] | undefined | null;
    n = HardCodedSprites.member6013(HardCodedSprites.member5998.modicon);
    if (n === null) {
        n = null;
    }
    const r = FontRenderer.member3582(q, m, i, n, o);
    state.objectStack[state.objectStackPointer++] = r !== undefined ? r : '';
};
ClientScriptOpCode._text_switch.execute = (state) => {
    state.objectStackPointer -= 2;
    const k = state.stringAt(state.objectStackPointer);
    const i = state.stringAt(state.objectStackPointer + 1);
    if (state.intStack[--state.intStackPointer] === 1) {
        state.objectStack[state.objectStackPointer++] = k;
    } else {
        state.objectStack[state.objectStackPointer++] = i;
    }
};
ClientScriptOpCode._text_gender.execute = (state) => {
    state.objectStackPointer -= 2;
    const j = state.stringAt(state.objectStackPointer);
    const m = state.stringAt(state.objectStackPointer + 1);
    let o: PlayerModel | null;
    let gender: number;
    const userDetails = client.getUserDetails();
    if (userDetails !== undefined) {
        const player = userDetails.getPlayer();
        if (player !== undefined) {
            o = player.member7019();
            if (o !== null) {
                gender = o.getGender();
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
ClientScriptOpCode._escape.execute = (state) => {
    const j = state.popString();
    state.objectStack[state.objectStackPointer++] = FontRenderer.member3585(j);
};
ClientScriptOpCode._append_char.execute = (state) => {
    const k = state.popString();
    const j = state.intStack[--state.intStackPointer];
    if (j === -1) {
        throw new Error('910 ');
    }
    state.objectStack[state.objectStackPointer++] = k + String.fromCharCode(j);
};
ClientScriptOpCode._char_isprintable.execute = (state) => {
    const j = state.intStack[--state.intStackPointer];
    state.intStack[state.intStackPointer++] = StringTools.member3696(j) ? 1 : 0;
};
ClientScriptOpCode._char_isalphanumeric.execute = (state) => {
    const j = state.intStack[--state.intStackPointer];
    state.intStack[state.intStackPointer++] = StringTools.member3694(j) ? 1 : 0;
};
ClientScriptOpCode._char_isalpha.execute = (state) => {
    const j = state.intStack[--state.intStackPointer];
    state.intStack[state.intStackPointer++] = StringTools.member3692(j) ? 1 : 0;
};
ClientScriptOpCode._char_isnumeric.execute = (state) => {
    const j = state.intStack[--state.intStackPointer];
    state.intStack[state.intStackPointer++] = StringTools.member3693(j) ? 1 : 0;
};
ClientScriptOpCode._string_length.execute = (state) => {
    const i = state.popString();
    if (i !== null) {
        state.intStack[state.intStackPointer++] = i.length;
    } else {
        state.intStack[state.intStackPointer++] = 0;
    }
};
ClientScriptOpCode._substring.execute = (state) => {
    const i = state.popString();
    state.intStackPointer -= 2;
    const k = state.intStack[state.intStackPointer];
    const j = state.intStack[state.intStackPointer + 1];
    state.objectStack[state.objectStackPointer++] = i.substring(k, j);
};
ClientScriptOpCode._removetags.execute = (state) => {
    const i = state.popString();
    state.objectStack[state.objectStackPointer++] = g(i);
};
function g(i: string) {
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
}

ClientScriptOpCode._string_indexof_char.execute = (state) => {
    const i = state.popString();
    state.intStackPointer -= 2;
    const k = String.fromCharCode(state.intStack[state.intStackPointer]);
    const m = state.intStack[state.intStackPointer + 1];
    state.intStack[state.intStackPointer++] = i.indexOf(k, m);
};
ClientScriptOpCode._string_indexof_string.execute = (state) => {
    state.objectStackPointer -= 2;
    const i = state.stringAt(state.objectStackPointer);
    const j = state.stringAt(state.objectStackPointer + 1);
    const m = state.intStack[--state.intStackPointer];
    state.intStack[state.intStackPointer++] = i.indexOf(j, m);
};
ClientScriptOpCode._char_tolowercase.execute = (state) => {
    const j = state.intStack[--state.intStackPointer];
    state.intStack[state.intStackPointer++] = String.fromCharCode(j).toLowerCase().charCodeAt(0);
};
ClientScriptOpCode._char_touppercase.execute = (state) => {
    const j = state.intStack[--state.intStackPointer];
    state.intStack[state.intStackPointer++] = String.fromCharCode(j).toUpperCase().charCodeAt(0);
};
ClientScriptOpCode._tostring_localised.execute = (state) => {
    const i = state.intStack[--state.intStackPointer] !== 0;
    const k = state.intStack[--state.intStackPointer];
    state.objectStack[state.objectStackPointer++] = StringTools.member3697(k, 0, i, client.clientParameters.LANG.value.id);
};
ClientScriptOpCode._stringwidth.execute = (state) => {
    const n = state.popString();
    const j = state.intStack[--state.intStackPointer];
    const i = client.fontProvider.member3610(j);
    if (i === null) {
        state.intStackPointer++;
        state.objectStackPointer++;
        return true;
    }
    let m: HeadIconSprite[] | undefined | null;
    m = HardCodedSprites.member6013(HardCodedSprites.member5998.modicon);
    if (m === null) {
        m = null;
    }
    state.intStack[state.intStackPointer++] = FontRenderer.member3580(n, i, m);
};
ClientScriptOpCode._string_distance.execute = (state) => {
    state.objectStackPointer -= 2;
    const j = state.stringAt(state.objectStackPointer);
    const i = state.stringAt(state.objectStackPointer + 1);
    state.intStack[state.intStackPointer++] = StringTools.member3700(j, i);
};
ClientScriptOpCode._get_col_tag.execute = (state) => {
    const i = state.intStack[--state.intStackPointer];
    state.objectStack[state.objectStackPointer++] = '<col=' + i.toString(16) + '>';
};
ClientScriptOpCode._lowercase.execute = (state) => {
    const j = state.popString();
    state.objectStack[state.objectStackPointer++] = j.toLowerCase();
};
