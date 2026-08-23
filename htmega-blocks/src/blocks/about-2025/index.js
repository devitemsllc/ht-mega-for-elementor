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
        blockUniqId, designStyle, layout, featureColumns,
        showSectionLabel, sectionLabelText,
        headline, headlineHighlight, headlineTag,
        description, featureItems,
        aboutImageUrl, aboutImageAlt,
        showFloatingBadge, floatingStatNumber, floatingStatLabel,
        showCta, ctaText, ctaUrl, ctaTarget, ctaIcon,
    } = attrs;

    const blockProps = useBlockProps.save( { className: 'htmega-block-' + blockUniqId } );
    const isAuroraGlass = designStyle === 'aurora' || designStyle === 'glass';
    const isNeo = designStyle === 'neo';
    const cols = parseInt( featureColumns, 10 ) || 2;
    const HeadlineTag = headlineTag || 'h2';

    const MediaCol = () => (
        <div className="htm25-about__media">
            { aboutImageUrl
                ? <img src={ aboutImageUrl } alt={ aboutImageAlt } className="htm25-about__img" loading="lazy" />
                : <div className="htm25-about__img-placeholder" aria-hidden="true">
                    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M23 19C23 19.5304 22.7893 20.0391 22.4142 20.4142C22.0391 20.7893 21.5304 21 21 21H3C2.46957 21 1.96086 20.7893 1.58579 20.4142C1.21071 20.0391 1 19.5304 1 19V8C1 7.46957 1.21071 6.96086 1.58579 6.58579C1.96086 6.21071 2.46957 6 3 6H7L9 3H15L17 6H21C21.5304 6 22.0391 6.21071 22.4142 6.58579C22.7893 6.96086 23 7.46957 23 8V19Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                        <circle cx="12" cy="13" r="4" stroke="currentColor" strokeWidth="1.5" />
                    </svg>
                    <span>Add an image</span>
                </div>
            }
            { showFloatingBadge && ( floatingStatNumber || floatingStatLabel ) && (
                <div className="htm25-about__float-badge" aria-label={ floatingStatNumber + ' ' + floatingStatLabel }>
                    <span className="htm25-about__float-number">{ floatingStatNumber }</span>
                    <span className="htm25-about__float-label">{ floatingStatLabel }</span>
                </div>
            ) }
        </div>
    );

    return (
        <div { ...blockProps }>
            <section
                id={ blockUniqId }
                className={ 'htm25-about htm25-style--' + designStyle + ' htm25-about--' + layout }
                aria-label="About section"
            >
                { isAuroraGlass && (
                    <div className="htm25-about__bg-blobs" aria-hidden="true">
                        <div className="htm25-about__blob htm25-about__blob--1" />
                        <div className="htm25-about__blob htm25-about__blob--2" />
                    </div>
                ) }
                { isNeo && <div className="htm25-about__neo-grid" aria-hidden="true" /> }

                <div className="htm25-about__inner">
                    { layout === 'split-right' && <MediaCol /> }

                    <div className="htm25-about__content">
                        { showSectionLabel && sectionLabelText && (
                            <p className="htm25-about__section-label htm25-section-label">{ sectionLabelText }</p>
                        ) }

                        { headline && renderHeadline( headline, headlineHighlight, HeadlineTag, 'htm25-about__headline' ) }

                        { description && (
                            <p className="htm25-about__description">{ description }</p>
                        ) }

                        { featureItems && featureItems.length > 0 && (
                            <ul className={ 'htm25-about__features htm25-about__features--cols-' + cols } role="list" aria-label="Feature list">
                                { featureItems.map( ( item, idx ) => (
                                    <li key={ idx } className="htm25-about__feature htm25-card">
                                        { item.icon && (
                                            <div className="htm25-about__feature-icon-wrap" aria-hidden="true">
                                                <span className="htm25-about__feature-icon">
                                                    <i className={ item.icon }></i>
                                                </span>
                                            </div>
                                        ) }
                                        { item.title && <h3 className="htm25-about__feature-title">{ item.title }</h3> }
                                        { item.description && <p className="htm25-about__feature-description">{ item.description }</p> }
                                    </li>
                                ) ) }
                            </ul>
                        ) }

                        { showCta && ctaText && (
                            <div className="htm25-about__cta-wrap">
                                <a
                                    href={ ctaUrl }
                                    className="htm25-btn htm25-btn--primary htm25-about__cta"
                                    { ...( ctaTarget ? { target: '_blank', rel: 'noopener noreferrer' } : {} ) }
                                >
                                    { ctaText }
                                    { ctaIcon && (
                                        <span className="htm25-about__cta-icon" aria-hidden="true">
                                            <i className={ ctaIcon }></i>
                                        </span>
                                    ) }
                                </a>
                            </div>
                        ) }
                    </div>

                    { layout === 'split-left' && <MediaCol /> }
                </div>
            </section>
        </div>
    );
}

const settings = {
    title: metadata.title,
    description: metadata.description,
    icon: 'info',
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
