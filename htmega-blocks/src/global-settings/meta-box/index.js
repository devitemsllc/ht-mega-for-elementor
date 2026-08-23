/**
 * Internal dependencies
 */
import { HtMegaLogo } from '../../utils/logo';

/**
 * WordPress dependencies
 */
import { __ } from '@wordpress/i18n';
import { registerPlugin } from '@wordpress/plugins';
import { PluginDocumentSettingPanel } from '@wordpress/edit-post';
import { useSelect } from '@wordpress/data';
import { useEntityProp } from '@wordpress/core-data';
import { TextControl } from '@wordpress/components';

const HtMegaMetaBoxSettings = () => {

    /**
     * Current Post Type
     */
    const postType = useSelect( ( select ) => select( 'core/editor' ).getCurrentPostType(), [] );

    /**
     * Meta data Update with useEntityProp Hook
     */
    const [ metaDataValue, setMetaValue ] = useEntityProp( 'postType', postType, 'meta' );

    /**
     * Get Meta value
     */
    const metaContainerWidth = metaDataValue[ '_htmega_container_width' ];
    /**
     * Update Meta value
     * @param {FieldNew Value} newValue 
     */
    const updateContainerWidth = ( newValue ) => {
        setMetaValue( { ...metaDataValue, _htmega_container_width: newValue } );
    };

	return (
		<PluginDocumentSettingPanel name="htmega-meta-box" title={__('Container Width', 'htmega-addons')} icon={ HtMegaLogo } initialOpen={"false"}>
			<TextControl 
                value={ metaContainerWidth } 
                onChange={ updateContainerWidth }
            />
		</PluginDocumentSettingPanel>
	);
    
};

if ( window.pagenow === 'htmega-template' ) {
	registerPlugin('htmega-metabox', {
		render: HtMegaMetaBoxSettings,
		icon: null
	});
}