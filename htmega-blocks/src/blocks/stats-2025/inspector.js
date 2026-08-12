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
        designStyle, layout, statColumns, enableCountup,
        showSectionHeader, showSectionLabel, sectionLabelText,
        headline, headlineHighlight, headlineTag, description,
        statItems,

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

        // Item styles
        styleItemBgColor, styleItemBorderRadius, styleItemShadow,
        itemBorderType, itemBorderWidth, itemBorderColor,

        // Number styles
        styleNumberColor, styleNumberGradient, styleNumberTypography,

        // Prefix / Suffix styles
        stylePrefixSuffixColor, stylePrefixSuffixTypography,

        // Label styles
        styleLabelColor, styleLabelTypography,

        // Sub-label styles
        styleSublabelColor, styleSublabelTypography,

        // Icon styles
        styleIconColor, styleIconSize,

        // Section Label styles
        styleSectionLabelColor, styleSectionLabelBgColor, styleSectionLabelTypography,
        styleSectionLabelRadius, styleSectionLabelPadding,
    } = attributes;

    const isGridOrBento = layout === 'grid' || layout === 'bento';

    // Helpers to update a repeater item
    const updateStatItem = ( index, field, value ) => {
        const updated = ( statItems || [] ).map( ( item, i ) =>
            i === index ? { ...item, [ field ]: value } : item
        );
        setAttributes( { statItems: updated } );
    };

    const addStatItem = () => {
        setAttributes( {
            statItems: [
                ...( statItems || [] ),
                { statPrefix: '', statNumber: '0', statSuffix: '', statLabel: 'New Stat', statDescription: '', statIcon: '' },
            ],
        } );
    };

    const removeStatItem = ( index ) => {
        setAttributes( {
            statItems: ( statItems || [] ).filter( ( _, i ) => i !== index ),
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
                            { value: 'row',   label: __( 'Row (horizontal strip)', 'htmega-addons' ) },
                            { value: 'grid',  label: __( 'Grid (cards)',           'htmega-addons' ) },
                            { value: 'bento', label: __( 'Bento (featured first)', 'htmega-addons' ) },
                        ] }
                        onChange={ ( v ) => setAttributes( { layout: v } ) }
                    />
                    { isGridOrBento && (
                        <SelectControl
                            label={ __( 'Columns', 'htmega-addons' ) }
                            value={ statColumns }
                            options={ [
                                { value: '2', label: __( '2 Columns', 'htmega-addons' ) },
                                { value: '3', label: __( '3 Columns', 'htmega-addons' ) },
                                { value: '4', label: __( '4 Columns', 'htmega-addons' ) },
                            ] }
                            onChange={ ( v ) => setAttributes( { statColumns: v } ) }
                        />
                    ) }
                    <ToggleControl
                        label={ __( 'Enable Count-Up Animation', 'htmega-addons' ) }
                        checked={ enableCountup }
                        onChange={ ( v ) => setAttributes( { enableCountup: v } ) }
                    />
                </PanelBodySettings>

                <PanelBodySettings title={ __( 'Section Header', 'htmega-addons' ) }>
                    <ToggleControl
                        label={ __( 'Show Section Header', 'htmega-addons' ) }
                        checked={ showSectionHeader }
                        onChange={ ( v ) => setAttributes( { showSectionHeader: v } ) }
                    />
                    { showSectionHeader && (
                        <Fragment>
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
                                rows={ 2 }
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
                                rows={ 2 }
                                onChange={ ( v ) => setAttributes( { description: v } ) }
                            />
                        </Fragment>
                    ) }
                </PanelBodySettings>

                <PanelBodySettings title={ __( 'Stats Items', 'htmega-addons' ) }>
                    { ( statItems || [] ).map( ( item, index ) => (
                        <PanelBodySettings
                            key={ index }
                            title={ item.statLabel || `${ __( 'Stat', 'htmega-addons' ) } ${ index + 1 }` }
                        >
                            <IconControl
                                label={ __( 'Icon', 'htmega-addons' ) }
                                value={ item.statIcon || '' }
                                onChange={ ( v ) => updateStatItem( index, 'statIcon', v ) }
                            />
                            <TextControl
                                label={ __( 'Prefix', 'htmega-addons' ) }
                                value={ item.statPrefix || '' }
                                onChange={ ( v ) => updateStatItem( index, 'statPrefix', v ) }
                                help={ __( 'e.g. $, €, #', 'htmega-addons' ) }
                            />
                            <TextControl
                                label={ __( 'Number', 'htmega-addons' ) }
                                value={ item.statNumber || '' }
                                onChange={ ( v ) => updateStatItem( index, 'statNumber', v ) }
                                help={ __( 'Numeric value for count-up animation.', 'htmega-addons' ) }
                            />
                            <TextControl
                                label={ __( 'Suffix', 'htmega-addons' ) }
                                value={ item.statSuffix || '' }
                                onChange={ ( v ) => updateStatItem( index, 'statSuffix', v ) }
                                help={ __( 'e.g. K+, M+, %', 'htmega-addons' ) }
                            />
                            <TextControl
                                label={ __( 'Label', 'htmega-addons' ) }
                                value={ item.statLabel || '' }
                                onChange={ ( v ) => updateStatItem( index, 'statLabel', v ) }
                            />
                            <TextControl
                                label={ __( 'Sub-label / Description', 'htmega-addons' ) }
                                value={ item.statDescription || '' }
                                onChange={ ( v ) => updateStatItem( index, 'statDescription', v ) }
                            />
                            { ( statItems || [] ).length > 1 && (
                                <button
                                    className="htmega-repeater-remove-btn"
                                    style={ { marginTop: '8px', color: '#cc1818', background: 'none', border: 'none', cursor: 'pointer', padding: 0 } }
                                    onClick={ () => removeStatItem( index ) }
                                >
                                    { __( '— Remove Item', 'htmega-addons' ) }
                                </button>
                            ) }
                        </PanelBodySettings>
                    ) ) }
                    <button
                        className="htmega-repeater-add-btn"
                        style={ { marginTop: '8px', width: '100%', padding: '6px', cursor: 'pointer' } }
                        onClick={ addStatItem }
                    >
                        { __( '+ Add Stat Item', 'htmega-addons' ) }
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
                        typo={ styleSectionLabelTypography }
                        attrKey="styleSectionLabelTypography"
                        setAttributes={ setAttributes }
                    />
                    <ColorControl
                        label={ __( 'Color', 'htmega-addons' ) }
                        color={ styleSectionLabelColor }
                        onChangeColor={ ( v ) => setAttributes( { styleSectionLabelColor: v } ) }
                    />
                    <ColorControl
                        label={ __( 'Background Color', 'htmega-addons' ) }
                        color={ styleSectionLabelBgColor }
                        onChangeColor={ ( v ) => setAttributes( { styleSectionLabelBgColor: v } ) }
                    />
                    <DimensionsControl
                        label={ __( 'Border Radius', 'htmega-addons' ) }
                        dimensions={ styleSectionLabelRadius }
                        attributesKey="styleSectionLabelRadius"
                        setAttributes={ setAttributes }
                    />
                    <DimensionsControl
                        label={ __( 'Padding', 'htmega-addons' ) }
                        dimensions={ styleSectionLabelPadding }
                        attributesKey="styleSectionLabelPadding"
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

                { /* 5. Stat Items */ }
                <PanelBodySettings title={ __( 'Stat Items', 'htmega-addons' ) }>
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

                { /* 6. Number */ }
                <PanelBodySettings title={ __( 'Number', 'htmega-addons' ) }>
                    <TypographyFields
                        typo={ styleNumberTypography }
                        attrKey="styleNumberTypography"
                        setAttributes={ setAttributes }
                    />
                    <ColorControl
                        label={ __( 'Color / Gradient', 'htmega-addons' ) }
                        color={ styleNumberColor }
                        gradient={ styleNumberGradient || undefined }
                        onChangeColor={ ( v ) => setAttributes( { styleNumberColor: v || '', styleNumberGradient: '' } ) }
                        onChangeGradient={ ( v ) => setAttributes( { styleNumberGradient: v || '', styleNumberColor: '' } ) }
                        reset={ !! ( styleNumberColor || styleNumberGradient ) }
                        onReset={ () => setAttributes( { styleNumberColor: '', styleNumberGradient: '' } ) }
                    />
                </PanelBodySettings>

                { /* 7. Prefix / Suffix */ }
                <PanelBodySettings title={ __( 'Prefix / Suffix', 'htmega-addons' ) }>
                    <TypographyFields
                        typo={ stylePrefixSuffixTypography }
                        attrKey="stylePrefixSuffixTypography"
                        setAttributes={ setAttributes }
                    />
                    <ColorControl
                        label={ __( 'Color', 'htmega-addons' ) }
                        color={ stylePrefixSuffixColor }
                        onChangeColor={ ( v ) => setAttributes( { stylePrefixSuffixColor: v } ) }
                    />
                </PanelBodySettings>

                { /* 8. Label */ }
                <PanelBodySettings title={ __( 'Label', 'htmega-addons' ) }>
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
                </PanelBodySettings>

                { /* 9. Sub-label */ }
                <PanelBodySettings title={ __( 'Sub-label', 'htmega-addons' ) }>
                    <TypographyFields
                        typo={ styleSublabelTypography }
                        attrKey="styleSublabelTypography"
                        setAttributes={ setAttributes }
                    />
                    <ColorControl
                        label={ __( 'Color', 'htmega-addons' ) }
                        color={ styleSublabelColor }
                        onChangeColor={ ( v ) => setAttributes( { styleSublabelColor: v } ) }
                    />
                </PanelBodySettings>

                { /* 10. Icon */ }
                <PanelBodySettings title={ __( 'Icon', 'htmega-addons' ) }>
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
                </PanelBodySettings>

            </InspectorStyleControls>
        </Fragment>
    );
}
