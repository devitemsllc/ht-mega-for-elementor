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
        blockUniqId, designStyle, layout, planColumns,
        showSectionLabel, sectionLabelText,
        headline, headlineHighlight, headlineTag,
        description,
        showBillingToggle, billingMonthlyLabel, billingAnnualLabel, billingSaveBadge,
        planItems,
    } = attrs;

    const blockProps = useBlockProps.save( { className: 'htmega-block-' + blockUniqId } );
    const isAuroraGlass = designStyle === 'aurora' || designStyle === 'glass';
    const isNeo = designStyle === 'neo';
    const cols = parseInt( planColumns, 10 ) || 3;
    const HeadlineTag = headlineTag || 'h2';
    const toggleId = 'htm25-toggle-' + blockUniqId;

    return (
        <div { ...blockProps }>
            <section
                id={ 'htm25-pricing-' + blockUniqId }
                className={ 'htm25-pricing htm25-style--' + designStyle + ' htm25-pricing--' + layout }
                aria-label="Pricing section"
            >
                { isAuroraGlass && (
                    <div className="htm25-pricing__bg-blobs" aria-hidden="true">
                        <div className="htm25-pricing__blob htm25-pricing__blob--1" />
                        <div className="htm25-pricing__blob htm25-pricing__blob--2" />
                    </div>
                ) }
                { isNeo && <div className="htm25-pricing__neo-grid" aria-hidden="true" /> }

                <div className="htm25-pricing__inner">
                    { ( showSectionLabel || headline || description ) && (
                        <div className="htm25-pricing__header">
                            { showSectionLabel && sectionLabelText && (
                                <p className="htm25-pricing__section-label htm25-section-label">{ sectionLabelText }</p>
                            ) }
                            { headline && renderHeadline( headline, headlineHighlight, HeadlineTag, 'htm25-pricing__headline' ) }
                            { description && <p className="htm25-pricing__description">{ description }</p> }
                        </div>
                    ) }

                    { showBillingToggle && (
                        <div className="htm25-pricing__toggle-wrap" role="group" aria-label="Billing period">
                            <span className={ 'htm25-pricing__toggle-label htm25-pricing__toggle-label--monthly' } id={ toggleId + '-monthly' }>
                                { billingMonthlyLabel || 'Monthly' }
                            </span>
                            <label className="htm25-pricing__toggle" htmlFor={ toggleId }>
                                <input
                                    type="checkbox"
                                    id={ toggleId }
                                    className="htm25-pricing__toggle-cb"
                                    role="switch"
                                    aria-checked="false"
                                    aria-labelledby={ toggleId + '-monthly ' + toggleId + '-annual' }
                                />
                                <span className="htm25-pricing__toggle-track" aria-hidden="true">
                                    <span className="htm25-pricing__toggle-thumb" />
                                </span>
                            </label>
                            <span className={ 'htm25-pricing__toggle-label htm25-pricing__toggle-label--annual' } id={ toggleId + '-annual' }>
                                { billingAnnualLabel || 'Annual' }
                                { billingSaveBadge && (
                                    <span className="htm25-pricing__save-badge">{ billingSaveBadge }</span>
                                ) }
                            </span>
                        </div>
                    ) }

                    { planItems && planItems.length > 0 && (
                        <div className={ 'htm25-pricing__cards htm25-pricing__cards--cols-' + cols } role="list">
                            { planItems.map( ( plan, idx ) => {
                                const isFeatured = !! plan.isFeatured;
                                const cardClass = 'htm25-pricing__card' + ( isFeatured ? ' htm25-pricing__card--featured' : '' );
                                const featureLines = plan.features ? plan.features.split( '\n' ).filter( l => l.trim() ) : [];
                                return (
                                    <div key={ idx } className={ cardClass } role="listitem">
                                        { isFeatured && plan.featuredBadge && (
                                            <div className="htm25-pricing__card-badge">{ plan.featuredBadge }</div>
                                        ) }
                                        <div className="htm25-pricing__card-head">
                                            { plan.icon && (
                                                <div className="htm25-pricing__card-icon-wrap" aria-hidden="true">
                                                    <span className="htm25-pricing__card-icon">
                                                        <i className={ plan.icon } aria-hidden="true"></i>
                                                    </span>
                                                </div>
                                            ) }
                                            { plan.name && <h3 className="htm25-pricing__card-name">{ plan.name }</h3> }
                                            <div className="htm25-pricing__card-price-wrap">
                                                <span className="htm25-pricing__card-currency">{ plan.currency || '$' }</span>
                                                <span className="htm25-pricing__card-amount htm25-pricing__card-amount--monthly">{ plan.priceMonthly }</span>
                                                <span className="htm25-pricing__card-amount htm25-pricing__card-amount--annual">{ plan.priceAnnual }</span>
                                                <span className="htm25-pricing__card-period">{ plan.period || '/month' }</span>
                                            </div>
                                            { plan.tagline && <p className="htm25-pricing__card-tagline">{ plan.tagline }</p> }
                                        </div>
                                        { featureLines.length > 0 && (
                                            <>
                                                <hr className="htm25-pricing__card-divider" aria-hidden="true" />
                                                <ul className="htm25-pricing__card-features" role="list" aria-label="Plan features">
                                                    { featureLines.map( ( feat, fi ) => (
                                                        <li key={ fi } className="htm25-pricing__card-feature">
                                                            <span className="htm25-pricing__card-feature-check" aria-hidden="true">
                                                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="currentColor" width="14" height="14" aria-hidden="true"><path fillRule="evenodd" d="M12.416 3.376a.75.75 0 0 1 .208 1.04l-5 7.5a.75.75 0 0 1-1.154.114l-3-3a.75.75 0 0 1 1.06-1.06l2.353 2.353 4.493-6.74a.75.75 0 0 1 1.04-.207Z" clipRule="evenodd" /></svg>
                                                            </span>
                                                            <span>{ feat.trim() }</span>
                                                        </li>
                                                    ) ) }
                                                </ul>
                                            </>
                                        ) }
                                        { plan.ctaText && (
                                            <div className="htm25-pricing__card-cta-wrap">
                                                <a
                                                    href={ plan.ctaUrl || '#' }
                                                    className={ 'htm25-btn htm25-btn--' + ( plan.ctaVariant || 'outline' ) + ' htm25-pricing__card-cta' }
                                                    { ...( plan.ctaTarget ? { target: '_blank', rel: 'noopener noreferrer' } : {} ) }
                                                >
                                                    { plan.ctaText }
                                                </a>
                                            </div>
                                        ) }
                                    </div>
                                );
                            } ) }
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
    icon: 'tag',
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
