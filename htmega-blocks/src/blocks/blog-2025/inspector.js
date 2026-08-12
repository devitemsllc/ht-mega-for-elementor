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
        designStyle, layout, columns,
        showSectionHeader, showSectionLabel, sectionLabelText,
        headline, headlineHighlight, headlineTag, description,
        postsPerPage, categoryId, orderBy,
        showImage, showCategory, showAuthor, showDate,
        showReadTime, showExcerpt, excerptLength,
        showReadMore, readMoreText,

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
        styleCardBgColor, styleCardBorderRadius, styleCardShadow,
        cardBorderType, cardBorderWidth, cardBorderColor,

        // Category badge styles
        styleCategoryColor, styleCategoryBgColor, styleCategoryTypography, styleCategoryRadius,

        // Post title styles
        stylePostTitleColor, stylePostTitleHoverColor, stylePostTitleTypography,

        // Excerpt styles
        styleExcerptColor, styleExcerptTypography,

        // Meta styles
        styleMetaColor, styleMetaTypography,

        // Read more styles
        styleReadMoreColor, styleReadMoreHoverColor, styleReadMoreTypography,

        // Section Label styles
        styleLabelColor, styleLabelBgColor, styleLabelTypography,
        styleLabelRadius, styleLabelPadding,
    } = attributes;

    const isGrid = layout === 'grid' || layout === 'featured';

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
                            { value: 'list',     label: __( 'List', 'htmega-addons' ) },
                            { value: 'featured', label: __( 'Featured', 'htmega-addons' ) },
                        ] }
                        onChange={ ( v ) => setAttributes( { layout: v } ) }
                    />
                    { isGrid && (
                        <SelectControl
                            label={ __( 'Columns', 'htmega-addons' ) }
                            value={ columns }
                            options={ [
                                { value: '2', label: __( '2 Columns', 'htmega-addons' ) },
                                { value: '3', label: __( '3 Columns', 'htmega-addons' ) },
                            ] }
                            onChange={ ( v ) => setAttributes( { columns: v } ) }
                        />
                    ) }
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
                                label={ __( 'Show Label', 'htmega-addons' ) }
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
                            <TextControl
                                label={ __( 'Headline', 'htmega-addons' ) }
                                value={ headline }
                                onChange={ ( v ) => setAttributes( { headline: v } ) }
                            />
                            <TextControl
                                label={ __( 'Headline Highlight', 'htmega-addons' ) }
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
                            <TextareaControl
                                label={ __( 'Description', 'htmega-addons' ) }
                                value={ description }
                                rows={ 3 }
                                onChange={ ( v ) => setAttributes( { description: v } ) }
                            />
                        </Fragment>
                    ) }
                </PanelBodySettings>

                <PanelBodySettings title={ __( 'Query', 'htmega-addons' ) }>
                    <RangeControl
                        label={ __( 'Number of Posts', 'htmega-addons' ) }
                        value={ postsPerPage }
                        min={ 1 }
                        max={ 24 }
                        onChange={ ( v ) => setAttributes( { postsPerPage: v } ) }
                    />
                    <SelectControl
                        label={ __( 'Order By', 'htmega-addons' ) }
                        value={ orderBy }
                        options={ [
                            { value: 'date',     label: __( 'Newest First', 'htmega-addons' ) },
                            { value: 'date_a',   label: __( 'Oldest First', 'htmega-addons' ) },
                            { value: 'title',    label: __( 'Title A–Z', 'htmega-addons' ) },
                            { value: 'rand',     label: __( 'Random', 'htmega-addons' ) },
                            { value: 'modified', label: __( 'Recently Updated', 'htmega-addons' ) },
                        ] }
                        onChange={ ( v ) => setAttributes( { orderBy: v } ) }
                    />
                </PanelBodySettings>

                <PanelBodySettings title={ __( 'Display Options', 'htmega-addons' ) }>
                    <ToggleControl
                        label={ __( 'Featured Image', 'htmega-addons' ) }
                        checked={ showImage }
                        onChange={ ( v ) => setAttributes( { showImage: v } ) }
                    />
                    <ToggleControl
                        label={ __( 'Category Badge', 'htmega-addons' ) }
                        checked={ showCategory }
                        onChange={ ( v ) => setAttributes( { showCategory: v } ) }
                    />
                    <ToggleControl
                        label={ __( 'Author', 'htmega-addons' ) }
                        checked={ showAuthor }
                        onChange={ ( v ) => setAttributes( { showAuthor: v } ) }
                    />
                    <ToggleControl
                        label={ __( 'Date', 'htmega-addons' ) }
                        checked={ showDate }
                        onChange={ ( v ) => setAttributes( { showDate: v } ) }
                    />
                    <ToggleControl
                        label={ __( 'Read Time', 'htmega-addons' ) }
                        checked={ showReadTime }
                        onChange={ ( v ) => setAttributes( { showReadTime: v } ) }
                    />
                    <ToggleControl
                        label={ __( 'Excerpt', 'htmega-addons' ) }
                        checked={ showExcerpt }
                        onChange={ ( v ) => setAttributes( { showExcerpt: v } ) }
                    />
                    { showExcerpt && (
                        <RangeControl
                            label={ __( 'Excerpt Length (words)', 'htmega-addons' ) }
                            value={ excerptLength }
                            min={ 5 }
                            max={ 80 }
                            onChange={ ( v ) => setAttributes( { excerptLength: v } ) }
                        />
                    ) }
                    <ToggleControl
                        label={ __( 'Read More Link', 'htmega-addons' ) }
                        checked={ showReadMore }
                        onChange={ ( v ) => setAttributes( { showReadMore: v } ) }
                    />
                    { showReadMore && (
                        <TextControl
                            label={ __( 'Read More Text', 'htmega-addons' ) }
                            value={ readMoreText }
                            onChange={ ( v ) => setAttributes( { readMoreText: v } ) }
                        />
                    ) }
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

                { /* 4. Post Cards */ }
                <PanelBodySettings title={ __( 'Post Cards', 'htmega-addons' ) }>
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

                { /* 5. Category Badge */ }
                <PanelBodySettings title={ __( 'Category Badge', 'htmega-addons' ) }>
                    <TypographyFields
                        typo={ styleCategoryTypography }
                        attrKey="styleCategoryTypography"
                        setAttributes={ setAttributes }
                    />
                    <ColorControl
                        label={ __( 'Text Color', 'htmega-addons' ) }
                        color={ styleCategoryColor }
                        onChangeColor={ ( v ) => setAttributes( { styleCategoryColor: v } ) }
                    />
                    <ColorControl
                        label={ __( 'Background Color', 'htmega-addons' ) }
                        color={ styleCategoryBgColor }
                        onChangeColor={ ( v ) => setAttributes( { styleCategoryBgColor: v } ) }
                    />
                    <DimensionsControl
                        label={ __( 'Border Radius', 'htmega-addons' ) }
                        dimensions={ styleCategoryRadius }
                        attributesKey="styleCategoryRadius"
                        setAttributes={ setAttributes }
                    />
                </PanelBodySettings>

                { /* 6. Post Title */ }
                <PanelBodySettings title={ __( 'Post Title', 'htmega-addons' ) }>
                    <TypographyFields
                        typo={ stylePostTitleTypography }
                        attrKey="stylePostTitleTypography"
                        setAttributes={ setAttributes }
                    />
                    <TabsControl>
                        <TabsContent name="normal">
                            <ColorControl
                                label={ __( 'Color', 'htmega-addons' ) }
                                color={ stylePostTitleColor }
                                onChangeColor={ ( v ) => setAttributes( { stylePostTitleColor: v } ) }
                            />
                        </TabsContent>
                        <TabsContent name="hover">
                            <ColorControl
                                label={ __( 'Hover Color', 'htmega-addons' ) }
                                color={ stylePostTitleHoverColor }
                                onChangeColor={ ( v ) => setAttributes( { stylePostTitleHoverColor: v } ) }
                            />
                        </TabsContent>
                    </TabsControl>
                </PanelBodySettings>

                { /* 7. Excerpt */ }
                <PanelBodySettings title={ __( 'Excerpt', 'htmega-addons' ) }>
                    <TypographyFields
                        typo={ styleExcerptTypography }
                        attrKey="styleExcerptTypography"
                        setAttributes={ setAttributes }
                    />
                    <ColorControl
                        label={ __( 'Color', 'htmega-addons' ) }
                        color={ styleExcerptColor }
                        onChangeColor={ ( v ) => setAttributes( { styleExcerptColor: v } ) }
                    />
                </PanelBodySettings>

                { /* 8. Meta (date, author, read time) */ }
                <PanelBodySettings title={ __( 'Meta', 'htmega-addons' ) }>
                    <TypographyFields
                        typo={ styleMetaTypography }
                        attrKey="styleMetaTypography"
                        setAttributes={ setAttributes }
                    />
                    <ColorControl
                        label={ __( 'Color', 'htmega-addons' ) }
                        color={ styleMetaColor }
                        onChangeColor={ ( v ) => setAttributes( { styleMetaColor: v } ) }
                    />
                </PanelBodySettings>

                { /* 9. Read More */ }
                <PanelBodySettings title={ __( 'Read More', 'htmega-addons' ) }>
                    <TypographyFields
                        typo={ styleReadMoreTypography }
                        attrKey="styleReadMoreTypography"
                        setAttributes={ setAttributes }
                    />
                    <TabsControl>
                        <TabsContent name="normal">
                            <ColorControl
                                label={ __( 'Color', 'htmega-addons' ) }
                                color={ styleReadMoreColor }
                                onChangeColor={ ( v ) => setAttributes( { styleReadMoreColor: v } ) }
                            />
                        </TabsContent>
                        <TabsContent name="hover">
                            <ColorControl
                                label={ __( 'Hover Color', 'htmega-addons' ) }
                                color={ styleReadMoreHoverColor }
                                onChangeColor={ ( v ) => setAttributes( { styleReadMoreHoverColor: v } ) }
                            />
                        </TabsContent>
                    </TabsControl>
                </PanelBodySettings>

            </InspectorStyleControls>
        </Fragment>
    );
}
