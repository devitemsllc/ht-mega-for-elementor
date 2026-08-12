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
    FontFamilyControl,
} from '@components';

// ── Typography constants ──────────────────────────────────────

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

// ── Shared TypographyFields component ────────────────────────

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

// ── Inspector ────────────────────────────────────────────────

export default function Inspector( { attributes, setAttributes } ) {
    const {
        // Content
        designStyle, layout,
        showSectionLabel, sectionLabelText,
        headline, headlineHighlight, headlineTag, description,
        faqItems,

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

        // Item styles
        styleItemBgColor, styleItemBorderRadius, styleItemShadow,
        itemBorderType, itemBorderWidth, itemBorderColor,

        // Question styles
        styleQuestionColor, styleQuestionTypography,
        styleQuestionActiveColor, styleQuestionActiveBgColor,

        // Answer styles
        styleAnswerColor, styleAnswerTypography,

        // Tag styles
        styleTagColor, styleTagBgColor, styleTagTypography, styleTagRadius,

        // Chevron
        styleChevronColor, styleChevronSize, styleChevronActiveColor,

        // Section Label styles
        styleLabelColor, styleLabelBgColor, styleLabelTypography,
        styleLabelRadius, styleLabelPadding,
    } = attributes;

    // Helpers for FAQ item repeater
    const updateItem = ( index, field, value ) => {
        const updated = faqItems.map( ( item, i ) =>
            i === index ? { ...item, [ field ]: value } : item
        );
        setAttributes( { faqItems: updated } );
    };

    const addItem = () => {
        setAttributes( {
            faqItems: [
                ...faqItems,
                { faqQuestion: '', faqAnswer: '', faqCategory: '', faqOpen: false },
            ],
        } );
    };

    const removeItem = ( index ) => {
        setAttributes( { faqItems: faqItems.filter( ( _, i ) => i !== index ) } );
    };

    return (
        <Fragment>
            <InspectorTabsControl tabs={ [ 'general', 'styles' ] } />

            { /* ─── GENERAL TAB ─────────────────────────────── */ }
            <InspectorGeneralControls>

                { /* Design & Layout */ }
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
                            { value: 'simple', label: __( 'Simple',         'htmega-addons' ) },
                            { value: 'grid',   label: __( 'Two-Column Grid', 'htmega-addons' ) },
                            { value: 'boxed',  label: __( 'Boxed Cards',     'htmega-addons' ) },
                        ] }
                        onChange={ ( v ) => setAttributes( { layout: v } ) }
                    />
                </PanelBodySettings>

                { /* Section Header */ }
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
                        rows={ 3 }
                        onChange={ ( v ) => setAttributes( { description: v } ) }
                    />
                </PanelBodySettings>

                { /* FAQ Items repeater */ }
                <PanelBodySettings title={ __( 'FAQ Items', 'htmega-addons' ) }>
                    { faqItems.map( ( item, index ) => (
                        <div key={ index } style={ { borderBottom: '1px solid #e0e0e0', paddingBottom: '12px', marginBottom: '12px' } }>
                            <p style={ { fontWeight: 600, marginBottom: '8px', fontSize: '12px' } }>
                                { __( 'Item', 'htmega-addons' ) } { index + 1 }
                            </p>
                            <TextareaControl
                                label={ __( 'Question', 'htmega-addons' ) }
                                value={ item.faqQuestion || '' }
                                rows={ 2 }
                                onChange={ ( v ) => updateItem( index, 'faqQuestion', v ) }
                            />
                            <TextareaControl
                                label={ __( 'Answer', 'htmega-addons' ) }
                                value={ item.faqAnswer || '' }
                                rows={ 3 }
                                onChange={ ( v ) => updateItem( index, 'faqAnswer', v ) }
                            />
                            <TextControl
                                label={ __( 'Category Tag', 'htmega-addons' ) }
                                value={ item.faqCategory || '' }
                                onChange={ ( v ) => updateItem( index, 'faqCategory', v ) }
                            />
                            <ToggleControl
                                label={ __( 'Open by Default', 'htmega-addons' ) }
                                checked={ !! item.faqOpen }
                                onChange={ ( v ) => updateItem( index, 'faqOpen', v ) }
                            />
                            <button
                                style={ { fontSize: '11px', color: '#cc0000', background: 'none', border: 'none', cursor: 'pointer', padding: 0 } }
                                onClick={ () => removeItem( index ) }
                            >
                                { __( '− Remove Item', 'htmega-addons' ) }
                            </button>
                        </div>
                    ) ) }
                    <button
                        style={ { fontSize: '12px', color: '#0073aa', background: 'none', border: '1px dashed #0073aa', cursor: 'pointer', padding: '6px 12px', width: '100%', borderRadius: '3px', marginTop: '8px' } }
                        onClick={ addItem }
                    >
                        { __( '+ Add FAQ Item', 'htmega-addons' ) }
                    </button>
                </PanelBodySettings>

            </InspectorGeneralControls>

            { /* ─── STYLES TAB ────────────────────────────────── */ }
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
                            { value: 'px',  label: 'px',  default: 780 },
                            { value: '%',   label: '%',   default: 80 },
                            { value: 'vw',  label: 'vw',  default: 80 },
                            { value: 'rem', label: 'rem', default: 48 },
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

                { /* 5. FAQ Items */ }
                <PanelBodySettings title={ __( 'FAQ Items', 'htmega-addons' ) }>
                    <ColorControl
                        label={ __( 'Item Background Color', 'htmega-addons' ) }
                        color={ styleItemBgColor }
                        onChangeColor={ ( v ) => setAttributes( { styleItemBgColor: v } ) }
                    />
                    <BorderControl
                        values={ { borderType: itemBorderType, borderWidth: itemBorderWidth, borderColor: itemBorderColor } }
                        attributeKeys={ { borderType: 'itemBorderType', borderWidth: 'itemBorderWidth', borderColor: 'itemBorderColor' } }
                        setAttributes={ setAttributes }
                    />
                    <DimensionsControl
                        label={ __( 'Border Radius', 'htmega-addons' ) }
                        dimensions={ styleItemBorderRadius }
                        attributesKey="styleItemBorderRadius"
                        setAttributes={ setAttributes }
                    />
                    <ShadowControl
                        value={ styleItemShadow }
                        attributesKey="styleItemShadow"
                        setAttributes={ setAttributes }
                    />
                </PanelBodySettings>

                { /* 6. Question */ }
                <PanelBodySettings title={ __( 'Question', 'htmega-addons' ) }>
                    <TypographyFields
                        typo={ styleQuestionTypography }
                        attrKey="styleQuestionTypography"
                        setAttributes={ setAttributes }
                    />
                    <ColorControl
                        label={ __( 'Color', 'htmega-addons' ) }
                        color={ styleQuestionColor }
                        onChangeColor={ ( v ) => setAttributes( { styleQuestionColor: v } ) }
                    />
                    <p className="htmega-component-label" style={ { marginTop: '12px', marginBottom: '4px', fontWeight: 600 } }>
                        { __( 'Active / Open State', 'htmega-addons' ) }
                    </p>
                    <ColorControl
                        label={ __( 'Active Color', 'htmega-addons' ) }
                        color={ styleQuestionActiveColor }
                        onChangeColor={ ( v ) => setAttributes( { styleQuestionActiveColor: v } ) }
                    />
                    <ColorControl
                        label={ __( 'Active Background Color', 'htmega-addons' ) }
                        color={ styleQuestionActiveBgColor }
                        onChangeColor={ ( v ) => setAttributes( { styleQuestionActiveBgColor: v } ) }
                    />
                </PanelBodySettings>

                { /* 7. Answer */ }
                <PanelBodySettings title={ __( 'Answer', 'htmega-addons' ) }>
                    <TypographyFields
                        typo={ styleAnswerTypography }
                        attrKey="styleAnswerTypography"
                        setAttributes={ setAttributes }
                    />
                    <ColorControl
                        label={ __( 'Color', 'htmega-addons' ) }
                        color={ styleAnswerColor }
                        onChangeColor={ ( v ) => setAttributes( { styleAnswerColor: v } ) }
                    />
                </PanelBodySettings>

                { /* 8. Category Tag */ }
                <PanelBodySettings title={ __( 'Category Tag', 'htmega-addons' ) }>
                    <TypographyFields
                        typo={ styleTagTypography }
                        attrKey="styleTagTypography"
                        setAttributes={ setAttributes }
                    />
                    <ColorControl
                        label={ __( 'Text Color', 'htmega-addons' ) }
                        color={ styleTagColor }
                        onChangeColor={ ( v ) => setAttributes( { styleTagColor: v } ) }
                    />
                    <ColorControl
                        label={ __( 'Background Color', 'htmega-addons' ) }
                        color={ styleTagBgColor }
                        onChangeColor={ ( v ) => setAttributes( { styleTagBgColor: v } ) }
                    />
                    <DimensionsControl
                        label={ __( 'Border Radius', 'htmega-addons' ) }
                        dimensions={ styleTagRadius }
                        attributesKey="styleTagRadius"
                        setAttributes={ setAttributes }
                    />
                </PanelBodySettings>

                { /* 9. Toggle Icon */ }
                <PanelBodySettings title={ __( 'Toggle Icon', 'htmega-addons' ) }>
                    <RangeControl
                        label={ __( 'Size', 'htmega-addons' ) }
                        value={ styleChevronSize || 20 }
                        onChange={ ( v ) => setAttributes( { styleChevronSize: v } ) }
                        min={ 10 }
                        max={ 60 }
                        step={ 1 }
                    />
                    <ColorControl
                        label={ __( 'Color', 'htmega-addons' ) }
                        color={ styleChevronColor }
                        onChangeColor={ ( v ) => setAttributes( { styleChevronColor: v } ) }
                    />
                    <ColorControl
                        label={ __( 'Active / Open Color', 'htmega-addons' ) }
                        color={ styleChevronActiveColor }
                        onChangeColor={ ( v ) => setAttributes( { styleChevronActiveColor: v } ) }
                    />
                </PanelBodySettings>

            </InspectorStyleControls>
        </Fragment>
    );
}
