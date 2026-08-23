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
    IconControl,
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
        designStyle, layout, featureColumns,
        showSectionLabel, sectionLabelText,
        headline, headlineHighlight, headlineTag,
        description,
        featureItems,
        aboutImageId, aboutImageUrl,
        aboutImageSize,
        showFloatingBadge, floatingStatNumber, floatingStatLabel,
        showCta, ctaText, ctaUrl, ctaTarget, ctaIcon,

        styleAccentColor, styleSectionBgColor, styleSectionBgGradient,
        styleContainerMaxWidth,
        styleSectionPadding, styleSectionBorderRadius, styleSectionShadow,
        sectionBorderType, sectionBorderWidth, sectionBorderColor,

        styleHeadlineColor, styleHeadlineHighlightColor, styleHeadlineHighlightGradient,
        styleHeadlineTypography, styleHeadlineMargin,

        styleDescColor, styleDescTypography,

        styleCardBgColor, styleCardShadow,
        cardBorderType, cardBorderWidth, cardBorderColor,
        styleCardBorderRadius,

        styleIconColor, styleIconSize,

        styleFeatureTitleColor, styleFeatureTitleTypography,
        styleFeatureDescColor, styleFeatureDescTypography,

        styleCtaBgColor, styleCtaBgGradient, styleCtaTextColor,
        styleCtaHoverBgColor, styleCtaHoverBgGradient, styleCtaHoverTextColor,
        styleCtaBorderRadius, styleCtaShadow,
        ctaBorderType, ctaBorderWidth, ctaBorderColor,
        ctaHoverBorderType, ctaHoverBorderWidth, ctaHoverBorderColor,
        styleCtaTypography,

        styleImageBorderRadius, styleImageShadow,
        imageBorderType, imageBorderWidth, imageBorderColor,

        styleFloatBadgeBgColor, styleFloatBadgeNumberColor, styleFloatBadgeLabelColor,
        styleFloatBadgeRadius,
        styleFloatBadgeNumberTypography, styleFloatBadgeLabelTypography,

        styleLabelColor, styleLabelBgColor, styleLabelTypography,
        styleLabelRadius, styleLabelPadding,
    } = attributes;

    const isSplit = layout === 'split-left' || layout === 'split-right';

    const updateFeatureItem = ( idx, key, value ) => {
        const next = ( featureItems || [] ).map( ( item, i ) =>
            i === idx ? { ...item, [ key ]: value } : item
        );
        setAttributes( { featureItems: next } );
    };

    const removeFeatureItem = ( idx ) => {
        setAttributes( { featureItems: ( featureItems || [] ).filter( ( _, i ) => i !== idx ) } );
    };

    const addFeatureItem = () => {
        setAttributes( {
            featureItems: ( featureItems || [] ).concat( [ {
                icon: 'fas fa-star',
                title: __( 'New Feature', 'htmega-addons' ),
                description: __( 'Describe this feature here.', 'htmega-addons' ),
            } ] ),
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
                            { value: 'split-left',   label: __( 'Split — Text Left',  'htmega-addons' ) },
                            { value: 'split-right',  label: __( 'Split — Text Right', 'htmega-addons' ) },
                            { value: 'centered',     label: __( 'Centered / Stacked', 'htmega-addons' ) },
                            { value: 'feature-grid', label: __( 'Feature Grid',       'htmega-addons' ) },
                        ] }
                        onChange={ ( v ) => setAttributes( { layout: v } ) }
                    />
                    <SelectControl
                        label={ __( 'Feature Columns', 'htmega-addons' ) }
                        value={ featureColumns }
                        options={ [
                            { value: '1', label: __( '1 Column',  'htmega-addons' ) },
                            { value: '2', label: __( '2 Columns', 'htmega-addons' ) },
                            { value: '3', label: __( '3 Columns', 'htmega-addons' ) },
                        ] }
                        onChange={ ( v ) => setAttributes( { featureColumns: v } ) }
                    />
                </PanelBodySettings>

                <PanelBodySettings title={ __( 'Section Header', 'htmega-addons' ) }>
                    <ToggleControl
                        label={ __( 'Show Section Label', 'htmega-addons' ) }
                        checked={ showSectionLabel }
                        onChange={ ( v ) => setAttributes( { showSectionLabel: v } ) }
                    />
                    { showSectionLabel && (
                        <TextControl
                            label={ __( 'Section Label Text', 'htmega-addons' ) }
                            value={ sectionLabelText }
                            onChange={ ( v ) => setAttributes( { sectionLabelText: v } ) }
                        />
                    ) }
                    <TextareaControl
                        label={ __( 'Headline', 'htmega-addons' ) }
                        help={ __( 'Use a new line to split the headline into two rows.', 'htmega-addons' ) }
                        value={ headline }
                        rows={ 3 }
                        onChange={ ( v ) => setAttributes( { headline: v } ) }
                    />
                    <TextControl
                        label={ __( 'Highlighted Word(s)', 'htmega-addons' ) }
                        help={ __( 'These words will be styled with the accent color/gradient.', 'htmega-addons' ) }
                        value={ headlineHighlight }
                        onChange={ ( v ) => setAttributes( { headlineHighlight: v } ) }
                    />
                    <SelectControl
                        label={ __( 'HTML Tag', 'htmega-addons' ) }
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
                        rows={ 4 }
                        onChange={ ( v ) => setAttributes( { description: v } ) }
                    />
                </PanelBodySettings>

                <PanelBodySettings title={ __( 'Feature Items', 'htmega-addons' ) }>
                    { ( featureItems || [] ).map( ( item, idx ) => (
                        <div
                            key={ `feature-${ idx }` }
                            style={ { border: '1px solid #ddd', borderRadius: '4px', padding: '12px', marginBottom: '8px', background: '#fafafa' } }
                        >
                            <div style={ { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' } }>
                                <strong style={ { fontSize: '12px', color: '#555' } }>
                                    { `#${ idx + 1 } ${ item.title || __( '(untitled)', 'htmega-addons' ) }` }
                                </strong>
                                <button
                                    type="button"
                                    style={ { background: 'none', border: 'none', cursor: 'pointer', color: '#cc0000', fontSize: '12px' } }
                                    onClick={ () => removeFeatureItem( idx ) }
                                >
                                    { __( '✕ Remove', 'htmega-addons' ) }
                                </button>
                            </div>
                            <IconControl
                                label={ __( 'Icon', 'htmega-addons' ) }
                                value={ item.icon || '' }
                                onChange={ ( v ) => updateFeatureItem( idx, 'icon', v ) }
                            />
                            <TextControl
                                label={ __( 'Title', 'htmega-addons' ) }
                                value={ item.title || '' }
                                onChange={ ( v ) => updateFeatureItem( idx, 'title', v ) }
                            />
                            <TextareaControl
                                label={ __( 'Description', 'htmega-addons' ) }
                                value={ item.description || '' }
                                rows={ 2 }
                                onChange={ ( v ) => updateFeatureItem( idx, 'description', v ) }
                            />
                        </div>
                    ) ) }
                    <button
                        type="button"
                        style={ { marginTop: '8px', width: '100%', padding: '8px', cursor: 'pointer', border: '1px solid #ccc', background: '#f0f0f0', borderRadius: '4px' } }
                        onClick={ addFeatureItem }
                    >
                        { __( '+ Add Feature', 'htmega-addons' ) }
                    </button>
                </PanelBodySettings>

                <PanelBodySettings title={ __( 'CTA Button', 'htmega-addons' ) }>
                    <ToggleControl
                        label={ __( 'Show CTA Button', 'htmega-addons' ) }
                        checked={ showCta }
                        onChange={ ( v ) => setAttributes( { showCta: v } ) }
                    />
                    { showCta && (
                        <Fragment>
                            <TextControl
                                label={ __( 'Button Text', 'htmega-addons' ) }
                                value={ ctaText }
                                onChange={ ( v ) => setAttributes( { ctaText: v } ) }
                            />
                            <TextControl
                                label={ __( 'Button URL', 'htmega-addons' ) }
                                value={ ctaUrl }
                                onChange={ ( v ) => setAttributes( { ctaUrl: v } ) }
                            />
                            <ToggleControl
                                label={ __( 'Open in new tab', 'htmega-addons' ) }
                                checked={ ctaTarget }
                                onChange={ ( v ) => setAttributes( { ctaTarget: v } ) }
                            />
                            <IconControl
                                label={ __( 'Button Icon', 'htmega-addons' ) }
                                value={ ctaIcon }
                                onChange={ ( v ) => setAttributes( { ctaIcon: v } ) }
                            />
                        </Fragment>
                    ) }
                </PanelBodySettings>

                { isSplit && (
                    <PanelBodySettings title={ __( 'Section Image', 'htmega-addons' ) }>
                        <MediaUploadControl
                            title={ __( 'Section Image', 'htmega-addons' ) }
                            ImageData={ { id: aboutImageId, url: aboutImageUrl } }
                            onChange={ ( img ) => setAttributes( {
                                aboutImageId:  img.id  || 0,
                                aboutImageUrl: img.url || '',
                            } ) }
                        />
                        <SelectControl
                            label={ __( 'Image Size', 'htmega-addons' ) }
                            value={ aboutImageSize }
                            options={ [
                                { value: 'thumbnail', label: __( 'Thumbnail', 'htmega-addons' ) },
                                { value: 'medium',    label: __( 'Medium',    'htmega-addons' ) },
                                { value: 'large',     label: __( 'Large',     'htmega-addons' ) },
                                { value: 'full',      label: __( 'Full',      'htmega-addons' ) },
                            ] }
                            onChange={ ( v ) => setAttributes( { aboutImageSize: v } ) }
                        />
                        <ToggleControl
                            label={ __( 'Show Floating Stat Badge', 'htmega-addons' ) }
                            checked={ showFloatingBadge }
                            onChange={ ( v ) => setAttributes( { showFloatingBadge: v } ) }
                        />
                        { showFloatingBadge && (
                            <Fragment>
                                <TextControl
                                    label={ __( 'Stat Number', 'htmega-addons' ) }
                                    value={ floatingStatNumber }
                                    onChange={ ( v ) => setAttributes( { floatingStatNumber: v } ) }
                                />
                                <TextControl
                                    label={ __( 'Stat Label', 'htmega-addons' ) }
                                    value={ floatingStatLabel }
                                    onChange={ ( v ) => setAttributes( { floatingStatLabel: v } ) }
                                />
                            </Fragment>
                        ) }
                    </PanelBodySettings>
                ) }

            </InspectorGeneralControls>

            { /* ─── STYLES TAB ────────────────────────────────── */ }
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
                            { value: 'px',  label: 'px',  default: 1280 },
                            { value: '%',   label: '%',   default: 80 },
                            { value: 'vw',  label: 'vw',  default: 80 },
                            { value: 'rem', label: 'rem', default: 80 },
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

                { /* 4. Feature Cards */ }
                <PanelBodySettings title={ __( 'Feature Cards', 'htmega-addons' ) }>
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
                    <p className="htmega-component-label" style={ { marginTop: '12px', marginBottom: '4px', fontWeight: 600 } }>
                        { __( 'Icon', 'htmega-addons' ) }
                    </p>
                    <ColorControl
                        label={ __( 'Icon Color', 'htmega-addons' ) }
                        color={ styleIconColor }
                        onChangeColor={ ( v ) => setAttributes( { styleIconColor: v } ) }
                    />
                    <RangeControl
                        label={ __( 'Icon Size (px)', 'htmega-addons' ) }
                        value={ styleIconSize || 0 }
                        onChange={ ( v ) => setAttributes( { styleIconSize: v } ) }
                        min={ 0 } max={ 80 } step={ 1 }
                    />
                    <p className="htmega-component-label" style={ { marginTop: '12px', marginBottom: '4px', fontWeight: 600 } }>
                        { __( 'Card Title', 'htmega-addons' ) }
                    </p>
                    <TypographyFields
                        typo={ styleFeatureTitleTypography }
                        attrKey="styleFeatureTitleTypography"
                        setAttributes={ setAttributes }
                    />
                    <ColorControl
                        label={ __( 'Title Color', 'htmega-addons' ) }
                        color={ styleFeatureTitleColor }
                        onChangeColor={ ( v ) => setAttributes( { styleFeatureTitleColor: v } ) }
                    />
                    <p className="htmega-component-label" style={ { marginTop: '12px', marginBottom: '4px', fontWeight: 600 } }>
                        { __( 'Card Description', 'htmega-addons' ) }
                    </p>
                    <TypographyFields
                        typo={ styleFeatureDescTypography }
                        attrKey="styleFeatureDescTypography"
                        setAttributes={ setAttributes }
                    />
                    <ColorControl
                        label={ __( 'Description Color', 'htmega-addons' ) }
                        color={ styleFeatureDescColor }
                        onChangeColor={ ( v ) => setAttributes( { styleFeatureDescColor: v } ) }
                    />
                </PanelBodySettings>

                { /* 5. CTA Button */ }
                <PanelBodySettings title={ __( 'CTA Button', 'htmega-addons' ) }>
                    <TypographyFields
                        typo={ styleCtaTypography }
                        attrKey="styleCtaTypography"
                        setAttributes={ setAttributes }
                    />
                    <TabsControl>
                        <TabsContent name="normal">
                            <ColorControl
                                label={ __( 'Background', 'htmega-addons' ) }
                                color={ styleCtaBgColor }
                                gradient={ styleCtaBgGradient || undefined }
                                onChangeColor={ ( v ) => setAttributes( { styleCtaBgColor: v || '', styleCtaBgGradient: '' } ) }
                                onChangeGradient={ ( v ) => setAttributes( { styleCtaBgGradient: v || '', styleCtaBgColor: '' } ) }
                                reset={ !! ( styleCtaBgColor || styleCtaBgGradient ) }
                                onReset={ () => setAttributes( { styleCtaBgColor: '', styleCtaBgGradient: '' } ) }
                            />
                            <ColorControl
                                label={ __( 'Text Color', 'htmega-addons' ) }
                                color={ styleCtaTextColor }
                                onChangeColor={ ( v ) => setAttributes( { styleCtaTextColor: v } ) }
                            />
                            <BorderControl
                                values={ { borderType: ctaBorderType, borderWidth: ctaBorderWidth, borderColor: ctaBorderColor } }
                                attributeKeys={ { borderType: 'ctaBorderType', borderWidth: 'ctaBorderWidth', borderColor: 'ctaBorderColor' } }
                                setAttributes={ setAttributes }
                            />
                        </TabsContent>
                        <TabsContent name="hover">
                            <ColorControl
                                label={ __( 'Hover Background', 'htmega-addons' ) }
                                color={ styleCtaHoverBgColor }
                                gradient={ styleCtaHoverBgGradient || undefined }
                                onChangeColor={ ( v ) => setAttributes( { styleCtaHoverBgColor: v || '', styleCtaHoverBgGradient: '' } ) }
                                onChangeGradient={ ( v ) => setAttributes( { styleCtaHoverBgGradient: v || '', styleCtaHoverBgColor: '' } ) }
                                reset={ !! ( styleCtaHoverBgColor || styleCtaHoverBgGradient ) }
                                onReset={ () => setAttributes( { styleCtaHoverBgColor: '', styleCtaHoverBgGradient: '' } ) }
                            />
                            <ColorControl
                                label={ __( 'Hover Text Color', 'htmega-addons' ) }
                                color={ styleCtaHoverTextColor }
                                onChangeColor={ ( v ) => setAttributes( { styleCtaHoverTextColor: v } ) }
                            />
                            <BorderControl
                                values={ { borderType: ctaHoverBorderType, borderWidth: ctaHoverBorderWidth, borderColor: ctaHoverBorderColor } }
                                attributeKeys={ { borderType: 'ctaHoverBorderType', borderWidth: 'ctaHoverBorderWidth', borderColor: 'ctaHoverBorderColor' } }
                                setAttributes={ setAttributes }
                            />
                        </TabsContent>
                    </TabsControl>
                    <DimensionsControl
                        label={ __( 'Border Radius', 'htmega-addons' ) }
                        dimensions={ styleCtaBorderRadius }
                        attributesKey="styleCtaBorderRadius"
                        setAttributes={ setAttributes }
                    />
                    <ShadowControl
                        value={ styleCtaShadow }
                        attributesKey="styleCtaShadow"
                        setAttributes={ setAttributes }
                    />
                </PanelBodySettings>

                { /* 6. Image / Media — split layouts only */ }
                { isSplit && (
                    <PanelBodySettings title={ __( 'Image / Media', 'htmega-addons' ) }>
                        <BorderControl
                            values={ { borderType: imageBorderType, borderWidth: imageBorderWidth, borderColor: imageBorderColor } }
                            attributeKeys={ { borderType: 'imageBorderType', borderWidth: 'imageBorderWidth', borderColor: 'imageBorderColor' } }
                            setAttributes={ setAttributes }
                        />
                        <DimensionsControl
                            label={ __( 'Border Radius', 'htmega-addons' ) }
                            dimensions={ styleImageBorderRadius }
                            attributesKey="styleImageBorderRadius"
                            setAttributes={ setAttributes }
                        />
                        <ShadowControl
                            value={ styleImageShadow }
                            attributesKey="styleImageShadow"
                            setAttributes={ setAttributes }
                        />
                    </PanelBodySettings>
                ) }

                { /* 7. Floating Badge — split layouts + showFloatingBadge */ }
                { isSplit && showFloatingBadge && (
                    <PanelBodySettings title={ __( 'Floating Badge', 'htmega-addons' ) }>
                        <ColorControl
                            label={ __( 'Background', 'htmega-addons' ) }
                            color={ styleFloatBadgeBgColor }
                            onChangeColor={ ( v ) => setAttributes( { styleFloatBadgeBgColor: v } ) }
                        />
                        <DimensionsControl
                            label={ __( 'Border Radius', 'htmega-addons' ) }
                            dimensions={ styleFloatBadgeRadius }
                            attributesKey="styleFloatBadgeRadius"
                            setAttributes={ setAttributes }
                        />
                        <TypographyFields
                            typo={ styleFloatBadgeNumberTypography }
                            attrKey="styleFloatBadgeNumberTypography"
                            setAttributes={ setAttributes }
                        />
                        <ColorControl
                            label={ __( 'Number Color', 'htmega-addons' ) }
                            color={ styleFloatBadgeNumberColor }
                            onChangeColor={ ( v ) => setAttributes( { styleFloatBadgeNumberColor: v } ) }
                        />
                        <TypographyFields
                            typo={ styleFloatBadgeLabelTypography }
                            attrKey="styleFloatBadgeLabelTypography"
                            setAttributes={ setAttributes }
                        />
                        <ColorControl
                            label={ __( 'Label Color', 'htmega-addons' ) }
                            color={ styleFloatBadgeLabelColor }
                            onChangeColor={ ( v ) => setAttributes( { styleFloatBadgeLabelColor: v } ) }
                        />
                    </PanelBodySettings>
                ) }

            </InspectorStyleControls>
        </Fragment>
    );
}
