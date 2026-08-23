/**
 * WordPress dependencies
 */
import { memo, useState, Children, isValidElement, cloneElement } from '@wordpress/element';
import { ButtonGroup, Button } from '@wordpress/components';
import { __ } from '@wordpress/i18n';

const TABS = [
	{
        name: "normal",
        title: __('Normal', 'htmega-addons'),
    },
    {
        name: "hover",
        title: __('Hover', 'htmega-addons'),
    },
    {
        name: "active",
        title: __('Active', 'htmega-addons'),
    },
    {
        name: "focus",
        title: __('Focus', 'htmega-addons'),
    }
];

const TabsControl = props => {

    const tabkeyName = typeof props.name === 'undefined' ? '' : props.name;
    const defaultActive = ( tabkeyName + props.defaultActive ).toLowerCase();
    const [ selectedTab, setTabName ] = useState( defaultActive );

    const handleTabSwitch = ( tabName ) => {
        const generateTabName = ( tabkeyName+tabName ).toLowerCase();
        setTabName( generateTabName );
    };

    const tabs = props.override === false ? (TABS.filter( ( { name } ) => props.tabs?.includes( name ) )) : props.tabs;

    const renderChildren = Children.map( props.children, ( child ) => {

        if ( !isValidElement( child ) ) return child;
        const props = { ...child.props };
    
        const childType = ( child.props.originalType ) || ( child.type );
        const name = childType.displayName || childType.name;
        const activeTab = ( tabkeyName + child.props.name ).toLowerCase();

        if ( name === "TabsContent" ) {
            if( selectedTab === activeTab ){
                return cloneElement( child, {
                    ...props,
                    children: child.props.children
                });
            }
        }
        
    });
     
    return (
        <div className='htmega-group-tabs-control'>
            <ButtonGroup className="htmega-group-tabs-menu">
                { tabs.map( (tab) => (
                    <Button
                        className='htmega-group-tabs-menu-btn'
                        variant={ selectedTab === (tabkeyName + tab.name).toLowerCase() ? 'primary' : 'secondary' }
                        onClick={ () => handleTabSwitch( tab.name ) }
                    >
                        {tab.title}
                    </Button>
                ))}
            </ButtonGroup>
            { renderChildren }
        </div>
    );

};

TabsControl.defaultProps = {
    name: undefined,
    tabs: [ 'normal', 'hover' ],
    defaultActive: 'normal',
    override: false,
}

export default memo( TabsControl );