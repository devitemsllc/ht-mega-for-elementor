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

const StarSVG = ( { filled } ) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" width="16" height="16"
        className={ 'htm25-testimonials__star htm25-testimonials__star--' + ( filled ? 'filled' : 'empty' ) }
        aria-hidden="true" focusable="false">
        <path fillRule="evenodd" d="M10.868 2.884c-.321-.772-1.415-.772-1.736 0l-1.83 4.401-4.753.381c-.833.067-1.171 1.107-.536 1.651l3.62 3.102-1.106 4.637c-.194.813.691 1.456 1.405 1.02L10 15.591l4.069 2.485c.713.436 1.598-.207 1.404-1.02l-1.106-4.637 3.62-3.102c.635-.544.297-1.584-.536-1.65l-4.752-.382-1.83-4.401Z" clipRule="evenodd" />
    </svg>
);

function save( { attributes: attrs } ) {
    const {
        blockUniqId, designStyle, layout, testimonialColumns,
        showSectionLabel, sectionLabelText,
        headline, headlineHighlight, headlineTag,
        description, testimonialItems,
    } = attrs;

    const blockProps = useBlockProps.save( { className: 'htmega-block-' + blockUniqId } );
    const isAuroraGlass = designStyle === 'aurora' || designStyle === 'glass';
    const isNeo = designStyle === 'neo';
    const cols = parseInt( testimonialColumns, 10 ) || 3;
    const HeadlineTag = headlineTag || 'h2';

    const renderCard = ( item, idx ) => {
        const rating = parseInt( item.rating, 10 ) || 0;
        const isFeatured = !! item.isFeatured;
        const cardClass = 'htm25-testimonials__card' + ( isFeatured ? ' htm25-testimonials__card--featured' : '' );
        const initial = item.authorName ? item.authorName.charAt( 0 ) : '';
        return (
            <div key={ idx } className={ cardClass } role="listitem">
                <div className="htm25-testimonials__card-quote">
                    <div className="htm25-testimonials__card-quote-icon" aria-hidden="true">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 32" fill="currentColor" width="40" height="32" aria-hidden="true" focusable="false">
                            <path d="M0 32V20.16Q0 12.48 4.16 6.24T16 0l2.24 3.36Q11.52 5.76 8.32 10.56T5.12 20.16H10V32H0Zm22 0V20.16q0-7.68 4.16-13.92T38 0l2.24 3.36q-6.72 2.4-9.92 7.2T27.12 20.16H32V32H22Z" />
                        </svg>
                    </div>
                    { rating > 0 && rating <= 5 && (
                        <div className="htm25-testimonials__card-rating" aria-label={ 'Rated ' + rating + ' out of 5 stars' }>
                            { [ 1, 2, 3, 4, 5 ].map( i => <StarSVG key={ i } filled={ i <= rating } /> ) }
                        </div>
                    ) }
                    { item.quoteText && <p className="htm25-testimonials__card-text">{ item.quoteText }</p> }
                </div>
                <div className="htm25-testimonials__card-author">
                    { item.authorAvatar
                        ? <img className="htm25-testimonials__card-avatar" src={ item.authorAvatar } alt={ item.authorName } width="48" height="48" loading="lazy" />
                        : <div className="htm25-testimonials__card-avatar-placeholder" aria-hidden="true">{ initial }</div>
                    }
                    <div className="htm25-testimonials__card-author-info">
                        { item.authorName && <strong className="htm25-testimonials__card-name">{ item.authorName }</strong> }
                        { ( item.authorRole || item.authorCompany ) && (
                            <span className="htm25-testimonials__card-meta">
                                { item.authorRole && <span className="htm25-testimonials__card-role">{ item.authorRole }</span> }
                                { item.authorRole && item.authorCompany && <span className="htm25-testimonials__card-sep" aria-hidden="true"> · </span> }
                                { item.authorCompany && <span className="htm25-testimonials__card-company">{ item.authorCompany }</span> }
                            </span>
                        ) }
                    </div>
                </div>
            </div>
        );
    };

    return (
        <div { ...blockProps }>
            <section
                className={ 'htm25-testimonials htm25-style--' + designStyle + ' htm25-testimonials--' + layout }
                aria-label="Testimonials section"
            >
                { isAuroraGlass && (
                    <div className="htm25-testimonials__bg-blobs" aria-hidden="true">
                        <div className="htm25-testimonials__blob htm25-testimonials__blob--1" />
                        <div className="htm25-testimonials__blob htm25-testimonials__blob--2" />
                    </div>
                ) }
                { isNeo && <div className="htm25-testimonials__neo-grid" aria-hidden="true" /> }

                <div className="htm25-testimonials__inner">
                    { ( showSectionLabel || headline || description ) && (
                        <div className="htm25-testimonials__header">
                            { showSectionLabel && sectionLabelText && (
                                <p className="htm25-testimonials__section-label htm25-section-label">{ sectionLabelText }</p>
                            ) }
                            { headline && renderHeadline( headline, headlineHighlight, HeadlineTag, 'htm25-testimonials__headline' ) }
                            { description && <p className="htm25-testimonials__description">{ description }</p> }
                        </div>
                    ) }

                    { testimonialItems && testimonialItems.length > 0 && (
                        <div className={ 'htm25-testimonials__grid htm25-testimonials__grid--cols-' + cols } role="list">
                            { layout === 'masonry'
                                ? Array.from( { length: cols }, ( _, colIdx ) => (
                                    <div key={ colIdx } className="htm25-testimonials__masonry-col">
                                        { testimonialItems
                                            .map( ( item, idx ) => ( { item, idx } ) )
                                            .filter( ( { idx } ) => idx % cols === colIdx )
                                            .map( ( { item, idx } ) => renderCard( item, idx ) )
                                        }
                                    </div>
                                ) )
                                : testimonialItems.map( ( item, idx ) => renderCard( item, idx ) )
                            }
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
    icon: 'format-quote',
    keywords: metadata.keywords,
    example,
    attributes,
    edit,
    save,
    deprecated: [
        {
            attributes,
            save( { attributes: attrs } ) {
                const {
                    blockUniqId, designStyle, layout, testimonialColumns,
                    showSectionLabel, sectionLabelText,
                    headline, headlineHighlight, headlineTag,
                    description, testimonialItems,
                } = attrs;

                const blockProps = useBlockProps.save( { className: 'htmega-block-' + blockUniqId } );
                const isAuroraGlass = designStyle === 'aurora' || designStyle === 'glass';
                const isNeo = designStyle === 'neo';
                const cols = parseInt( testimonialColumns, 10 ) || 3;
                const HeadlineTag = headlineTag || 'h2';

                return (
                    <div { ...blockProps }>
                        <section
                            className={ 'htm25-testimonials htm25-style--' + designStyle + ' htm25-testimonials--' + layout }
                            aria-label="Testimonials section"
                        >
                            { isAuroraGlass && (
                                <div className="htm25-testimonials__bg-blobs" aria-hidden="true">
                                    <div className="htm25-testimonials__blob htm25-testimonials__blob--1" />
                                    <div className="htm25-testimonials__blob htm25-testimonials__blob--2" />
                                </div>
                            ) }
                            { isNeo && <div className="htm25-testimonials__neo-grid" aria-hidden="true" /> }

                            <div className="htm25-testimonials__inner">
                                { ( showSectionLabel || headline || description ) && (
                                    <div className="htm25-testimonials__header">
                                        { showSectionLabel && sectionLabelText && (
                                            <p className="htm25-testimonials__section-label htm25-section-label">{ sectionLabelText }</p>
                                        ) }
                                        { headline && renderHeadline( headline, headlineHighlight, HeadlineTag, 'htm25-testimonials__headline' ) }
                                        { description && <p className="htm25-testimonials__description">{ description }</p> }
                                    </div>
                                ) }

                                { testimonialItems && testimonialItems.length > 0 && (
                                    <div className={ 'htm25-testimonials__grid htm25-testimonials__grid--cols-' + cols } role="list">
                                        { testimonialItems.map( ( item, idx ) => {
                                            const rating = parseInt( item.rating, 10 ) || 0;
                                            const isFeatured = !! item.isFeatured;
                                            const cardClass = 'htm25-testimonials__card' + ( isFeatured ? ' htm25-testimonials__card--featured' : '' );
                                            const initial = item.authorName ? item.authorName.charAt( 0 ) : '';
                                            return (
                                                <div key={ idx } className={ cardClass } role="listitem">
                                                    <div className="htm25-testimonials__card-quote">
                                                        <div className="htm25-testimonials__card-quote-icon" aria-hidden="true">
                                                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 32" fill="currentColor" width="40" height="32" aria-hidden="true" focusable="false">
                                                                <path d="M0 32V20.16Q0 12.48 4.16 6.24T16 0l2.24 3.36Q11.52 5.76 8.32 10.56T5.12 20.16H10V32H0Zm22 0V20.16q0-7.68 4.16-13.92T38 0l2.24 3.36q-6.72 2.4-9.92 7.2T27.12 20.16H32V32H22Z" />
                                                            </svg>
                                                        </div>
                                                        { rating > 0 && rating <= 5 && (
                                                            <div className="htm25-testimonials__card-rating" aria-label={ 'Rated ' + rating + ' out of 5 stars' }>
                                                                { [ 1, 2, 3, 4, 5 ].map( i => <StarSVG key={ i } filled={ i <= rating } /> ) }
                                                            </div>
                                                        ) }
                                                        { item.quoteText && <p className="htm25-testimonials__card-text">{ item.quoteText }</p> }
                                                    </div>
                                                    <div className="htm25-testimonials__card-author">
                                                        { item.authorAvatar
                                                            ? <img className="htm25-testimonials__card-avatar" src={ item.authorAvatar } alt={ item.authorName } width="48" height="48" loading="lazy" />
                                                            : <div className="htm25-testimonials__card-avatar-placeholder" aria-hidden="true">{ initial }</div>
                                                        }
                                                        <div className="htm25-testimonials__card-author-info">
                                                            { item.authorName && <strong className="htm25-testimonials__card-name">{ item.authorName }</strong> }
                                                            { ( item.authorRole || item.authorCompany ) && (
                                                                <span className="htm25-testimonials__card-meta">
                                                                    { item.authorRole && <span className="htm25-testimonials__card-role">{ item.authorRole }</span> }
                                                                    { item.authorRole && item.authorCompany && <span className="htm25-testimonials__card-sep" aria-hidden="true"> · </span> }
                                                                    { item.authorCompany && <span className="htm25-testimonials__card-company">{ item.authorCompany }</span> }
                                                                </span>
                                                            ) }
                                                        </div>
                                                    </div>
                                                </div>
                                            );
                                        } ) }
                                    </div>
                                ) }
                            </div>
                        </section>
                    </div>
                );
            },
        },
        { save: () => null },
    ],
};

export { name, category, metadata, settings };
