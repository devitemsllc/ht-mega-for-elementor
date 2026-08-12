/**
 * Internal dependencies
 */
import { useActiveTabSection } from '../../hooks/useActiveTabSection';

/**
 * WordPress dependencies
 */
import { memo, Fragment } from '@wordpress/element';
import { createSlotFill, TabPanel, Icon } from '@wordpress/components';
import { InspectorControls, useBlockEditContext } from '@wordpress/block-editor';
import { dispatch } from '@wordpress/data';
import { styles, tool, cog } from '@wordpress/icons';
import { __ } from '@wordpress/i18n';

const TABS = [
	{
        name: "general",
        title: (
            <Fragment>
                <Icon icon={tool} />
                {__('General', 'htmega-addons')}
            </Fragment>
        ),
        className: "htmega-control-tab-menu-item general",
    },
    {
        name: "styles",
        title: (
            <Fragment>
                <Icon icon={styles} />
                {__('Styles', 'htmega-addons')}
            </Fragment>
        ),
        className: "htmega-control-tab-menu-item styles",
    },
    {
        name: "advanced",
        title: (
            <Fragment>
                <Icon icon={cog} />
                {__('Advanced', 'htmega-addons')}
            </Fragment>
        ),
        className: "htmega-control-tab-menu-item advanced",
    }
];

const { Slot: GeneralInspectorTabSlot, Fill: GeneralInspectorTabFill } = createSlotFill( 'HtmegaGeneralInspectorTab' );
const { Slot: StyleInspectorTabSlot, Fill: StyleInspectorTabFill } = createSlotFill( 'HtmegaStyleInspectorTab' );
const { Slot: AdvancedInspectorTabSlot, Fill: AdvancedInspectorTabFill } = createSlotFill( 'HtmegaAdvancedInspectorTab' );

const InspectorGeneralControls = ( { children } ) => {
    const { isSelected } = useBlockEditContext();
    if ( ! isSelected ) {
        return null
    }

    return (
        <GeneralInspectorTabFill>{ children }</GeneralInspectorTabFill>
    );
}

const InspectorStyleControls = ( { children } ) => {
    const { isSelected } = useBlockEditContext();
    if ( ! isSelected ) {
        return null
    }
    
    return (
        <StyleInspectorTabFill>{ children }</StyleInspectorTabFill>
    );
}

const InspectorAdvancedControls = ( { children } ) => {
    const { isSelected } = useBlockEditContext();
    if ( ! isSelected ) {
        return null
    }
    
    return (
        <AdvancedInspectorTabFill>{ children }</AdvancedInspectorTabFill>
    );
}

export {
    InspectorGeneralControls,
    InspectorStyleControls,
    InspectorAdvancedControls,
};

const InspectorTabsControl = (props) => {
    const { clientId } = useBlockEditContext();
    const selectedTab = useActiveTabSection();
    const onSelect = ( tabName ) => {
        const generateTabName = (clientId+tabName).toLowerCase();
        dispatch( 'htmega/block-tabs' ).setBlockTabName( generateTabName );
    };
    const tabs = TABS.filter( ( { name } ) => props.tabs?.includes( name ) );
    const initialTabName = selectedTab.tabName.includes( clientId ) ? selectedTab.tabName.replace( clientId, '' ) : '';
    
    return (
        <InspectorControls>
            <div className="htmega-panel-control">
                <TabPanel
                    className = "htmega-control-tabs-menu"
                    activeClass = "active is-primary"
                    onSelect={ onSelect }
                    initialTabName={ initialTabName }
                    tabs={ tabs }
                >
                    {(tab) => (
                        <div className={`htmega-tab-controls ${tab.name}`}>
                            { tab.name === "general" && ( <GeneralInspectorTabSlot /> ) }
                            { tab.name === "styles" && ( <StyleInspectorTabSlot /> ) }
                            { tab.name === "advanced" && ( <AdvancedInspectorTabSlot /> ) }
                        </div>
                    )}
                </TabPanel>
            </div>
        </InspectorControls>
    );
};
InspectorTabsControl.defaultProps = {
    tabs: [ 'general', 'styles', 'advanced' ],
}
export default memo( InspectorTabsControl );