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

function getInitials( name ) {
    if ( ! name ) return '';
    const parts = name.trim().split( /\s+/ );
    if ( parts.length === 1 ) return parts[ 0 ].charAt( 0 ).toUpperCase();
    return ( parts[ 0 ].charAt( 0 ) + parts[ parts.length - 1 ].charAt( 0 ) ).toUpperCase();
}

const LinkedInIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" width="18" height="18" aria-hidden="true">
        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.32 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.79M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
    </svg>
);

const TwitterIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" width="18" height="18" aria-hidden="true">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.73-8.835L1.254 2.25H8.08l4.253 5.622 5.912-5.622Zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77Z" />
    </svg>
);

const GitHubIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" width="18" height="18" aria-hidden="true">
        <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2Z" />
    </svg>
);

function save( { attributes: attrs } ) {
    const {
        blockUniqId, designStyle, layout, teamColumns,
        showSectionLabel, sectionLabelText,
        headline, headlineHighlight, headlineTag,
        description, teamMembers,
    } = attrs;

    const blockProps = useBlockProps.save( { className: 'htmega-block-' + blockUniqId } );
    const isAuroraGlass = designStyle === 'aurora' || designStyle === 'glass';
    const isNeo = designStyle === 'neo';
    const cols = parseInt( teamColumns, 10 ) || 3;
    const HeadlineTag = headlineTag || 'h2';

    return (
        <div { ...blockProps }>
            <div className={ 'htm25-style--' + designStyle }>
                <section
                    className={ 'htm25-team htm25-team--' + layout }
                    aria-label="Team section"
                >
                    { isAuroraGlass && (
                        <div className="htm25-team__bg-blobs" aria-hidden="true">
                            <div className="htm25-team__blob htm25-team__blob--1" />
                            <div className="htm25-team__blob htm25-team__blob--2" />
                        </div>
                    ) }
                    { isNeo && <div className="htm25-team__neo-grid" aria-hidden="true" /> }

                    <div className="htm25-team__inner">
                        { ( showSectionLabel || headline || description ) && (
                            <header className="htm25-team__header">
                                { showSectionLabel && sectionLabelText && (
                                    <p className="htm25-team__section-label htm25-section-label">{ sectionLabelText }</p>
                                ) }
                                { headline && renderHeadline( headline, headlineHighlight, HeadlineTag, 'htm25-team__headline' ) }
                                { description && <p className="htm25-team__description">{ description }</p> }
                            </header>
                        ) }

                        { teamMembers && teamMembers.length > 0 && (
                            <div className={ 'htm25-team__grid htm25-team__grid--cols-' + cols } role="list">
                                { teamMembers.map( ( member, idx ) => {
                                    const isFeatured = !! member.isFeatured;
                                    const isFirstFeatured = layout === 'featured' && idx === 0;
                                    const cardClass = [
                                        'htm25-team__card',
                                        isFeatured ? 'htm25-team__card--featured' : '',
                                        isFirstFeatured ? 'htm25-team__card--hero' : '',
                                    ].filter( Boolean ).join( ' ' );
                                    const initials = getInitials( member.memberName );
                                    const hasSocial = member.socialLinkedin || member.socialTwitter || member.socialGithub;
                                    return (
                                        <article key={ idx } className={ cardClass } role="listitem">
                                            <div className="htm25-team__card-photo-wrap">
                                                { member.memberPhotoUrl
                                                    ? <img
                                                        src={ member.memberPhotoUrl }
                                                        alt={ member.memberPhotoAlt || member.memberName }
                                                        className="htm25-team__card-photo"
                                                        loading="lazy"
                                                    />
                                                    : <div className="htm25-team__card-photo-placeholder" aria-hidden="true">
                                                        <span>{ initials }</span>
                                                    </div>
                                                }
                                                { hasSocial && layout !== 'list' && (
                                                    <div className="htm25-team__card-social-overlay" aria-hidden="true">
                                                        { member.socialLinkedin && (
                                                            <a href={ member.socialLinkedin } className="htm25-team__card-social-link" target="_blank" rel="noopener noreferrer">
                                                                <LinkedInIcon />
                                                            </a>
                                                        ) }
                                                        { member.socialTwitter && (
                                                            <a href={ member.socialTwitter } className="htm25-team__card-social-link" target="_blank" rel="noopener noreferrer">
                                                                <TwitterIcon />
                                                            </a>
                                                        ) }
                                                        { member.socialGithub && (
                                                            <a href={ member.socialGithub } className="htm25-team__card-social-link" target="_blank" rel="noopener noreferrer">
                                                                <GitHubIcon />
                                                            </a>
                                                        ) }
                                                    </div>
                                                ) }
                                            </div>
                                            <div className="htm25-team__card-body">
                                                { member.memberDepartment && (
                                                    <span className="htm25-team__card-department">{ member.memberDepartment }</span>
                                                ) }
                                                { member.memberName && <h3 className="htm25-team__card-name">{ member.memberName }</h3> }
                                                { member.memberRole && <p className="htm25-team__card-role">{ member.memberRole }</p> }
                                                { member.memberBio && <p className="htm25-team__card-bio">{ member.memberBio }</p> }
                                                { hasSocial && (
                                                    <div className="htm25-team__card-social" aria-label={ ( member.memberName || '' ) + ' social links' }>
                                                        { member.socialLinkedin && (
                                                            <a href={ member.socialLinkedin } className="htm25-team__card-social-link" target="_blank" rel="noopener noreferrer" aria-label={ ( member.memberName || '' ) + ' on LinkedIn' }>
                                                                <LinkedInIcon />
                                                            </a>
                                                        ) }
                                                        { member.socialTwitter && (
                                                            <a href={ member.socialTwitter } className="htm25-team__card-social-link" target="_blank" rel="noopener noreferrer" aria-label={ ( member.memberName || '' ) + ' on X' }>
                                                                <TwitterIcon />
                                                            </a>
                                                        ) }
                                                        { member.socialGithub && (
                                                            <a href={ member.socialGithub } className="htm25-team__card-social-link" target="_blank" rel="noopener noreferrer" aria-label={ ( member.memberName || '' ) + ' on GitHub' }>
                                                                <GitHubIcon />
                                                            </a>
                                                        ) }
                                                    </div>
                                                ) }
                                            </div>
                                        </article>
                                    );
                                } ) }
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
    icon: 'groups',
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
