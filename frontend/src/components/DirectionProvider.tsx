import createCache from '@emotion/cache';
import {CacheProvider} from '@emotion/react';
import GlobalStyles from '@mui/material/GlobalStyles';
import {Theme, ThemeProvider} from '@mui/material/styles';
import {prefixer} from 'stylis';
import rtlPlugin from '@mui/stylis-plugin-rtl';
import React, {useEffect} from 'react';
import {useI18n} from '../hooks/useI18n';

interface DirectionProviderProps {
    children: React.ReactNode;
}

// Separate Emotion cache for right-to-left languages, so MUI styles
// (margins, paddings, positions) are mirrored automatically.
const rtlCache = createCache({
    key: 'muirtl',
    stylisPlugins: [prefixer, rtlPlugin],
});

// Arabic glyph fallback used by the map labels and the map text editor.
// unicode-range limits it to Arabic characters only, so Latin text keeps its
// original font (for example the monospace font of the Wardley style).
export const ARABIC_FONT_FAMILY = 'OWM Arabic';

const DIRECTIONAL_ICONS = [
    'KeyboardArrowLeftIcon',
    'KeyboardArrowRightIcon',
    'ChevronLeftIcon',
    'ChevronRightIcon',
    'ArrowBackIcon',
    'ArrowForwardIcon',
    'NavigateBeforeIcon',
    'NavigateNextIcon',
];

const globalDirectionStyles = (
    <GlobalStyles
        styles={{
            '@font-face': {
                fontFamily: ARABIC_FONT_FAMILY,
                src: "local('Arial'), local('Tahoma'), local('Geeza Pro'), local('Noto Sans Arabic'), local('Noto Naskh Arabic'), local('DejaVu Sans')",
                unicodeRange: 'U+0600-06FF, U+0750-077F, U+08A0-08FF, U+FB50-FDFF, U+FE70-FEFF',
            },
            // Each highlighted token (name, number, bracket, keyword) is isolated, so an
            // Arabic component name never changes the order of the numbers next to it.
            '.ace_editor .ace_line > span': {
                unicodeBidi: 'isolate',
            },
            // Back/next style arrows point the other way in right-to-left layouts.
            [DIRECTIONAL_ICONS.map(name => `[data-testid="${name}"]:dir(rtl)`).join(', ')]: {
                transform: 'scaleX(-1)',
            },
            '.ace_editor, .ace_editor *': {
                fontFamily: `"${ARABIC_FONT_FAMILY}", Monaco, Menlo, "Ubuntu Mono", Consolas, source-code-pro, monospace !important`,
            },
        }}
    />
);

/**
 * Sets the page direction from the current language and mirrors the
 * MUI interface for right-to-left languages such as Arabic.
 * The map canvas and the map text editor stay left-to-right on purpose,
 * because map coordinates and DSL keywords do not change with the language.
 */
export const DirectionProvider: React.FC<DirectionProviderProps> = ({children}) => {
    const {isRTL, currentLanguage} = useI18n();
    const direction: 'rtl' | 'ltr' = isRTL ? 'rtl' : 'ltr';

    useEffect(() => {
        if (typeof document === 'undefined') return;
        document.documentElement.setAttribute('dir', direction);
        document.documentElement.setAttribute('lang', currentLanguage);
        document.body.classList.toggle('rtl', isRTL);
    }, [direction, currentLanguage, isRTL]);

    const content = (
        <ThemeProvider theme={(outer: Theme): Theme => ({...outer, direction})}>
            {globalDirectionStyles}
            {children}
        </ThemeProvider>
    );

    return isRTL ? <CacheProvider value={rtlCache}>{content}</CacheProvider> : content;
};

export default DirectionProvider;
