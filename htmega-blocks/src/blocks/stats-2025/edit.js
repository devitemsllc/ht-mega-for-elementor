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
 * Generate scoped CSS for the stats block from block attributes.
 * Called client-side so styles update instantly without SSR roundtrip.
 * Mirrors the PHP logic in index.php (which handles frontend rendering).
 */
function buildStatsCss( attrs, scope ) {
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
    if ( secRules.length ) css.push( `${ sc } .htm25-stats { ${ secRules.join( '; ' ) }; }` );
    if ( attrs.styleContainerMaxWidth ) {
        css.push( `${ sc } .htm25-stats__inner { max-width: ${ attrs.styleContainerMaxWidth }; }` );
    }

    // ── Headline ──
    const hlRules = [
        ...buildTypoCss( attrs.styleHeadlineTypography ),
        ...buildDimCss( attrs.styleHeadlineMargin, 'margin' ),
    ];
    if ( attrs.styleHeadlineColor ) hlRules.push( `color: ${ attrs.styleHeadlineColor }` );
    rule( ' .htm25-stats__headline', hlRules );

    if ( attrs.styleHeadlineHighlightColor ) {
        css.push( `${ sc } .htm25-stats__headline-accent { background-color: ${ attrs.styleHeadlineHighlightColor }; background-image: none; }` );
    }
    if ( attrs.styleHeadlineHighlightGradient ) {
        css.push( `${ sc } .htm25-stats__headline-accent { background: ${ attrs.styleHeadlineHighlightGradient }; -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; background-color: transparent; }` );
    }

    // ── Description ──
    const descRules = [ ...buildTypoCss( attrs.styleDescTypography ) ];
    if ( attrs.styleDescColor ) descRules.push( `color: ${ attrs.styleDescColor }` );
    rule( ' .htm25-stats__description', descRules );

    const statsLabelRules = [ ...buildTypoCss( attrs.styleSectionLabelTypography ) ];
    if ( attrs.styleSectionLabelColor   ) statsLabelRules.push( `color: ${ attrs.styleSectionLabelColor }` );
    if ( attrs.styleSectionLabelBgColor ) statsLabelRules.push( `background-color: ${ attrs.styleSectionLabelBgColor }` );
    statsLabelRules.push( ...buildRadiusCss( attrs.styleSectionLabelRadius ) );
    statsLabelRules.push( ...buildDimCss( attrs.styleSectionLabelPadding, 'padding' ) );
    rule( ' .htm25-stats__section-label', statsLabelRules );

    // ── Stat Items ──
    const itemRules = [ ...buildBorderCss( attrs.itemBorderType, attrs.itemBorderWidth, attrs.itemBorderColor ) ];
    if ( attrs.styleItemBgColor ) itemRules.push( `background-color: ${ attrs.styleItemBgColor }` );
    itemRules.push( ...buildRadiusCss( attrs.styleItemBorderRadius ) );
    const itemShadow = buildShadowCss( attrs.styleItemShadow );
    if ( itemShadow ) itemRules.push( itemShadow );
    rule( ' .htm25-stats__item', itemRules );

    // ── Number ──
    const numRules = [ ...buildTypoCss( attrs.styleNumberTypography ) ];
    if ( attrs.styleNumberGradient ) {
        numRules.push( `background: ${ attrs.styleNumberGradient }` );
        numRules.push( '-webkit-background-clip: text' );
        numRules.push( '-webkit-text-fill-color: transparent' );
        numRules.push( 'background-clip: text' );
        numRules.push( 'background-color: transparent' );
    } else if ( attrs.styleNumberColor ) {
        numRules.push( `background-color: ${ attrs.styleNumberColor }` );
        // The CSS already uses -webkit-background-clip: text on .htm25-stats__item-number,
        // so setting background-color achieves the text-fill effect matching the CSS pattern.
    }
    rule( ' .htm25-stats__item-number', numRules );

    // ── Prefix / Suffix ──
    const prefixRules = [ ...buildTypoCss( attrs.stylePrefixSuffixTypography ) ];
    if ( attrs.stylePrefixSuffixColor ) prefixRules.push( `color: ${ attrs.stylePrefixSuffixColor }` );
    if ( prefixRules.length ) {
        css.push( `${ sc } .htm25-stats__item-prefix, ${ sc } .htm25-stats__item-suffix { ${ prefixRules.join( '; ' ) }; }` );
    }

    // ── Label ──
    const labelRules = [ ...buildTypoCss( attrs.styleLabelTypography ) ];
    if ( attrs.styleLabelColor ) labelRules.push( `color: ${ attrs.styleLabelColor }` );
    rule( ' .htm25-stats__item-label', labelRules );

    // ── Sub-label / Description ──
    const sublabelRules = [ ...buildTypoCss( attrs.styleSublabelTypography ) ];
    if ( attrs.styleSublabelColor ) sublabelRules.push( `color: ${ attrs.styleSublabelColor }` );
    rule( ' .htm25-stats__item-description', sublabelRules );

    // ── Icon ──
    if ( attrs.styleIconColor ) {
        const ic = attrs.styleIconColor;
        css.push( `${ sc } .htm25-stats__item-icon i { color: ${ ic }; }` );
        css.push( `${ sc } .htm25-stats__item-icon svg { color: ${ ic }; }` );
        css.push( `${ sc } .htm25-stats__item-icon svg path { fill: ${ ic }; }` );
    }
    if ( attrs.styleIconSize ) {
        const sz = attrs.styleIconSize;
        css.push( `${ sc } .htm25-stats__item-icon i { font-size: ${ sz }px; }` );
        css.push( `${ sc } .htm25-stats__item-icon svg { width: ${ sz }px; height: ${ sz }px; }` );
    }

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
            'styleNumberTypography', 'stylePrefixSuffixTypography',
            'styleLabelTypography', 'styleSublabelTypography',
            'styleSectionLabelTypography',
        ];
        typoKeys.forEach( key => {
            const family = attributes[ key ]?.family;
            if ( family && isWebFont( family ) ) {
                loadGoogleFont( family );
            }
        } );
    }, [] );

    const scope = blockUniqId ? `.htmega-block-${ blockUniqId }` : '';
    const css   = scope ? buildStatsCss( attributes, scope ) : '';

    const blockProps = useBlockProps( {
        className: `htmega-block-${ blockUniqId } htmega-stats-2025-editor`,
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
