import { useEffect } from '@wordpress/element';
import { useBlockProps } from '@wordpress/block-editor';
import ServerSideRender from '@wordpress/server-side-render';
import Inspector from './inspector';
import metadata from './block.json';
import { loadGoogleFont, isWebFont } from '../../utils/font';

// ── CSS helpers ───────────────────────────────────────────────

function buildBorderCss( type, width, color ) {
    if ( ! type || type === 'none' ) return [];
    const rules = [ `border-style: ${ type }` ];
    if ( width ) {
        const u = width.unit || 'px';
        if ( width.link === 'yes' && width.top ) {
            rules.push( `border-width: ${ width.top }${ u }` );
        } else {
            if ( width.top    ) rules.push( `border-top-width: ${ width.top }${ u }` );
            if ( width.right  ) rules.push( `border-right-width: ${ width.right }${ u }` );
            if ( width.bottom ) rules.push( `border-bottom-width: ${ width.bottom }${ u }` );
            if ( width.left   ) rules.push( `border-left-width: ${ width.left }${ u }` );
        }
    }
    if ( color ) rules.push( `border-color: ${ color }` );
    return rules;
}

function buildRadiusCss( r ) {
    if ( ! r ) return [];
    const u = r.unit || 'px';
    const map = { top: 'top-left', right: 'top-right', bottom: 'bottom-right', left: 'bottom-left' };
    return Object.entries( map )
        .filter( ( [ side ] ) => r[ side ] )
        .map( ( [ side, corner ] ) => `border-${ corner }-radius: ${ r[ side ] }${ u }` );
}

function buildShadowCss( s ) {
    if ( ! s || ! s.color ) return '';
    const inset = s.inset ? 'inset ' : '';
    const h  = s.horizontal ? `${ s.horizontal }px` : '0px';
    const v  = s.vertical   ? `${ s.vertical }px`   : '0px';
    const bl = s.blur       ? `${ s.blur }px`       : '0px';
    const sp = s.spread     ? `${ s.spread }px`     : '0px';
    return `box-shadow: ${ inset }${ h } ${ v } ${ bl } ${ sp } ${ s.color }`;
}

function buildTypoCss( t ) {
    if ( ! t ) return [];
    const rules = [];
    if ( t.family     ) rules.push( `font-family: '${ t.family }', sans-serif` );
    if ( t.size       ) rules.push( `font-size: ${ t.size }${ t.sizeUnit || 'px' }` );
    if ( t.weight     ) rules.push( `font-weight: ${ t.weight }` );
    if ( t.lineHeight ) rules.push( `line-height: ${ t.lineHeight }` );
    if ( t.letterSpacing ) rules.push( `letter-spacing: ${ t.letterSpacing }px` );
    if ( t.transform  ) rules.push( `text-transform: ${ t.transform }` );
    return rules;
}

function buildDimCss( dim, prop ) {
    if ( ! dim ) return [];
    const d = dim.desktop ? dim.desktop : dim;
    const u = d.unit || dim.unit || 'px';
    const rules = [];
    if ( d.top    ) rules.push( `${ prop }-top: ${ d.top }${ u }` );
    if ( d.right  ) rules.push( `${ prop }-right: ${ d.right }${ u }` );
    if ( d.bottom ) rules.push( `${ prop }-bottom: ${ d.bottom }${ u }` );
    if ( d.left   ) rules.push( `${ prop }-left: ${ d.left }${ u }` );
    return rules;
}

/**
 * Generate scoped CSS for the contact block from block attributes.
 * Called client-side so styles update instantly without SSR roundtrip.
 * Mirrors the PHP logic in index.php (which handles frontend rendering).
 */
