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
        designStyle, layout, imagePosition,
        showSectionLabel, sectionLabelText,
        headline, headlineHighlight, headlineTag, description,
        showPrimaryCta, primaryCtaText, primaryCtaUrl, primaryCtaTarget,
        showPrimaryCtaIcon, primaryCtaIcon, primaryCtaIconPosition,
        showSecondaryCta, secondaryCtaText, secondaryCtaUrl, secondaryCtaTarget,
        ctaImageId, ctaImageUrl,

        // Section styles
        styleSectionBgColor, styleSectionBgGradient,
        styleContainerMaxWidth,
        styleSectionPadding, styleSectionBorderRadius, styleSectionShadow,
        sectionBorderType, sectionBorderWidth, sectionBorderColor,

        // Headline styles
        styleHeadlineColor, styleHeadlineHighlightColor, styleHeadlineHighlightGradient,
        styleHeadlineTypography, styleHeadlineMargin,

        // Description styles
        styleDescColor, styleDescTypography,

        // Label styles
        styleLabelColor, styleLabelBgColor, styleLabelTypography,
        styleLabelRadius, styleLabelPadding,

        // Primary button styles
        stylePrimaryBtnBgColor, stylePrimaryBtnBgGradient, stylePrimaryBtnTextColor,
        stylePrimaryBtnHoverBgColor, stylePrimaryBtnHoverBgGradient, stylePrimaryBtnHoverTextColor,
        stylePrimaryBtnBorderRadius, stylePrimaryBtnShadow, stylePrimaryBtnTypography,
        primaryBtnBorderType, primaryBtnBorderWidth, primaryBtnBorderColor,
        primaryBtnHoverBorderType, primaryBtnHoverBorderWidth, primaryBtnHoverBorderColor,

        // Secondary button styles
        styleSecondaryBtnBgColor, styleSecondaryBtnBgGradient, styleSecondaryBtnTextColor,
        styleSecondaryBtnHoverBgColor, styleSecondaryBtnHoverBgGradient, styleSecondaryBtnHoverTextColor,
        styleSecondaryBtnBorderRadius, styleSecondaryBtnTypography,
        secondaryBtnBorderType, secondaryBtnBorderWidth, secondaryBtnBorderColor,
        secondaryBtnHoverBorderType, secondaryBtnHoverBorderWidth, secondaryBtnHoverBorderColor,

        // Image styles
        styleImageBorderRadius, styleImageShadow,
        imageBorderType, imageBorderWidth, imageBorderColor,
    } = attributes;

    const isSplit = layout === 'split';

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
                            { value: 'centered', label: __( 'Centered', 'htmega-addons' ) },
                            { value: 'split',    label: __( 'Split', 'htmega-addons' ) },
                            { value: 'banner',   label: __( 'Banner', 'htmega-addons' ) },
                        ] }
                        onChange={ ( v ) => setAttributes( { layout: v } ) }
                    />
                    { isSplit && (
                        <SelectControl
                            label={ __( 'Image Position', 'htmega-addons' ) }
                            value={ imagePosition }
                            options={ [
                                { value: 'right', label: __( 'Right (content left)', 'htmega-addons' ) },
                                { value: 'left',  label: __( 'Left (content right)', 'htmega-addons' ) },
                            ] }
                            onChange={ ( v ) => setAttributes( { imagePosition: v } ) }
                        />
                    ) }
                </PanelBodySettings>

                <PanelBodySettings title={ __( 'Section Label', 'htmega-addons' ) }>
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
                </PanelBodySettings>

                <PanelBodySettings title={ __( 'Headline', 'htmega-addons' ) }>
                    <TextareaControl
                        label={ __( 'Headline Text', 'htmega-addons' ) }
                        value={ headline }
                        onChange={ ( v ) => setAttributes( { headline: v } ) }
                    />
                    <TextControl
                        label={ __( 'Highlight Word / Phrase', 'htmega-addons' ) }
                        value={ headlineHighlight }
                        onChange={ ( v ) => setAttributes( { headlineHighlight: v } ) }
                        help={ __( 'This word will receive accent styling.', 'htmega-addons' ) }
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
                </PanelBodySettings>

                <PanelBodySettings title={ __( 'Description', 'htmega-addons' ) }>
                    <TextareaControl
                        label={ __( 'Description', 'htmega-addons' ) }
                        value={ description }
                        onChange={ ( v ) => setAttributes( { description: v } ) }
                    />
                </PanelBodySettings>

                <PanelBodySettings title={ __( 'Primary Button', 'htmega-addons' ) }>
                    <ToggleControl
                        label={ __( 'Show Primary Button', 'htmega-addons' ) }
                        checked={ showPrimaryCta }
                        onChange={ ( v ) => setAttributes( { showPrimaryCta: v } ) }
                    />
                    { showPrimaryCta && (
                        <Fragment>
                            <TextControl
                                label={ __( 'Button Text', 'htmega-addons' ) }
                                value={ primaryCtaText }
                                onChange={ ( v ) => setAttributes( { primaryCtaText: v } ) }
                            />
                            <TextControl
                                label={ __( 'Button URL', 'htmega-addons' ) }
                                value={ primaryCtaUrl }
                                onChange={ ( v ) => setAttributes( { primaryCtaUrl: v } ) }
                            />
                            <ToggleControl
                                label={ __( 'Open in New Tab', 'htmega-addons' ) }
                                checked={ primaryCtaTarget === '_blank' }
                                onChange={ ( v ) => setAttributes( { primaryCtaTarget: v ? '_blank' : '_self' } ) }
                            />
                            <ToggleControl
                                label={ __( 'Show Icon', 'htmega-addons' ) }
                                checked={ showPrimaryCtaIcon }
                                onChange={ ( v ) => setAttributes( { showPrimaryCtaIcon: v } ) }
                            />
                            { showPrimaryCtaIcon && (
                                <Fragment>
                                    <IconControl
                                        label={ __( 'Icon', 'htmega-addons' ) }
                                        value={ primaryCtaIcon }
                                        onChange={ ( v ) => setAttributes( { primaryCtaIcon: v } ) }
                                    />
                                    <SelectControl
                                        label={ __( 'Icon Position', 'htmega-addons' ) }
                                        value={ primaryCtaIconPosition || 'after' }
                                        options={ [
                                            { label: __( 'After Text', 'htmega-addons' ),  value: 'after' },
                                            { label: __( 'Before Text', 'htmega-addons' ), value: 'before' },
                                        ] }
                                        onChange={ ( v ) => setAttributes( { primaryCtaIconPosition: v } ) }
                                    />
                                </Fragment>
                            ) }
                        </Fragment>
                    ) }
                </PanelBodySettings>

                <PanelBodySettings title={ __( 'Secondary Button', 'htmega-addons' ) }>
                    <ToggleControl
                        label={ __( 'Show Secondary Button', 'htmega-addons' ) }
                        checked={ showSecondaryCta }
                        onChange={ ( v ) => setAttributes( { showSecondaryCta: v } ) }
                    />
                    { showSecondaryCta && (
                        <Fragment>
                            <TextControl
                                label={ __( 'Button Text', 'htmega-addons' ) }
                                value={ secondaryCtaText }
                                onChange={ ( v ) => setAttributes( { secondaryCtaText: v } ) }
                            />
                            <TextControl
                                label={ __( 'Button URL', 'htmega-addons' ) }
                                value={ secondaryCtaUrl }
                                onChange={ ( v ) => setAttributes( { secondaryCtaUrl: v } ) }
                            />
                            <ToggleControl
                                label={ __( 'Open in New Tab', 'htmega-addons' ) }
                                checked={ secondaryCtaTarget === '_blank' }
                                onChange={ ( v ) => setAttributes( { secondaryCtaTarget: v ? '_blank' : '_self' } ) }
                            />
                        </Fragment>
                    ) }
                </PanelBodySettings>

                { isSplit && (
                    <PanelBodySettings title={ __( 'Image (Split Layout)', 'htmega-addons' ) }>
                        <MediaUploadControl
                            title={ __( 'CTA Image', 'htmega-addons' ) }
                            ImageData={ { id: ctaImageId, url: ctaImageUrl } }
                            onChange={ ( img ) => setAttributes( {
                                ctaImageId:  img.id  || 0,
                                ctaImageUrl: img.url || '',
                                ctaImageAlt: img.alt || '',
                            } ) }
                        />
                    </PanelBodySettings>
                ) }

            </InspectorGeneralControls>

            { /* ─── STYLES TAB ──────────────────────────────── */ }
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

                { /* 3. Headline */ }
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

                { /* 4. Description */ }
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

                { /* 5. Primary Button */ }
                <PanelBodySettings title={ __( 'Primary Button', 'htmega-addons' ) }>
                    <TypographyFields
                        typo={ stylePrimaryBtnTypography }
                        attrKey="stylePrimaryBtnTypography"
                        setAttributes={ setAttributes }
                    />
                    <TabsControl>
                        <TabsContent name="normal">
                            <ColorControl
                                label={ __( 'Background', 'htmega-addons' ) }
                                color={ stylePrimaryBtnBgColor }
                                gradient={ stylePrimaryBtnBgGradient || undefined }
                                onChangeColor={ ( v ) => setAttributes( { stylePrimaryBtnBgColor: v || '', stylePrimaryBtnBgGradient: '' } ) }
                                onChangeGradient={ ( v ) => setAttributes( { stylePrimaryBtnBgGradient: v || '', stylePrimaryBtnBgColor: '' } ) }
                                reset={ !! ( stylePrimaryBtnBgColor || stylePrimaryBtnBgGradient ) }
                                onReset={ () => setAttributes( { stylePrimaryBtnBgColor: '', stylePrimaryBtnBgGradient: '' } ) }
                            />
                            <ColorControl
                                label={ __( 'Text Color', 'htmega-addons' ) }
                                color={ stylePrimaryBtnTextColor }
                                onChangeColor={ ( v ) => setAttributes( { stylePrimaryBtnTextColor: v } ) }
                            />
                            <BorderControl
                                values={ { borderType: primaryBtnBorderType, borderWidth: primaryBtnBorderWidth, borderColor: primaryBtnBorderColor } }
                                attributeKeys={ { borderType: 'primaryBtnBorderType', borderWidth: 'primaryBtnBorderWidth', borderColor: 'primaryBtnBorderColor' } }
                                setAttributes={ setAttributes }
                            />
                        </TabsContent>
                        <TabsContent name="hover">
                            <ColorControl
                                label={ __( 'Hover Background', 'htmega-addons' ) }
                                color={ stylePrimaryBtnHoverBgColor }
                                gradient={ stylePrimaryBtnHoverBgGradient || undefined }
                                onChangeColor={ ( v ) => setAttributes( { stylePrimaryBtnHoverBgColor: v || '', stylePrimaryBtnHoverBgGradient: '' } ) }
                                onChangeGradient={ ( v ) => setAttributes( { stylePrimaryBtnHoverBgGradient: v || '', stylePrimaryBtnHoverBgColor: '' } ) }
                                reset={ !! ( stylePrimaryBtnHoverBgColor || stylePrimaryBtnHoverBgGradient ) }
                                onReset={ () => setAttributes( { stylePrimaryBtnHoverBgColor: '', stylePrimaryBtnHoverBgGradient: '' } ) }
                            />
                            <ColorControl
                                label={ __( 'Hover Text Color', 'htmega-addons' ) }
                                color={ stylePrimaryBtnHoverTextColor }
                                onChangeColor={ ( v ) => setAttributes( { stylePrimaryBtnHoverTextColor: v } ) }
                            />
                            <BorderControl
                                values={ { borderType: primaryBtnHoverBorderType, borderWidth: primaryBtnHoverBorderWidth, borderColor: primaryBtnHoverBorderColor } }
                                attributeKeys={ { borderType: 'primaryBtnHoverBorderType', borderWidth: 'primaryBtnHoverBorderWidth', borderColor: 'primaryBtnHoverBorderColor' } }
                                setAttributes={ setAttributes }
                            />
                        </TabsContent>
                    </TabsControl>
                    <DimensionsControl
                        label={ __( 'Border Radius', 'htmega-addons' ) }
                        dimensions={ stylePrimaryBtnBorderRadius }
                        attributesKey="stylePrimaryBtnBorderRadius"
                        setAttributes={ setAttributes }
                    />
                    <ShadowControl
                        value={ stylePrimaryBtnShadow }
                        attributesKey="stylePrimaryBtnShadow"
                        setAttributes={ setAttributes }
                    />
                </PanelBodySettings>

                { /* 6. Secondary Button */ }
                <PanelBodySettings title={ __( 'Secondary Button', 'htmega-addons' ) }>
                    <TypographyFields
                        typo={ styleSecondaryBtnTypography }
                        attrKey="styleSecondaryBtnTypography"
                        setAttributes={ setAttributes }
                    />
                    <TabsControl>
                        <TabsContent name="normal">
                            <ColorControl
                                label={ __( 'Background', 'htmega-addons' ) }
                                color={ styleSecondaryBtnBgColor }
                                gradient={ styleSecondaryBtnBgGradient || undefined }
                                onChangeColor={ ( v ) => setAttributes( { styleSecondaryBtnBgColor: v || '', styleSecondaryBtnBgGradient: '' } ) }
                                onChangeGradient={ ( v ) => setAttributes( { styleSecondaryBtnBgGradient: v || '', styleSecondaryBtnBgColor: '' } ) }
                                reset={ !! ( styleSecondaryBtnBgColor || styleSecondaryBtnBgGradient ) }
                                onReset={ () => setAttributes( { styleSecondaryBtnBgColor: '', styleSecondaryBtnBgGradient: '' } ) }
                            />
                            <ColorControl
                                label={ __( 'Text Color', 'htmega-addons' ) }
                                color={ styleSecondaryBtnTextColor }
                                onChangeColor={ ( v ) => setAttributes( { styleSecondaryBtnTextColor: v } ) }
                            />
                            <BorderControl
                                values={ { borderType: secondaryBtnBorderType, borderWidth: secondaryBtnBorderWidth, borderColor: secondaryBtnBorderColor } }
                                attributeKeys={ { borderType: 'secondaryBtnBorderType', borderWidth: 'secondaryBtnBorderWidth', borderColor: 'secondaryBtnBorderColor' } }
                                setAttributes={ setAttributes }
                            />
                        </TabsContent>
                        <TabsContent name="hover">
                            <ColorControl
                                label={ __( 'Hover Background', 'htmega-addons' ) }
                                color={ styleSecondaryBtnHoverBgColor }
                                gradient={ styleSecondaryBtnHoverBgGradient || undefined }
                                onChangeColor={ ( v ) => setAttributes( { styleSecondaryBtnHoverBgColor: v || '', styleSecondaryBtnHoverBgGradient: '' } ) }
                                onChangeGradient={ ( v ) => setAttributes( { styleSecondaryBtnHoverBgGradient: v || '', styleSecondaryBtnHoverBgColor: '' } ) }
                                reset={ !! ( styleSecondaryBtnHoverBgColor || styleSecondaryBtnHoverBgGradient ) }
                                onReset={ () => setAttributes( { styleSecondaryBtnHoverBgColor: '', styleSecondaryBtnHoverBgGradient: '' } ) }
                            />
                            <ColorControl
                                label={ __( 'Hover Text Color', 'htmega-addons' ) }
                                color={ styleSecondaryBtnHoverTextColor }
                                onChangeColor={ ( v ) => setAttributes( { styleSecondaryBtnHoverTextColor: v } ) }
                            />
                            <BorderControl
                                values={ { borderType: secondaryBtnHoverBorderType, borderWidth: secondaryBtnHoverBorderWidth, borderColor: secondaryBtnHoverBorderColor } }
                                attributeKeys={ { borderType: 'secondaryBtnHoverBorderType', borderWidth: 'secondaryBtnHoverBorderWidth', borderColor: 'secondaryBtnHoverBorderColor' } }
                                setAttributes={ setAttributes }
                            />
                        </TabsContent>
                    </TabsControl>
                    <DimensionsControl
                        label={ __( 'Border Radius', 'htmega-addons' ) }
                        dimensions={ styleSecondaryBtnBorderRadius }
                        attributesKey="styleSecondaryBtnBorderRadius"
                        setAttributes={ setAttributes }
                    />
                </PanelBodySettings>

                { /* 7. Image (split layout only) */ }
                { isSplit && (
                    <PanelBodySettings title={ __( 'Image', 'htmega-addons' ) }>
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

            </InspectorStyleControls>
        </Fragment>
    );
}
