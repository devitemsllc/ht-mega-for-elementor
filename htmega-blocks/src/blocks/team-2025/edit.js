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
 * Generate scoped CSS for the team block from block attributes.
 * Called client-side so styles update instantly without SSR roundtrip.
 */
function buildTeamCss( attrs, scope ) {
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
    if ( secRules.length ) css.push( `${ sc } .htm25-team { ${ secRules.join( '; ' ) }; }` );
    if ( attrs.styleContainerMaxWidth ) {
        css.push( `${ sc } .htm25-team__inner { max-width: ${ attrs.styleContainerMaxWidth }; }` );
    }

    // ── Headline ──
    const hlRules = [
        ...buildTypoCss( attrs.styleHeadlineTypography ),
        ...buildDimCss( attrs.styleHeadlineMargin, 'margin' ),
    ];
    if ( attrs.styleHeadlineColor ) hlRules.push( `color: ${ attrs.styleHeadlineColor }` );
    rule( ' .htm25-team__headline', hlRules );

    if ( attrs.styleHeadlineHighlightColor ) {
        css.push( `${ sc } .htm25-team__headline-accent { background-color: ${ attrs.styleHeadlineHighlightColor }; background-image: none; }` );
    }
    if ( attrs.styleHeadlineHighlightGradient ) {
        css.push( `${ sc } .htm25-team__headline-accent { background: ${ attrs.styleHeadlineHighlightGradient }; -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; background-color: transparent; }` );
    }

    // ── Description ──
    const descRules = [ ...buildTypoCss( attrs.styleDescTypography ) ];
    if ( attrs.styleDescColor ) descRules.push( `color: ${ attrs.styleDescColor }` );
    rule( ' .htm25-team__description', descRules );

    // ── Section Label ──
    const teamLabelRules = [ ...buildTypoCss( attrs.styleLabelTypography ) ];
    if ( attrs.styleLabelColor   ) teamLabelRules.push( `color: ${ attrs.styleLabelColor }` );
    if ( attrs.styleLabelBgColor ) teamLabelRules.push( `background-color: ${ attrs.styleLabelBgColor }` );
    teamLabelRules.push( ...buildRadiusCss( attrs.styleLabelRadius ) );
    teamLabelRules.push( ...buildDimCss( attrs.styleLabelPadding, 'padding' ) );
    rule( ' .htm25-team__section-label', teamLabelRules );

    // ── Card ──
    const cardRules = [
        ...buildBorderCss( attrs.cardBorderType, attrs.cardBorderWidth, attrs.cardBorderColor ),
        ...buildRadiusCss( attrs.styleCardBorderRadius ),
    ];
    if ( attrs.styleCardBgColor ) cardRules.push( `background-color: ${ attrs.styleCardBgColor }` );
    const cardShadow = buildShadowCss( attrs.styleCardShadow );
    if ( cardShadow ) cardRules.push( cardShadow );
    rule( ' .htm25-team__card', cardRules );

    // ── Member Name ──
    const nameRules = [ ...buildTypoCss( attrs.styleMemberNameTypography ) ];
    if ( attrs.styleMemberNameColor ) nameRules.push( `color: ${ attrs.styleMemberNameColor }` );
    rule( ' .htm25-team__card-name', nameRules );

    // ── Member Role ──
    const roleRules = [ ...buildTypoCss( attrs.styleMemberRoleTypography ) ];
    if ( attrs.styleMemberRoleColor ) roleRules.push( `color: ${ attrs.styleMemberRoleColor }` );
    rule( ' .htm25-team__card-role', roleRules );

    // ── Department Tag ──
    const deptRules = [
        ...buildTypoCss( attrs.styleDeptTagTypography ),
        ...buildRadiusCss( attrs.styleDeptTagRadius ),
    ];
    if ( attrs.styleDeptTagColor   ) deptRules.push( `color: ${ attrs.styleDeptTagColor }` );
    if ( attrs.styleDeptTagBgColor ) deptRules.push( `background-color: ${ attrs.styleDeptTagBgColor }` );
    rule( ' .htm25-team__card-department', deptRules );

    // ── Social Icons — normal ──
    if ( attrs.styleSocialIconColor ) {
        const ic = attrs.styleSocialIconColor;
        css.push( [
            `${ sc } .htm25-team__card-social .htm25-team__card-social-link i`,
            `${ sc } .htm25-team__card-social-overlay .htm25-team__card-social-link i`,
        ].join( ', ' ) + ` { color: ${ ic }; }` );
        css.push( [
            `${ sc } .htm25-team__card-social .htm25-team__card-social-link svg`,
            `${ sc } .htm25-team__card-social-overlay .htm25-team__card-social-link svg`,
        ].join( ', ' ) + ` { color: ${ ic }; }` );
        css.push( [
            `${ sc } .htm25-team__card-social .htm25-team__card-social-link svg path`,
            `${ sc } .htm25-team__card-social-overlay .htm25-team__card-social-link svg path`,
        ].join( ', ' ) + ` { fill: ${ ic }; }` );
    }

    // ── Social Icons — hover ──
    if ( attrs.styleSocialIconHoverColor ) {
        const hc = attrs.styleSocialIconHoverColor;
        css.push( [
            `${ sc } .htm25-team__card-social .htm25-team__card-social-link:hover i`,
            `${ sc } .htm25-team__card-social-overlay .htm25-team__card-social-link:hover i`,
        ].join( ', ' ) + ` { color: ${ hc }; }` );
        css.push( [
            `${ sc } .htm25-team__card-social .htm25-team__card-social-link:hover svg`,
            `${ sc } .htm25-team__card-social-overlay .htm25-team__card-social-link:hover svg`,
        ].join( ', ' ) + ` { color: ${ hc }; }` );
        css.push( [
            `${ sc } .htm25-team__card-social .htm25-team__card-social-link:hover svg path`,
            `${ sc } .htm25-team__card-social-overlay .htm25-team__card-social-link:hover svg path`,
        ].join( ', ' ) + ` { fill: ${ hc }; }` );
    }

    // ── Social Icons — size ──
    if ( attrs.styleSocialIconSize ) {
        const sz = attrs.styleSocialIconSize;
        css.push( [
            `${ sc } .htm25-team__card-social .htm25-team__card-social-link svg`,
            `${ sc } .htm25-team__card-social-overlay .htm25-team__card-social-link svg`,
        ].join( ', ' ) + ` { width: ${ sz }px; height: ${ sz }px; }` );
        css.push( [
            `${ sc } .htm25-team__card-social .htm25-team__card-social-link i`,
            `${ sc } .htm25-team__card-social-overlay .htm25-team__card-social-link i`,
        ].join( ', ' ) + ` { font-size: ${ sz }px; }` );
    }

    // ── Social Icons — circle background ──
    if ( attrs.styleSocialIconBgColor ) {
        const bg = attrs.styleSocialIconBgColor;
        css.push( [
            `${ sc } .htm25-team__card-social .htm25-team__card-social-link`,
            `${ sc } .htm25-team__card-social-overlay .htm25-team__card-social-link`,
        ].join( ', ' ) + ` { background-color: ${ bg }; }` );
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
            'styleMemberNameTypography', 'styleMemberRoleTypography',
            'styleDeptTagTypography', 'styleLabelTypography',
        ];
        typoKeys.forEach( key => {
            const family = attributes[ key ]?.family;
            if ( family && isWebFont( family ) ) {
                loadGoogleFont( family );
            }
        } );
    }, [] );

    const scope = blockUniqId ? `.htmega-block-${ blockUniqId }` : '';
    const css   = scope ? buildTeamCss( attributes, scope ) : '';

    const blockProps = useBlockProps( {
        className: `htmega-block-${ blockUniqId } htmega-team-2025-editor`,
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
