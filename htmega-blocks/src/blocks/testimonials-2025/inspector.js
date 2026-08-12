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
    TabsControl,
    TabsContent,
    ColorControl,
    BorderControl,
    ShadowControl,
    DimensionsControl,
    PopoverControl,
    MediaUploadControl,
    FontFamilyControl,
} from '@components';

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

export default function Inspector( { attributes, setAttributes } ) {
    const {
        designStyle, layout, testimonialColumns,
        showSectionLabel, sectionLabelText,
        headline, headlineHighlight, headlineTag, description,
        testimonialItems,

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
        featuredCardBgColor, featuredCardShadow,
        featuredCardBorderType, featuredCardBorderWidth, featuredCardBorderColor,

        // Quote text styles
        styleQuoteColor, styleQuoteTypography,

        // Author name styles
        styleAuthorNameColor, styleAuthorNameTypography,

        // Author role styles
        styleAuthorRoleColor, styleAuthorCompanyColor, styleAuthorRoleTypography,

        // Avatar styles
        styleAvatarSize, styleAvatarBorderRadius,

        // Stars styles
        styleStarsColor, styleEmptyStarsColor,

        // Section Label styles
        styleLabelColor, styleLabelBgColor, styleLabelTypography,
        styleLabelRadius, styleLabelPadding,
    } = attributes;

    const isColumnar = layout === 'grid' || layout === 'masonry';

    // Helper to update a single field in a testimonial item
    const updateItem = ( index, field, value ) => {
        const next = ( testimonialItems || [] ).map( ( item, i ) =>
            i === index ? { ...item, [ field ]: value } : item
        );
        setAttributes( { testimonialItems: next } );
    };

    const addItem = () => {
        setAttributes( {
            testimonialItems: [
                ...( testimonialItems || [] ),
                {
                    quoteText: '',
                    rating: '5',
                    authorName: '',
                    authorRole: '',
                    authorCompany: '',
                    authorAvatar: '',
                    authorAvatarId: 0,
                    isFeatured: false,
                },
            ],
        } );
    };

    const removeItem = ( index ) => {
        setAttributes( {
            testimonialItems: ( testimonialItems || [] ).filter( ( _, i ) => i !== index ),
        } );
    };

    return (
        <Fragment>
            <InspectorTabsControl tabs={ [ 'general', 'styles' ] } />

            { /* ─── GENERAL TAB ─────────────────────────────── */ }
            <InspectorGeneralControls>

                <PanelBodySettings title={ __( 'Design & Layout', 'htmega-addons' ) } initialOpen={ true }>
                    <SelectControl
                        label={ __( 'Design Style', 'htmega-addons' ) }
                        value={ designStyle }
                        options={ [
                            { value: 'bento',  label: __( 'Bento Grid', 'htmega-addons' ) },
                            { value: 'glass',  label: __( 'Glassmorphism', 'htmega-addons' ) },
                            { value: 'dark',   label: __( 'Dark Minimal', 'htmega-addons' ) },
                            { value: 'aurora', label: __( 'Aurora', 'htmega-addons' ) },
                            { value: 'neo',    label: __( 'Neo-Brutalist', 'htmega-addons' ) },
                        ] }
                        onChange={ ( v ) => setAttributes( { designStyle: v } ) }
                    />
                    <SelectControl
                        label={ __( 'Layout', 'htmega-addons' ) }
                        value={ layout }
                        options={ [
                            { value: 'grid',     label: __( 'Grid', 'htmega-addons' ) },
                            { value: 'masonry',  label: __( 'Masonry', 'htmega-addons' ) },
                            { value: 'centered', label: __( 'Centered', 'htmega-addons' ) },
                        ] }
                        onChange={ ( v ) => setAttributes( { layout: v } ) }
                    />
                    { isColumnar && (
                        <SelectControl
                            label={ __( 'Columns', 'htmega-addons' ) }
                            value={ testimonialColumns }
                            options={ [
                                { value: '2', label: __( '2 Columns', 'htmega-addons' ) },
                                { value: '3', label: __( '3 Columns', 'htmega-addons' ) },
                                { value: '4', label: __( '4 Columns', 'htmega-addons' ) },
                            ] }
                            onChange={ ( v ) => setAttributes( { testimonialColumns: v } ) }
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
                            label={ __( 'Section Label', 'htmega-addons' ) }
                            value={ sectionLabelText }
                            onChange={ ( v ) => setAttributes( { sectionLabelText: v } ) }
                        />
                    ) }
                    <TextareaControl
                        label={ __( 'Headline', 'htmega-addons' ) }
                        value={ headline }
                        onChange={ ( v ) => setAttributes( { headline: v } ) }
                        help={ __( 'Use line breaks for multi-line headlines.', 'htmega-addons' ) }
                    />
                    <TextControl
                        label={ __( 'Highlight Word / Phrase', 'htmega-addons' ) }
                        value={ headlineHighlight }
                        onChange={ ( v ) => setAttributes( { headlineHighlight: v } ) }
                        help={ __( 'This word will receive accent styling.', 'htmega-addons' ) }
                    />
                    <SelectControl
                        label={ __( 'Headline Tag', 'htmega-addons' ) }
                        value={ headlineTag }
                        options={ [
                            { value: 'h1', label: 'H1' },
                            { value: 'h2', label: 'H2' },
                            { value: 'h3', label: 'H3' },
                        ] }
                        onChange={ ( v ) => setAttributes( { headlineTag: v } ) }
                    />
                    <TextareaControl
                        label={ __( 'Description', 'htmega-addons' ) }
                        value={ description }
                        onChange={ ( v ) => setAttributes( { description: v } ) }
                    />
                </PanelBodySettings>

                <PanelBodySettings title={ __( 'Testimonials', 'htmega-addons' ) }>
                    { ( testimonialItems || [] ).map( ( item, index ) => (
                        <PanelBodySettings
                            key={ index }
                            title={ item.authorName || `${ __( 'Testimonial', 'htmega-addons' ) } ${ index + 1 }` }
                        >
                            <TextareaControl
                                label={ __( 'Quote Text', 'htmega-addons' ) }
                                value={ item.quoteText || '' }
                                onChange={ ( v ) => updateItem( index, 'quoteText', v ) }
                            />
                            <SelectControl
                                label={ __( 'Star Rating', 'htmega-addons' ) }
                                value={ item.rating || '5' }
                                options={ [
                                    { value: '0', label: __( '0 — No stars', 'htmega-addons' ) },
                                    { value: '1', label: '1 ★' },
                                    { value: '2', label: '2 ★★' },
                                    { value: '3', label: '3 ★★★' },
                                    { value: '4', label: '4 ★★★★' },
                                    { value: '5', label: '5 ★★★★★' },
                                ] }
                                onChange={ ( v ) => updateItem( index, 'rating', v ) }
                            />
                            <TextControl
                                label={ __( 'Author Name', 'htmega-addons' ) }
                                value={ item.authorName || '' }
                                onChange={ ( v ) => updateItem( index, 'authorName', v ) }
                            />
                            <TextControl
                                label={ __( 'Role / Title', 'htmega-addons' ) }
                                value={ item.authorRole || '' }
                                onChange={ ( v ) => updateItem( index, 'authorRole', v ) }
                            />
                            <TextControl
                                label={ __( 'Company', 'htmega-addons' ) }
                                value={ item.authorCompany || '' }
                                onChange={ ( v ) => updateItem( index, 'authorCompany', v ) }
                            />
                            <MediaUploadControl
                                title={ __( 'Author Avatar', 'htmega-addons' ) }
                                ImageData={ { id: item.authorAvatarId || 0, url: item.authorAvatar || '' } }
                                onChange={ ( img ) => {
                                    const next = ( testimonialItems || [] ).map( ( it, i ) =>
                                        i === index
                                            ? { ...it, authorAvatar: img.url || '', authorAvatarId: img.id || 0 }
                                            : it
                                    );
                                    setAttributes( { testimonialItems: next } );
                                } }
                            />
                            <ToggleControl
                                label={ __( 'Featured', 'htmega-addons' ) }
                                checked={ !! item.isFeatured }
                                onChange={ ( v ) => updateItem( index, 'isFeatured', v ) }
                            />
                            <button
                                className="components-button is-destructive is-small"
                                style={ { marginTop: '8px' } }
                                onClick={ () => removeItem( index ) }
                            >
                                { __( 'Remove', 'htmega-addons' ) }
                            </button>
                        </PanelBodySettings>
                    ) ) }
                    <button
                        className="components-button is-primary is-small"
                        style={ { marginTop: '12px', width: '100%' } }
                        onClick={ addItem }
                    >
                        { __( '+ Add Testimonial', 'htmega-addons' ) }
                    </button>
                </PanelBodySettings>

            </InspectorGeneralControls>

            { /* ─── STYLES TAB ─────────────────────────────── */ }
            <InspectorStyleControls>

                { /* 1. Section */ }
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

                { /* 2. Section Label */ }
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

                { /* 4. Testimonial Cards */ }
                <PanelBodySettings title={ __( 'Testimonial Cards', 'htmega-addons' ) }>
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

                { /* 5. Featured Card */ }
                <PanelBodySettings title={ __( 'Featured Card', 'htmega-addons' ) }>
                    <ColorControl
                        label={ __( 'Background', 'htmega-addons' ) }
                        color={ featuredCardBgColor }
                        onChangeColor={ ( v ) => setAttributes( { featuredCardBgColor: v } ) }
                    />
                    <BorderControl
                        values={ { borderType: featuredCardBorderType, borderWidth: featuredCardBorderWidth, borderColor: featuredCardBorderColor } }
                        attributeKeys={ { borderType: 'featuredCardBorderType', borderWidth: 'featuredCardBorderWidth', borderColor: 'featuredCardBorderColor' } }
                        setAttributes={ setAttributes }
                    />
                    <ShadowControl
                        label={ __( 'Featured Box Shadow', 'htmega-addons' ) }
                        value={ featuredCardShadow }
                        attributesKey="featuredCardShadow"
                        setAttributes={ setAttributes }
                    />
                </PanelBodySettings>

                { /* 6. Quote Text */ }
                <PanelBodySettings title={ __( 'Quote Text', 'htmega-addons' ) }>
                    <TypographyFields
                        typo={ styleQuoteTypography }
                        attrKey="styleQuoteTypography"
                        setAttributes={ setAttributes }
                    />
                    <ColorControl
                        label={ __( 'Color', 'htmega-addons' ) }
                        color={ styleQuoteColor }
                        onChangeColor={ ( v ) => setAttributes( { styleQuoteColor: v } ) }
                    />
                </PanelBodySettings>

                { /* 6. Author */ }
                <PanelBodySettings title={ __( 'Author', 'htmega-addons' ) }>
                    <p className="htmega-component-label" style={ { marginTop: '4px', marginBottom: '8px', fontWeight: 600 } }>{ __( 'Avatar', 'htmega-addons' ) }</p>
                    <RangeControl
                        label={ __( 'Avatar Size', 'htmega-addons' ) }
                        value={ styleAvatarSize || 0 }
                        onChange={ ( v ) => setAttributes( { styleAvatarSize: v || 0 } ) }
                        min={ 20 }
                        max={ 120 }
                        allowReset
                    />
                    <DimensionsControl
                        label={ __( 'Avatar Border Radius', 'htmega-addons' ) }
                        dimensions={ styleAvatarBorderRadius }
                        attributesKey="styleAvatarBorderRadius"
                        setAttributes={ setAttributes }
                    />
                    <p className="htmega-component-label" style={ { marginTop: '16px', marginBottom: '8px', fontWeight: 600 } }>{ __( 'Author Name', 'htmega-addons' ) }</p>
                    <TypographyFields
                        typo={ styleAuthorNameTypography }
                        attrKey="styleAuthorNameTypography"
                        setAttributes={ setAttributes }
                    />
                    <ColorControl
                        label={ __( 'Color', 'htmega-addons' ) }
                        color={ styleAuthorNameColor }
                        onChangeColor={ ( v ) => setAttributes( { styleAuthorNameColor: v } ) }
                    />
                    <p className="htmega-component-label" style={ { marginTop: '16px', marginBottom: '8px', fontWeight: 600 } }>{ __( 'Role / Company', 'htmega-addons' ) }</p>
                    <TypographyFields
                        typo={ styleAuthorRoleTypography }
                        attrKey="styleAuthorRoleTypography"
                        setAttributes={ setAttributes }
                    />
                    <ColorControl
                        label={ __( 'Role Color', 'htmega-addons' ) }
                        color={ styleAuthorRoleColor }
                        onChangeColor={ ( v ) => setAttributes( { styleAuthorRoleColor: v } ) }
                    />
                    <ColorControl
                        label={ __( 'Company Color', 'htmega-addons' ) }
                        color={ styleAuthorCompanyColor }
                        onChangeColor={ ( v ) => setAttributes( { styleAuthorCompanyColor: v } ) }
                    />
                </PanelBodySettings>

                { /* 8. Stars */ }
                <PanelBodySettings title={ __( 'Stars', 'htmega-addons' ) }>
                    <ColorControl
                        label={ __( 'Filled Star Color', 'htmega-addons' ) }
                        color={ styleStarsColor }
                        onChangeColor={ ( v ) => setAttributes( { styleStarsColor: v } ) }
                    />
                    <ColorControl
                        label={ __( 'Empty Star Color', 'htmega-addons' ) }
                        color={ styleEmptyStarsColor }
                        onChangeColor={ ( v ) => setAttributes( { styleEmptyStarsColor: v } ) }
                    />
                </PanelBodySettings>

            </InspectorStyleControls>
        </Fragment>
    );
}
