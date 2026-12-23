// 858 bootstrap.gr (module 751)
import { ClientParameterIDs } from './ClientParameterIDs';
import { ModeWhere } from '../constants/ModeWhere';
import { ModeGame } from '../constants/ModeGame';
import { Language } from '../constants/Language';

type ParameterName = keyof typeof ClientParameterIDs;
type ParameterValue = string | boolean | number | undefined;
interface Parameter<T> {
    readonly id: number;
    readonly name: string;
    value: T | undefined;
}

function parameter<T = ParameterValue>(name: ParameterName): Parameter<T> {
    return { id: ClientParameterIDs[name], name: '', value: undefined };
}

function parseValue(value: string | undefined): ParameterValue {
    if (value === 'true') {
        return true;
    }
    if (value === 'false') {
        return false;
    }
    if (value === 'undefined' || value === undefined) {
        return undefined;
    }
    return /^-?[0-9]+$/.test(value) ? Number.parseInt(value, 10) : value;
}

/** The 858 launcher uses numeric keys. Local launchers can use the field names directly. */
function readParameters(values: Record<string, string>, local = false): void {
    for (const name of Object.keys(ClientParameterIDs) as ParameterName[]) {
        const field = ClientParameters[name];
        const value = parseValue(values[local ? name : field.id]);
        if (name === 'MODEWHERE') {
            ClientParameters.MODEWHERE.value = ModeWhere.getByID(typeof value === 'number' ? value : undefined);
        } else if (name === 'MODE_GAME') {
            ClientParameters.MODE_GAME.value = ModeGame.getByID(typeof value === 'number' ? value : undefined);
        } else if (name === 'LANG') {
            ClientParameters.LANG.value = Language.getByID(typeof value === 'number' ? value : undefined);
        } else {
            field.value = value;
        }
    }
    const { CREATE_ADDITIONAL_INFO } = ClientParameters;
    if (CREATE_ADDITIONAL_INFO.value?.length > 100) {
        CREATE_ADDITIONAL_INFO.value = undefined;
    }
}

export const ClientParameters = {
    PARAMETER_4: parameter('PARAMETER_4'),
    MODEWHERE: parameter<ModeWhere | null>('MODEWHERE'),
    MODEWHAT: parameter('MODEWHAT'),
    MODE_GAME: parameter<ModeGame | null>('MODE_GAME'),
    PARAMETER_52: parameter('PARAMETER_52'),
    WORLD_ID: parameter<number>('WORLD_ID'),
    WORLD_PORT: parameter<number>('WORLD_PORT'),
    WORLD_PORT_SECURE: parameter<number>('WORLD_PORT_SECURE'),
    COUNTRY: parameter<number>('COUNTRY'),
    PARAMETER_30: parameter('PARAMETER_30'),
    LOBBY_ID: parameter<number>('LOBBY_ID'),
    LOBBY_ADDRESS: parameter<string>('LOBBY_ADDRESS'),
    LOBBY_PORT: parameter<number>('LOBBY_PORT'),
    LOBBY_PORT_SECURE: parameter<number>('LOBBY_PORT_SECURE'),
    LANG: parameter<Language | null>('LANG'),
    AFFILIATE_ID: parameter<number>('AFFILIATE_ID'),
    ADVERT: parameter('ADVERT'),
    QUIT_URL: parameter<string>('QUIT_URL'),
    SITESETTINGS: parameter<string>('SITESETTINGS'),
    HAVE_IE6: parameter('HAVE_IE6'),
    HAVE_FIREFOX: parameter('HAVE_FIREFOX'),
    RUN_INFRAME: parameter('RUN_INFRAME'),
    COOKIE_PREFIX: parameter<string>('COOKIE_PREFIX'),
    COOKIE_HOST: parameter<string>('COOKIE_HOST'),
    FROM_BILLING: parameter('FROM_BILLING'),
    USERFLOW_LSB: parameter<number>('USERFLOW_LSB'),
    USERFLOW_MSB: parameter<number>('USERFLOW_MSB'),
    AUTOMATEDTEST_LSB: parameter<number>('AUTOMATEDTEST_LSB'),
    AUTOMATEDTEST_MSB: parameter<number>('AUTOMATEDTEST_MSB'),
    CREATE_ADDITIONAL_INFO: parameter<string>('CREATE_ADDITIONAL_INFO'),
    UNDER_13: parameter('UNDER_13'),
    PARAMETER_44: parameter('PARAMETER_44'),
    OWNER: parameter('OWNER'),
    HAVE_CHROME: parameter('HAVE_CHROME'),
    PARAMETER_37: parameter<number>('PARAMETER_37'),
    JS5REMOTE_SESSION: parameter<string>('JS5REMOTE_SESSION'),
    EMAIL: parameter<string>('EMAIL'),
    PARAMETER_10: parameter('PARAMETER_10'),
    PARAMETER_25: parameter<string>('PARAMETER_25'),
    HTML5_CLIENTVERSION: parameter('HTML5_CLIENTVERSION'),
    HTML5_CODEBASE: parameter<string>('HTML5_CODEBASE'),
    GAMELOGSPECS: parameter<string>('GAMELOGSPECS'),
    MEDIASTREAM_ID: parameter<number>('MEDIASTREAM_ID'),
    MEDIASTREAM_ADDRESS: parameter<string>('MEDIASTREAM_ADDRESS'),
    MEDIASTREAM_PORT: parameter<number>('MEDIASTREAM_PORT'),
    MEDIASTREAM_PORT_SECURE: parameter<number>('MEDIASTREAM_PORT_SECURE'),
    JS5REMOTE_ID: parameter<number>('JS5REMOTE_ID'),
    JS5REMOTE_ADDRESS: parameter<string>('JS5REMOTE_ADDRESS'),
    JS5REMOTE_PORT: parameter<number>('JS5REMOTE_PORT'),
    JS5REMOTE_PORT_SECURE: parameter<number>('JS5REMOTE_PORT_SECURE'),
    PARAMETER_6: parameter('PARAMETER_6'),
    PARAMETER_28: parameter('PARAMETER_28'),
    readParameters
};
