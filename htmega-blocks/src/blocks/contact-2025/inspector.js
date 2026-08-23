import { __ } from '@wordpress/i18n';
import { Fragment, useState } from '@wordpress/element';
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
    const [ pluginsKey, setPluginsKey ] = useState( 0 );
    const [ isWorking, setIsWorking ]   = useState( false );
    const {
        designStyle, layout,
        showSectionLabel, sectionLabelText,
        headline, headlineHighlight, headlineTag, description,
        formTitle, formSubtitle,
        formPlugin, formId, formCssClass,
        contactInfoItems,
        showMap, mapEmbedUrl, mapHeight,

        showHours, hoursTitle, hoursItems, hoursOpenBadge, hoursBadgeText,
        showSocial, socialTitle, socialItems,
        showTrust, trustLabel, trustNumber, trustSubtext, trustShowStars, trustFooter,

        // Section styles
        styleSectionBgColor, styleSectionBgGradient,
        styleSectionPadding,
        sectionBorderType, sectionBorderWidth, sectionBorderColor,
        styleSectionBorderRadius, styleSectionShadow,
        styleContainerMaxWidth,

        // Headline styles
        styleHeadlineColor, styleHeadlineHighlightColor, styleHeadlineHighlightGradient,
        styleHeadlineTypography, styleHeadlineMargin,

        // Description styles
        styleDescColor, styleDescTypography,

        // Form styles
        styleFormBgColor,
        formBorderType, formBorderWidth, formBorderColor,
        styleFormBorderRadius, styleFormShadow,

        // Label styles
        styleLabelColor, styleLabelTypography,

        // Input styles
        styleInputBgColor, styleInputBorderColor, styleInputFocusBorderColor,

        // Submit button styles
        styleSubmitBgColor, styleSubmitBgGradient, styleSubmitTextColor,
        styleSubmitHoverBgColor, styleSubmitHoverBgGradient, styleSubmitHoverTextColor,
        submitBorderType, submitBorderWidth, submitBorderColor,
        styleSubmitBorderRadius, styleSubmitShadow,

        // Info item styles
        styleInfoItemBgColor, styleInfoIconBgColor, styleInfoIconColor,
        styleInfoLabelColor, styleInfoLabelTypography,
        styleInfoValueColor, styleInfoValueTypography,

        // Map styles
        styleMapBorderRadius, styleMapShadow,

        // Section Label styles
        styleSectionLabelColor, styleSectionLabelBgColor, styleSectionLabelTypography,
        styleSectionLabelRadius, styleSectionLabelPadding,

        // Working Hours styles
        styleHoursRowColor, styleHoursRowTypography,
        styleHoursBadgeColor, styleHoursBadgeBgColor, styleHoursBadgeTypography,

        // Social Links styles
        styleSocialIconSize, styleSocialBorderRadius,
        styleSocialColor, styleSocialBgColor, styleSocialBorderColor,
        styleSocialHoverColor, styleSocialHoverBgColor, styleSocialHoverBorderColor,

        // Trust Block styles
        styleTrustTileBgColor, styleTrustTileBgGradient,
        styleTrustNumColor, styleTrustNumTypography,
        styleTrustSubColor, styleTrustSubTypography,
        styleTrustStarsColor,
        styleTrustFooterColor, styleTrustFooterTypography,

        // Card / Tile styles
        styleTileBgColor, styleTileBgGradient,
        styleTileLabelColor, styleTileLabelTypography,
        tileBorderType, tileBorderWidth, tileBorderColor,
        styleTileBorderRadius, styleTileShadow,

        // Form Heading / Subheading styles
        styleFormHeadingColor, styleFormHeadingTypography,
        styleFormSubheadingColor, styleFormSubheadingTypography,

        // Input styles (additional)
        styleInputTextColor, styleInputBorderWidth, styleInputBorderRadius,
        styleInputPlaceholderColor, styleInputTypography,

        // Submit button styles (additional)
        styleSubmitPadding, styleSubmitTypography,

        // Contact Info
        styleInfoIconSize,
    } = attributes;

    const hasForm    = layout === 'split' || layout === 'centered';
    const hasInfo    = layout === 'split' || layout === 'info-only';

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
                            { value: 'split',     label: __( 'Split (Form + Info)', 'htmega-addons' ) },
                            { value: 'centered',  label: __( 'Centered Form',       'htmega-addons' ) },
                            { value: 'info-only', label: __( 'Info Only',           'htmega-addons' ) },
                        ] }
                        onChange={ ( v ) => setAttributes( { layout: v } ) }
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
                        label={ __( 'Headline Highlight Word / Phrase', 'htmega-addons' ) }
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
                        onChange={ ( v ) => setAttributes( { description: v } ) }
                    />
                </PanelBodySettings>

                { hasForm && (
                    <PanelBodySettings title={ __( 'Contact Form', 'htmega-addons' ) }>
                        <TextControl
                            label={ __( 'Form Title', 'htmega-addons' ) }
                            value={ formTitle }
                            onChange={ ( v ) => setAttributes( { formTitle: v } ) }
                        />
                        <TextControl
                            label={ __( 'Form Subtitle', 'htmega-addons' ) }
                            value={ formSubtitle }
                            onChange={ ( v ) => setAttributes( { formSubtitle: v } ) }
                        />
                        { ( () => {
                            // pluginsKey in scope so re-render re-reads htmegaData after activation
                            void pluginsKey;
                            const plugins       = ( window.htmegaData && window.htmegaData.contactFormPlugins ) || [];
                            const allForms      = ( window.htmegaData && window.htmegaData.contactForms )       || {};
                            const htcfStatus    = ( window.htmegaData && window.htmegaData.htcfStatus )         || 'not_installed';
                            const htcfActionUrl = ( window.htmegaData && window.htmegaData.htcfActionUrl )      || '';

                            if ( plugins.length === 0 ) {
                                const isInactive = htcfStatus === 'inactive';
                                const cardTitle  = isInactive
                                    ? __( 'HT Contact Form is installed but not active', 'htmega-addons' )
                                    : __( 'No form plugin installed', 'htmega-addons' );
                                const cardBody   = isInactive
                                    ? __( 'Activate it to start embedding forms here — 38+ fields and 21+ integrations, completely free.', 'htmega-addons' )
                                    : __( 'Install HT Contact Form — free drag & drop builder with 38+ fields and 21+ integrations. No coding required.', 'htmega-addons' );

                                const btnStyle = { display: 'inline-block', marginTop: '10px', background: '#fff', color: '#4f46e5', borderRadius: '4px', padding: '5px 14px', fontSize: '12px', fontWeight: '700', textDecoration: 'none', border: 'none', cursor: isWorking ? 'not-allowed' : 'pointer', opacity: isWorking ? 0.7 : 1 };

                                const doRefresh = ( ajaxUrl, nonce ) => {
                                    const refreshBody = new FormData();
                                    refreshBody.append( 'action', 'htmega_get_contact_form_data' );
                                    refreshBody.append( 'nonce', nonce );
                                    return fetch( ajaxUrl, { method: 'POST', body: refreshBody, credentials: 'same-origin' } )
                                        .then( ( r ) => r.json() )
                                        .then( ( fresh ) => {
                                            if ( fresh && fresh.success ) {
                                                window.htmegaData.contactFormPlugins = fresh.data.plugins;
                                                window.htmegaData.contactForms       = fresh.data.forms;
                                                window.htmegaData.htcfStatus         = 'active';
                                                setPluginsKey( ( k ) => k + 1 );
                                            }
                                        } )
                                        .finally( () => setIsWorking( false ) );
                                };

                                const handleActivate = () => {
                                    const ajaxUrl = ( window.htmegaData && window.htmegaData.ajaxUrl ) || '';
                                    const nonce   = ( window.htmegaData && window.htmegaData.htcfActivateNonce ) || '';
                                    if ( ! ajaxUrl || ! nonce || isWorking ) return;
                                    setIsWorking( true );
                                    const body = new FormData();
                                    body.append( 'action', 'htmega_activate_htcf' );
                                    body.append( 'nonce', nonce );
                                    fetch( ajaxUrl, { method: 'POST', body, credentials: 'same-origin' } )
                                        .then( ( r ) => r.json() )
                                        .then( ( data ) => {
                                            if ( ! data.success ) {
                                                setIsWorking( false );
                                                window.alert( ( data.data && data.data.message ) || __( 'Activation failed.', 'htmega-addons' ) );
                                                return;
                                            }
                                            return doRefresh( ajaxUrl, nonce );
                                        } )
                                        .catch( () => { setIsWorking( false ); window.alert( __( 'Activation failed. Please try again.', 'htmega-addons' ) ); } );
                                };

                                const handleInstall = () => {
                                    const ajaxUrl = ( window.htmegaData && window.htmegaData.ajaxUrl ) || '';
                                    const nonce   = ( window.htmegaData && window.htmegaData.htcfActivateNonce ) || '';
                                    if ( ! ajaxUrl || ! nonce || isWorking ) return;
                                    setIsWorking( true );
                                    const body = new FormData();
                                    body.append( 'action', 'htmega_install_htcf' );
                                    body.append( 'nonce', nonce );
                                    fetch( ajaxUrl, { method: 'POST', body, credentials: 'same-origin' } )
                                        .then( ( r ) => r.json() )
                                        .then( ( data ) => {
                                            if ( ! data.success ) {
                                                setIsWorking( false );
                                                window.alert( ( data.data && data.data.message ) || __( 'Installation failed.', 'htmega-addons' ) );
                                                return;
                                            }
                                            return doRefresh( ajaxUrl, nonce );
                                        } )
                                        .catch( () => { setIsWorking( false ); window.alert( __( 'Installation failed. Please try again.', 'htmega-addons' ) ); } );
                                };

                                return (
                                    <div style={ { background: 'linear-gradient(135deg,#4f46e5,#7c3aed)', borderRadius: '6px', padding: '14px', color: '#fff', marginTop: '8px' } }>
                                        <strong style={ { display: 'block', fontSize: '13px', marginBottom: '6px' } }>
                                            { cardTitle }
                                        </strong>
                                        <span style={ { fontSize: '12px', opacity: '.9', lineHeight: '1.5' } }>
                                            { cardBody }
                                        </span>
                                        { isInactive ? (
                                            <button type="button" onClick={ handleActivate } disabled={ isWorking } style={ btnStyle }>
                                                { isWorking ? __( 'Activating…', 'htmega-addons' ) : __( 'Activate Now →', 'htmega-addons' ) }
                                            </button>
                                        ) : (
                                            <button type="button" onClick={ handleInstall } disabled={ isWorking } style={ btnStyle }>
                                                { isWorking ? __( 'Installing…', 'htmega-addons' ) : __( 'Install Free →', 'htmega-addons' ) }
                                            </button>
                                        ) }
                                    </div>
                                );
                            }

                            const pluginOptions = plugins.map( ( p ) => ( { value: p.value, label: p.label } ) );
                            const activePlugin  = formPlugin || ( plugins[0] && plugins[0].value ) || '';
                            const formOptions   = allForms[ activePlugin ] || [ { value: '', label: __( '— Select a form —', 'htmega-addons' ) } ];

                            return (
                                <Fragment>
                                    <SelectControl
                                        label={ __( 'Form Plugin', 'htmega-addons' ) }
                                        value={ activePlugin }
                                        options={ pluginOptions }
                                        onChange={ ( v ) => setAttributes( { formPlugin: v, formId: '' } ) }
                                    />
                                    <SelectControl
                                        label={ __( 'Select Form', 'htmega-addons' ) }
                                        value={ formId || '' }
                                        options={ formOptions }
                                        onChange={ ( v ) => setAttributes( { formId: v, formPlugin: activePlugin } ) }
                                    />
                                    <TextControl
                                        label={ __( 'Custom CSS Class', 'htmega-addons' ) }
                                        value={ formCssClass || '' }
                                        placeholder="my-form-style"
                                        help={ __( 'Optional extra class on the form wrapper div.', 'htmega-addons' ) }
                                        onChange={ ( v ) => setAttributes( { formCssClass: v } ) }
                                    />
                                </Fragment>
                            );
                        } )() }
                    </PanelBodySettings>
                ) }

                { hasInfo && (
                    <PanelBodySettings title={ __( 'Contact Info', 'htmega-addons' ) }>
                        { ( contactInfoItems || [] ).map( ( item, index ) => (
                            <Fragment key={ index }>
                                <p className="htmega-component-label" style={ { marginTop: index > 0 ? '16px' : '0', marginBottom: '8px', fontWeight: 600, borderTop: index > 0 ? '1px solid #eee' : 'none', paddingTop: index > 0 ? '12px' : '0' } }>
                                    { __( 'Item', 'htmega-addons' ) } { index + 1 }
                                </p>
                                <SelectControl
                                    label={ __( 'Icon Type', 'htmega-addons' ) }
                                    value={ item.infoIconType || 'email' }
                                    options={ [
                                        { value: 'address', label: __( 'Address',     'htmega-addons' ) },
                                        { value: 'phone',   label: __( 'Phone',       'htmega-addons' ) },
                                        { value: 'email',   label: __( 'Email',       'htmega-addons' ) },
                                        { value: 'hours',   label: __( 'Hours',       'htmega-addons' ) },
                                        { value: 'website', label: __( 'Website',     'htmega-addons' ) },
                                        { value: 'custom',  label: __( 'Custom Icon', 'htmega-addons' ) },
                                    ] }
                                    onChange={ ( v ) => {
                                        const updated = [ ...( contactInfoItems || [] ) ];
                                        updated[ index ] = { ...updated[ index ], infoIconType: v };
                                        setAttributes( { contactInfoItems: updated } );
                                    } }
                                />
                                { item.infoIconType === 'custom' && (
                                    <IconControl
                                        label={ __( 'Custom Icon', 'htmega-addons' ) }
                                        value={ item.infoCustomIcon || '' }
                                        onChange={ ( v ) => {
                                            const updated = [ ...( contactInfoItems || [] ) ];
                                            updated[ index ] = { ...updated[ index ], infoCustomIcon: v };
                                            setAttributes( { contactInfoItems: updated } );
                                        } }
                                    />
                                ) }
                                <TextControl
                                    label={ __( 'Label', 'htmega-addons' ) }
                                    value={ item.infoLabel || '' }
                                    onChange={ ( v ) => {
                                        const updated = [ ...( contactInfoItems || [] ) ];
                                        updated[ index ] = { ...updated[ index ], infoLabel: v };
                                        setAttributes( { contactInfoItems: updated } );
                                    } }
                                />
                                <TextareaControl
                                    label={ __( 'Value', 'htmega-addons' ) }
                                    value={ item.infoValue || '' }
                                    onChange={ ( v ) => {
                                        const updated = [ ...( contactInfoItems || [] ) ];
                                        updated[ index ] = { ...updated[ index ], infoValue: v };
                                        setAttributes( { contactInfoItems: updated } );
                                    } }
                                />
                                <TextControl
                                    label={ __( 'Link URL (optional)', 'htmega-addons' ) }
                                    value={ item.infoLink || '' }
                                    onChange={ ( v ) => {
                                        const updated = [ ...( contactInfoItems || [] ) ];
                                        updated[ index ] = { ...updated[ index ], infoLink: v };
                                        setAttributes( { contactInfoItems: updated } );
                                    } }
                                />
                            </Fragment>
                        ) ) }
                    </PanelBodySettings>
                ) }

                <PanelBodySettings title={ __( 'Map', 'htmega-addons' ) }>
                    <ToggleControl
                        label={ __( 'Show Map', 'htmega-addons' ) }
                        checked={ showMap }
                        onChange={ ( v ) => setAttributes( { showMap: v } ) }
                    />
                    { showMap && (
                        <Fragment>
                            <TextControl
                                label={ __( 'Map Embed URL', 'htmega-addons' ) }
                                value={ mapEmbedUrl }
                                onChange={ ( v ) => setAttributes( { mapEmbedUrl: v } ) }
                                help={ __( 'Paste the src URL from a Google Maps embed iframe.', 'htmega-addons' ) }
                            />
                            <UnitControl
                                label={ __( 'Map Height', 'htmega-addons' ) }
                                value={ mapHeight || '' }
                                onChange={ ( v ) => setAttributes( { mapHeight: v || '' } ) }
                                units={ [
                                    { value: 'px',  label: 'px',  default: 300 },
                                    { value: 'vh',  label: 'vh',  default: 40  },
                                    { value: 'rem', label: 'rem', default: 20  },
                                ] }
                                min={ 0 }
                            />
                        </Fragment>
                    ) }
                </PanelBodySettings>

                { hasInfo && (
                    <PanelBodySettings title={ __( 'Working Hours', 'htmega-addons' ) }>
                        <ToggleControl
                            label={ __( 'Show Working Hours', 'htmega-addons' ) }
                            checked={ showHours }
                            onChange={ ( v ) => setAttributes( { showHours: v } ) }
                        />
                        { showHours && (
                            <Fragment>
                                <TextControl
                                    label={ __( 'Title', 'htmega-addons' ) }
                                    value={ hoursTitle }
                                    onChange={ ( v ) => setAttributes( { hoursTitle: v } ) }
                                />
                                { ( hoursItems || [] ).map( ( row, index ) => (
                                    <Fragment key={ index }>
                                        <p className="htmega-component-label" style={ { marginTop: index > 0 ? '12px' : '0', fontWeight: 600, borderTop: index > 0 ? '1px solid #eee' : 'none', paddingTop: index > 0 ? '10px' : '0' } }>
                                            { __( 'Row', 'htmega-addons' ) } { index + 1 }
                                        </p>
                                        <TextControl
                                            label={ __( 'Day(s)', 'htmega-addons' ) }
                                            value={ row.hoursDay || '' }
                                            onChange={ ( v ) => {
                                                const updated = [ ...( hoursItems || [] ) ];
                                                updated[ index ] = { ...updated[ index ], hoursDay: v };
                                                setAttributes( { hoursItems: updated } );
                                            } }
                                        />
                                        <TextControl
                                            label={ __( 'Time', 'htmega-addons' ) }
                                            value={ row.hoursTime || '' }
                                            onChange={ ( v ) => {
                                                const updated = [ ...( hoursItems || [] ) ];
                                                updated[ index ] = { ...updated[ index ], hoursTime: v };
                                                setAttributes( { hoursItems: updated } );
                                            } }
                                        />
                                    </Fragment>
                                ) ) }
                                <ToggleControl
                                    label={ __( 'Show "Open now" Badge', 'htmega-addons' ) }
                                    checked={ hoursOpenBadge }
                                    onChange={ ( v ) => setAttributes( { hoursOpenBadge: v } ) }
                                />
                                { hoursOpenBadge && (
                                    <TextControl
                                        label={ __( 'Badge Text', 'htmega-addons' ) }
                                        value={ hoursBadgeText }
                                        onChange={ ( v ) => setAttributes( { hoursBadgeText: v } ) }
                                    />
                                ) }
                            </Fragment>
                        ) }
                    </PanelBodySettings>
                ) }

                { hasInfo && (
                    <PanelBodySettings title={ __( 'Social Links', 'htmega-addons' ) }>
                        <ToggleControl
                            label={ __( 'Show Social Links', 'htmega-addons' ) }
                            checked={ showSocial }
                            onChange={ ( v ) => setAttributes( { showSocial: v } ) }
                        />
                        { showSocial && (
                            <Fragment>
                                <TextControl
                                    label={ __( 'Title', 'htmega-addons' ) }
                                    value={ socialTitle }
                                    onChange={ ( v ) => setAttributes( { socialTitle: v } ) }
                                />
                                { ( socialItems || [] ).map( ( item, index ) => (
                                    <Fragment key={ index }>
                                        <p className="htmega-component-label" style={ { marginTop: index > 0 ? '12px' : '0', fontWeight: 600, borderTop: index > 0 ? '1px solid #eee' : 'none', paddingTop: index > 0 ? '10px' : '0' } }>
                                            { __( 'Item', 'htmega-addons' ) } { index + 1 }
                                        </p>
                                        <SelectControl
                                            label={ __( 'Network', 'htmega-addons' ) }
                                            value={ item.socialNetwork || 'facebook' }
                                            options={ [
                                                { value: 'facebook',  label: __( 'Facebook',   'htmega-addons' ) },
                                                { value: 'twitter',   label: __( 'X / Twitter','htmega-addons' ) },
                                                { value: 'linkedin',  label: __( 'LinkedIn',   'htmega-addons' ) },
                                                { value: 'instagram', label: __( 'Instagram',  'htmega-addons' ) },
                                                { value: 'youtube',   label: __( 'YouTube',    'htmega-addons' ) },
                                                { value: 'github',    label: __( 'GitHub',     'htmega-addons' ) },
                                            ] }
                                            onChange={ ( v ) => {
                                                const updated = [ ...( socialItems || [] ) ];
                                                updated[ index ] = { ...updated[ index ], socialNetwork: v };
                                                setAttributes( { socialItems: updated } );
                                            } }
                                        />
                                        <TextControl
                                            label={ __( 'URL', 'htmega-addons' ) }
                                            value={ item.socialUrl || '' }
                                            onChange={ ( v ) => {
                                                const updated = [ ...( socialItems || [] ) ];
                                                updated[ index ] = { ...updated[ index ], socialUrl: v };
                                                setAttributes( { socialItems: updated } );
                                            } }
                                        />
                                    </Fragment>
                                ) ) }
                            </Fragment>
                        ) }
                    </PanelBodySettings>
                ) }

                { hasInfo && (
                    <PanelBodySettings title={ __( 'Trust Block', 'htmega-addons' ) }>
                        <ToggleControl
                            label={ __( 'Show Trust Block', 'htmega-addons' ) }
                            checked={ showTrust }
                            onChange={ ( v ) => setAttributes( { showTrust: v } ) }
                        />
                        { showTrust && (
                            <Fragment>
                                <TextControl
                                    label={ __( 'Label', 'htmega-addons' ) }
                                    value={ trustLabel }
                                    onChange={ ( v ) => setAttributes( { trustLabel: v } ) }
                                />
                                <TextControl
                                    label={ __( 'Highlight Stat', 'htmega-addons' ) }
                                    value={ trustNumber }
                                    onChange={ ( v ) => setAttributes( { trustNumber: v } ) }
                                />
                                <TextControl
                                    label={ __( 'Stat Description', 'htmega-addons' ) }
                                    value={ trustSubtext }
                                    onChange={ ( v ) => setAttributes( { trustSubtext: v } ) }
                                />
                                <ToggleControl
                                    label={ __( 'Show Star Rating', 'htmega-addons' ) }
                                    checked={ trustShowStars }
                                    onChange={ ( v ) => setAttributes( { trustShowStars: v } ) }
                                />
                                <TextControl
                                    label={ __( 'Footer Text', 'htmega-addons' ) }
                                    value={ trustFooter }
                                    onChange={ ( v ) => setAttributes( { trustFooter: v } ) }
                                />
                            </Fragment>
                        ) }
                    </PanelBodySettings>
                ) }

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

                { /* 1b. Card / Tile */ }
                <PanelBodySettings title={ __( 'Card / Tile', 'htmega-addons' ) }>
                    <ColorControl
                        label={ __( 'Background Color', 'htmega-addons' ) }
                        color={ styleTileBgColor }
                        gradient={ styleTileBgGradient || undefined }
                        onChangeColor={ ( v ) => setAttributes( { styleTileBgColor: v || '', styleTileBgGradient: '' } ) }
                        onChangeGradient={ ( v ) => setAttributes( { styleTileBgGradient: v || '', styleTileBgColor: '' } ) }
                        reset={ !! ( styleTileBgColor || styleTileBgGradient ) }
                        onReset={ () => setAttributes( { styleTileBgColor: '', styleTileBgGradient: '' } ) }
                    />
                    <BorderControl
                        values={ { borderType: tileBorderType, borderWidth: tileBorderWidth, borderColor: tileBorderColor } }
                        attributeKeys={ { borderType: 'tileBorderType', borderWidth: 'tileBorderWidth', borderColor: 'tileBorderColor' } }
                        setAttributes={ setAttributes }
                    />
                    <DimensionsControl
                        label={ __( 'Border Radius', 'htmega-addons' ) }
                        dimensions={ styleTileBorderRadius }
                        attributesKey="styleTileBorderRadius"
                        setAttributes={ setAttributes }
                    />
                    <ShadowControl
                        value={ styleTileShadow }
                        attributesKey="styleTileShadow"
                        setAttributes={ setAttributes }
                    />
                    <p className="htmega-component-label" style={ { marginTop: '12px', marginBottom: '4px', fontWeight: 600 } }>
                        { __( 'Tile Label', 'htmega-addons' ) }
                    </p>
                    <TypographyFields
                        typo={ styleTileLabelTypography }
                        attrKey="styleTileLabelTypography"
                        setAttributes={ setAttributes }
                    />
                    <ColorControl
                        label={ __( 'Label Color', 'htmega-addons' ) }
                        color={ styleTileLabelColor }
                        onChangeColor={ ( v ) => setAttributes( { styleTileLabelColor: v } ) }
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

                { /* 5. Form Tile */ }
                { hasForm && (
                    <PanelBodySettings title={ __( 'Form Tile', 'htmega-addons' ) }>
                        <ColorControl
                            label={ __( 'Tile Background', 'htmega-addons' ) }
                            color={ styleFormBgColor }
                            onChangeColor={ ( v ) => setAttributes( { styleFormBgColor: v } ) }
                        />
                        <BorderControl
                            values={ { borderType: formBorderType, borderWidth: formBorderWidth, borderColor: formBorderColor } }
                            attributeKeys={ { borderType: 'formBorderType', borderWidth: 'formBorderWidth', borderColor: 'formBorderColor' } }
                            setAttributes={ setAttributes }
                        />
                        <DimensionsControl
                            label={ __( 'Border Radius', 'htmega-addons' ) }
                            dimensions={ styleFormBorderRadius }
                            attributesKey="styleFormBorderRadius"
                            setAttributes={ setAttributes }
                        />
                        <ShadowControl
                            value={ styleFormShadow }
                            attributesKey="styleFormShadow"
                            setAttributes={ setAttributes }
                        />
                        <p className="htmega-component-label" style={ { marginTop: '12px', marginBottom: '4px', fontWeight: 600 } }>
                            { __( 'Form Title', 'htmega-addons' ) }
                        </p>
                        <TypographyFields
                            typo={ styleFormHeadingTypography }
                            attrKey="styleFormHeadingTypography"
                            setAttributes={ setAttributes }
                        />
                        <ColorControl
                            label={ __( 'Title Color', 'htmega-addons' ) }
                            color={ styleFormHeadingColor }
                            onChangeColor={ ( v ) => setAttributes( { styleFormHeadingColor: v } ) }
                        />
                        <p className="htmega-component-label" style={ { marginTop: '12px', marginBottom: '4px', fontWeight: 600 } }>
                            { __( 'Form Subtitle', 'htmega-addons' ) }
                        </p>
                        <TypographyFields
                            typo={ styleFormSubheadingTypography }
                            attrKey="styleFormSubheadingTypography"
                            setAttributes={ setAttributes }
                        />
                        <ColorControl
                            label={ __( 'Subtitle Color', 'htmega-addons' ) }
                            color={ styleFormSubheadingColor }
                            onChangeColor={ ( v ) => setAttributes( { styleFormSubheadingColor: v } ) }
                        />
                    </PanelBodySettings>
                ) }

                { /* 6. Form Fields */ }
                { hasForm && (
                    <PanelBodySettings title={ __( 'Form Fields', 'htmega-addons' ) }>
                        <p className="htmega-component-label" style={ { marginBottom: '4px', fontWeight: 600 } }>
                            { __( 'Input / Textarea Typography', 'htmega-addons' ) }
                        </p>
                        <TypographyFields
                            typo={ styleInputTypography }
                            attrKey="styleInputTypography"
                            setAttributes={ setAttributes }
                        />
                        <p className="htmega-component-label" style={ { marginTop: '8px', marginBottom: '4px', fontWeight: 600 } }>
                            { __( 'Label', 'htmega-addons' ) }
                        </p>
                        <TypographyFields
                            typo={ styleLabelTypography }
                            attrKey="styleLabelTypography"
                            setAttributes={ setAttributes }
                        />
                        <ColorControl
                            label={ __( 'Label Color', 'htmega-addons' ) }
                            color={ styleLabelColor }
                            onChangeColor={ ( v ) => setAttributes( { styleLabelColor: v } ) }
                        />
                        <ColorControl
                            label={ __( 'Field Background', 'htmega-addons' ) }
                            color={ styleInputBgColor }
                            onChangeColor={ ( v ) => setAttributes( { styleInputBgColor: v } ) }
                        />
                        <ColorControl
                            label={ __( 'Field Text Color', 'htmega-addons' ) }
                            color={ styleInputTextColor }
                            onChangeColor={ ( v ) => setAttributes( { styleInputTextColor: v } ) }
                        />
                        <ColorControl
                            label={ __( 'Placeholder Color', 'htmega-addons' ) }
                            color={ styleInputPlaceholderColor }
                            onChangeColor={ ( v ) => setAttributes( { styleInputPlaceholderColor: v } ) }
                        />
                        <ColorControl
                            label={ __( 'Border Color', 'htmega-addons' ) }
                            color={ styleInputBorderColor }
                            onChangeColor={ ( v ) => setAttributes( { styleInputBorderColor: v } ) }
                        />
                        <RangeControl
                            label={ __( 'Border Width (px)', 'htmega-addons' ) }
                            value={ parseInt( styleInputBorderWidth ) || undefined }
                            onChange={ ( v ) => setAttributes( { styleInputBorderWidth: v !== undefined ? String( v ) : '' } ) }
                            min={ 0 } max={ 10 }
                        />
                        <DimensionsControl
                            label={ __( 'Border Radius', 'htmega-addons' ) }
                            dimensions={ styleInputBorderRadius }
                            attributesKey="styleInputBorderRadius"
                            setAttributes={ setAttributes }
                        />
                        <ColorControl
                            label={ __( 'Focus Border Color', 'htmega-addons' ) }
                            color={ styleInputFocusBorderColor }
                            onChangeColor={ ( v ) => setAttributes( { styleInputFocusBorderColor: v } ) }
                        />
                    </PanelBodySettings>
                ) }

                { /* 7. Submit Button */ }
                { hasForm && (
                    <PanelBodySettings title={ __( 'Submit Button', 'htmega-addons' ) }>
                        <TypographyFields
                            typo={ styleSubmitTypography }
                            attrKey="styleSubmitTypography"
                            setAttributes={ setAttributes }
                        />
                        <TabsControl>
                            <TabsContent name="normal">
                                <ColorControl
                                    label={ __( 'Background', 'htmega-addons' ) }
                                    color={ styleSubmitBgColor }
                                    gradient={ styleSubmitBgGradient || undefined }
                                    onChangeColor={ ( v ) => setAttributes( { styleSubmitBgColor: v || '', styleSubmitBgGradient: '' } ) }
                                    onChangeGradient={ ( v ) => setAttributes( { styleSubmitBgGradient: v || '', styleSubmitBgColor: '' } ) }
                                    reset={ !! ( styleSubmitBgColor || styleSubmitBgGradient ) }
                                    onReset={ () => setAttributes( { styleSubmitBgColor: '', styleSubmitBgGradient: '' } ) }
                                />
                                <ColorControl
                                    label={ __( 'Text Color', 'htmega-addons' ) }
                                    color={ styleSubmitTextColor }
                                    onChangeColor={ ( v ) => setAttributes( { styleSubmitTextColor: v } ) }
                                />
                                <BorderControl
                                    values={ { borderType: submitBorderType, borderWidth: submitBorderWidth, borderColor: submitBorderColor } }
                                    attributeKeys={ { borderType: 'submitBorderType', borderWidth: 'submitBorderWidth', borderColor: 'submitBorderColor' } }
                                    setAttributes={ setAttributes }
                                />
                            </TabsContent>
                            <TabsContent name="hover">
                                <ColorControl
                                    label={ __( 'Hover Background', 'htmega-addons' ) }
                                    color={ styleSubmitHoverBgColor }
                                    gradient={ styleSubmitHoverBgGradient || undefined }
                                    onChangeColor={ ( v ) => setAttributes( { styleSubmitHoverBgColor: v || '', styleSubmitHoverBgGradient: '' } ) }
                                    onChangeGradient={ ( v ) => setAttributes( { styleSubmitHoverBgGradient: v || '', styleSubmitHoverBgColor: '' } ) }
                                    reset={ !! ( styleSubmitHoverBgColor || styleSubmitHoverBgGradient ) }
                                    onReset={ () => setAttributes( { styleSubmitHoverBgColor: '', styleSubmitHoverBgGradient: '' } ) }
                                />
                                <ColorControl
                                    label={ __( 'Hover Text Color', 'htmega-addons' ) }
                                    color={ styleSubmitHoverTextColor }
                                    onChangeColor={ ( v ) => setAttributes( { styleSubmitHoverTextColor: v } ) }
                                />
                            </TabsContent>
                        </TabsControl>
                        <DimensionsControl
                            label={ __( 'Border Radius', 'htmega-addons' ) }
                            dimensions={ styleSubmitBorderRadius }
                            attributesKey="styleSubmitBorderRadius"
                            setAttributes={ setAttributes }
                        />
                        <DimensionsControl
                            label={ __( 'Padding', 'htmega-addons' ) }
                            dimensions={ styleSubmitPadding }
                            attributesKey="styleSubmitPadding"
                            setAttributes={ setAttributes }
                        />
                        <ShadowControl
                            value={ styleSubmitShadow }
                            attributesKey="styleSubmitShadow"
                            setAttributes={ setAttributes }
                        />
                    </PanelBodySettings>
                ) }

                { /* 8. Contact Info */ }
                { hasInfo && (
                    <PanelBodySettings title={ __( 'Contact Info', 'htmega-addons' ) }>
                        <ColorControl
                            label={ __( 'Item Background', 'htmega-addons' ) }
                            color={ styleInfoItemBgColor }
                            onChangeColor={ ( v ) => setAttributes( { styleInfoItemBgColor: v } ) }
                        />
                        <p className="htmega-component-label" style={ { marginTop: '12px', marginBottom: '4px', fontWeight: 600 } }>
                            { __( 'Icon', 'htmega-addons' ) }
                        </p>
                        <ColorControl
                            label={ __( 'Icon Circle Background', 'htmega-addons' ) }
                            color={ styleInfoIconBgColor }
                            onChangeColor={ ( v ) => setAttributes( { styleInfoIconBgColor: v } ) }
                        />
                        <ColorControl
                            label={ __( 'Icon Color', 'htmega-addons' ) }
                            color={ styleInfoIconColor }
                            onChangeColor={ ( v ) => setAttributes( { styleInfoIconColor: v } ) }
                        />
                        <RangeControl
                            label={ __( 'Icon Size (px)', 'htmega-addons' ) }
                            value={ parseInt( styleInfoIconSize ) || undefined }
                            onChange={ ( v ) => setAttributes( { styleInfoIconSize: v !== undefined ? `${ v }px` : '' } ) }
                            min={ 12 } max={ 60 }
                        />
                        <p className="htmega-component-label" style={ { marginTop: '12px', marginBottom: '4px', fontWeight: 600 } }>
                            { __( 'Label', 'htmega-addons' ) }
                        </p>
                        <TypographyFields
                            typo={ styleInfoLabelTypography }
                            attrKey="styleInfoLabelTypography"
                            setAttributes={ setAttributes }
                        />
                        <ColorControl
                            label={ __( 'Label Color', 'htmega-addons' ) }
                            color={ styleInfoLabelColor }
                            onChangeColor={ ( v ) => setAttributes( { styleInfoLabelColor: v } ) }
                        />
                        <p className="htmega-component-label" style={ { marginTop: '12px', marginBottom: '4px', fontWeight: 600 } }>
                            { __( 'Value', 'htmega-addons' ) }
                        </p>
                        <TypographyFields
                            typo={ styleInfoValueTypography }
                            attrKey="styleInfoValueTypography"
                            setAttributes={ setAttributes }
                        />
                        <ColorControl
                            label={ __( 'Value Color', 'htmega-addons' ) }
                            color={ styleInfoValueColor }
                            onChangeColor={ ( v ) => setAttributes( { styleInfoValueColor: v } ) }
                        />
                    </PanelBodySettings>
                ) }

                { /* 9. Working Hours */ }
                { hasInfo && showHours && (
                    <PanelBodySettings title={ __( 'Working Hours', 'htmega-addons' ) }>
                        <TypographyFields
                            typo={ styleHoursRowTypography }
                            attrKey="styleHoursRowTypography"
                            setAttributes={ setAttributes }
                        />
                        <ColorControl
                            label={ __( 'Row Color', 'htmega-addons' ) }
                            color={ styleHoursRowColor }
                            onChangeColor={ ( v ) => setAttributes( { styleHoursRowColor: v } ) }
                        />
                        <p className="htmega-component-label" style={ { marginTop: '12px', marginBottom: '4px', fontWeight: 600 } }>
                            { __( '"Open now" Badge', 'htmega-addons' ) }
                        </p>
                        <TypographyFields
                            typo={ styleHoursBadgeTypography }
                            attrKey="styleHoursBadgeTypography"
                            setAttributes={ setAttributes }
                        />
                        <ColorControl
                            label={ __( 'Badge Color', 'htmega-addons' ) }
                            color={ styleHoursBadgeColor }
                            onChangeColor={ ( v ) => setAttributes( { styleHoursBadgeColor: v } ) }
                        />
                        <ColorControl
                            label={ __( 'Badge Background', 'htmega-addons' ) }
                            color={ styleHoursBadgeBgColor }
                            onChangeColor={ ( v ) => setAttributes( { styleHoursBadgeBgColor: v } ) }
                        />
                    </PanelBodySettings>
                ) }

                { /* 10. Social Links */ }
                { hasInfo && showSocial && (
                    <PanelBodySettings title={ __( 'Social Links', 'htmega-addons' ) }>
                        <RangeControl
                            label={ __( 'Icon Size (px)', 'htmega-addons' ) }
                            value={ parseInt( styleSocialIconSize ) || undefined }
                            onChange={ ( v ) => setAttributes( { styleSocialIconSize: v !== undefined ? `${ v }px` : '' } ) }
                            min={ 12 } max={ 40 }
                        />
                        <DimensionsControl
                            label={ __( 'Border Radius', 'htmega-addons' ) }
                            dimensions={ styleSocialBorderRadius }
                            attributesKey="styleSocialBorderRadius"
                            setAttributes={ setAttributes }
                        />
                        <p className="htmega-component-label" style={ { marginTop: '12px', marginBottom: '4px', fontWeight: 600 } }>
                            { __( 'Normal', 'htmega-addons' ) }
                        </p>
                        <ColorControl
                            label={ __( 'Icon Color', 'htmega-addons' ) }
                            color={ styleSocialColor }
                            onChangeColor={ ( v ) => setAttributes( { styleSocialColor: v } ) }
                        />
                        <ColorControl
                            label={ __( 'Background', 'htmega-addons' ) }
                            color={ styleSocialBgColor }
                            onChangeColor={ ( v ) => setAttributes( { styleSocialBgColor: v } ) }
                        />
                        <ColorControl
                            label={ __( 'Border Color', 'htmega-addons' ) }
                            color={ styleSocialBorderColor }
                            onChangeColor={ ( v ) => setAttributes( { styleSocialBorderColor: v } ) }
                        />
                        <p className="htmega-component-label" style={ { marginTop: '12px', marginBottom: '4px', fontWeight: 600 } }>
                            { __( 'Hover', 'htmega-addons' ) }
                        </p>
                        <ColorControl
                            label={ __( 'Icon Color', 'htmega-addons' ) }
                            color={ styleSocialHoverColor }
                            onChangeColor={ ( v ) => setAttributes( { styleSocialHoverColor: v } ) }
                        />
                        <ColorControl
                            label={ __( 'Background', 'htmega-addons' ) }
                            color={ styleSocialHoverBgColor }
                            onChangeColor={ ( v ) => setAttributes( { styleSocialHoverBgColor: v } ) }
                        />
                        <ColorControl
                            label={ __( 'Border Color', 'htmega-addons' ) }
                            color={ styleSocialHoverBorderColor }
                            onChangeColor={ ( v ) => setAttributes( { styleSocialHoverBorderColor: v } ) }
                        />
                    </PanelBodySettings>
                ) }

                { /* 11. Trust Block */ }
                { hasInfo && showTrust && (
                    <PanelBodySettings title={ __( 'Trust Block', 'htmega-addons' ) }>
                        <ColorControl
                            label={ __( 'Tile Background', 'htmega-addons' ) }
                            color={ styleTrustTileBgColor }
                            gradient={ styleTrustTileBgGradient || undefined }
                            onChangeColor={ ( v ) => setAttributes( { styleTrustTileBgColor: v || '', styleTrustTileBgGradient: '' } ) }
                            onChangeGradient={ ( v ) => setAttributes( { styleTrustTileBgGradient: v || '', styleTrustTileBgColor: '' } ) }
                            reset={ !! ( styleTrustTileBgColor || styleTrustTileBgGradient ) }
                            onReset={ () => setAttributes( { styleTrustTileBgColor: '', styleTrustTileBgGradient: '' } ) }
                        />
                        <p className="htmega-component-label" style={ { marginTop: '12px', marginBottom: '4px', fontWeight: 600 } }>
                            { __( 'Stat Number', 'htmega-addons' ) }
                        </p>
                        <TypographyFields
                            typo={ styleTrustNumTypography }
                            attrKey="styleTrustNumTypography"
                            setAttributes={ setAttributes }
                        />
                        <ColorControl
                            label={ __( 'Color', 'htmega-addons' ) }
                            color={ styleTrustNumColor }
                            onChangeColor={ ( v ) => setAttributes( { styleTrustNumColor: v } ) }
                        />
                        <p className="htmega-component-label" style={ { marginTop: '12px', marginBottom: '4px', fontWeight: 600 } }>
                            { __( 'Stat Description', 'htmega-addons' ) }
                        </p>
                        <TypographyFields
                            typo={ styleTrustSubTypography }
                            attrKey="styleTrustSubTypography"
                            setAttributes={ setAttributes }
                        />
                        <ColorControl
                            label={ __( 'Color', 'htmega-addons' ) }
                            color={ styleTrustSubColor }
                            onChangeColor={ ( v ) => setAttributes( { styleTrustSubColor: v } ) }
                        />
                        <ColorControl
                            label={ __( 'Stars Color', 'htmega-addons' ) }
                            color={ styleTrustStarsColor }
                            onChangeColor={ ( v ) => setAttributes( { styleTrustStarsColor: v } ) }
                        />
                        <p className="htmega-component-label" style={ { marginTop: '12px', marginBottom: '4px', fontWeight: 600 } }>
                            { __( 'Footer Text', 'htmega-addons' ) }
                        </p>
                        <TypographyFields
                            typo={ styleTrustFooterTypography }
                            attrKey="styleTrustFooterTypography"
                            setAttributes={ setAttributes }
                        />
                        <ColorControl
                            label={ __( 'Color', 'htmega-addons' ) }
                            color={ styleTrustFooterColor }
                            onChangeColor={ ( v ) => setAttributes( { styleTrustFooterColor: v } ) }
                        />
                    </PanelBodySettings>
                ) }

                { /* 12. Map */ }
                { showMap && (
                    <PanelBodySettings title={ __( 'Map', 'htmega-addons' ) }>
                        <DimensionsControl
                            label={ __( 'Border Radius', 'htmega-addons' ) }
                            dimensions={ styleMapBorderRadius }
                            attributesKey="styleMapBorderRadius"
                            setAttributes={ setAttributes }
                        />
                        <ShadowControl
                            value={ styleMapShadow }
                            attributesKey="styleMapShadow"
                            setAttributes={ setAttributes }
                        />
                    </PanelBodySettings>
                ) }

            </InspectorStyleControls>
        </Fragment>
    );
}
