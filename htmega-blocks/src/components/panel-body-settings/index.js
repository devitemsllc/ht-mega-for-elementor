/**
 * Internal dependencies
 */
 import { useActiveTabSection } from '../../hooks/useActiveTabSection';
 
 /**
  * WordPress dependencies
  */
 import { __ } from '@wordpress/i18n';
 import { memo } from '@wordpress/element';
 import { dispatch } from '@wordpress/data';
 import { PanelBody } from '@wordpress/components';
 import { useBlockEditContext } from '@wordpress/block-editor';
 
 const PanelBodySettings = (props) => {

    const {
        title,
        initialOpen,
    } = props;

    const { clientId } = useBlockEditContext();
    const selectedTab = useActiveTabSection();
    const generatePanelName = (clientId+selectedTab.tabName+title.replace(' ', '-')).toLowerCase();
    const uniqePanelName = props.panelName ? props.panelName : generatePanelName;

    const _isOpen = ( name ) => {
        return name === selectedTab.section;
    };
    const _onToggle = ( sectionName ) => {
        dispatch( 'htmega/block-tabs' ).setBlockSectionName( sectionName );
    };

    const isOpen = initialOpen ? true : _isOpen( uniqePanelName );

    return (
        <PanelBody
            title={ title }
            onToggle={ () => _onToggle( uniqePanelName ) }
            initialOpen={ isOpen }
        >
            { props.children }
        </PanelBody>
    )
}
 
PanelBodySettings.defaultProps = {
    title: '',
    panelName: false,
    initialOpen: false,
}
 
export default memo( PanelBodySettings );