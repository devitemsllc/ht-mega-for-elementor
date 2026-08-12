import edit from './edit';
import metadata from './block.json';
import { useBlockProps } from '@wordpress/block-editor';

const { name, category, example, attributes } = metadata;

function renderHeadline( headline, highlight, Tag, className ) {
    if ( highlight && headline && headline.includes( highlight ) ) {
        const parts = headline.split( highlight );
        return (
            <Tag className={ className }>
                { parts[ 0 ] }
                <span className={ className.replace( '__headline', '' ) + '__headline-accent' }>{ highlight }</span>
                { parts.slice( 1 ).join( highlight ) }
            </Tag>
        );
    }
    return <Tag className={ className }>{ headline }</Tag>;
}

function save( { attributes: attrs } ) {
    const {
        blockUniqId, designStyle, layout, statColumns,
        enableCountup,
        showSectionHeader, showSectionLabel, sectionLabelText,
        headline, headlineHighlight, headlineTag,
        description, statItems,
    } = attrs;

    const blockProps = useBlockProps.save( { className: 'htmega-block-' + blockUniqId } );
    const isAuroraGlass = designStyle === 'aurora' || designStyle === 'glass';
    const isNeo = designStyle === 'neo';
    const cols = parseInt( statColumns, 10 ) || 4;
    const HeadlineTag = headlineTag || 'h2';

    return (
        <div { ...blockProps }>
            <section
                id={ 'htm25-stats-' + blockUniqId }
                className={ 'htm25-stats htm25-style--' + designStyle + ' htm25-stats--' + layout }
                aria-label="Stats section"
            >
                { isAuroraGlass && (
                    <div className="htm25-stats__bg-blobs" aria-hidden="true">
                        <div className="htm25-stats__blob htm25-stats__blob--1" />
                        <div className="htm25-stats__blob htm25-stats__blob--2" />
                    </div>
                ) }
                { isNeo && <div className="htm25-stats__neo-grid" aria-hidden="true" /> }

                <div className="htm25-stats__inner">
                    { showSectionHeader && ( showSectionLabel || headline || description ) && (
                        <div className="htm25-stats__header">
                            { showSectionLabel && sectionLabelText && (
                                <p className="htm25-stats__section-label htm25-section-label">{ sectionLabelText }</p>
                            ) }
                            { headline && renderHeadline( headline, headlineHighlight, HeadlineTag, 'htm25-stats__headline' ) }
                            { description && <p className="htm25-stats__description">{ description }</p> }
                        </div>
                    ) }

                    { statItems && statItems.length > 0 && (
                        <div className={ 'htm25-stats__grid htm25-stats__grid--cols-' + cols } role="list">
                            { statItems.map( ( item, idx ) => (
                                <div key={ idx } className="htm25-stats__item" role="listitem">
                                    { item.statIcon && (
                                        <div className="htm25-stats__item-icon" aria-hidden="true">
                                            <i className={ item.statIcon }></i>
                                        </div>
                                    ) }
                                    <div className="htm25-stats__item-number-wrap">
                                        { item.statPrefix && (
                                            <span className="htm25-stats__item-prefix" aria-hidden="true">{ item.statPrefix }</span>
                                        ) }
                                        <span
                                            className="htm25-stats__item-number"
                                            { ...( enableCountup ? { 'data-target': item.statNumber } : {} ) }
                                        >
                                            { item.statNumber }
                                        </span>
                                        { item.statSuffix && (
                                            <span className="htm25-stats__item-suffix" aria-hidden="true">{ item.statSuffix }</span>
                                        ) }
                                    </div>
                                    { item.statLabel && (
                                        <p className="htm25-stats__item-label">{ item.statLabel }</p>
                                    ) }
                                    { item.statDescription && (
                                        <p className="htm25-stats__item-description">{ item.statDescription }</p>
                                    ) }
                                </div>
                            ) ) }
                        </div>
                    ) }
                </div>
            </section>
        </div>
    );
}

const settings = {
    title: metadata.title,
    description: metadata.description,
    icon: 'chart-bar',
    keywords: metadata.keywords,
    example,
    attributes,
    edit,
    save,
    deprecated: [
        { save: () => null },
    ],
};

export { name, category, metadata, settings };
