import { __ } from '@wordpress/i18n';
import { Fragment } from '@wordpress/element';
import {
    SelectControl,
    TextControl,
    TextareaControl,
    ToggleControl,
    RangeControl,
    __experimentalUnitControl as UnitControl,
} from '@wordpress/components';
import {
    InspectorTabsControl,
    InspectorGeneralControls,
    InspectorStyleControls,
    PanelBodySettings,
    ColorControl,
    BorderControl,
    ShadowControl,
    DimensionsControl,
    PopoverControl,
    MediaUploadControl,
    FontFamilyControl,
} from '@components';

// ── Shared constants ──────────────────────────────────────────

const FONT_WEIGHT_OPTIONS = [
    { value: '',    label: __( 'Default', 'htmega-addons' ) },
    { value: '300', label: '300 — Light' },
    { value: '400', label: '400 — Normal' },
    { value: '500', label: '500 — Medium' },
    { value: '600', label: '600 — Semi Bold' },
    { value: '700', label: '700 — Bold' },
    { value: '800', label: '800 — Extra Bold' },
    { value: '900', label: '900 — Black' },
];

const FONT_UNIT_OPTIONS = [
    { value: 'px',  label: 'px' },
    { value: 'em',  label: 'em' },
    { value: 'rem', label: 'rem' },
    { value: 'vw',  label: 'vw' },
];

const TRANSFORM_OPTIONS = [
    { value: '',           label: __( 'None', 'htmega-addons' ) },
    { value: 'uppercase',  label: __( 'Uppercase', 'htmega-addons' ) },
    { value: 'lowercase',  label: __( 'Lowercase', 'htmega-addons' ) },
    { value: 'capitalize', label: __( 'Capitalize', 'htmega-addons' ) },
];

// ── TypographyFields component ────────────────────────────────

const TypographyFields = ( { typo = {}, attrKey, setAttributes } ) => {
    const update = ( field, value ) => setAttributes( { [ attrKey ]: { ...typo, [ field ]: value } } );
    return (
        <PopoverControl label={ __( 'Typography', 'htmega-addons' ) } icon="edit" iconSize={ 18 }>
            <FontFamilyControl
                value={ typo?.family || '' }
                onChange={ ( v ) => update( 'family', v ) }
            />
            <RangeControl
                label={ __( 'Size', 'htmega-addons' ) }
                value={ parseFloat( typo?.size ) || undefined }
                onChange={ ( v ) => update( 'size', v !== undefined ? String( v ) : '' ) }
                min={ 1 } max={ 200 } step={ 1 }
            />
            <SelectControl
                label={ __( 'Unit', 'htmega-addons' ) }
                value={ typo?.sizeUnit || 'px' }
                options={ FONT_UNIT_OPTIONS }
                onChange={ ( v ) => update( 'sizeUnit', v ) }
            />
            <SelectControl
                label={ __( 'Weight', 'htmega-addons' ) }
                value={ typo?.weight || '' }
                options={ FONT_WEIGHT_OPTIONS }
                onChange={ ( v ) => update( 'weight', v ) }
            />
            <RangeControl
                label={ __( 'Line Height', 'htmega-addons' ) }
                value={ parseFloat( typo?.lineHeight ) || undefined }
                onChange={ ( v ) => update( 'lineHeight', v !== undefined ? String( v ) : '' ) }
                min={ 0.5 } max={ 5 } step={ 0.1 }
            />
            <RangeControl
                label={ __( 'Letter Spacing (px)', 'htmega-addons' ) }
                value={ parseFloat( typo?.letterSpacing ) || undefined }
                onChange={ ( v ) => update( 'letterSpacing', v !== undefined ? String( v ) : '' ) }
                min={ -5 } max={ 20 } step={ 0.5 }
            />
            <SelectControl
                label={ __( 'Transform', 'htmega-addons' ) }
                value={ typo?.transform || '' }
                options={ TRANSFORM_OPTIONS }
                onChange={ ( v ) => update( 'transform', v ) }
            />
        </PopoverControl>
    );
};

// ── Inspector component ───────────────────────────────────────

