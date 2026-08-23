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
        designStyle, layout, serviceColumns,
        showSectionLabel, sectionLabelText,
        headline, headlineHighlight, headlineTag, description,
        serviceItems,
        showCta, ctaText, ctaUrl, ctaTarget, ctaIcon,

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

        // Card styles
        styleCardBgColor,
        styleCardBorderRadius, styleCardShadow,
        cardBorderType, cardBorderWidth, cardBorderColor,
        styleCardHoverBgColor,

        // Icon styles
        styleIconColor, styleIconSize,

        // Card title styles
        styleCardTitleColor, styleCardTitleTypography,

        // Card description styles
        styleCardDescColor, styleCardDescTypography,

        // Section Label styles
        styleLabelColor, styleLabelBgColor, styleLabelTypography,
        styleLabelRadius, styleLabelPadding,

        // CTA button styles
        styleCtaBgColor, styleCtaBgGradient, styleCtaTextColor,
        styleCtaHoverBgColor, styleCtaHoverBgGradient, styleCtaHoverTextColor,
        styleCtaBorderRadius, styleCtaShadow, styleCtaTypography,
        ctaBorderType, ctaBorderWidth, ctaBorderColor,
        ctaHoverBorderType, ctaHoverBorderWidth, ctaHoverBorderColor,
    } = attributes;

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
                            { value: 'grid',     label: __( 'Card Grid', 'htmega-addons' ) },
                            { value: 'list',     label: __( 'Icon-Left List', 'htmega-addons' ) },
                            { value: 'centered', label: __( 'Centered / Stacked', 'htmega-addons' ) },
                        ] }
                        onChange={ ( v ) => setAttributes( { layout: v } ) }
                    />
                    { layout === 'grid' && (
                        <SelectControl
                            label={ __( 'Service Columns', 'htmega-addons' ) }
                            value={ serviceColumns }
                            options={ [
                                { value: '2', label: __( '2 Columns', 'htmega-addons' ) },
                                { value: '3', label: __( '3 Columns', 'htmega-addons' ) },
                                { value: '4', label: __( '4 Columns', 'htmega-addons' ) },
                            ] }
                            onChange={ ( v ) => setAttributes( { serviceColumns: v } ) }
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
                        onChange={ ( v ) => setAttributes( { description: v } ) }
                    />
                </PanelBodySettings>

                <PanelBodySettings title={ __( 'Service Items', 'htmega-addons' ) }>
                    { ( serviceItems || [] ).map( ( item, index ) => (
                        <PanelBodySettings
                            key={ index }
                            title={ item.title || `${ __( 'Service', 'htmega-addons' ) } ${ index + 1 }` }
                        >
                            <IconControl
                                label={ __( 'Icon', 'htmega-addons' ) }
                                value={ item.icon || '' }
                                onChange={ ( v ) => {
                                    const updated = [ ...serviceItems ];
                                    updated[ index ] = { ...updated[ index ], icon: v };
                                    setAttributes( { serviceItems: updated } );
                                } }
                            />
                            <TextControl
                                label={ __( 'Title', 'htmega-addons' ) }
                                value={ item.title || '' }
                                onChange={ ( v ) => {
                                    const updated = [ ...serviceItems ];
                                    updated[ index ] = { ...updated[ index ], title: v };
                                    setAttributes( { serviceItems: updated } );
                                } }
                            />
                            <TextareaControl
                                label={ __( 'Description', 'htmega-addons' ) }
                                value={ item.description || '' }
                                onChange={ ( v ) => {
                                    const updated = [ ...serviceItems ];
                                    updated[ index ] = { ...updated[ index ], description: v };
                                    setAttributes( { serviceItems: updated } );
                                } }
                            />
                            <ToggleControl
                                label={ __( 'Show Card Link', 'htmega-addons' ) }
                                checked={ !! item.showLink }
                                onChange={ ( v ) => {
                                    const updated = [ ...serviceItems ];
                                    updated[ index ] = { ...updated[ index ], showLink: v };
                                    setAttributes( { serviceItems: updated } );
                                } }
                            />
                            { item.showLink && (
                                <Fragment>
                                    <TextControl
                                        label={ __( 'Link Text', 'htmega-addons' ) }
                                        value={ item.linkText || '' }
                                        onChange={ ( v ) => {
                                            const updated = [ ...serviceItems ];
                                            updated[ index ] = { ...updated[ index ], linkText: v };
                                            setAttributes( { serviceItems: updated } );
                                        } }
                                    />
                                    <TextControl
                                        label={ __( 'Link URL', 'htmega-addons' ) }
                                        value={ item.linkUrl || '' }
                                        onChange={ ( v ) => {
                                            const updated = [ ...serviceItems ];
                                            updated[ index ] = { ...updated[ index ], linkUrl: v };
                                            setAttributes( { serviceItems: updated } );
                                        } }
                                    />
                                </Fragment>
                            ) }
                        </PanelBodySettings>
                    ) ) }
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
                                label={ __( 'Open in New Tab', 'htmega-addons' ) }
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
                            { value: 'px',  label: 'px',  default: 1280 },
                            { value: '%',   label: '%',   default: 90 },
                            { value: 'vw',  label: 'vw',  default: 90 },
                            { value: 'rem', label: 'rem', default: 80 },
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

                { /* 5. Service Cards */ }
                <PanelBodySettings title={ __( 'Service Cards', 'htmega-addons' ) }>
                    <TabsControl>
                        <TabsContent name="normal">
                            <ColorControl
                                label={ __( 'Card Background', 'htmega-addons' ) }
                                color={ styleCardBgColor }
                                onChangeColor={ ( v ) => setAttributes( { styleCardBgColor: v || '' } ) }
                            />
                        </TabsContent>
                        <TabsContent name="hover">
                            <ColorControl
                                label={ __( 'Card Hover Background', 'htmega-addons' ) }
                                color={ styleCardHoverBgColor }
                                onChangeColor={ ( v ) => setAttributes( { styleCardHoverBgColor: v || '' } ) }
                            />
                        </TabsContent>
                    </TabsControl>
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

                { /* 6. Card Icon */ }
                <PanelBodySettings title={ __( 'Card Icon', 'htmega-addons' ) }>
                    <ColorControl
                        label={ __( 'Icon Color', 'htmega-addons' ) }
                        color={ styleIconColor }
                        onChangeColor={ ( v ) => setAttributes( { styleIconColor: v || '' } ) }
                    />
                    <RangeControl
                        label={ __( 'Icon Size (px)', 'htmega-addons' ) }
                        value={ styleIconSize || 0 }
                        onChange={ ( v ) => setAttributes( { styleIconSize: v } ) }
                        min={ 0 } max={ 80 } step={ 1 }
                    />
                </PanelBodySettings>

                { /* 7. Card Title */ }
                <PanelBodySettings title={ __( 'Card Title', 'htmega-addons' ) }>
                    <TypographyFields
                        typo={ styleCardTitleTypography }
                        attrKey="styleCardTitleTypography"
                        setAttributes={ setAttributes }
                    />
                    <ColorControl
                        label={ __( 'Color', 'htmega-addons' ) }
                        color={ styleCardTitleColor }
                        onChangeColor={ ( v ) => setAttributes( { styleCardTitleColor: v || '' } ) }
                    />
                </PanelBodySettings>

                { /* 8. Card Description */ }
                <PanelBodySettings title={ __( 'Card Description', 'htmega-addons' ) }>
                    <TypographyFields
                        typo={ styleCardDescTypography }
                        attrKey="styleCardDescTypography"
                        setAttributes={ setAttributes }
                    />
                    <ColorControl
                        label={ __( 'Color', 'htmega-addons' ) }
                        color={ styleCardDescColor }
                        onChangeColor={ ( v ) => setAttributes( { styleCardDescColor: v || '' } ) }
                    />
                </PanelBodySettings>

                { /* 9. CTA Button */ }
                { showCta && (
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
                                    onChangeColor={ ( v ) => setAttributes( { styleCtaTextColor: v || '' } ) }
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
                                    onChangeColor={ ( v ) => setAttributes( { styleCtaHoverTextColor: v || '' } ) }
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
                ) }

            </InspectorStyleControls>
        </Fragment>
    );
}
