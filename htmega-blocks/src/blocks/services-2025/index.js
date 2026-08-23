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
        blockUniqId, designStyle, layout, serviceColumns,
        showSectionLabel, sectionLabelText,
        headline, headlineHighlight, headlineTag,
        description, serviceItems,
        showCta, ctaText, ctaUrl, ctaTarget, ctaIcon,
    } = attrs;

    const blockProps = useBlockProps.save( { className: 'htmega-block-' + blockUniqId } );
    const isAuroraGlass = designStyle === 'aurora' || designStyle === 'glass';
    const isNeo = designStyle === 'neo';
    const cols = parseInt( serviceColumns, 10 ) || 3;
    const HeadlineTag = headlineTag || 'h2';

    return (
        <div { ...blockProps }>
            <section
                className={ 'htm25-services htm25-style--' + designStyle + ' htm25-services--' + layout }
                aria-label="Services section"
            >
                { isAuroraGlass && (
                    <div className="htm25-services__bg-blobs" aria-hidden="true">
                        <div className="htm25-services__blob htm25-services__blob--1" />
                        <div className="htm25-services__blob htm25-services__blob--2" />
                    </div>
                ) }
                { isNeo && <div className="htm25-services__neo-grid" aria-hidden="true" /> }

                <div className="htm25-services__inner">
                    { ( showSectionLabel || headline || description ) && (
                        <div className="htm25-services__header">
                            { showSectionLabel && sectionLabelText && (
                                <p className="htm25-services__section-label htm25-section-label">{ sectionLabelText }</p>
                            ) }
                            { headline && renderHeadline( headline, headlineHighlight, HeadlineTag, 'htm25-services__headline' ) }
                            { description && <p className="htm25-services__description">{ description }</p> }
                        </div>
                    ) }

                    { serviceItems && serviceItems.length > 0 && (
                        <ul className={ 'htm25-services__cards htm25-services__cards--cols-' + cols } role="list" aria-label="Service list">
                            { serviceItems.map( ( item, idx ) => (
                                <li key={ idx } className="htm25-services__card htm25-card">
                                    { item.icon && (
                                        <div className="htm25-services__card-icon-wrap" aria-hidden="true">
                                            <span className="htm25-services__card-icon">
                                                <i className={ item.icon } aria-hidden="true"></i>
                                            </span>
                                        </div>
                                    ) }
                                    <div className="htm25-services__card-body">
                                        { item.title && <h3 className="htm25-services__card-title">{ item.title }</h3> }
                                        { item.description && <p className="htm25-services__card-description">{ item.description }</p> }
                                        { item.showLink && item.linkText && (
                                            <a href={ item.linkUrl || '#' } className="htm25-services__card-link">
                                                { item.linkText }
                                                <span className="htm25-services__card-link-arrow" aria-hidden="true">→</span>
                                            </a>
                                        ) }
                                    </div>
                                </li>
                            ) ) }
                        </ul>
                    ) }

                    { showCta && ctaText && (
                        <div className="htm25-services__cta-wrap">
                            <a
                                href={ ctaUrl }
                                className="htm25-btn htm25-btn--primary htm25-services__cta"
                                { ...( ctaTarget ? { target: '_blank', rel: 'noopener noreferrer' } : {} ) }
                            >
                                { ctaText }
                                { ctaIcon && (
                                    <span className="htm25-services__cta-icon" aria-hidden="true">
                                        <i className={ ctaIcon } aria-hidden="true"></i>
                                    </span>
                                ) }
                            </a>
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
    icon: 'list-view',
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
