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

const ChevronIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" width="20" height="20"
        className="htm25-faq__item-icon" aria-hidden="true" focusable="false">
        <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);

function save( { attributes: attrs } ) {
    const {
        blockUniqId, designStyle, layout,
        showSectionLabel, sectionLabelText,
        headline, headlineHighlight, headlineTag,
        description, faqItems,
    } = attrs;

    const blockProps = useBlockProps.save( { className: 'htmega-block-' + blockUniqId } );
    const isAuroraGlass = designStyle === 'aurora' || designStyle === 'glass';
    const isNeo = designStyle === 'neo';
    const HeadlineTag = headlineTag || 'h2';

    return (
        <div { ...blockProps }>
            <div className={ 'htm25-style--' + designStyle }>
                <section
                    className={ 'htm25-faq htm25-faq--' + layout }
                    aria-label="FAQ section"
                >
                    { isAuroraGlass && (
                        <div className="htm25-faq__bg-blobs" aria-hidden="true">
                            <div className="htm25-faq__blob htm25-faq__blob--1" />
                            <div className="htm25-faq__blob htm25-faq__blob--2" />
                        </div>
                    ) }
                    { isNeo && <div className="htm25-faq__neo-grid" aria-hidden="true" /> }

                    <div className="htm25-faq__inner">
                        { ( showSectionLabel || headline || description ) && (
                            <header className="htm25-faq__header">
                                { showSectionLabel && sectionLabelText && (
                                    <p className="htm25-faq__section-label htm25-section-label">{ sectionLabelText }</p>
                                ) }
                                { headline && renderHeadline( headline, headlineHighlight, HeadlineTag, 'htm25-faq__headline' ) }
                                { description && <p className="htm25-faq__description">{ description }</p> }
                            </header>
                        ) }

                        { faqItems && faqItems.length > 0 && (
                            <div className="htm25-faq__list" role="list">
                                { faqItems.map( ( item, idx ) => (
                                    <details
                                        key={ idx }
                                        className="htm25-faq__item"
                                        { ...( item.faqOpen ? { open: true } : {} ) }
                                        role="listitem"
                                    >
                                        <summary className="htm25-faq__item-summary">
                                            <div className="htm25-faq__item-question-wrap">
                                                { item.faqCategory && (
                                                    <span className="htm25-faq__item-category">{ item.faqCategory }</span>
                                                ) }
                                                <span className="htm25-faq__item-question">{ item.faqQuestion }</span>
                                            </div>
                                            <ChevronIcon />
                                        </summary>
                                        <div className="htm25-faq__item-body">
                                            <div className="htm25-faq__item-body-inner">
                                                <p className="htm25-faq__item-answer">{ item.faqAnswer }</p>
                                            </div>
                                        </div>
                                    </details>
                                ) ) }
                            </div>
                        ) }
                    </div>
                </section>
            </div>
        </div>
    );
}

// Deprecated v1: wrong class names (htm25-faq__item-chevron, htm25-faq__item-summary-inner)
function saveV1( { attributes: attrs } ) {
    const {
        blockUniqId, designStyle, layout,
        showSectionLabel, sectionLabelText,
        headline, headlineHighlight, headlineTag,
        description, faqItems,
    } = attrs;

    const blockProps = useBlockProps.save( { className: 'htmega-block-' + blockUniqId } );
    const isAuroraGlass = designStyle === 'aurora' || designStyle === 'glass';
    const isNeo = designStyle === 'neo';
    const HeadlineTag = headlineTag || 'h2';

    const ChevronV1 = () => (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" width="20" height="20"
            className="htm25-faq__item-chevron" aria-hidden="true" focusable="false">
            <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    );

    return (
        <div { ...blockProps }>
            <div className={ 'htm25-style--' + designStyle }>
                <section className={ 'htm25-faq htm25-faq--' + layout } aria-label="FAQ section">
                    { isAuroraGlass && (
                        <div className="htm25-faq__bg-blobs" aria-hidden="true">
                            <div className="htm25-faq__blob htm25-faq__blob--1" />
                            <div className="htm25-faq__blob htm25-faq__blob--2" />
                        </div>
                    ) }
                    { isNeo && <div className="htm25-faq__neo-grid" aria-hidden="true" /> }
                    <div className="htm25-faq__inner">
                        { ( showSectionLabel || headline || description ) && (
                            <header className="htm25-faq__header">
                                { showSectionLabel && sectionLabelText && (
                                    <p className="htm25-faq__section-label htm25-section-label">{ sectionLabelText }</p>
                                ) }
                                { headline && renderHeadline( headline, headlineHighlight, HeadlineTag, 'htm25-faq__headline' ) }
                                { description && <p className="htm25-faq__description">{ description }</p> }
                            </header>
                        ) }
                        { faqItems && faqItems.length > 0 && (
                            <div className="htm25-faq__list" role="list">
                                { faqItems.map( ( item, idx ) => (
                                    <details key={ idx } className="htm25-faq__item" { ...( item.faqOpen ? { open: true } : {} ) } role="listitem">
                                        <summary className="htm25-faq__item-summary">
                                            <div className="htm25-faq__item-summary-inner">
                                                { item.faqCategory && <span className="htm25-faq__item-category">{ item.faqCategory }</span> }
                                                <span className="htm25-faq__item-question">{ item.faqQuestion }</span>
                                            </div>
                                            <ChevronV1 />
                                        </summary>
                                        <div className="htm25-faq__item-body">
                                            <div className="htm25-faq__item-body-inner">
                                                <p className="htm25-faq__item-answer">{ item.faqAnswer }</p>
                                            </div>
                                        </div>
                                    </details>
                                ) ) }
                            </div>
                        ) }
                    </div>
                </section>
            </div>
        </div>
    );
}

const settings = {
    title: metadata.title,
    description: metadata.description,
    icon: 'editor-help',
    keywords: metadata.keywords,
    example,
    attributes,
    edit,
    save,
    deprecated: [
        { save: saveV1 },
        { save: () => null },
    ],
};

export { name, category, metadata, settings };
