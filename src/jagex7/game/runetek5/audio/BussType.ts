// 858 bootstrap.ra (module 338)
import { StringTools } from '../../../core/stringtools/StringTools';

export const BussType = {
    MASTER: StringTools.hash32('MASTER'),
    SFX: StringTools.hash32('SFX'),
    MUSIC: StringTools.hash32('MUSIC'),
    MUSIC_LOGIN: StringTools.hash32('MUSIC_LOGIN'),
    AMBIENT: StringTools.hash32('AMBIENT'),
    VOICEOVER: StringTools.hash32('VOICEOVER')
};
