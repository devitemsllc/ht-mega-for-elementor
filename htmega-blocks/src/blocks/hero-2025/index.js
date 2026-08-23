import edit from './edit';
import metadata from './block.json';
import { useBlockProps } from '@wordpress/block-editor';
import { RawHTML } from '@wordpress/element';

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
        blockUniqId, designStyle, layout,
        showBadge, badgeText, badgeIcon,
        headline, headlineHighlight, headlineTag,
        description,
        showPrimaryBtn, primaryBtnText, primaryBtnUrl, primaryBtnTarget,
        showSecondaryBtn, secondaryBtnText, secondaryBtnUrl, secondaryBtnTarget, secondaryBtnIcon,
        showSocialProof, socialProofText, socialProofRating,
        heroImageUrl, heroImageAlt,
        showFloatingBadge, floatingStatNumber, floatingStatLabel,
    } = attrs;

    const blockProps = useBlockProps.save( { className: 'htmega-block-' + blockUniqId } );
    const isAuroraGlass = designStyle === 'aurora' || designStyle === 'glass';
    const isNeo = designStyle === 'neo';
    const isSplit = layout === 'split-left' || layout === 'split-right';

    const MediaCol = () => (
        <div className="htm25-hero__media">
            { heroImageUrl
                ? <img src={ heroImageUrl } alt={ heroImageAlt } loading="lazy" />
                : <div className="htm25-hero__media-placeholder" style={ { aspectRatio: '4/3', border: '2px dashed var(--htm25-border-color)', borderRadius: 'var(--htm25-radius-card)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', color: 'var(--htm25-border-color)' } }>
                    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="2" /><circle cx="8.5" cy="8.5" r="1.5" /><path d="m21 15-5-5L5 21" /></svg>
                    <span style={ { fontSize: '0.75rem' } }>Add an image</span>
                </div>
            }
            { showFloatingBadge && ( floatingStatNumber || floatingStatLabel ) && (
                <div className="htm25-hero__float-badge" aria-label={ floatingStatNumber + ' ' + floatingStatLabel }>
                    <span className="htm25-hero__float-number">{ floatingStatNumber }</span>
                    <span className="htm25-hero__float-label">{ floatingStatLabel }</span>
                </div>
            ) }
        </div>
    );

    const StarSVG = () => (
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <path d="M7 1L8.854 5.04L13.294 5.635L10.147 8.7L10.909 13.122L7 11L3.091 13.122L3.853 8.7L0.706 5.635L5.146 5.04L7 1Z" fill="currentColor" />
        </svg>
    );

    const HeadlineTag = headlineTag || 'h1';

    return (
        <div { ...blockProps }>
            <section
                className={ 'htm25-hero htm25-style--' + designStyle + ' htm25-hero--' + layout }
                aria-label="Hero section"
            >
                { isAuroraGlass && (
                    <div className="htm25-hero__bg-blobs" aria-hidden="true">
                        <div className="htm25-hero__blob htm25-hero__blob--1" />
                        <div className="htm25-hero__blob htm25-hero__blob--2" />
                        { designStyle === 'aurora' && <div className="htm25-hero__blob htm25-hero__blob--3" /> }
                    </div>
                ) }
                { isNeo && <div className="htm25-hero__neo-grid" aria-hidden="true" /> }

                <div className="htm25-hero__inner">
                    { layout === 'split-right' && <MediaCol /> }

                    <div className="htm25-hero__content">
                        { showBadge && badgeText && (
                            <div className="htm25-hero__badge htm25-badge" role="note">
                                { badgeIcon && (
                                    <span className="htm25-hero__badge-icon" aria-hidden="true">
                                        <span className={ badgeIcon } aria-hidden="true"></span>
                                    </span>
                                ) }
                                <span>{ badgeText }</span>
                            </div>
                        ) }

                        { renderHeadline( headline, headlineHighlight, HeadlineTag, 'htm25-hero__headline' ) }

                        { description && (
                            <p className="htm25-hero__description">{ description }</p>
                        ) }

                        { ( showPrimaryBtn || showSecondaryBtn ) && (
                            <div className="htm25-hero__actions">
                                { showPrimaryBtn && primaryBtnText && (
                                    <a
                                        href={ primaryBtnUrl }
                                        className="htm25-btn htm25-btn--primary"
                                        { ...( primaryBtnTarget ? { target: '_blank', rel: 'noopener noreferrer' } : {} ) }
                                    >
                                        { primaryBtnText }
                                    </a>
                                ) }
                                { showSecondaryBtn && secondaryBtnText && (
                                    <a
                                        href={ secondaryBtnUrl }
                                        className="htm25-btn htm25-btn--outline htm25-hero__btn-secondary"
                                        { ...( secondaryBtnTarget ? { target: '_blank', rel: 'noopener noreferrer' } : {} ) }
                                    >
                                        { secondaryBtnIcon && (
                                            <span className="htm25-hero__play-icon" aria-hidden="true">
                                                <span className={ secondaryBtnIcon } aria-hidden="true"></span>
                                            </span>
                                        ) }
                                        { secondaryBtnText }
                                    </a>
                                ) }
                            </div>
                        ) }

                        { showSocialProof && socialProofText && (
                            <div className="htm25-hero__social-proof">
                                <div className="htm25-hero__stars" aria-hidden="true">
                                    { [ 0, 1, 2, 3, 4 ].map( i => <StarSVG key={ i } /> ) }
                                </div>
                                { socialProofRating && (
                                    <span className="htm25-hero__rating">{ socialProofRating }</span>
                                ) }
                                <span className="htm25-hero__social-text">{ socialProofText }</span>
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
    icon: 'cover-image',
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
