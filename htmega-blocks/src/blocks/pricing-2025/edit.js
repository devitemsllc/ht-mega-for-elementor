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
 * Generate scoped CSS for the pricing block from block attributes.
 * Called client-side so styles update instantly without SSR roundtrip.
 * Mirrors the PHP logic in index.php (which handles frontend rendering).
 */
function buildPricingCss( attrs, scope ) {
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
    if ( secRules.length ) css.push( `${ sc } .htm25-pricing { ${ secRules.join( '; ' ) }; }` );
    if ( attrs.styleContainerMaxWidth ) {
        css.push( `${ sc } .htm25-pricing__inner { max-width: ${ attrs.styleContainerMaxWidth }; }` );
    }

    // ── Headline ──
    const hlRules = [
        ...buildTypoCss( attrs.styleHeadlineTypography ),
        ...buildDimCss( attrs.styleHeadlineMargin, 'margin' ),
    ];
    if ( attrs.styleHeadlineColor ) hlRules.push( `color: ${ attrs.styleHeadlineColor }` );
    rule( ' .htm25-pricing__headline', hlRules );

    if ( attrs.styleHeadlineHighlightColor ) {
        css.push( `${ sc } .htm25-pricing__headline-accent { background-color: ${ attrs.styleHeadlineHighlightColor }; background-image: none; }` );
    }
    if ( attrs.styleHeadlineHighlightGradient ) {
        css.push( `${ sc } .htm25-pricing__headline-accent { background: ${ attrs.styleHeadlineHighlightGradient }; -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; background-color: transparent; }` );
    }

    // ── Description ──
    const descRules = [ ...buildTypoCss( attrs.styleDescTypography ) ];
    if ( attrs.styleDescColor ) descRules.push( `color: ${ attrs.styleDescColor }` );
    rule( ' .htm25-pricing__description', descRules );

    // ── Section Label ──
    const pricingLabelRules = [ ...buildTypoCss( attrs.styleLabelTypography ) ];
    if ( attrs.styleLabelColor   ) pricingLabelRules.push( `color: ${ attrs.styleLabelColor }` );
    if ( attrs.styleLabelBgColor ) pricingLabelRules.push( `background-color: ${ attrs.styleLabelBgColor }` );
    pricingLabelRules.push( ...buildRadiusCss( attrs.styleLabelRadius ) );
    pricingLabelRules.push( ...buildDimCss( attrs.styleLabelPadding, 'padding' ) );
    rule( ' .htm25-pricing__section-label', pricingLabelRules );

    // ── Billing Toggle ──
    if ( attrs.styleToggleBgColor ) {
        css.push( `${ sc } .htm25-pricing__toggle-track { background: ${ attrs.styleToggleBgColor }; }` );
    }
    if ( attrs.styleToggleActiveBgColor ) {
        css.push( `${ sc } .htm25-pricing__toggle-cb:checked + .htm25-pricing__toggle-track { background: ${ attrs.styleToggleActiveBgColor }; border-color: ${ attrs.styleToggleActiveBgColor }; }` );
    }
    if ( attrs.styleToggleTextColor ) {
        css.push( `${ sc } .htm25-pricing__toggle-label { color: ${ attrs.styleToggleTextColor }; }` );
    }

    // ── Plan Cards ──
    const cardRules = [
        ...buildBorderCss( attrs.cardBorderType, attrs.cardBorderWidth, attrs.cardBorderColor ),
        ...buildRadiusCss( attrs.styleCardBorderRadius ),
    ];
    if ( attrs.styleCardBgColor ) cardRules.push( `background-color: ${ attrs.styleCardBgColor }` );
    const cardShadow = buildShadowCss( attrs.styleCardShadow );
    if ( cardShadow ) cardRules.push( cardShadow );
    rule( ' .htm25-pricing__card', cardRules );

    if ( attrs.styleFeaturedCardAccentColor ) {
        css.push( `${ sc } .htm25-pricing__card--featured { border-color: ${ attrs.styleFeaturedCardAccentColor }; box-shadow: 0 0 0 2px ${ attrs.styleFeaturedCardAccentColor }, var(--htm25-shadow-card-hover); }` );
    }
    if ( attrs.styleFeaturedCardHeaderBgColor ) {
        css.push( `${ sc } .htm25-pricing__card--featured .htm25-pricing__card-head { background-color: ${ attrs.styleFeaturedCardHeaderBgColor }; }` );
    }

    // ── Popular Badge ──
    const badgeRules = [ ...buildTypoCss( attrs.styleBadgeTypography ), ...buildRadiusCss( attrs.styleBadgeBorderRadius ) ];
    if ( attrs.styleBadgeTextColor  ) badgeRules.push( `color: ${ attrs.styleBadgeTextColor }` );
    if ( attrs.styleBadgeBgColor    ) { badgeRules.push( `background-color: ${ attrs.styleBadgeBgColor }` ); badgeRules.push( 'background-image: none' ); }
    if ( attrs.styleBadgeBgGradient ) { badgeRules.push( `background: ${ attrs.styleBadgeBgGradient }` ); badgeRules.push( 'background-color: transparent' ); }
    rule( ' .htm25-pricing__card-badge', badgeRules );

    // ── Plan Name ──
    const planNameRules = [ ...buildTypoCss( attrs.stylePlanNameTypography ) ];
    if ( attrs.stylePlanNameColor ) planNameRules.push( `color: ${ attrs.stylePlanNameColor }` );
    rule( ' .htm25-pricing__card-name', planNameRules );

    // ── Price ──
    const priceRules = [ ...buildTypoCss( attrs.stylePriceTypography ) ];
    if ( attrs.stylePriceColor ) {
        priceRules.push( `color: ${ attrs.stylePriceColor }` );
    }
    if ( priceRules.length ) {
        css.push( `${ sc } .htm25-pricing__card-amount--monthly, ${ sc } .htm25-pricing__card-amount--annual { ${ priceRules.join( '; ' ) }; }` );
    }
    if ( attrs.stylePriceGradient ) {
        css.push( `${ sc } .htm25-pricing__card-amount--monthly, ${ sc } .htm25-pricing__card-amount--annual { background: ${ attrs.stylePriceGradient }; -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; }` );
    }

    // ── Features List ──
    const featureRules = [ ...buildTypoCss( attrs.styleFeatureItemTypography ) ];
    if ( attrs.styleFeatureItemColor ) featureRules.push( `color: ${ attrs.styleFeatureItemColor }` );
    rule( ' .htm25-pricing__card-feature', featureRules );

    if ( attrs.styleFeatureCheckColor ) {
        const fc = attrs.styleFeatureCheckColor;
        css.push( `${ sc } .htm25-pricing__card-feature-check { color: ${ fc }; }` );
        css.push( `${ sc } .htm25-pricing__card-feature-check svg { color: ${ fc }; }` );
        css.push( `${ sc } .htm25-pricing__card-feature-check svg path { fill: ${ fc }; }` );
    }
    if ( attrs.styleFeatureCheckBgColor ) {
        css.push( `${ sc } .htm25-pricing__card-feature-check { background-color: ${ attrs.styleFeatureCheckBgColor }; }` );
    }

    // ── CTA Button – normal ──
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
    rule( ' .htm25-pricing__card-cta', ctaRules );

    // ── CTA Button – hover ──
    const ctaHoverRules = [];
    if ( attrs.styleCtaHoverBgGradient ) ctaHoverRules.push( `background: ${ attrs.styleCtaHoverBgGradient }` );
    else if ( attrs.styleCtaHoverBgColor ) ctaHoverRules.push( `background: ${ attrs.styleCtaHoverBgColor }` );
    if ( attrs.styleCtaHoverTextColor ) ctaHoverRules.push( `color: ${ attrs.styleCtaHoverTextColor }` );
    ctaHoverRules.push( ...buildBorderCss( attrs.ctaHoverBorderType, attrs.ctaHoverBorderWidth, attrs.ctaHoverBorderColor ) );
    rule( ' .htm25-pricing__card-cta:hover', ctaHoverRules );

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
            'styleLabelTypography',
            'stylePlanNameTypography', 'stylePriceTypography',
            'styleFeatureItemTypography', 'styleCtaTypography',
        ];
        typoKeys.forEach( key => {
            const family = attributes[ key ]?.family;
            if ( family && isWebFont( family ) ) {
                loadGoogleFont( family );
            }
        } );
    }, [] );

    const scope = blockUniqId ? `.htmega-block-${ blockUniqId }` : '';
    const css   = scope ? buildPricingCss( attributes, scope ) : '';

    const blockProps = useBlockProps( {
        className: `htmega-block-${ blockUniqId } htmega-pricing-2025-editor`,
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
