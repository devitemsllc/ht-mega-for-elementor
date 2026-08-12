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
        // Content
        designStyle, layout, planColumns,
        showSectionLabel, sectionLabelText,
        headline, headlineHighlight, headlineTag, description,
        showBillingToggle, billingMonthlyLabel, billingAnnualLabel, billingSaveBadge,
        planItems,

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

        // Billing toggle styles
        styleToggleBgColor, styleToggleActiveBgColor, styleToggleTextColor,

        // Card styles
        styleCardBgColor, styleCardBorderRadius, styleCardShadow,
        cardBorderType, cardBorderWidth, cardBorderColor,
        styleFeaturedCardHeaderBgColor, styleFeaturedCardAccentColor,

        // Popular badge styles
        styleBadgeTextColor, styleBadgeBgColor, styleBadgeBgGradient,
        styleBadgeTypography, styleBadgeBorderRadius,

        // Plan name styles
        stylePlanNameColor, stylePlanNameTypography,

        // Price styles
        stylePriceColor, stylePriceGradient, stylePriceTypography,

        // Features styles
        styleFeatureItemColor, styleFeatureItemTypography, styleFeatureCheckColor, styleFeatureCheckBgColor,

        // CTA button styles
        styleCtaBgColor, styleCtaBgGradient, styleCtaTextColor,
        styleCtaHoverBgColor, styleCtaHoverBgGradient, styleCtaHoverTextColor,
        styleCtaBorderRadius, styleCtaShadow, styleCtaTypography,
        ctaBorderType, ctaBorderWidth, ctaBorderColor,
        ctaHoverBorderType, ctaHoverBorderWidth, ctaHoverBorderColor,

        // Section Label styles
        styleLabelColor, styleLabelBgColor, styleLabelTypography,
        styleLabelRadius, styleLabelPadding,
    } = attributes;

    // Plan item repeater helpers
    const updatePlanItem = ( index, field, value ) => {
        const updated = ( planItems || [] ).map( ( item, i ) =>
            i === index ? { ...item, [ field ]: value } : item
        );
        setAttributes( { planItems: updated } );
    };

    const addPlanItem = () => {
        setAttributes( {
            planItems: [
                ...( planItems || [] ),
                {
                    name: __( 'New Plan', 'htmega-addons' ),
                    isFeatured: false,
                    featuredBadge: __( 'Most Popular', 'htmega-addons' ),
                    icon: '',
                    currency: '$',
                    priceMonthly: '0',
                    priceAnnual: '0',
                    period: '/month',
                    tagline: '',
                    features: '',
                    ctaText: __( 'Get Started', 'htmega-addons' ),
                    ctaUrl: '#',
                    ctaTarget: false,
                    ctaVariant: 'outline',
                },
            ],
        } );
    };

    const removePlanItem = ( index ) => {
        setAttributes( {
            planItems: ( planItems || [] ).filter( ( _, i ) => i !== index ),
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
                            { value: 'neo',    label: __( 'Neo-Brutalist',  'htmega-addons' ) },
                        ] }
                        onChange={ ( v ) => setAttributes( { designStyle: v } ) }
                    />
                    <SelectControl
                        label={ __( 'Layout', 'htmega-addons' ) }
                        value={ layout }
                        options={ [
                            { value: 'cards',    label: __( 'Side-by-Side Cards', 'htmega-addons' ) },
                            { value: 'centered', label: __( 'Centered',           'htmega-addons' ) },
                        ] }
                        onChange={ ( v ) => setAttributes( { layout: v } ) }
                    />
                    <SelectControl
                        label={ __( 'Columns', 'htmega-addons' ) }
                        value={ planColumns }
                        options={ [
                            { value: '2', label: __( '2 Plans', 'htmega-addons' ) },
                            { value: '3', label: __( '3 Plans', 'htmega-addons' ) },
                            { value: '4', label: __( '4 Plans', 'htmega-addons' ) },
                        ] }
                        onChange={ ( v ) => setAttributes( { planColumns: v } ) }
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
                            label={ __( 'Section Label', 'htmega-addons' ) }
                            value={ sectionLabelText }
                            onChange={ ( v ) => setAttributes( { sectionLabelText: v } ) }
                        />
                    ) }
                    <TextareaControl
                        label={ __( 'Headline', 'htmega-addons' ) }
                        value={ headline }
                        rows={ 3 }
                        onChange={ ( v ) => setAttributes( { headline: v } ) }
                    />
                    <TextControl
                        label={ __( 'Highlighted Word(s)', 'htmega-addons' ) }
                        value={ headlineHighlight }
                        onChange={ ( v ) => setAttributes( { headlineHighlight: v } ) }
                        help={ __( 'These words will be styled with the accent color/gradient.', 'htmega-addons' ) }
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
                        rows={ 3 }
                        onChange={ ( v ) => setAttributes( { description: v } ) }
                    />
                </PanelBodySettings>

                <PanelBodySettings title={ __( 'Billing Toggle', 'htmega-addons' ) }>
                    <ToggleControl
                        label={ __( 'Show Monthly / Annual Toggle', 'htmega-addons' ) }
                        checked={ showBillingToggle }
                        onChange={ ( v ) => setAttributes( { showBillingToggle: v } ) }
                    />
                    { showBillingToggle && (
                        <Fragment>
                            <TextControl
                                label={ __( 'Monthly Label', 'htmega-addons' ) }
                                value={ billingMonthlyLabel }
                                onChange={ ( v ) => setAttributes( { billingMonthlyLabel: v } ) }
                            />
                            <TextControl
                                label={ __( 'Annual Label', 'htmega-addons' ) }
                                value={ billingAnnualLabel }
                                onChange={ ( v ) => setAttributes( { billingAnnualLabel: v } ) }
                            />
                            <TextControl
                                label={ __( 'Savings Badge Text', 'htmega-addons' ) }
                                value={ billingSaveBadge }
                                onChange={ ( v ) => setAttributes( { billingSaveBadge: v } ) }
                            />
                        </Fragment>
                    ) }
                </PanelBodySettings>

                <PanelBodySettings title={ __( 'Pricing Plans', 'htmega-addons' ) }>
                    { ( planItems || [] ).map( ( item, index ) => (
                        <PanelBodySettings
                            key={ index }
                            title={ item.name || `${ __( 'Plan', 'htmega-addons' ) } ${ index + 1 }` }
                        >
                            <TextControl
                                label={ __( 'Plan Name', 'htmega-addons' ) }
                                value={ item.name || '' }
                                onChange={ ( v ) => updatePlanItem( index, 'name', v ) }
                            />
                            <ToggleControl
                                label={ __( 'Featured / Popular Plan', 'htmega-addons' ) }
                                checked={ !! item.isFeatured }
                                onChange={ ( v ) => updatePlanItem( index, 'isFeatured', v ) }
                            />
                            { item.isFeatured && (
                                <TextControl
                                    label={ __( 'Badge Text', 'htmega-addons' ) }
                                    value={ item.featuredBadge || '' }
                                    onChange={ ( v ) => updatePlanItem( index, 'featuredBadge', v ) }
                                />
                            ) }
                            <IconControl
                                label={ __( 'Plan Icon', 'htmega-addons' ) }
                                value={ item.icon || '' }
                                onChange={ ( v ) => updatePlanItem( index, 'icon', v ) }
                            />
                            <TextControl
                                label={ __( 'Currency Symbol', 'htmega-addons' ) }
                                value={ item.currency || '$' }
                                onChange={ ( v ) => updatePlanItem( index, 'currency', v ) }
                            />
                            <TextControl
                                label={ __( 'Monthly Price', 'htmega-addons' ) }
                                value={ item.priceMonthly || '' }
                                onChange={ ( v ) => updatePlanItem( index, 'priceMonthly', v ) }
                            />
                            <TextControl
                                label={ __( 'Annual Price (per month)', 'htmega-addons' ) }
                                value={ item.priceAnnual || '' }
                                onChange={ ( v ) => updatePlanItem( index, 'priceAnnual', v ) }
                            />
                            <TextControl
                                label={ __( 'Period Label', 'htmega-addons' ) }
                                value={ item.period || '/month' }
                                onChange={ ( v ) => updatePlanItem( index, 'period', v ) }
                            />
                            <TextareaControl
                                label={ __( 'Tagline', 'htmega-addons' ) }
                                value={ item.tagline || '' }
                                rows={ 2 }
                                onChange={ ( v ) => updatePlanItem( index, 'tagline', v ) }
                            />
                            <TextareaControl
                                label={ __( 'Features (one per line)', 'htmega-addons' ) }
                                value={ item.features || '' }
                                rows={ 6 }
                                help={ __( 'Each line becomes a feature row with a check icon.', 'htmega-addons' ) }
                                onChange={ ( v ) => updatePlanItem( index, 'features', v ) }
                            />
                            <TextControl
                                label={ __( 'Button Text', 'htmega-addons' ) }
                                value={ item.ctaText || '' }
                                onChange={ ( v ) => updatePlanItem( index, 'ctaText', v ) }
                            />
                            <TextControl
                                label={ __( 'Button URL', 'htmega-addons' ) }
                                value={ item.ctaUrl || '#' }
                                onChange={ ( v ) => updatePlanItem( index, 'ctaUrl', v ) }
                            />
                            <ToggleControl
                                label={ __( 'Open in New Tab', 'htmega-addons' ) }
                                checked={ !! item.ctaTarget }
                                onChange={ ( v ) => updatePlanItem( index, 'ctaTarget', v ) }
                            />
                            <SelectControl
                                label={ __( 'Button Style', 'htmega-addons' ) }
                                value={ item.ctaVariant || 'outline' }
                                options={ [
                                    { value: 'primary', label: __( 'Primary (filled)', 'htmega-addons' ) },
                                    { value: 'outline', label: __( 'Outline',          'htmega-addons' ) },
                                ] }
                                onChange={ ( v ) => updatePlanItem( index, 'ctaVariant', v ) }
                            />
                            { ( planItems || [] ).length > 1 && (
                                <button
                                    type="button"
                                    className="htmega-remove-item-btn"
                                    onClick={ () => removePlanItem( index ) }
                                    style={ { marginTop: '8px', color: 'red', background: 'none', border: 'none', cursor: 'pointer', padding: 0 } }
                                >
                                    { __( '— Remove Plan', 'htmega-addons' ) }
                                </button>
                            ) }
                        </PanelBodySettings>
                    ) ) }
                    <button
                        type="button"
                        className="htmega-add-item-btn"
                        onClick={ addPlanItem }
                        style={ { marginTop: '12px', width: '100%', padding: '8px', cursor: 'pointer' } }
                    >
                        { __( '+ Add Plan', 'htmega-addons' ) }
                    </button>
                </PanelBodySettings>

            </InspectorGeneralControls>

            { /* ─── STYLES TAB ─────────────────────────────── */ }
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

                { /* 4. Billing Toggle */ }
                { showBillingToggle && (
                    <PanelBodySettings title={ __( 'Billing Toggle', 'htmega-addons' ) }>
                        <ColorControl
                            label={ __( 'Track Color (inactive)', 'htmega-addons' ) }
                            color={ styleToggleBgColor }
                            onChangeColor={ ( v ) => setAttributes( { styleToggleBgColor: v } ) }
                        />
                        <ColorControl
                            label={ __( 'Track Color (active)', 'htmega-addons' ) }
                            color={ styleToggleActiveBgColor }
                            onChangeColor={ ( v ) => setAttributes( { styleToggleActiveBgColor: v } ) }
                        />
                        <ColorControl
                            label={ __( 'Label Text Color', 'htmega-addons' ) }
                            color={ styleToggleTextColor }
                            onChangeColor={ ( v ) => setAttributes( { styleToggleTextColor: v } ) }
                        />
                    </PanelBodySettings>
                ) }

                { /* 5. Plan Cards */ }
                <PanelBodySettings title={ __( 'Plan Cards', 'htmega-addons' ) }>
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
                        { __( 'Featured Card', 'htmega-addons' ) }
                    </p>
                    <ColorControl
                        label={ __( 'Featured Card Accent Color', 'htmega-addons' ) }
                        color={ styleFeaturedCardAccentColor }
                        onChangeColor={ ( v ) => setAttributes( { styleFeaturedCardAccentColor: v } ) }
                    />
                    <ColorControl
                        label={ __( 'Featured Card Header Background', 'htmega-addons' ) }
                        color={ styleFeaturedCardHeaderBgColor }
                        onChangeColor={ ( v ) => setAttributes( { styleFeaturedCardHeaderBgColor: v } ) }
                    />
                </PanelBodySettings>

                { /* 6. Popular Badge */ }
                <PanelBodySettings title={ __( 'Popular Badge', 'htmega-addons' ) }>
                    <TypographyFields
                        typo={ styleBadgeTypography }
                        attrKey="styleBadgeTypography"
                        setAttributes={ setAttributes }
                    />
                    <ColorControl
                        label={ __( 'Text Color', 'htmega-addons' ) }
                        color={ styleBadgeTextColor }
                        onChangeColor={ ( v ) => setAttributes( { styleBadgeTextColor: v } ) }
                    />
                    <ColorControl
                        label={ __( 'Background Type', 'htmega-addons' ) }
                        color={ styleBadgeBgColor }
                        gradient={ styleBadgeBgGradient || undefined }
                        onChangeColor={ ( v ) => setAttributes( { styleBadgeBgColor: v || '', styleBadgeBgGradient: '' } ) }
                        onChangeGradient={ ( v ) => setAttributes( { styleBadgeBgGradient: v || '', styleBadgeBgColor: '' } ) }
                        reset={ !! ( styleBadgeBgColor || styleBadgeBgGradient ) }
                        onReset={ () => setAttributes( { styleBadgeBgColor: '', styleBadgeBgGradient: '' } ) }
                    />
                    <DimensionsControl
                        label={ __( 'Border Radius', 'htmega-addons' ) }
                        dimensions={ styleBadgeBorderRadius }
                        attributesKey="styleBadgeBorderRadius"
                        setAttributes={ setAttributes }
                    />
                </PanelBodySettings>

                { /* 7. Plan Name */ }
                <PanelBodySettings title={ __( 'Plan Name', 'htmega-addons' ) }>
                    <TypographyFields
                        typo={ stylePlanNameTypography }
                        attrKey="stylePlanNameTypography"
                        setAttributes={ setAttributes }
                    />
                    <ColorControl
                        label={ __( 'Color', 'htmega-addons' ) }
                        color={ stylePlanNameColor }
                        onChangeColor={ ( v ) => setAttributes( { stylePlanNameColor: v } ) }
                    />
                </PanelBodySettings>

                { /* 7. Price */ }
                <PanelBodySettings title={ __( 'Price', 'htmega-addons' ) }>
                    <TypographyFields
                        typo={ stylePriceTypography }
                        attrKey="stylePriceTypography"
                        setAttributes={ setAttributes }
                    />
                    <ColorControl
                        label={ __( 'Price Color / Gradient', 'htmega-addons' ) }
                        color={ stylePriceColor }
                        gradient={ stylePriceGradient || undefined }
                        onChangeColor={ ( v ) => setAttributes( { stylePriceColor: v || '', stylePriceGradient: '' } ) }
                        onChangeGradient={ ( v ) => setAttributes( { stylePriceGradient: v || '', stylePriceColor: '' } ) }
                        reset={ !! ( stylePriceColor || stylePriceGradient ) }
                        onReset={ () => setAttributes( { stylePriceColor: '', stylePriceGradient: '' } ) }
                    />
                </PanelBodySettings>

                { /* 8. Features List */ }
                <PanelBodySettings title={ __( 'Features List', 'htmega-addons' ) }>
                    <TypographyFields
                        typo={ styleFeatureItemTypography }
                        attrKey="styleFeatureItemTypography"
                        setAttributes={ setAttributes }
                    />
                    <ColorControl
                        label={ __( 'Feature Text Color', 'htmega-addons' ) }
                        color={ styleFeatureItemColor }
                        onChangeColor={ ( v ) => setAttributes( { styleFeatureItemColor: v } ) }
                    />
                    <p className="htmega-component-label" style={ { marginTop: '12px', marginBottom: '4px', fontWeight: 600 } }>
                        { __( 'Check Icon', 'htmega-addons' ) }
                    </p>
                    <ColorControl
                        label={ __( 'Check Icon Color', 'htmega-addons' ) }
                        color={ styleFeatureCheckColor }
                        onChangeColor={ ( v ) => setAttributes( { styleFeatureCheckColor: v } ) }
                    />
                    <ColorControl
                        label={ __( 'Check Icon Background Color', 'htmega-addons' ) }
                        color={ styleFeatureCheckBgColor }
                        onChangeColor={ ( v ) => setAttributes( { styleFeatureCheckBgColor: v } ) }
                    />
                </PanelBodySettings>

                { /* 9. CTA Button */ }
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

            </InspectorStyleControls>
        </Fragment>
    );
}
