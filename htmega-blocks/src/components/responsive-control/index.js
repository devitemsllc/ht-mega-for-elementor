/**
 * Internal dependencies
 */

import { useGetDeviceType } from "../../hooks/useGetDeviceType";

/**
 * WordPress dependencies
 */
import { __ } from '@wordpress/i18n';
import { memo, useMemo, useRef, useCallback, useEffect, useState } from '@wordpress/element';
import { dispatch } from '@wordpress/data';
import { Dashicon, Button, Popover } from '@wordpress/components';

const DEVICE_TYPES = {
    desktop: 'Desktop',
    tablet: 'Tablet',
    mobile: 'Mobile',
};

const DEVICE_OPTIONS = [
    {
        label: __( 'Desktop', 'htmega-addons' ),
        value: 'desktop',
        icon: __(<Dashicon icon={"desktop"} />)
    },
        {
        label: __( 'Tablet', 'htmega-addons' ),
        value: 'tablet',
        icon: __(<Dashicon icon={"tablet"} />)
    },
    {
        label: __( 'Mobile', 'htmega-addons' ),
        value: 'mobile',
        icon: __(<Dashicon icon={"smartphone"} />)
    },
];

const ResponsiveControl = (props) => {

    const deviceType = useGetDeviceType();
    const value = deviceType?.toLowerCase();

    const screens = props.responsive === 'all' ? DEVICE_OPTIONS : DEVICE_OPTIONS.filter( ( { value } ) => props.screens?.includes( value ) );

    const [ isOpen, setIsOpen ] = useState( false );
    const [ isMouseOver, setIsMouseOver ] = useState( false );
    const buttonRef = useRef( null );

    const offset = useMemo( () => {
		const index = screens.findIndex( screen => screen.value === value )
		return index / screens.length * 100
	}, [ screens, value ] );

    const changeScreen = screen => {

        // If there is no edit-post / preview device type. then we will store device type in our internal store.
        if ( dispatch( 'core/edit-post' ) ) {
            dispatch( 'core/edit-post' ).__experimentalSetPreviewDeviceType( DEVICE_TYPES[ screen ] );
        } else {
            dispatch( 'htmega/device-type' ).setDeviceType( DEVICE_TYPES[ screen ] );
        }

    }

    if ( screens <= 1 ) {
        return null
    }

    // In the Widget editor, the device type is always set to desktop.
    if ( ! deviceType ) {
        return null
    }

    // Close if the user clicks outside.
	const clickOutside = useCallback( event => {
		if ( isOpen ) {
			const closest = event.target?.closest( '.htmega-responsive-control' )
			if ( closest !== buttonRef.current ) {
				setIsOpen( false )
			}
		}
	} )

	// Assign the outside click listener.
	useEffect( () => {
		document.body.addEventListener( 'click', clickOutside )
		return () => document.body.removeEventListener( 'click', clickOutside )
	}, [ clickOutside ] )

    return (
        <div className={`htmega-responsive-control ${ isOpen == true ? "open-switcher" : '' }`} ref={ buttonRef }>
            <div className="htmega-responsive-control-buttons" style={ { transform: `translateY(-${ offset }%)` } }>
                { screens.length > 1 && 
                    screens.map( ( screen, index ) => {
                        const label = screen.label || screen.value;
                        const tooltip = label || '';
                        return (
                            <div
								key={ index }
							>
                                <Button
                                    className={ value === screen.value ? 'device-selected is-primary' : '' }
                                    variant = { ( value !== 'desktop' ) && ( value !== screen.value ? "secondary" : 'primary' ) }
                                    onClick={ () => {
                                            setIsOpen( !isOpen );
                                            changeScreen( screen.value );
                                        }
                                    }
                                    icon={ screen.icon }
                                    showTooltip={ false }
                                    label={ label }
                                >
                                    { !screen.icon ? label : undefined }
                                </Button>

                                { tooltip && isMouseOver === screen.value &&
									<Popover
										focusOnMount={ false }
										position={ `middle right` }
										className="components-tooltip"
										aria-hidden="true"
									>
										{ tooltip }
									</Popover>
								}
                            </div>
                        );
                    })
                }
            </div>
        </div>
    )
}

ResponsiveControl.defaultProps = {
    screens: [ 'desktop' ],
    responsive: false
}

export default memo( ResponsiveControl ) 