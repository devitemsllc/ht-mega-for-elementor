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
 * Generate scoped CSS for the testimonials block from block attributes.
 * Called client-side so styles update instantly without SSR roundtrip.
 * Mirrors the PHP logic in index.php (which handles frontend rendering).
 */
function buildTestimonialsCss( attrs, scope ) {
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
    if ( secRules.length ) css.push( `${ sc } .htm25-testimonials { ${ secRules.join( '; ' ) }; }` );

    if ( attrs.styleContainerMaxWidth ) {
        css.push( `${ sc } .htm25-testimonials__inner { max-width: ${ attrs.styleContainerMaxWidth }; }` );
    }

    // ── Headline ──
    const hlRules = [
        ...buildTypoCss( attrs.styleHeadlineTypography ),
        ...buildDimCss( attrs.styleHeadlineMargin, 'margin' ),
    ];
    if ( attrs.styleHeadlineColor ) hlRules.push( `color: ${ attrs.styleHeadlineColor }` );
    rule( ' .htm25-testimonials__headline', hlRules );

    if ( attrs.styleHeadlineHighlightColor ) {
        css.push( `${ sc } .htm25-testimonials .htm25-testimonials__headline-accent { background-color: ${ attrs.styleHeadlineHighlightColor }; background-image: none; }` );
    }
    if ( attrs.styleHeadlineHighlightGradient ) {
        css.push( `${ sc } .htm25-testimonials .htm25-testimonials__headline-accent { background: ${ attrs.styleHeadlineHighlightGradient }; -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; background-color: transparent; }` );
    }

    // ── Description ──
    const descRules = [ ...buildTypoCss( attrs.styleDescTypography ) ];
    if ( attrs.styleDescColor ) descRules.push( `color: ${ attrs.styleDescColor }` );
    rule( ' .htm25-testimonials__description', descRules );

    // ── Section Label ──
    const testimonialsLabelRules = [ ...buildTypoCss( attrs.styleLabelTypography ) ];
    if ( attrs.styleLabelColor   ) testimonialsLabelRules.push( `color: ${ attrs.styleLabelColor }` );
    if ( attrs.styleLabelBgColor ) testimonialsLabelRules.push( `background-color: ${ attrs.styleLabelBgColor }` );
    testimonialsLabelRules.push( ...buildRadiusCss( attrs.styleLabelRadius ) );
    testimonialsLabelRules.push( ...buildDimCss( attrs.styleLabelPadding, 'padding' ) );
    rule( ' .htm25-testimonials__section-label', testimonialsLabelRules );

    // ── Card ──
    const cardRules = [
        ...buildBorderCss( attrs.cardBorderType, attrs.cardBorderWidth, attrs.cardBorderColor ),
        ...buildRadiusCss( attrs.styleCardBorderRadius ),
    ];
    if ( attrs.styleCardBgColor ) cardRules.push( `background-color: ${ attrs.styleCardBgColor }` );
    const cardShadow = buildShadowCss( attrs.styleCardShadow );
    if ( cardShadow ) cardRules.push( cardShadow );
    rule( ' .htm25-testimonials__card', cardRules );

    // ── Featured Card ──
    const featuredRules = [
        ...buildBorderCss( attrs.featuredCardBorderType, attrs.featuredCardBorderWidth, attrs.featuredCardBorderColor ),
    ];
    if ( attrs.featuredCardBgColor ) featuredRules.push( `background-color: ${ attrs.featuredCardBgColor }` );
    const featuredShadow = buildShadowCss( attrs.featuredCardShadow );
    if ( featuredShadow ) featuredRules.push( featuredShadow );
    rule( ' .htm25-testimonials__card--featured', featuredRules );

    // ── Quote text ──
    const quoteRules = [ ...buildTypoCss( attrs.styleQuoteTypography ) ];
    if ( attrs.styleQuoteColor ) quoteRules.push( `color: ${ attrs.styleQuoteColor }` );
    rule( ' .htm25-testimonials__card-text', quoteRules );

    // ── Author name ──
    const nameRules = [ ...buildTypoCss( attrs.styleAuthorNameTypography ) ];
    if ( attrs.styleAuthorNameColor ) nameRules.push( `color: ${ attrs.styleAuthorNameColor }` );
    rule( ' .htm25-testimonials__card-name', nameRules );

    // ── Author role / company ──
    const roleRules = [ ...buildTypoCss( attrs.styleAuthorRoleTypography ) ];
    if ( attrs.styleAuthorRoleColor    ) roleRules.push( `color: ${ attrs.styleAuthorRoleColor }` );
    rule( ' .htm25-testimonials__card-role', roleRules );
    if ( attrs.styleAuthorCompanyColor ) css.push( `${ sc } .htm25-testimonials__card-company { color: ${ attrs.styleAuthorCompanyColor }; }` );

    // ── Avatar ──
    if ( attrs.styleAvatarSize ) {
        const sz = attrs.styleAvatarSize;
        css.push( `${ sc } .htm25-testimonials__card-avatar { width: ${ sz }px; height: ${ sz }px; min-width: ${ sz }px; }` );
        css.push( `${ sc } .htm25-testimonials__card-avatar img { width: ${ sz }px; height: ${ sz }px; }` );
        css.push( `${ sc } .htm25-testimonials__card-avatar-placeholder { width: ${ sz }px; height: ${ sz }px; font-size: ${ Math.round( sz * 0.4 ) }px; }` );
    }
    if ( attrs.styleAvatarBorderRadius ) {
        rule( ' .htm25-testimonials__card-avatar', buildRadiusCss( attrs.styleAvatarBorderRadius ) );
        rule( ' .htm25-testimonials__card-avatar img', buildRadiusCss( attrs.styleAvatarBorderRadius ) );
        rule( ' .htm25-testimonials__card-avatar-placeholder', buildRadiusCss( attrs.styleAvatarBorderRadius ) );
    }

    // ── Stars ──
    if ( attrs.styleStarsColor ) {
        css.push( `${ sc } .htm25-testimonials__star--filled { color: ${ attrs.styleStarsColor }; }` );
        css.push( `${ sc } .htm25-testimonials__star--filled svg path { fill: ${ attrs.styleStarsColor }; }` );
    }
    if ( attrs.styleEmptyStarsColor ) {
        css.push( `${ sc } .htm25-testimonials__star--empty { color: ${ attrs.styleEmptyStarsColor }; opacity: 1; }` );
        css.push( `${ sc } .htm25-testimonials__star--empty svg path { fill: ${ attrs.styleEmptyStarsColor }; }` );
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
            'styleQuoteTypography', 'styleAuthorNameTypography', 'styleAuthorRoleTypography',
            'styleLabelTypography',
        ];
        typoKeys.forEach( key => {
            const family = attributes[ key ]?.family;
            if ( family && isWebFont( family ) ) {
                loadGoogleFont( family );
            }
        } );
    }, [] );

    const scope = blockUniqId ? `.htmega-block-${ blockUniqId }` : '';
    const css   = scope ? buildTestimonialsCss( attributes, scope ) : '';

    const blockProps = useBlockProps( {
        className: `htmega-block-${ blockUniqId } htmega-testimonials-2025-editor`,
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
