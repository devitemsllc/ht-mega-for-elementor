import fonts from './google-fonts.json';
import { loadGoogleFont, isWebFont } from '../../utils/font';
import { __ } from '@wordpress/i18n';
import { applyFilters } from '@wordpress/hooks';
import { useMemo, useEffect } from '@wordpress/element';
import { BaseControl } from '@wordpress/components';

const SYSTEM_FONTS = [
    { label: __( 'Sans-Serif', 'htmega-addons' ),          value: 'Sans-Serif' },
    { label: __( 'Serif', 'htmega-addons' ),               value: 'Serif' },
    { label: __( 'Serif Alternative', 'htmega-addons' ),   value: 'Serif-Alt' },
    { label: __( 'Monospace', 'htmega-addons' ),           value: 'Monospace' },
];

const googleFontValues = new Set( fonts.map( f => f.family ) );

const FontFamilyControl = ( props ) => {
    const googleFonts = useMemo(
        () => applyFilters( 'htmega.font-family-control.google-fonts', fonts ),
        []
    );

    // Re-load font on mount so editor preview shows correct font after page reload
    useEffect( () => {
        if ( props.value && isWebFont( props.value ) ) {
            loadGoogleFont( props.value );
        }
    }, [ props.value ] );

    const handleChange = ( e ) => {
        const val = e.target.value;
        if ( googleFontValues.has( val ) ) {
            loadGoogleFont( val );
        }
        props.onChange( val );
    };

    return (
        <BaseControl label={ __( 'Font Family', 'htmega-addons' ) } className="htmega-font-family-control">
            <select
                value={ props.value || '' }
                onChange={ handleChange }
                style={ { width: '100%', marginTop: '4px' } }
            >
                <option value="">{ __( '— Default —', 'htmega-addons' ) }</option>
                <optgroup label={ __( 'System Fonts', 'htmega-addons' ) }>
                    { SYSTEM_FONTS.map( f => (
                        <option key={ f.value } value={ f.value }>{ f.label }</option>
                    ) ) }
                </optgroup>
                <optgroup label={ __( 'Google Fonts', 'htmega-addons' ) }>
                    { googleFonts.map( f => (
                        <option key={ f.family } value={ f.family }>{ f.family }</option>
                    ) ) }
                </optgroup>
            </select>
        </BaseControl>
    );
};

FontFamilyControl.defaultProps = {
    onChange: () => {},
    value: '',
};

export default FontFamilyControl;