function buildContactCss( attrs, scope ) {
    if ( ! scope ) return '';
    const css = [];
    const sc = scope; // e.g. '.htmega-block-ae73b612'

    const rule = ( sel, rules ) => {
        if ( rules.length ) css.push( `${ sc }${ sel } { ${ rules.join( '; ' ) }; }` );
    };

    // ── Section ──
    const secRules = [];
    if ( attrs.styleSectionBgColor ) secRules.push( `background-color: ${ attrs.styleSectionBgColor }` );
    if ( attrs.styleSectionBgGradient ) {
        secRules.push( `background: ${ attrs.styleSectionBgGradient }` );
        secRules.push( 'background-color: transparent' );
    }
    secRules.push(
        ...buildDimCss( attrs.styleSectionPadding, 'padding' ),
        ...buildBorderCss( attrs.sectionBorderType, attrs.sectionBorderWidth, attrs.sectionBorderColor ),
        ...buildRadiusCss( attrs.styleSectionBorderRadius )
    );
    const secShadow = buildShadowCss( attrs.styleSectionShadow );
    if ( secShadow ) secRules.push( secShadow );
    if ( secRules.length ) css.push( `${ sc } .htm25-contact { ${ secRules.join( '; ' ) }; }` );
    if ( attrs.styleContainerMaxWidth ) {
        css.push( `${ sc } .htm25-contact__inner { max-width: ${ attrs.styleContainerMaxWidth }; }` );
    }

    // ── Card / Tile ──
    const tileRules = [];
    if ( attrs.styleTileBgColor ) tileRules.push( `background-color: ${ attrs.styleTileBgColor }` );
    if ( attrs.styleTileBgGradient ) {
        tileRules.push( `background: ${ attrs.styleTileBgGradient }` );
        tileRules.push( 'background-color: transparent' );
    }
    tileRules.push(
        ...buildBorderCss( attrs.tileBorderType, attrs.tileBorderWidth, attrs.tileBorderColor ),
        ...buildRadiusCss( attrs.styleTileBorderRadius )
    );
    const tileShadow = buildShadowCss( attrs.styleTileShadow );
    if ( tileShadow ) tileRules.push( tileShadow );
    if ( tileRules.length ) css.push( `${ sc } .htm25-contact__tile { ${ tileRules.join( '; ' ) }; }` );

    // ── Tile Label ──
    const tileLabelRules = [ ...buildTypoCss( attrs.styleTileLabelTypography ) ];
    if ( attrs.styleTileLabelColor ) tileLabelRules.push( `color: ${ attrs.styleTileLabelColor }` );
    rule( ' .htm25-contact__tile-label', tileLabelRules );

    // ── Headline ──
    const hlRules = [
        ...buildTypoCss( attrs.styleHeadlineTypography ),
        ...buildDimCss( attrs.styleHeadlineMargin, 'margin' ),
    ];
    if ( attrs.styleHeadlineColor ) hlRules.push( `color: ${ attrs.styleHeadlineColor }` );
    rule( ' .htm25-contact__headline', hlRules );

    if ( attrs.styleHeadlineHighlightColor ) {
        css.push( `${ sc } .htm25-contact .htm25-contact__headline-accent { background-color: ${ attrs.styleHeadlineHighlightColor }; background-image: none; }` );
    }
    if ( attrs.styleHeadlineHighlightGradient ) {
        css.push( `${ sc } .htm25-contact .htm25-contact__headline-accent { background: ${ attrs.styleHeadlineHighlightGradient }; -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; background-color: transparent; }` );
    }

    // ── Description ──
    const descRules = [ ...buildTypoCss( attrs.styleDescTypography ) ];
    if ( attrs.styleDescColor ) descRules.push( `color: ${ attrs.styleDescColor }` );
    rule( ' .htm25-contact__description', descRules );

    // ── Section Label ──
    const contactLabelRules = [ ...buildTypoCss( attrs.styleSectionLabelTypography ) ];
    if ( attrs.styleSectionLabelColor   ) contactLabelRules.push( `color: ${ attrs.styleSectionLabelColor }` );
    if ( attrs.styleSectionLabelBgColor ) contactLabelRules.push( `background-color: ${ attrs.styleSectionLabelBgColor }` );
    contactLabelRules.push( ...buildRadiusCss( attrs.styleSectionLabelRadius ) );
    contactLabelRules.push( ...buildDimCss( attrs.styleSectionLabelPadding, 'padding' ) );
    rule( ' .htm25-contact__section-label', contactLabelRules );

    // ── Form tile ──
    const formTileRules = [];
    if ( attrs.styleFormBgColor ) formTileRules.push( `background-color: ${ attrs.styleFormBgColor }` );
    formTileRules.push(
        ...buildBorderCss( attrs.formBorderType, attrs.formBorderWidth, attrs.formBorderColor ),
        ...buildRadiusCss( attrs.styleFormBorderRadius )
    );
    const formShadow = buildShadowCss( attrs.styleFormShadow );
    if ( formShadow ) formTileRules.push( formShadow );
    rule( ' .htm25-contact__tile--form', formTileRules );

    // ── Form Heading / Subheading ──
    const formHeadingRules = [ ...buildTypoCss( attrs.styleFormHeadingTypography ) ];
    if ( attrs.styleFormHeadingColor ) formHeadingRules.push( `color: ${ attrs.styleFormHeadingColor }` );
    rule( ' .htm25-contact__form-heading', formHeadingRules );

    const formSubheadingRules = [ ...buildTypoCss( attrs.styleFormSubheadingTypography ) ];
    if ( attrs.styleFormSubheadingColor ) formSubheadingRules.push( `color: ${ attrs.styleFormSubheadingColor }` );
    rule( ' .htm25-contact__form-subheading', formSubheadingRules );

    // ── Label typography / color ──
    const labelRules = [ ...buildTypoCss( attrs.styleLabelTypography ) ];
    if ( attrs.styleLabelColor ) labelRules.push( `color: ${ attrs.styleLabelColor }` );
    if ( labelRules.length ) {
        css.push( `${ sc } .htm25-contact .htm25-contact__form-col label { ${ labelRules.join( '; ' ) }; }` );
    }

    // ── Input / textarea token overrides ──
    const inputTokenRules = [];
    if ( attrs.styleInputBgColor )           inputTokenRules.push( `--c-field-bg: ${ attrs.styleInputBgColor }` );
    if ( attrs.styleInputTextColor )         inputTokenRules.push( `--c-field-text: ${ attrs.styleInputTextColor }` );
    if ( attrs.styleInputBorderColor )       inputTokenRules.push( `--c-field-border: ${ attrs.styleInputBorderColor }` );
    if ( attrs.styleInputBorderWidth )       inputTokenRules.push( `--c-field-border-width: ${ attrs.styleInputBorderWidth }px` );
    if ( attrs.styleInputPlaceholderColor )  inputTokenRules.push( `--c-field-placeholder: ${ attrs.styleInputPlaceholderColor }` );
    if ( attrs.styleInputFocusBorderColor )  inputTokenRules.push( `--c-field-focus-border: ${ attrs.styleInputFocusBorderColor }` );
    if ( inputTokenRules.length ) {
        css.push( `${ sc } .htm25-contact { ${ inputTokenRules.join( '; ' ) }; }` );
    }

    // ── Input border radius + typography ──
    const inputEls = [
        `${ sc } .htm25-contact .htm25-contact__form-col input:not([type="checkbox"]):not([type="radio"]):not([type="submit"]):not([type="button"])`,
        `${ sc } .htm25-contact .htm25-contact__form-col select`,
        `${ sc } .htm25-contact .htm25-contact__form-col textarea`,
    ].join( ',\n' );
    const inputFieldRules = [
        ...buildRadiusCss( attrs.styleInputBorderRadius ),
        ...buildTypoCss( attrs.styleInputTypography ),
    ];
    if ( inputFieldRules.length ) css.push( `${ inputEls } { ${ inputFieldRules.join( '; ' ) }; }` );

    // ── Input focus border (explicit rule beats form plugin CSS) ──
    if ( attrs.styleInputFocusBorderColor ) {
        const focusSel = [
            `${ sc } .htm25-contact .htm25-contact__form-col input:not([type="checkbox"]):not([type="radio"]):not([type="submit"]):not([type="button"]):focus`,
            `${ sc } .htm25-contact .htm25-contact__form-col select:focus`,
            `${ sc } .htm25-contact .htm25-contact__form-col textarea:focus`,
        ].join( ',\n' );
        css.push( `${ focusSel } { border-color: ${ attrs.styleInputFocusBorderColor }; outline: none; }` );
    }

    // ── Submit button — normal ──
    const submitBtnSelector = [
        `${ sc } .htm25-contact .htm25-contact__form-col input[type="submit"]`,
        `${ sc } .htm25-contact .htm25-contact__form-col button[type="submit"]`,
        `${ sc } .htm25-contact .htm25-contact__form-col .wpcf7-submit`,
        `${ sc } .htm25-contact .htm25-contact__form-col .ff-btn-submit`,
        `${ sc } .htm25-contact .htm25-contact__form-col .wpforms-submit`,
        `${ sc } .htm25-contact .htm25-contact__form-col .gform_button`,
    ].join( ',\n' );

    const submitRules = [];
    if ( attrs.styleSubmitBgColor ) submitRules.push( `background-color: ${ attrs.styleSubmitBgColor }; background-image: none` );
    if ( attrs.styleSubmitBgGradient ) {
        submitRules.push( `background: ${ attrs.styleSubmitBgGradient }` );
        submitRules.push( 'background-color: transparent' );
    }
    if ( attrs.styleSubmitTextColor ) submitRules.push( `color: ${ attrs.styleSubmitTextColor }` );
    submitRules.push(
        ...buildBorderCss( attrs.submitBorderType, attrs.submitBorderWidth, attrs.submitBorderColor ),
        ...buildRadiusCss( attrs.styleSubmitBorderRadius ),
        ...buildDimCss( attrs.styleSubmitPadding, 'padding' ),
        ...buildTypoCss( attrs.styleSubmitTypography )
    );
    const submitShadow = buildShadowCss( attrs.styleSubmitShadow );
    if ( submitShadow ) submitRules.push( submitShadow );
    if ( submitRules.length ) css.push( `${ submitBtnSelector } { ${ submitRules.join( '; ' ) }; }` );

    // ── Submit button — hover ──
    const submitHoverSelector = [
        `${ sc } .htm25-contact .htm25-contact__form-col input[type="submit"]:hover`,
        `${ sc } .htm25-contact .htm25-contact__form-col button[type="submit"]:hover`,
        `${ sc } .htm25-contact .htm25-contact__form-col .wpcf7-submit:hover`,
        `${ sc } .htm25-contact .htm25-contact__form-col .ff-btn-submit:hover`,
        `${ sc } .htm25-contact .htm25-contact__form-col .wpforms-submit:hover`,
        `${ sc } .htm25-contact .htm25-contact__form-col .gform_button:hover`,
    ].join( ',\n' );

    const submitHoverRules = [];
    if ( attrs.styleSubmitHoverBgGradient ) submitHoverRules.push( `background: ${ attrs.styleSubmitHoverBgGradient }` );
    else if ( attrs.styleSubmitHoverBgColor ) submitHoverRules.push( `background: ${ attrs.styleSubmitHoverBgColor }` );
    if ( attrs.styleSubmitHoverTextColor ) submitHoverRules.push( `color: ${ attrs.styleSubmitHoverTextColor }` );
    if ( submitHoverRules.length ) css.push( `${ submitHoverSelector } { ${ submitHoverRules.join( '; ' ) }; }` );

    // ── Info item background ──
    if ( attrs.styleInfoItemBgColor ) {
        css.push( `${ sc } .htm25-contact__info-item { background-color: ${ attrs.styleInfoItemBgColor }; }` );
    }

    // ── Info icon ──
    const iconRules = [];
    if ( attrs.styleInfoIconBgColor ) iconRules.push( `background-color: ${ attrs.styleInfoIconBgColor }` );
    if ( attrs.styleInfoIconColor ) {
        iconRules.push( `color: ${ attrs.styleInfoIconColor }` );
    }
    rule( ' .htm25-contact__info-icon', iconRules );

    if ( attrs.styleInfoIconColor ) {
        const ic = attrs.styleInfoIconColor;
        css.push( `${ sc } .htm25-contact__info-icon svg { color: ${ ic }; }` );
        css.push( `${ sc } .htm25-contact__info-icon svg path { fill: ${ ic }; }` );
    }
    if ( attrs.styleInfoIconSize ) {
        const sz = attrs.styleInfoIconSize;
        css.push( `${ sc } .htm25-contact__info-icon svg { width: ${ sz }; height: ${ sz }; }` );
    }

    // ── Info label ──
    const infoLabelRules = [ ...buildTypoCss( attrs.styleInfoLabelTypography ) ];
    if ( attrs.styleInfoLabelColor ) infoLabelRules.push( `color: ${ attrs.styleInfoLabelColor }` );
    rule( ' .htm25-contact__info-label', infoLabelRules );

    // ── Info value ──
    const infoValueRules = [ ...buildTypoCss( attrs.styleInfoValueTypography ) ];
    if ( attrs.styleInfoValueColor ) infoValueRules.push( `color: ${ attrs.styleInfoValueColor }` );
    rule( ' .htm25-contact__info-value', infoValueRules );

    // ── Working Hours ──
    const hoursRowRules = [ ...buildTypoCss( attrs.styleHoursRowTypography ) ];
    if ( attrs.styleHoursRowColor ) hoursRowRules.push( `color: ${ attrs.styleHoursRowColor }` );
    if ( hoursRowRules.length ) {
        css.push( `${ sc } .htm25-contact__hours-row, ${ sc } .htm25-contact__hours-row span:last-child { ${ hoursRowRules.join( '; ' ) }; }` );
    }

    const hoursBadgeRules = [ ...buildTypoCss( attrs.styleHoursBadgeTypography ) ];
    if ( attrs.styleHoursBadgeColor   ) hoursBadgeRules.push( `color: ${ attrs.styleHoursBadgeColor }` );
    if ( attrs.styleHoursBadgeBgColor ) hoursBadgeRules.push( `background-color: ${ attrs.styleHoursBadgeBgColor }` );
    rule( ' .htm25-contact__badge-open', hoursBadgeRules );

    // ── Social Links ──
    if ( attrs.styleSocialIconSize ) {
        css.push( `${ sc } .htm25-contact__social-link svg { width: ${ attrs.styleSocialIconSize }; height: ${ attrs.styleSocialIconSize }; }` );
    }
    const socialRules = [ ...buildRadiusCss( attrs.styleSocialBorderRadius ) ];
    if ( attrs.styleSocialColor       ) socialRules.push( `color: ${ attrs.styleSocialColor }` );
    if ( attrs.styleSocialBgColor     ) socialRules.push( `background-color: ${ attrs.styleSocialBgColor }` );
    if ( attrs.styleSocialBorderColor ) socialRules.push( `border-color: ${ attrs.styleSocialBorderColor }` );
    rule( ' .htm25-contact__social-link', socialRules );

    const socialHoverRules = [];
    if ( attrs.styleSocialHoverColor        ) socialHoverRules.push( `color: ${ attrs.styleSocialHoverColor }` );
    if ( attrs.styleSocialHoverBgColor      ) socialHoverRules.push( `background-color: ${ attrs.styleSocialHoverBgColor }` );
    if ( attrs.styleSocialHoverBorderColor  ) socialHoverRules.push( `border-color: ${ attrs.styleSocialHoverBorderColor }` );
    rule( ' .htm25-contact__social-link:hover', socialHoverRules );

    // ── Trust Block ──
    const trustTileRules = [];
    if ( attrs.styleTrustTileBgColor    ) trustTileRules.push( `background-color: ${ attrs.styleTrustTileBgColor }` );
    if ( attrs.styleTrustTileBgGradient ) { trustTileRules.push( `background: ${ attrs.styleTrustTileBgGradient }` ); trustTileRules.push( 'background-color: transparent' ); }
    rule( ' .htm25-contact__tile--trust', trustTileRules );

    const trustNumRules = [ ...buildTypoCss( attrs.styleTrustNumTypography ) ];
    if ( attrs.styleTrustNumColor ) trustNumRules.push( `color: ${ attrs.styleTrustNumColor }` );
    rule( ' .htm25-contact__trust-num', trustNumRules );

    const trustSubRules = [ ...buildTypoCss( attrs.styleTrustSubTypography ) ];
    if ( attrs.styleTrustSubColor ) trustSubRules.push( `color: ${ attrs.styleTrustSubColor }` );
    rule( ' .htm25-contact__trust-sub', trustSubRules );

    if ( attrs.styleTrustStarsColor ) css.push( `${ sc } .htm25-contact__trust-stars { color: ${ attrs.styleTrustStarsColor }; }` );

    const trustFootRules = [ ...buildTypoCss( attrs.styleTrustFooterTypography ) ];
    if ( attrs.styleTrustFooterColor ) trustFootRules.push( `color: ${ attrs.styleTrustFooterColor }` );
    rule( ' .htm25-contact__trust-foot', trustFootRules );

    // ── Map ──
    const mapRules = [
        ...buildRadiusCss( attrs.styleMapBorderRadius ),
    ];
    const mapShadow = buildShadowCss( attrs.styleMapShadow );
    if ( mapShadow ) mapRules.push( mapShadow );
    rule( ' .htm25-contact__tile--map', mapRules );
    if ( attrs.mapHeight ) css.push( `${ sc } .htm25-contact__map { min-height: ${ attrs.mapHeight }; }` );

    return css.join( '\n' );
}

