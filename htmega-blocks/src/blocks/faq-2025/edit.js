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
 * Generate scoped CSS for the FAQ block from block attributes.
 * Targets actual BEM classes from index.php / htm25-faq.css.
 */
function buildFaqCss( attrs, scope ) {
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
    if ( secRules.length ) css.push( `${ sc } .htm25-faq { ${ secRules.join( '; ' ) }; }` );

    if ( attrs.styleContainerMaxWidth ) {
        css.push( `${ sc } .htm25-faq__inner { max-width: ${ attrs.styleContainerMaxWidth }; }` );
    }

    // ── Headline ──
    const hlRules = [
        ...buildTypoCss( attrs.styleHeadlineTypography ),
        ...buildDimCss( attrs.styleHeadlineMargin, 'margin' ),
    ];
    if ( attrs.styleHeadlineColor ) hlRules.push( `color: ${ attrs.styleHeadlineColor }` );
    rule( ' .htm25-faq__headline', hlRules );

    if ( attrs.styleHeadlineHighlightColor ) {
        css.push( `${ sc } .htm25-faq__headline-accent { background-color: ${ attrs.styleHeadlineHighlightColor }; background-image: none; }` );
    }
    if ( attrs.styleHeadlineHighlightGradient ) {
        css.push( `${ sc } .htm25-faq__headline-accent { background: ${ attrs.styleHeadlineHighlightGradient }; -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; background-color: transparent; }` );
    }

    // ── Description ──
    const descRules = [ ...buildTypoCss( attrs.styleDescTypography ) ];
    if ( attrs.styleDescColor ) descRules.push( `color: ${ attrs.styleDescColor }` );
    rule( ' .htm25-faq__description', descRules );

    // ── Section Label ──
    const faqLabelRules = [ ...buildTypoCss( attrs.styleLabelTypography ) ];
    if ( attrs.styleLabelColor   ) faqLabelRules.push( `color: ${ attrs.styleLabelColor }` );
    if ( attrs.styleLabelBgColor ) faqLabelRules.push( `background-color: ${ attrs.styleLabelBgColor }` );
    faqLabelRules.push( ...buildRadiusCss( attrs.styleLabelRadius ) );
    faqLabelRules.push( ...buildDimCss( attrs.styleLabelPadding, 'padding' ) );
    rule( ' .htm25-faq__section-label', faqLabelRules );

    // ── FAQ Items ──
    const itemRules = [
        ...buildBorderCss( attrs.itemBorderType, attrs.itemBorderWidth, attrs.itemBorderColor ),
        ...buildRadiusCss( attrs.styleItemBorderRadius ),
    ];
    if ( attrs.styleItemBgColor ) itemRules.push( `background-color: ${ attrs.styleItemBgColor }` );
    const itemShadow = buildShadowCss( attrs.styleItemShadow );
    if ( itemShadow ) itemRules.push( itemShadow );
    rule( ' .htm25-faq .htm25-faq__item', itemRules );

    // ── Question ──
    const qRules = [ ...buildTypoCss( attrs.styleQuestionTypography ) ];
    if ( attrs.styleQuestionColor ) qRules.push( `color: ${ attrs.styleQuestionColor }` );
    rule( ' .htm25-faq__item-question', qRules );

    // Question — active/open state
    if ( attrs.styleQuestionActiveColor ) {
        css.push( `${ sc } .htm25-faq__item[open] .htm25-faq__item-question { color: ${ attrs.styleQuestionActiveColor }; }` );
    }
    if ( attrs.styleQuestionActiveBgColor ) {
        css.push( `${ sc } .htm25-faq .htm25-faq__item[open] { background-color: ${ attrs.styleQuestionActiveBgColor }; }` );
    }

    // ── Answer ──
    const ansRules = [ ...buildTypoCss( attrs.styleAnswerTypography ) ];
    if ( attrs.styleAnswerColor ) ansRules.push( `color: ${ attrs.styleAnswerColor }` );
    rule( ' .htm25-faq .htm25-faq__item .htm25-faq__item-answer', ansRules );

    // ── Category Tag ──
    const tagRules = [
        ...buildTypoCss( attrs.styleTagTypography ),
        ...buildRadiusCss( attrs.styleTagRadius ),
    ];
    if ( attrs.styleTagColor   ) tagRules.push( `color: ${ attrs.styleTagColor }` );
    if ( attrs.styleTagBgColor ) tagRules.push( `background-color: ${ attrs.styleTagBgColor }` );
    rule( ' .htm25-faq__item-category', tagRules );

    // ── Chevron ──
    if ( attrs.styleChevronSize ) {
        const sz = attrs.styleChevronSize;
        css.push( `${ sc } .htm25-faq__item-icon { width: ${ sz }px; height: ${ sz }px; }` );
    }
    if ( attrs.styleChevronColor ) {
        css.push( `${ sc } .htm25-faq__item-icon { color: ${ attrs.styleChevronColor }; }` );
    }
    if ( attrs.styleChevronActiveColor ) {
        css.push( `${ sc } .htm25-faq__item[open] .htm25-faq__item-icon { color: ${ attrs.styleChevronActiveColor }; }` );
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

    // Load Google Fonts for all typography attrs on mount
    useEffect( () => {
        const typoKeys = [
            'styleLabelTypography',
            'styleHeadlineTypography',
            'styleDescTypography',
            'styleQuestionTypography',
            'styleAnswerTypography',
            'styleTagTypography',
        ];
        typoKeys.forEach( key => {
            const family = attributes[ key ]?.family;
            if ( family && isWebFont( family ) ) {
                loadGoogleFont( family );
            }
        } );
    }, [] );

    const scope = blockUniqId ? `.htmega-block-${ blockUniqId }` : '';
    const css   = scope ? buildFaqCss( attributes, scope ) : '';

    const blockProps = useBlockProps( {
        className: `htmega-block-${ blockUniqId } htmega-faq-2025-editor`,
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
