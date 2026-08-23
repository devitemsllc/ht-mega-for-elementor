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
        designStyle, layout,
        showBadge, badgeText, badgeIcon,
        headline, headlineHighlight, headlineTag, description,
        showPrimaryBtn, primaryBtnText, primaryBtnUrl, primaryBtnTarget,
        showSecondaryBtn, secondaryBtnText, secondaryBtnUrl, secondaryBtnTarget, secondaryBtnIcon,
        showSocialProof, socialProofText, socialProofRating,
        heroImageId, heroImageUrl,
        showFloatingBadge, floatingStatNumber, floatingStatLabel,

        // Section styles — no accent color; bg handled via ColorControl gradient
        styleSectionBgColor, styleSectionBgGradient,
        styleContainerMaxWidth,
        styleSectionPadding, styleSectionBorderRadius, styleSectionShadow,
        sectionBorderType, sectionBorderWidth, sectionBorderColor,

        // Headline styles — no hover color; highlight via ColorControl gradient
        styleHeadlineColor, styleHeadlineHighlightColor, styleHeadlineHighlightGradient,
        styleHeadlineTypography, styleHeadlineMargin,

        // Description styles
        styleDescColor, styleDescTypography,

        // Badge styles
        styleBadgeTextColor, styleBadgeBgColor, styleBadgeIconColor,
        styleBadgeIconSize, styleBadgeIconGap,
        styleBadgeTypography, styleBadgeBorderRadius,
        badgeBorderType, badgeBorderWidth, badgeBorderColor,

        // Button gap
        styleBtnGap,

        // Primary button styles
        stylePrimaryBtnBgColor, stylePrimaryBtnBgGradient, stylePrimaryBtnTextColor,
        stylePrimaryBtnHoverBgColor, stylePrimaryBtnHoverBgGradient, stylePrimaryBtnHoverTextColor,
        stylePrimaryBtnBorderRadiusObj, stylePrimaryBtnShadow,
        stylePrimaryBtnTypography,
        primaryBtnBorderType, primaryBtnBorderWidth, primaryBtnBorderColor,
        primaryBtnHoverBorderType, primaryBtnHoverBorderWidth, primaryBtnHoverBorderColor,

        // Secondary button styles
        styleSecondaryBtnBgColor, styleSecondaryBtnBgGradient,
        styleSecondaryBtnTextColor,
        styleSecondaryBtnHoverBgColor, styleSecondaryBtnHoverBgGradient,
        styleSecondaryBtnHoverTextColor,
        styleIconCircleBgColor, styleIconCircleColor,
        styleSecondaryBtnTypography,
        secondaryBtnBorderType, secondaryBtnBorderWidth, secondaryBtnBorderColor,
        secondaryBtnHoverBorderType, secondaryBtnHoverBorderWidth, secondaryBtnHoverBorderColor,

        // Social proof styles
        styleSocialProofTextColor, styleRatingColor, styleStarsColor,
        styleSocialProofTypography, styleRatingTypography,

        // Floating badge styles
        styleFloatBadgeBgColor, styleFloatBadgeNumberColor, styleFloatBadgeLabelColor,
        styleFloatBadgeRadius, styleFloatBadgeNumberTypography, styleFloatBadgeLabelTypography,

        // Image styles
        styleImageBorderRadiusObj, styleImageShadow,
        imageBorderType, imageBorderWidth, imageBorderColor,
    } = attributes;

    const isSplit = layout !== 'centered';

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
                            { value: 'centered',    label: __( 'Centered', 'htmega-addons' ) },
                            { value: 'split-left',  label: __( 'Split — Text Left', 'htmega-addons' ) },
                            { value: 'split-right', label: __( 'Split — Text Right', 'htmega-addons' ) },
                        ] }
                        onChange={ ( v ) => setAttributes( { layout: v } ) }
                    />
                </PanelBodySettings>

                <PanelBodySettings title={ __( 'Badge / Eyebrow', 'htmega-addons' ) }>
                    <ToggleControl
                        label={ __( 'Show Badge', 'htmega-addons' ) }
                        checked={ showBadge }
                        onChange={ ( v ) => setAttributes( { showBadge: v } ) }
                    />
                    { showBadge && (
                        <Fragment>
                            <TextControl
                                label={ __( 'Badge Text', 'htmega-addons' ) }
                                value={ badgeText }
                                onChange={ ( v ) => setAttributes( { badgeText: v } ) }
                            />
                            <IconControl
                                label={ __( 'Badge Icon', 'htmega-addons' ) }
                                value={ badgeIcon }
                                onChange={ ( v ) => setAttributes( { badgeIcon: v } ) }
                            />
                        </Fragment>
                    ) }
                </PanelBodySettings>

                <PanelBodySettings title={ __( 'Headline', 'htmega-addons' ) }>
                    <TextareaControl
                        label={ __( 'Headline Text', 'htmega-addons' ) }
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
                </PanelBodySettings>

                <PanelBodySettings title={ __( 'Description', 'htmega-addons' ) }>
                    <TextareaControl
                        label={ __( 'Description', 'htmega-addons' ) }
                        value={ description }
                        onChange={ ( v ) => setAttributes( { description: v } ) }
                    />
                </PanelBodySettings>

                <PanelBodySettings title={ __( 'CTA Buttons', 'htmega-addons' ) }>
                    <ToggleControl
                        label={ __( 'Show Primary Button', 'htmega-addons' ) }
                        checked={ showPrimaryBtn }
                        onChange={ ( v ) => setAttributes( { showPrimaryBtn: v } ) }
                    />
                    { showPrimaryBtn && (
                        <Fragment>
                            <TextControl
                                label={ __( 'Primary Button Text', 'htmega-addons' ) }
                                value={ primaryBtnText }
                                onChange={ ( v ) => setAttributes( { primaryBtnText: v } ) }
                            />
                            <TextControl
                                label={ __( 'Primary Button URL', 'htmega-addons' ) }
                                value={ primaryBtnUrl }
                                onChange={ ( v ) => setAttributes( { primaryBtnUrl: v } ) }
                            />
                            <ToggleControl
                                label={ __( 'Open in New Tab', 'htmega-addons' ) }
                                checked={ primaryBtnTarget }
                                onChange={ ( v ) => setAttributes( { primaryBtnTarget: v } ) }
                            />
                        </Fragment>
                    ) }
                    <ToggleControl
                        label={ __( 'Show Secondary Button', 'htmega-addons' ) }
                        checked={ showSecondaryBtn }
                        onChange={ ( v ) => setAttributes( { showSecondaryBtn: v } ) }
                    />
                    { showSecondaryBtn && (
                        <Fragment>
                            <TextControl
                                label={ __( 'Secondary Button Text', 'htmega-addons' ) }
                                value={ secondaryBtnText }
                                onChange={ ( v ) => setAttributes( { secondaryBtnText: v } ) }
                            />
                            <TextControl
                                label={ __( 'Secondary Button URL', 'htmega-addons' ) }
                                value={ secondaryBtnUrl }
                                onChange={ ( v ) => setAttributes( { secondaryBtnUrl: v } ) }
                            />
                            <ToggleControl
                                label={ __( 'Open in New Tab', 'htmega-addons' ) }
                                checked={ secondaryBtnTarget }
                                onChange={ ( v ) => setAttributes( { secondaryBtnTarget: v } ) }
                            />
                            <IconControl
                                label={ __( 'Button Icon', 'htmega-addons' ) }
                                value={ secondaryBtnIcon }
                                onChange={ ( v ) => setAttributes( { secondaryBtnIcon: v } ) }
                            />
                        </Fragment>
                    ) }
                </PanelBodySettings>

                <PanelBodySettings title={ __( 'Social Proof', 'htmega-addons' ) }>
                    <ToggleControl
                        label={ __( 'Show Social Proof', 'htmega-addons' ) }
                        checked={ showSocialProof }
                        onChange={ ( v ) => setAttributes( { showSocialProof: v } ) }
                    />
                    { showSocialProof && (
                        <Fragment>
                            <TextControl
                                label={ __( 'Text', 'htmega-addons' ) }
                                value={ socialProofText }
                                onChange={ ( v ) => setAttributes( { socialProofText: v } ) }
                            />
                            <TextControl
                                label={ __( 'Rating', 'htmega-addons' ) }
                                value={ socialProofRating }
                                onChange={ ( v ) => setAttributes( { socialProofRating: v } ) }
                            />
                        </Fragment>
                    ) }
                </PanelBodySettings>

                { isSplit && (
                    <PanelBodySettings title={ __( 'Hero Media', 'htmega-addons' ) }>
                        <MediaUploadControl
                            title={ __( 'Hero Image', 'htmega-addons' ) }
                            ImageData={ { id: heroImageId, url: heroImageUrl } }
                            onChange={ ( img ) => setAttributes( {
                                heroImageId:  img.id  || 0,
                                heroImageUrl: img.url || '',
                            } ) }
                        />
                        <ToggleControl
                            label={ __( 'Show Floating Badge', 'htmega-addons' ) }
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

            { /* ─── STYLES TAB — order mirrors Elementor widget ── */ }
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

                { /* 2. Headline — no hover color; highlight uses gradient ColorControl */ }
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

                { /* 3. Buttons gap — shared */ }
                <PanelBodySettings title={ __( 'Buttons', 'htmega-addons' ) }>
                    <RangeControl
                        label={ __( 'Gap Between Buttons (rem)', 'htmega-addons' ) }
                        value={ styleBtnGap || 0.75 }
                        onChange={ ( v ) => setAttributes( { styleBtnGap: v } ) }
                        min={ 0 } max={ 4 } step={ 0.25 }
                    />
                </PanelBodySettings>

                { /* 3a. Primary Button — Normal/Hover tabs with controls inside */ }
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
                        dimensions={ stylePrimaryBtnBorderRadiusObj }
                        attributesKey="stylePrimaryBtnBorderRadiusObj"
                        setAttributes={ setAttributes }
                    />
                    <ShadowControl
                        value={ stylePrimaryBtnShadow }
                        attributesKey="stylePrimaryBtnShadow"
                        setAttributes={ setAttributes }
                    />
                </PanelBodySettings>

                { /* 3b. Secondary Button */ }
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
                    <p className="htmega-component-label" style={ { marginTop: '12px', marginBottom: '4px', fontWeight: 600 } }>
                        { __( 'Icon Circle', 'htmega-addons' ) }
                    </p>
                    <ColorControl
                        label={ __( 'Icon Circle Background', 'htmega-addons' ) }
                        color={ styleIconCircleBgColor }
                        onChangeColor={ ( v ) => setAttributes( { styleIconCircleBgColor: v } ) }
                    />
                    <ColorControl
                        label={ __( 'Icon Color', 'htmega-addons' ) }
                        color={ styleIconCircleColor }
                        onChangeColor={ ( v ) => setAttributes( { styleIconCircleColor: v } ) }
                    />
                </PanelBodySettings>

                { /* 4. Badge / Eyebrow */ }
                { showBadge && (
                    <PanelBodySettings title={ __( 'Badge / Eyebrow', 'htmega-addons' ) }>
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
                            label={ __( 'Background Color', 'htmega-addons' ) }
                            color={ styleBadgeBgColor }
                            onChangeColor={ ( v ) => setAttributes( { styleBadgeBgColor: v } ) }
                        />
                        <BorderControl
                            values={ { borderType: badgeBorderType, borderWidth: badgeBorderWidth, borderColor: badgeBorderColor } }
                            attributeKeys={ { borderType: 'badgeBorderType', borderWidth: 'badgeBorderWidth', borderColor: 'badgeBorderColor' } }
                            setAttributes={ setAttributes }
                        />
                        <DimensionsControl
                            label={ __( 'Border Radius', 'htmega-addons' ) }
                            dimensions={ styleBadgeBorderRadius }
                            attributesKey="styleBadgeBorderRadius"
                            setAttributes={ setAttributes }
                        />
                        <p className="htmega-component-label" style={ { marginTop: '12px', marginBottom: '4px', fontWeight: 600 } }>
                            { __( 'Icon', 'htmega-addons' ) }
                        </p>
                        <ColorControl
                            label={ __( 'Icon Color', 'htmega-addons' ) }
                            color={ styleBadgeIconColor }
                            onChangeColor={ ( v ) => setAttributes( { styleBadgeIconColor: v } ) }
                        />
                        <RangeControl
                            label={ __( 'Icon Size (px)', 'htmega-addons' ) }
                            value={ styleBadgeIconSize || 0 }
                            onChange={ ( v ) => setAttributes( { styleBadgeIconSize: v } ) }
                            min={ 0 } max={ 48 } step={ 1 }
                        />
                        <RangeControl
                            label={ __( 'Icon & Text Gap (px)', 'htmega-addons' ) }
                            value={ styleBadgeIconGap || 0 }
                            onChange={ ( v ) => setAttributes( { styleBadgeIconGap: v } ) }
                            min={ 0 } max={ 24 } step={ 1 }
                        />
                    </PanelBodySettings>
                ) }

                { /* 5. Description */ }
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

                { /* 6. Social Proof */ }
                { showSocialProof && (
                    <PanelBodySettings title={ __( 'Social Proof', 'htmega-addons' ) }>
                        <TypographyFields
                            typo={ styleSocialProofTypography }
                            attrKey="styleSocialProofTypography"
                            setAttributes={ setAttributes }
                        />
                        <ColorControl
                            label={ __( 'Text Color', 'htmega-addons' ) }
                            color={ styleSocialProofTextColor }
                            onChangeColor={ ( v ) => setAttributes( { styleSocialProofTextColor: v } ) }
                        />
                        <TypographyFields
                            typo={ styleRatingTypography }
                            attrKey="styleRatingTypography"
                            setAttributes={ setAttributes }
                        />
                        <ColorControl
                            label={ __( 'Rating Color', 'htmega-addons' ) }
                            color={ styleRatingColor }
                            onChangeColor={ ( v ) => setAttributes( { styleRatingColor: v } ) }
                        />
                        <ColorControl
                            label={ __( 'Stars Color', 'htmega-addons' ) }
                            color={ styleStarsColor }
                            onChangeColor={ ( v ) => setAttributes( { styleStarsColor: v } ) }
                        />
                    </PanelBodySettings>
                ) }

                { /* 7. Floating Badge */ }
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

                { /* 8. Image / Media */ }
                { isSplit && (
                    <PanelBodySettings title={ __( 'Image / Media', 'htmega-addons' ) }>
                        <BorderControl
                            values={ { borderType: imageBorderType, borderWidth: imageBorderWidth, borderColor: imageBorderColor } }
                            attributeKeys={ { borderType: 'imageBorderType', borderWidth: 'imageBorderWidth', borderColor: 'imageBorderColor' } }
                            setAttributes={ setAttributes }
                        />
                        <DimensionsControl
                            label={ __( 'Border Radius', 'htmega-addons' ) }
                            dimensions={ styleImageBorderRadiusObj }
                            attributesKey="styleImageBorderRadiusObj"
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