// ── Block edit component ──────────────────────────────────────

export default function Edit( { attributes, setAttributes, clientId } ) {
    const { blockUniqId } = attributes;

    useEffect( () => {
        if ( ! blockUniqId ) {
            setAttributes( { blockUniqId: 'h' + clientId.replace( /-/g, '' ).substring( 0, 7 ) } );
        }
    }, [] );

    // Load Google Fonts for all typography attrs on mount so editor preview is correct after reload
    useEffect( () => {
        const typoKeys = [
            'styleHeadlineTypography', 'styleDescTypography',
            'styleSectionLabelTypography', 'styleTileLabelTypography',
            'styleLabelTypography', 'styleInputTypography', 'styleSubmitTypography',
            'styleFormHeadingTypography', 'styleFormSubheadingTypography',
            'styleInfoLabelTypography', 'styleInfoValueTypography',
            'styleHoursRowTypography', 'styleHoursBadgeTypography',
            'styleTrustNumTypography', 'styleTrustSubTypography', 'styleTrustFooterTypography',
        ];
        typoKeys.forEach( key => {
            const family = attributes[ key ]?.family;
            if ( family && isWebFont( family ) ) {
                loadGoogleFont( family );
            }
        } );
    }, [] );

    const scope = blockUniqId ? `.htmega-block-${ blockUniqId }` : '';
    const css   = scope ? buildContactCss( attributes, scope ) : '';

    const blockProps = useBlockProps( {
        className: `htmega-block-${ blockUniqId } htmega-contact-2025-editor`,
    } );

    return (
        <>
            <Inspector attributes={ attributes } setAttributes={ setAttributes } />
            { css && <style>{ css }</style> }
            <div { ...blockProps }>
                <ServerSideRender
                    block={ metadata.name }
                    attributes={ attributes }
                    httpMethod="POST"
                />
            </div>
        </>
    );
}
