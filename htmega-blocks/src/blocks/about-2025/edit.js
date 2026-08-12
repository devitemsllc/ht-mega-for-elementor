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

function buildAboutCss( attrs, scope ) {
    if ( ! scope ) return '';
    const css = [];
    const sc = scope;

    const rule = ( sel, rules ) => {
        if ( rules.length ) css.push( `${ sc }${ sel } { ${ rules.join( '; ' ) }; }` );
    };

    // ── Section ──
    const secRules = [];
    if ( attrs.styleAccentColor    ) secRules.push( `--htm25-accent-primary: ${ attrs.styleAccentColor }` );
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
    if ( secRules.length ) css.push( `${ sc } .htm25-about { ${ secRules.join( '; ' ) }; }` );
    if ( attrs.styleContainerMaxWidth ) {
        css.push( `${ sc } .htm25-about__inner { max-width: ${ attrs.styleContainerMaxWidth }; }` );
    }

    // ── Headline ──
    const hlRules = [
        ...buildTypoCss( attrs.styleHeadlineTypography ),
        ...buildDimCss( attrs.styleHeadlineMargin, 'margin' ),
    ];
    if ( attrs.styleHeadlineColor ) hlRules.push( `color: ${ attrs.styleHeadlineColor }` );
    rule( ' .htm25-about__headline', hlRules );

    if ( attrs.styleHeadlineHighlightColor ) {
        css.push( `${ sc } .htm25-about .htm25-about__headline-accent { background-color: ${ attrs.styleHeadlineHighlightColor }; background-image: none; }` );
    }
    if ( attrs.styleHeadlineHighlightGradient ) {
        css.push( `${ sc } .htm25-about .htm25-about__headline-accent { background: ${ attrs.styleHeadlineHighlightGradient }; -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; background-color: transparent; }` );
    }

    // ── Description ──
    const descRules = [ ...buildTypoCss( attrs.styleDescTypography ) ];
    if ( attrs.styleDescColor ) descRules.push( `color: ${ attrs.styleDescColor }` );
    rule( ' .htm25-about__description', descRules );

    // ── Section Label ──
    const aboutLabelRules = [ ...buildTypoCss( attrs.styleLabelTypography ) ];
    if ( attrs.styleLabelColor   ) aboutLabelRules.push( `color: ${ attrs.styleLabelColor }` );
    if ( attrs.styleLabelBgColor ) aboutLabelRules.push( `background-color: ${ attrs.styleLabelBgColor }` );
    aboutLabelRules.push( ...buildRadiusCss( attrs.styleLabelRadius ) );
    aboutLabelRules.push( ...buildDimCss( attrs.styleLabelPadding, 'padding' ) );
    rule( ' .htm25-about__section-label', aboutLabelRules );

    // ── Feature cards ──
    const cardRules = [
        ...buildBorderCss( attrs.cardBorderType, attrs.cardBorderWidth, attrs.cardBorderColor ),
        ...buildRadiusCss( attrs.styleCardBorderRadius ),
    ];
    if ( attrs.styleCardBgColor ) cardRules.push( `background-color: ${ attrs.styleCardBgColor }` );
    const cardShadow = buildShadowCss( attrs.styleCardShadow );
    if ( cardShadow ) cardRules.push( cardShadow );
    rule( ' .htm25-about__feature', cardRules );

    // ── Feature icon ──
    if ( attrs.styleIconColor ) {
        const ic = attrs.styleIconColor;
        css.push( `${ sc } .htm25-about .htm25-about__feature-icon i { color: ${ ic }; }` );
        css.push( `${ sc } .htm25-about .htm25-about__feature-icon svg { color: ${ ic }; }` );
        css.push( `${ sc } .htm25-about .htm25-about__feature-icon svg path { fill: ${ ic }; }` );
    }
    if ( attrs.styleIconSize ) {
        const sz = attrs.styleIconSize;
        css.push( `${ sc } .htm25-about .htm25-about__feature-icon i { font-size: ${ sz }px; }` );
        css.push( `${ sc } .htm25-about .htm25-about__feature-icon svg { width: ${ sz }px; height: ${ sz }px; }` );
    }

    // ── Feature title ──
    const ftRules = [ ...buildTypoCss( attrs.styleFeatureTitleTypography ) ];
    if ( attrs.styleFeatureTitleColor ) ftRules.push( `color: ${ attrs.styleFeatureTitleColor }` );
    rule( ' .htm25-about__feature-title', ftRules );

    // ── Feature description ──
    const fdRules = [ ...buildTypoCss( attrs.styleFeatureDescTypography ) ];
    if ( attrs.styleFeatureDescColor ) fdRules.push( `color: ${ attrs.styleFeatureDescColor }` );
    rule( ' .htm25-about__feature-description', fdRules );

    // ── CTA button — normal ──
    const ctaRules = [ ...buildTypoCss( attrs.styleCtaTypography ) ];
    if ( attrs.styleCtaBgColor ) ctaRules.push( `background-color: ${ attrs.styleCtaBgColor }; background-image: none` );
    if ( attrs.styleCtaBgGradient ) {
        ctaRules.push( `background: ${ attrs.styleCtaBgGradient }` );
        ctaRules.push( 'background-color: transparent' );
    }
    if ( attrs.styleCtaTextColor ) ctaRules.push( `color: ${ attrs.styleCtaTextColor }` );
    ctaRules.push(
        ...buildBorderCss( attrs.ctaBorderType, attrs.ctaBorderWidth, attrs.ctaBorderColor ),
        ...buildRadiusCss( attrs.styleCtaBorderRadius )
    );
    const ctaShadow = buildShadowCss( attrs.styleCtaShadow );
    if ( ctaShadow ) ctaRules.push( ctaShadow );
    rule( ' .htm25-about__cta', ctaRules );

    // ── CTA button — hover ──
    const ctaHoverRules = [];
    if ( attrs.styleCtaHoverBgGradient ) ctaHoverRules.push( `background: ${ attrs.styleCtaHoverBgGradient }` );
    else if ( attrs.styleCtaHoverBgColor ) ctaHoverRules.push( `background: ${ attrs.styleCtaHoverBgColor }` );
    if ( attrs.styleCtaHoverTextColor ) ctaHoverRules.push( `color: ${ attrs.styleCtaHoverTextColor }` );
    ctaHoverRules.push( ...buildBorderCss( attrs.ctaHoverBorderType, attrs.ctaHoverBorderWidth, attrs.ctaHoverBorderColor ) );
    rule( ' .htm25-about__cta:hover', ctaHoverRules );

    // ── Image ──
    const imgRules = [
        ...buildBorderCss( attrs.imageBorderType, attrs.imageBorderWidth, attrs.imageBorderColor ),
        ...buildRadiusCss( attrs.styleImageBorderRadius ),
    ];
    const imgShadow = buildShadowCss( attrs.styleImageShadow );
    if ( imgShadow ) imgRules.push( imgShadow );
    rule( ' .htm25-about__img', imgRules );

    // ── Floating badge ──
    const fbBgRules = [ ...buildRadiusCss( attrs.styleFloatBadgeRadius ) ];
    if ( attrs.styleFloatBadgeBgColor ) fbBgRules.push( `background-color: ${ attrs.styleFloatBadgeBgColor }` );
    rule( ' .htm25-about__float-badge', fbBgRules );

    const fbNumRules = [ ...buildTypoCss( attrs.styleFloatBadgeNumberTypography ) ];
    if ( attrs.styleFloatBadgeNumberColor ) fbNumRules.push( `color: ${ attrs.styleFloatBadgeNumberColor }` );
    rule( ' .htm25-about__float-number', fbNumRules );

    const fbLblRules = [ ...buildTypoCss( attrs.styleFloatBadgeLabelTypography ) ];
    if ( attrs.styleFloatBadgeLabelColor ) fbLblRules.push( `color: ${ attrs.styleFloatBadgeLabelColor }` );
    rule( ' .htm25-about__float-label', fbLblRules );

    return css.join( '\n' );
}

// ── Block edit component ──────────────────────────────────────

export default function Edit( { attributes, setAttributes, clientId } ) {
    const { blockUniqId } = attributes;

    useEffect( () => {
        if ( ! blockUniqId ) {
            setAttributes( { blockUniqId: 'a' + clientId.replace( /-/g, '' ).substring( 0, 7 ) } );
        }
    }, [] );

    useEffect( () => {
        const typoKeys = [
            'styleHeadlineTypography', 'styleDescTypography',
            'styleFeatureTitleTypography', 'styleFeatureDescTypography',
            'styleCtaTypography',
            'styleFloatBadgeNumberTypography', 'styleFloatBadgeLabelTypography',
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
    const css   = scope ? buildAboutCss( attributes, scope ) : '';

    const blockProps = useBlockProps( {
        className: `htmega-block-${ blockUniqId } htmega-about-2025-editor`,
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