export default function Inspector( { attributes, setAttributes } ) {
    const {
        // Content
        designStyle, layout, teamColumns,
        showSectionLabel, sectionLabelText,
        headline, headlineHighlight, headlineTag, description,
        teamMembers,

        // Section styles
        styleSectionBgColor, styleSectionBgGradient,
        styleSectionPadding, styleSectionBorderRadius, styleSectionShadow,
        sectionBorderType, sectionBorderWidth, sectionBorderColor,
        styleContainerMaxWidth,

        // Headline styles
        styleHeadlineColor, styleHeadlineHighlightColor, styleHeadlineHighlightGradient,
        styleHeadlineTypography, styleHeadlineMargin,

        // Description styles
        styleDescColor, styleDescTypography,

        // Card styles
        styleCardBgColor, styleCardBorderRadius, styleCardShadow,
        cardBorderType, cardBorderWidth, cardBorderColor,

        // Member Name styles
        styleMemberNameColor, styleMemberNameTypography,

        // Member Role styles
        styleMemberRoleColor, styleMemberRoleTypography,

        // Department Tag styles
        styleDeptTagColor, styleDeptTagBgColor, styleDeptTagTypography, styleDeptTagRadius,

        // Social Icons styles
        styleSocialIconColor, styleSocialIconHoverColor, styleSocialIconSize, styleSocialIconBgColor,

        // Section Label styles
        styleLabelColor, styleLabelBgColor, styleLabelTypography,
        styleLabelRadius, styleLabelPadding,
    } = attributes;

    const isGridOrFeatured = layout === 'grid' || layout === 'featured';

    // Helper to update a single team member field
    const updateMember = ( index, field, value ) => {
        const updated = ( teamMembers || [] ).map( ( m, i ) =>
            i === index ? { ...m, [ field ]: value } : m
        );
        setAttributes( { teamMembers: updated } );
    };

    const addMember = () => {
        setAttributes( {
            teamMembers: [
                ...( teamMembers || [] ),
                {
                    memberName:       __( 'Team Member', 'htmega-addons' ),
                    memberRole:       __( 'Product Designer', 'htmega-addons' ),
                    memberBio:        '',
                    memberDepartment: '',
                    memberPhotoId:    0,
                    memberPhotoUrl:   '',
                    memberPhotoAlt:   '',
                    socialLinkedin:   '',
                    socialTwitter:    '',
                    socialGithub:     '',
                    isFeatured:       false,
                },
            ],
        } );
    };

    const removeMember = ( index ) => {
        setAttributes( {
            teamMembers: ( teamMembers || [] ).filter( ( _, i ) => i !== index ),
        } );
    };

    return (
        <Fragment>
            <InspectorTabsControl tabs={ [ 'general', 'styles' ] } />

            { /* ─── GENERAL TAB ────────────────────────────────── */ }
            <InspectorGeneralControls>

                <PanelBodySettings title={ __( 'Design & Layout', 'htmega-addons' ) } initialOpen={ true }>
                    <SelectControl
                        label={ __( 'Design Style', 'htmega-addons' ) }
                        value={ designStyle }
                        options={ [
                            { value: 'bento',  label: __( 'Bento Grid',    'htmega-addons' ) },
                            { value: 'glass',  label: __( 'Glassmorphism', 'htmega-addons' ) },
                            { value: 'dark',   label: __( 'Dark Minimal',  'htmega-addons' ) },
                            { value: 'aurora', label: __( 'Aurora',        'htmega-addons' ) },
                            { value: 'neo',    label: __( 'Neo-Brutalist', 'htmega-addons' ) },
                        ] }
                        onChange={ ( v ) => setAttributes( { designStyle: v } ) }
                    />
                    <SelectControl
                        label={ __( 'Layout', 'htmega-addons' ) }
                        value={ layout }
                        options={ [
                            { value: 'grid',     label: __( 'Grid',     'htmega-addons' ) },
                            { value: 'list',     label: __( 'List',     'htmega-addons' ) },
                            { value: 'featured', label: __( 'Featured', 'htmega-addons' ) },
                        ] }
                        onChange={ ( v ) => setAttributes( { layout: v } ) }
                    />
                    { isGridOrFeatured && (
                        <SelectControl
                            label={ __( 'Columns', 'htmega-addons' ) }
                            value={ teamColumns }
                            options={ [
                                { value: '2', label: __( '2 Columns', 'htmega-addons' ) },
                                { value: '3', label: __( '3 Columns', 'htmega-addons' ) },
                                { value: '4', label: __( '4 Columns', 'htmega-addons' ) },
                            ] }
                            onChange={ ( v ) => setAttributes( { teamColumns: v } ) }
                        />
                    ) }
                </PanelBodySettings>

                <PanelBodySettings title={ __( 'Section Header', 'htmega-addons' ) }>
                    <ToggleControl
                        label={ __( 'Show Section Label', 'htmega-addons' ) }
                        checked={ showSectionLabel }
                        onChange={ ( v ) => setAttributes( { showSectionLabel: v } ) }
                    />
                    { showSectionLabel && (
                        <TextControl
                            label={ __( 'Label Text', 'htmega-addons' ) }
                            value={ sectionLabelText }
                            onChange={ ( v ) => setAttributes( { sectionLabelText: v } ) }
                        />
                    ) }
                    <TextareaControl
                        label={ __( 'Headline', 'htmega-addons' ) }
                        value={ headline }
                        onChange={ ( v ) => setAttributes( { headline: v } ) }
                    />
                    <TextControl
                        label={ __( 'Headline Highlight', 'htmega-addons' ) }
                        value={ headlineHighlight }
                        onChange={ ( v ) => setAttributes( { headlineHighlight: v } ) }
                        help={ __( 'Word or phrase within the headline to accent with colour.', 'htmega-addons' ) }
                    />
                    <SelectControl
                        label={ __( 'HTML Tag', 'htmega-addons' ) }
                        value={ headlineTag }
                        options={ [
                            { value: 'h1', label: 'H1' },
                            { value: 'h2', label: 'H2' },
                            { value: 'h3', label: 'H3' },
                            { value: 'h4', label: 'H4' },
                        ] }
                        onChange={ ( v ) => setAttributes( { headlineTag: v } ) }
                    />
                    <TextareaControl
                        label={ __( 'Description', 'htmega-addons' ) }
                        value={ description }
                        onChange={ ( v ) => setAttributes( { description: v } ) }
                    />
                </PanelBodySettings>

                <PanelBodySettings title={ __( 'Team Members', 'htmega-addons' ) }>
                    { ( teamMembers || [] ).map( ( member, index ) => (
                        <PanelBodySettings
                            key={ index }
                            title={ member.memberName || __( 'Team Member', 'htmega-addons' ) }
                        >
                            <MediaUploadControl
                                title={ __( 'Photo', 'htmega-addons' ) }
                                ImageData={ { id: member.memberPhotoId || 0, url: member.memberPhotoUrl || '' } }
                                onChange={ ( img ) => {
                                    const updated = ( teamMembers || [] ).map( ( m, i ) =>
                                        i === index
                                            ? { ...m, memberPhotoId: img.id || 0, memberPhotoUrl: img.url || '', memberPhotoAlt: img.alt || '' }
                                            : m
                                    );
                                    setAttributes( { teamMembers: updated } );
                                } }
                            />
                            <TextControl
                                label={ __( 'Name', 'htmega-addons' ) }
                                value={ member.memberName || '' }
                                onChange={ ( v ) => updateMember( index, 'memberName', v ) }
                            />
                            <TextControl
                                label={ __( 'Role / Title', 'htmega-addons' ) }
                                value={ member.memberRole || '' }
                                onChange={ ( v ) => updateMember( index, 'memberRole', v ) }
                            />
                            <TextareaControl
                                label={ __( 'Short Bio', 'htmega-addons' ) }
                                value={ member.memberBio || '' }
                                onChange={ ( v ) => updateMember( index, 'memberBio', v ) }
                                rows={ 3 }
                            />
                            <TextControl
                                label={ __( 'Department Tag', 'htmega-addons' ) }
                                value={ member.memberDepartment || '' }
                                onChange={ ( v ) => updateMember( index, 'memberDepartment', v ) }
                                placeholder={ __( 'e.g. Engineering', 'htmega-addons' ) }
                            />
                            <TextControl
                                label={ __( 'LinkedIn URL', 'htmega-addons' ) }
                                value={ member.socialLinkedin || '' }
                                onChange={ ( v ) => updateMember( index, 'socialLinkedin', v ) }
                                placeholder="https://linkedin.com/in/username"
                            />
                            <TextControl
                                label={ __( 'X / Twitter URL', 'htmega-addons' ) }
                                value={ member.socialTwitter || '' }
                                onChange={ ( v ) => updateMember( index, 'socialTwitter', v ) }
                                placeholder="https://twitter.com/username"
                            />
                            <TextControl
                                label={ __( 'GitHub URL', 'htmega-addons' ) }
                                value={ member.socialGithub || '' }
                                onChange={ ( v ) => updateMember( index, 'socialGithub', v ) }
                                placeholder="https://github.com/username"
                            />
                            <ToggleControl
                                label={ __( 'Featured Member', 'htmega-addons' ) }
                                checked={ !! member.isFeatured }
                                onChange={ ( v ) => updateMember( index, 'isFeatured', v ) }
                            />
                            <button
                                type="button"
                                className="components-button is-destructive is-small"
                                style={ { marginTop: '8px' } }
                                onClick={ () => removeMember( index ) }
                            >
                                { __( 'Remove Member', 'htmega-addons' ) }
                            </button>
                        </PanelBodySettings>
                    ) ) }
                    <button
                        type="button"
                        className="components-button is-secondary is-small"
                        style={ { marginTop: '8px', width: '100%' } }
                        onClick={ addMember }
                    >
                        { __( '+ Add Team Member', 'htmega-addons' ) }
                    </button>
                </PanelBodySettings>

            </InspectorGeneralControls>

            { /* ─── STYLES TAB ──────────────────────────────────── */ }
            <InspectorStyleControls>

                { /* 0. Section */ }
                <PanelBodySettings title={ __( 'Section', 'htmega-addons' ) } initialOpen={ true }>
                    <ColorControl
                        label={ __( 'Background Color', 'htmega-addons' ) }
                        color={ styleSectionBgColor }
                        gradient={ styleSectionBgGradient || undefined }
                        onChangeColor={ ( v ) => setAttributes( { styleSectionBgColor: v || '', styleSectionBgGradient: '' } ) }
                        onChangeGradient={ ( v ) => setAttributes( { styleSectionBgGradient: v || '', styleSectionBgColor: '' } ) }
                        reset={ !! ( styleSectionBgColor || styleSectionBgGradient ) }
                        onReset={ () => setAttributes( { styleSectionBgColor: '', styleSectionBgGradient: '' } ) }
                    />
                    <DimensionsControl
                        label={ __( 'Padding', 'htmega-addons' ) }
                        dimensions={ styleSectionPadding }
                        attributesKey="styleSectionPadding"
                        setAttributes={ setAttributes }
                    />
                    <BorderControl
                        values={ { borderType: sectionBorderType, borderWidth: sectionBorderWidth, borderColor: sectionBorderColor } }
                        attributeKeys={ { borderType: 'sectionBorderType', borderWidth: 'sectionBorderWidth', borderColor: 'sectionBorderColor' } }
                        setAttributes={ setAttributes }
                    />
                    <DimensionsControl
                        label={ __( 'Border Radius', 'htmega-addons' ) }
                        dimensions={ styleSectionBorderRadius }
                        attributesKey="styleSectionBorderRadius"
                        setAttributes={ setAttributes }
                    />
                    <ShadowControl
                        value={ styleSectionShadow }
                        attributesKey="styleSectionShadow"
                        setAttributes={ setAttributes }
                    />
                    <UnitControl
                        label={ __( 'Content Max Width', 'htmega-addons' ) }
                        value={ styleContainerMaxWidth || '' }
                        onChange={ ( v ) => setAttributes( { styleContainerMaxWidth: v || '' } ) }
                        units={ [
                            { value: 'px',  label: 'px',  default: 1200 },
                            { value: '%',   label: '%',   default: 80 },
                            { value: 'vw',  label: 'vw',  default: 80 },
                            { value: 'rem', label: 'rem', default: 75 },
                        ] }
                        min={ 0 }
                    />
                </PanelBodySettings>

                { /* 1. Section Label */ }
                <PanelBodySettings title={ __( 'Section Label', 'htmega-addons' ) }>
                    <TypographyFields
                        typo={ styleLabelTypography }
                        attrKey="styleLabelTypography"
                        setAttributes={ setAttributes }
                    />
                    <ColorControl
                        label={ __( 'Color', 'htmega-addons' ) }
                        color={ styleLabelColor }
                        onChangeColor={ ( v ) => setAttributes( { styleLabelColor: v } ) }
                    />
                    <ColorControl
                        label={ __( 'Background Color', 'htmega-addons' ) }
                        color={ styleLabelBgColor }
                        onChangeColor={ ( v ) => setAttributes( { styleLabelBgColor: v } ) }
                    />
                    <DimensionsControl
                        label={ __( 'Border Radius', 'htmega-addons' ) }
                        dimensions={ styleLabelRadius }
                        attributesKey="styleLabelRadius"
                        setAttributes={ setAttributes }
                    />
                    <DimensionsControl
                        label={ __( 'Padding', 'htmega-addons' ) }
                        dimensions={ styleLabelPadding }
                        attributesKey="styleLabelPadding"
                        setAttributes={ setAttributes }
                    />
                </PanelBodySettings>

                { /* 2. Headline */ }
                <PanelBodySettings title={ __( 'Headline', 'htmega-addons' ) }>
                    <TypographyFields
                        typo={ styleHeadlineTypography }
                        attrKey="styleHeadlineTypography"
                        setAttributes={ setAttributes }
                    />
                    <ColorControl
                        label={ __( 'Color', 'htmega-addons' ) }
                        color={ styleHeadlineColor }
                        onChangeColor={ ( v ) => setAttributes( { styleHeadlineColor: v } ) }
                    />
                    <DimensionsControl
                        label={ __( 'Margin', 'htmega-addons' ) }
                        dimensions={ styleHeadlineMargin }
                        attributesKey="styleHeadlineMargin"
                        setAttributes={ setAttributes }
                    />
                    <p className="htmega-component-label" style={ { marginTop: '12px', marginBottom: '4px', fontWeight: 600 } }>
                        { __( 'Highlight Word', 'htmega-addons' ) }
                    </p>
                    <ColorControl
                        label={ __( 'Highlight Color / Gradient', 'htmega-addons' ) }
                        color={ styleHeadlineHighlightColor }
                        gradient={ styleHeadlineHighlightGradient || undefined }
                        onChangeColor={ ( v ) => setAttributes( { styleHeadlineHighlightColor: v || '', styleHeadlineHighlightGradient: '' } ) }
                        onChangeGradient={ ( v ) => setAttributes( { styleHeadlineHighlightGradient: v || '', styleHeadlineHighlightColor: '' } ) }
                        reset={ !! ( styleHeadlineHighlightColor || styleHeadlineHighlightGradient ) }
                        onReset={ () => setAttributes( { styleHeadlineHighlightColor: '', styleHeadlineHighlightGradient: '' } ) }
                    />
                </PanelBodySettings>

                { /* 3. Description */ }
                <PanelBodySettings title={ __( 'Description', 'htmega-addons' ) }>
                    <TypographyFields
                        typo={ styleDescTypography }
                        attrKey="styleDescTypography"
                        setAttributes={ setAttributes }
                    />
                    <ColorControl
                        label={ __( 'Color', 'htmega-addons' ) }
                        color={ styleDescColor }
                        onChangeColor={ ( v ) => setAttributes( { styleDescColor: v } ) }
                    />
                </PanelBodySettings>

                { /* 4. Member Cards */ }
                <PanelBodySettings title={ __( 'Member Cards', 'htmega-addons' ) }>
                    <ColorControl
                        label={ __( 'Card Background', 'htmega-addons' ) }
                        color={ styleCardBgColor }
                        onChangeColor={ ( v ) => setAttributes( { styleCardBgColor: v } ) }
                    />
                    <BorderControl
                        values={ { borderType: cardBorderType, borderWidth: cardBorderWidth, borderColor: cardBorderColor } }
                        attributeKeys={ { borderType: 'cardBorderType', borderWidth: 'cardBorderWidth', borderColor: 'cardBorderColor' } }
                        setAttributes={ setAttributes }
                    />
                    <DimensionsControl
                        label={ __( 'Border Radius', 'htmega-addons' ) }
                        dimensions={ styleCardBorderRadius }
                        attributesKey="styleCardBorderRadius"
                        setAttributes={ setAttributes }
                    />
                    <ShadowControl
                        value={ styleCardShadow }
                        attributesKey="styleCardShadow"
                        setAttributes={ setAttributes }
                    />
                </PanelBodySettings>

                { /* 5. Member Name */ }
                <PanelBodySettings title={ __( 'Member Name', 'htmega-addons' ) }>
                    <TypographyFields
                        typo={ styleMemberNameTypography }
                        attrKey="styleMemberNameTypography"
                        setAttributes={ setAttributes }
                    />
                    <ColorControl
                        label={ __( 'Color', 'htmega-addons' ) }
                        color={ styleMemberNameColor }
                        onChangeColor={ ( v ) => setAttributes( { styleMemberNameColor: v } ) }
                    />
                </PanelBodySettings>

                { /* 6. Member Role */ }
                <PanelBodySettings title={ __( 'Member Role', 'htmega-addons' ) }>
                    <TypographyFields
                        typo={ styleMemberRoleTypography }
                        attrKey="styleMemberRoleTypography"
                        setAttributes={ setAttributes }
                    />
                    <ColorControl
                        label={ __( 'Color', 'htmega-addons' ) }
                        color={ styleMemberRoleColor }
                        onChangeColor={ ( v ) => setAttributes( { styleMemberRoleColor: v } ) }
                    />
                </PanelBodySettings>

                { /* 7. Department Tag */ }
                <PanelBodySettings title={ __( 'Department Tag', 'htmega-addons' ) }>
                    <TypographyFields
                        typo={ styleDeptTagTypography }
                        attrKey="styleDeptTagTypography"
                        setAttributes={ setAttributes }
                    />
                    <ColorControl
                        label={ __( 'Text Color', 'htmega-addons' ) }
                        color={ styleDeptTagColor }
                        onChangeColor={ ( v ) => setAttributes( { styleDeptTagColor: v } ) }
                    />
                    <ColorControl
                        label={ __( 'Background Color', 'htmega-addons' ) }
                        color={ styleDeptTagBgColor }
                        onChangeColor={ ( v ) => setAttributes( { styleDeptTagBgColor: v } ) }
                    />
                    <DimensionsControl
                        label={ __( 'Border Radius', 'htmega-addons' ) }
                        dimensions={ styleDeptTagRadius }
                        attributesKey="styleDeptTagRadius"
                        setAttributes={ setAttributes }
                    />
                </PanelBodySettings>

                { /* 8. Social Icons */ }
                <PanelBodySettings title={ __( 'Social Icons', 'htmega-addons' ) }>
                    <ColorControl
                        label={ __( 'Icon Color', 'htmega-addons' ) }
                        color={ styleSocialIconColor }
                        onChangeColor={ ( v ) => setAttributes( { styleSocialIconColor: v } ) }
                    />
                    <ColorControl
                        label={ __( 'Icon Hover Color', 'htmega-addons' ) }
                        color={ styleSocialIconHoverColor }
                        onChangeColor={ ( v ) => setAttributes( { styleSocialIconHoverColor: v } ) }
                    />
                    <RangeControl
                        label={ __( 'Icon Size (px)', 'htmega-addons' ) }
                        value={ styleSocialIconSize || 0 }
                        onChange={ ( v ) => setAttributes( { styleSocialIconSize: v } ) }
                        min={ 0 } max={ 48 } step={ 1 }
                    />
                    <ColorControl
                        label={ __( 'Icon Circle Background', 'htmega-addons' ) }
                        color={ styleSocialIconBgColor }
                        onChangeColor={ ( v ) => setAttributes( { styleSocialIconBgColor: v } ) }
                    />
                </PanelBodySettings>

            </InspectorStyleControls>
        </Fragment>
    );
}
