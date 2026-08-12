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
 * Generate scoped CSS for the blog block from block attributes.
 * Called client-side so styles update instantly without SSR roundtrip.
 * Mirrors the PHP logic in index.php (which handles frontend rendering).
 */
function buildBlogCss( attrs, scope ) {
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
    if ( secRules.length ) css.push( `${ sc } .htm25-blog { ${ secRules.join( '; ' ) }; }` );
    if ( attrs.styleContainerMaxWidth ) {
        css.push( `${ sc } .htm25-blog__inner { max-width: ${ attrs.styleContainerMaxWidth }; }` );
    }

    // ── Headline ──
    const hlRules = [
        ...buildTypoCss( attrs.styleHeadlineTypography ),
        ...buildDimCss( attrs.styleHeadlineMargin, 'margin' ),
    ];
    if ( attrs.styleHeadlineColor ) hlRules.push( `color: ${ attrs.styleHeadlineColor }` );
    rule( ' .htm25-blog__headline', hlRules );

    if ( attrs.styleHeadlineHighlightColor ) {
        css.push( `${ sc } .htm25-blog__headline-accent { background-color: ${ attrs.styleHeadlineHighlightColor }; background-image: none; }` );
    }
    if ( attrs.styleHeadlineHighlightGradient ) {
        css.push( `${ sc } .htm25-blog__headline-accent { background: ${ attrs.styleHeadlineHighlightGradient }; -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; background-color: transparent; }` );
    }

    // ── Description ──
    const descRules = [ ...buildTypoCss( attrs.styleDescTypography ) ];
    if ( attrs.styleDescColor ) descRules.push( `color: ${ attrs.styleDescColor }` );
    rule( ' .htm25-blog__description', descRules );

    // ── Section Label ──
    const blogLabelRules = [ ...buildTypoCss( attrs.styleLabelTypography ) ];
    if ( attrs.styleLabelColor   ) blogLabelRules.push( `color: ${ attrs.styleLabelColor }` );
    if ( attrs.styleLabelBgColor ) blogLabelRules.push( `background-color: ${ attrs.styleLabelBgColor }` );
    blogLabelRules.push( ...buildRadiusCss( attrs.styleLabelRadius ) );
    blogLabelRules.push( ...buildDimCss( attrs.styleLabelPadding, 'padding' ) );
    rule( ' .htm25-blog__section-label', blogLabelRules );

    // ── Post Cards ──
    const cardRules = [
        ...buildBorderCss( attrs.cardBorderType, attrs.cardBorderWidth, attrs.cardBorderColor ),
        ...buildRadiusCss( attrs.styleCardBorderRadius ),
    ];
    if ( attrs.styleCardBgColor ) cardRules.push( `background-color: ${ attrs.styleCardBgColor }` );
    const cardShadow = buildShadowCss( attrs.styleCardShadow );
    if ( cardShadow ) cardRules.push( cardShadow );
    rule( ' .htm25-blog__card', cardRules );

    // ── Category Badge ──
    const catRules = [
        ...buildTypoCss( attrs.styleCategoryTypography ),
        ...buildRadiusCss( attrs.styleCategoryRadius ),
    ];
    if ( attrs.styleCategoryColor   ) catRules.push( `color: ${ attrs.styleCategoryColor }` );
    if ( attrs.styleCategoryBgColor ) catRules.push( `background-color: ${ attrs.styleCategoryBgColor }` );
    rule( ' .htm25-blog__card-category', catRules );

    // ── Post Title ──
    const titleRules = [ ...buildTypoCss( attrs.stylePostTitleTypography ) ];
    if ( attrs.stylePostTitleColor ) titleRules.push( `color: ${ attrs.stylePostTitleColor }` );
    rule( ' .htm25-blog__card-title', titleRules );

    if ( attrs.stylePostTitleColor ) {
        css.push( `${ sc } .htm25-blog__card-title a { color: ${ attrs.stylePostTitleColor }; }` );
    }
    if ( attrs.stylePostTitleHoverColor ) {
        css.push( `${ sc } .htm25-blog__card-title a:hover { color: ${ attrs.stylePostTitleHoverColor }; }` );
    }

    // ── Excerpt ──
    const excerptRules = [ ...buildTypoCss( attrs.styleExcerptTypography ) ];
    if ( attrs.styleExcerptColor ) excerptRules.push( `color: ${ attrs.styleExcerptColor }` );
    rule( ' .htm25-blog__card-excerpt', excerptRules );

    // ── Meta (author, date, read time) ──
    const metaRules = [ ...buildTypoCss( attrs.styleMetaTypography ) ];
    if ( attrs.styleMetaColor ) metaRules.push( `color: ${ attrs.styleMetaColor }` );
    if ( metaRules.length ) {
        css.push( `${ sc } .htm25-blog__card-author, ${ sc } .htm25-blog__card-date, ${ sc } .htm25-blog__card-read-time { ${ metaRules.join( '; ' ) }; }` );
    }

    // ── Read More ──
    const readMoreRules = [ ...buildTypoCss( attrs.styleReadMoreTypography ) ];
    if ( attrs.styleReadMoreColor ) readMoreRules.push( `color: ${ attrs.styleReadMoreColor }` );
    rule( ' .htm25-blog__card-read-more', readMoreRules );

    if ( attrs.styleReadMoreHoverColor ) {
        css.push( `${ sc } .htm25-blog__card-read-more:hover { color: ${ attrs.styleReadMoreHoverColor }; }` );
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
            'styleCategoryTypography', 'stylePostTitleTypography',
            'styleExcerptTypography', 'styleMetaTypography',
            'styleReadMoreTypography', 'styleLabelTypography',
        ];
        typoKeys.forEach( key => {
            const family = attributes[ key ]?.family;
            if ( family && isWebFont( family ) ) {
                loadGoogleFont( family );
            }
        } );
    }, [] );

    const scope = blockUniqId ? `.htmega-block-${ blockUniqId }` : '';
    const css   = scope ? buildBlogCss( attributes, scope ) : '';

    const blockProps = useBlockProps( {
        className: `htmega-block-${ blockUniqId } htmega-blog-2025-editor`,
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
