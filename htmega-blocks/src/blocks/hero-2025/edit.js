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
 * Generate scoped CSS for the hero block from block attributes.
 * Called client-side so styles update instantly without SSR roundtrip.
 * Mirrors the PHP logic in index.php (which handles frontend rendering).
 */
function buildHeroCss( attrs, scope ) {
    if ( ! scope ) return '';
    const css = [];
    const sc = scope; // e.g. '.htmega-block-ae73b612'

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
    if ( secRules.length ) css.push( `${ sc } .htm25-hero { ${ secRules.join( '; ' ) }; }` );
    if ( attrs.styleContainerMaxWidth ) {
        css.push( `${ sc } .htm25-hero__inner { max-width: ${ attrs.styleContainerMaxWidth }; }` );
    }

    // ── Headline ──
    const hlRules = [
        ...buildTypoCss( attrs.styleHeadlineTypography ),
        ...buildDimCss( attrs.styleHeadlineMargin, 'margin' ),
    ];
    if ( attrs.styleHeadlineColor ) hlRules.push( `color: ${ attrs.styleHeadlineColor }` );
    rule( ' .htm25-hero__headline', hlRules );

    if ( attrs.styleHeadlineHoverColor ) {
        css.push( `${ sc } .htm25-hero__headline:hover { color: ${ attrs.styleHeadlineHoverColor }; transition: color 0.2s ease; }` );
    }

    if ( attrs.styleHeadlineHighlightColor ) {
        css.push( `${ sc } .htm25-hero .htm25-hero__headline-accent { background-color: ${ attrs.styleHeadlineHighlightColor }; background-image: none; }` );
    }
    if ( attrs.styleHeadlineHighlightGradient ) {
        css.push( `${ sc } .htm25-hero .htm25-hero__headline-accent { background: ${ attrs.styleHeadlineHighlightGradient }; -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; background-color: transparent; }` );
    }

    // ── Description ──
    const descRules = [ ...buildTypoCss( attrs.styleDescTypography ) ];
    if ( attrs.styleDescColor ) descRules.push( `color: ${ attrs.styleDescColor }` );
    rule( ' .htm25-hero__description', descRules );

    // ── Badge ──
    const badgeRules = [ ...buildTypoCss( attrs.styleBadgeTypography ) ];
    if ( attrs.styleBadgeTextColor ) badgeRules.push( `color: ${ attrs.styleBadgeTextColor }` );
    if ( attrs.styleBadgeBgColor   ) badgeRules.push( `background-color: ${ attrs.styleBadgeBgColor }` );
    if ( attrs.styleBadgeIconGap   ) badgeRules.push( `gap: ${ attrs.styleBadgeIconGap }px` );
    badgeRules.push(
        ...buildBorderCss( attrs.badgeBorderType, attrs.badgeBorderWidth, attrs.badgeBorderColor ),
        ...buildRadiusCss( attrs.styleBadgeBorderRadius )
    );
    rule( ' .htm25-hero__badge', badgeRules );

    if ( attrs.styleBadgeIconColor ) {
        const ic = attrs.styleBadgeIconColor;
        css.push( `${ sc } .htm25-hero__badge-icon i, ${ sc } .htm25-hero__badge-icon span { color: ${ ic }; }` );
        css.push( `${ sc } .htm25-hero__badge-icon svg { color: ${ ic }; }` );
        css.push( `${ sc } .htm25-hero__badge-icon svg path { fill: ${ ic }; }` );
    }
    if ( attrs.styleBadgeIconSize ) {
        const sz = attrs.styleBadgeIconSize;
        css.push( `${ sc } .htm25-hero__badge-icon i, ${ sc } .htm25-hero__badge-icon span { font-size: ${ sz }px; }` );
        css.push( `${ sc } .htm25-hero__badge-icon svg { width: ${ sz }px; height: ${ sz }px; }` );
    }

    // ── Buttons gap ──
    if ( attrs.styleBtnGap ) {
        css.push( `${ sc } .htm25-hero__actions { gap: ${ attrs.styleBtnGap }rem; }` );
    }

    // ── Primary button – normal ──
    const pbRules = [ ...buildTypoCss( attrs.stylePrimaryBtnTypography ) ];
    if ( attrs.stylePrimaryBtnBgColor ) pbRules.push( `background-color: ${ attrs.stylePrimaryBtnBgColor }; background-image: none` );
    if ( attrs.stylePrimaryBtnBgGradient ) {
        pbRules.push( `background: ${ attrs.stylePrimaryBtnBgGradient }` );
        pbRules.push( 'background-color: transparent' );
    }
    if ( attrs.stylePrimaryBtnTextColor ) pbRules.push( `color: ${ attrs.stylePrimaryBtnTextColor }` );
    pbRules.push(
        ...buildBorderCss( attrs.primaryBtnBorderType, attrs.primaryBtnBorderWidth, attrs.primaryBtnBorderColor ),
        ...buildRadiusCss( attrs.stylePrimaryBtnBorderRadiusObj )
    );
    const pbShadow = buildShadowCss( attrs.stylePrimaryBtnShadow );
    if ( pbShadow ) pbRules.push( pbShadow );
    rule( ' .htm25-btn--primary', pbRules );

    // ── Primary button – hover ──
    const pbHoverRules = [];
    if ( attrs.stylePrimaryBtnHoverBgGradient ) pbHoverRules.push( `background: ${ attrs.stylePrimaryBtnHoverBgGradient }` );
    else if ( attrs.stylePrimaryBtnHoverBgColor ) pbHoverRules.push( `background: ${ attrs.stylePrimaryBtnHoverBgColor }` );
    if ( attrs.stylePrimaryBtnHoverTextColor ) pbHoverRules.push( `color: ${ attrs.stylePrimaryBtnHoverTextColor }` );
    pbHoverRules.push( ...buildBorderCss( attrs.primaryBtnHoverBorderType, attrs.primaryBtnHoverBorderWidth, attrs.primaryBtnHoverBorderColor ) );
    rule( ' .htm25-btn--primary:hover', pbHoverRules );

    // ── Secondary button – normal ──
    const sbRules = [ ...buildTypoCss( attrs.styleSecondaryBtnTypography ) ];
    if ( attrs.styleSecondaryBtnBgGradient ) sbRules.push( `background: ${ attrs.styleSecondaryBtnBgGradient }` );
    else if ( attrs.styleSecondaryBtnBgColor ) sbRules.push( `background: ${ attrs.styleSecondaryBtnBgColor }` );
    if ( attrs.styleSecondaryBtnTextColor ) sbRules.push( `color: ${ attrs.styleSecondaryBtnTextColor }` );
    sbRules.push( ...buildBorderCss( attrs.secondaryBtnBorderType, attrs.secondaryBtnBorderWidth, attrs.secondaryBtnBorderColor ) );
    if ( attrs.styleSecondaryBtnBorderColor && ! attrs.secondaryBtnBorderType ) {
        sbRules.push( `border-color: ${ attrs.styleSecondaryBtnBorderColor }` );
    }
    rule( ' .htm25-btn--outline', sbRules );

    if ( attrs.styleSecondaryBtnTextColor ) {
        const stc = attrs.styleSecondaryBtnTextColor;
        css.push( `${ sc } .htm25-hero__play-icon, ${ sc } .htm25-hero__play-icon i, ${ sc } .htm25-hero__play-icon span { color: ${ stc }; }` );
        css.push( `${ sc } .htm25-hero__play-icon svg { color: ${ stc }; }` );
        css.push( `${ sc } .htm25-hero__play-icon svg path { fill: ${ stc }; }` );
    }
    if ( attrs.styleIconCircleBgColor ) {
        css.push( `${ sc } .htm25-hero__play-icon { background-color: ${ attrs.styleIconCircleBgColor }; background-image: none; }` );
    }
    if ( attrs.styleIconCircleColor ) {
        const icc = attrs.styleIconCircleColor;
        css.push( `${ sc } .htm25-hero__play-icon i, ${ sc } .htm25-hero__play-icon span { color: ${ icc }; }` );
        css.push( `${ sc } .htm25-hero__play-icon svg { color: ${ icc }; }` );
        css.push( `${ sc } .htm25-hero__play-icon svg path { fill: ${ icc }; }` );
    }

    // ── Secondary button – hover ──
    const sbHoverRules = [];
    if ( attrs.styleSecondaryBtnHoverBgGradient ) sbHoverRules.push( `background: ${ attrs.styleSecondaryBtnHoverBgGradient }` );
    else if ( attrs.styleSecondaryBtnHoverBgColor ) sbHoverRules.push( `background: ${ attrs.styleSecondaryBtnHoverBgColor }` );
    if ( attrs.styleSecondaryBtnHoverTextColor ) sbHoverRules.push( `color: ${ attrs.styleSecondaryBtnHoverTextColor }` );
    sbHoverRules.push( ...buildBorderCss( attrs.secondaryBtnHoverBorderType, attrs.secondaryBtnHoverBorderWidth, attrs.secondaryBtnHoverBorderColor ) );
    rule( ' .htm25-btn--outline:hover', sbHoverRules );

    // ── Social proof ──
    const spRules = [ ...buildTypoCss( attrs.styleSocialProofTypography ) ];
    if ( attrs.styleSocialProofTextColor ) spRules.push( `color: ${ attrs.styleSocialProofTextColor }` );
    rule( ' .htm25-hero__social-text', spRules );

    const ratingRules = [ ...buildTypoCss( attrs.styleRatingTypography ) ];
    if ( attrs.styleRatingColor ) ratingRules.push( `color: ${ attrs.styleRatingColor }` );
    rule( ' .htm25-hero__rating', ratingRules );

    if ( attrs.styleStarsColor ) {
        css.push( `${ sc } .htm25-hero__stars { color: ${ attrs.styleStarsColor }; }` );
        css.push( `${ sc } .htm25-hero__stars svg path { fill: ${ attrs.styleStarsColor }; }` );
    }

    // ── Floating badge ──
    const fbBgRules = [ ...buildRadiusCss( attrs.styleFloatBadgeRadius ) ];
    if ( attrs.styleFloatBadgeBgColor ) fbBgRules.push( `background-color: ${ attrs.styleFloatBadgeBgColor }` );
    rule( ' .htm25-hero__float-badge', fbBgRules );

    const fbNumRules = [ ...buildTypoCss( attrs.styleFloatBadgeNumberTypography ) ];
    if ( attrs.styleFloatBadgeNumberColor ) fbNumRules.push( `color: ${ attrs.styleFloatBadgeNumberColor }` );
    rule( ' .htm25-hero__float-number', fbNumRules );

    const fbLblRules = [ ...buildTypoCss( attrs.styleFloatBadgeLabelTypography ) ];
    if ( attrs.styleFloatBadgeLabelColor ) fbLblRules.push( `color: ${ attrs.styleFloatBadgeLabelColor }` );
    rule( ' .htm25-hero__float-label', fbLblRules );

    // ── Hero image ──
    const imgRules = [
        ...buildBorderCss( attrs.imageBorderType, attrs.imageBorderWidth, attrs.imageBorderColor ),
        ...buildRadiusCss( attrs.styleImageBorderRadiusObj ),
    ];
    const imgShadow = buildShadowCss( attrs.styleImageShadow );
    if ( imgShadow ) imgRules.push( imgShadow );
    rule( ' .htm25-hero__media img', imgRules );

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
            'styleHeadlineTypography', 'styleDescTypography', 'styleBadgeTypography',
            'stylePrimaryBtnTypography', 'styleSecondaryBtnTypography',
            'styleSocialProofTypography', 'styleRatingTypography',
            'styleFloatBadgeNumberTypography', 'styleFloatBadgeLabelTypography',
        ];
        typoKeys.forEach( key => {
            const family = attributes[ key ]?.family;
            if ( family && isWebFont( family ) ) {
                loadGoogleFont( family );
            }
        } );
    }, [] );

    const scope = blockUniqId ? `.htmega-block-${ blockUniqId }` : '';
    const css   = scope ? buildHeroCss( attributes, scope ) : '';

    const blockProps = useBlockProps( {
        className: `htmega-block-${ blockUniqId } htmega-hero-2025-editor`,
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
