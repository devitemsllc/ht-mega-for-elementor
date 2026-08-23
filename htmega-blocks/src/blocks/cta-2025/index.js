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
        blockUniqId, designStyle, layout, imagePosition,
        showSectionLabel, sectionLabelText,
        headline, headlineHighlight, headlineTag,
        description,
        showPrimaryCta, primaryCtaText, primaryCtaUrl, primaryCtaTarget,
        primaryCtaIcon, showPrimaryCtaIcon,
        showSecondaryCta, secondaryCtaText, secondaryCtaUrl, secondaryCtaTarget,
        ctaImageUrl, ctaImageAlt,
    } = attrs;

    const blockProps = useBlockProps.save( { className: 'htmega-block-' + blockUniqId } );
    const isAuroraGlass = designStyle === 'aurora' || designStyle === 'glass';
    const isNeo = designStyle === 'neo';
    const HeadlineTag = headlineTag || 'h2';
    const isSplit = layout === 'split';
    const isImageLeft = isSplit && imagePosition === 'left';

    let sectionClass = 'htm25-cta htm25-cta--' + layout;
    if ( isImageLeft ) sectionClass += ' htm25-cta--image-left';

    const ImageCol = () => (
        <div className="htm25-cta__media">
            { ctaImageUrl
                ? <img src={ ctaImageUrl } alt={ ctaImageAlt || '' } className="htm25-cta__img" loading="lazy" />
                : <div className="htm25-cta__img-placeholder" aria-hidden="true">
                    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                        <rect x="3" y="3" width="18" height="18" rx="2" />
                        <circle cx="8.5" cy="8.5" r="1.5" />
                        <path d="m21 15-5-5L5 21" />
                    </svg>
                    <span>Add an image</span>
                </div>
            }
        </div>
    );

    return (
        <div { ...blockProps }>
            <div className={ 'htm25-style--' + designStyle }>
                <section
                    className={ sectionClass }
                    aria-label="Call to action section"
                >
                    { isAuroraGlass && (
                        <div className="htm25-cta__bg-blobs" aria-hidden="true">
                            <div className="htm25-cta__blob htm25-cta__blob--1" />
                            <div className="htm25-cta__blob htm25-cta__blob--2" />
                        </div>
                    ) }
                    { isNeo && <div className="htm25-cta__neo-grid" aria-hidden="true" /> }

                    <div className="htm25-cta__inner">
                        { isSplit && isImageLeft && <ImageCol /> }

                        <div className="htm25-cta__content">
                            { showSectionLabel && sectionLabelText && (
                                <p className="htm25-cta__section-label htm25-section-label">{ sectionLabelText }</p>
                            ) }

                            { headline && renderHeadline( headline, headlineHighlight, HeadlineTag, 'htm25-cta__headline' ) }

                            { description && <p className="htm25-cta__description">{ description }</p> }

                            { ( showPrimaryCta || showSecondaryCta ) && (
                                <div className="htm25-cta__actions">
                                    { showPrimaryCta && primaryCtaText && (
                                        <a
                                            href={ primaryCtaUrl || '#' }
                                            className="htm25-btn htm25-btn--primary htm25-cta__btn-primary"
                                            { ...( primaryCtaTarget === '_blank' ? { target: '_blank', rel: 'noopener noreferrer' } : {} ) }
                                        >
                                            { showPrimaryCtaIcon && primaryCtaIcon && (
                                                <span className="htm25-cta__cta-icon" aria-hidden="true">
                                                    <i className={ primaryCtaIcon }></i>
                                                </span>
                                            ) }
                                            { primaryCtaText }
                                        </a>
                                    ) }
                                    { showSecondaryCta && secondaryCtaText && (
                                        <a
                                            href={ secondaryCtaUrl || '#' }
                                            className="htm25-btn htm25-btn--outline htm25-cta__btn-secondary"
                                            { ...( secondaryCtaTarget === '_blank' ? { target: '_blank', rel: 'noopener noreferrer' } : {} ) }
                                        >
                                            { secondaryCtaText }
                                        </a>
                                    ) }
                                </div>
                            ) }
                        </div>

                        { isSplit && ! isImageLeft && <ImageCol /> }
                    </div>
                </section>
            </div>
        </div>
    );
}

const settings = {
    title: metadata.title,
    description: metadata.description,
    icon: 'megaphone',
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
