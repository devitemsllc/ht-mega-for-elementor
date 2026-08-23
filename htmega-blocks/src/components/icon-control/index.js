/**
 * WordPress dependencies
 */
 import { __ } from '@wordpress/i18n';
 import { useInstanceId } from '@wordpress/compose';
 import { useState, useEffect, memo } from '@wordpress/element';
 import { 
    Button,
    Flex,
    FlexItem,
    TextControl,
    SelectControl,
    Spinner,
} from '@wordpress/components';

import { PopoverIconControl } from '../../components';

const noIconSelect = <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" preserveAspectRatio="xMidYMid meet" viewBox="0 0 24 24"><path fill="currentColor" d="M12 17.5c2.33 0 4.3-1.46 5.11-3.5H6.89c.8 2.04 2.78 3.5 5.11 3.5M8.5 11A1.5 1.5 0 0 0 10 9.5A1.5 1.5 0 0 0 8.5 8A1.5 1.5 0 0 0 7 9.5A1.5 1.5 0 0 0 8.5 11m7 0A1.5 1.5 0 0 0 17 9.5A1.5 1.5 0 0 0 15.5 8A1.5 1.5 0 0 0 14 9.5a1.5 1.5 0 0 0 1.5 1.5M12 20a8 8 0 0 1-8-8a8 8 0 0 1 8-8a8 8 0 0 1 8 8a8 8 0 0 1-8 8m0-18C6.47 2 2 6.5 2 12a10 10 0 0 0 10 10a10 10 0 0 0 10-10A10 10 0 0 0 12 2Z"/></svg>;

/**
* Internal dependencies
*/
import iconsList from "./icons.json";

let iconSetTimeout = null;
let perPage = 25;

const IconControl = ( props ) => {

    const [ openPopover, setOpenPopover ] = useState( false );
	const [ clickedOnButton, setClickedOnButton ] = useState( false );

    const [ iconSet, setIconSet ] = useState( 'fontawesome' );
    const [ icons, setIcons ] = useState( [] );
    const [ isBusy, setIsBusy ] = useState( false );
    const [ searchValue, setSearchValue ] = useState( '' );

    const [ foundNumberOfIcons, setFoundNumberOfIcon ] = useState( icons?.length );
    const [ pageNumber, setPageNumber ] = useState( 1 );

	const instanceId = useInstanceId( IconControl, 'iconControl' );

    const showReset = props.showReset !== null
		? props.showReset
		: ( typeof props.value !== 'undefined' && props.value !== props.defaultValue && props.value !== props.placeholder );

    
    // Filter Icons
    const searchIcons = ( needle, heystack ) => {
        let query = needle.toLowerCase();
        return heystack.filter( item => item.name.toLowerCase().indexOf( query ) >= 0 );
    }

    // Filter Pagination data
    const iconsPagination = ( data, perPage, pageNumber ) => {
        return data.slice( ( pageNumber - 1 ) * perPage, pageNumber * perPage );
    }

    // Set Icon list based on page number
    useEffect( ()=> {
        const results = searchIcons( searchValue, iconsList[iconSet] );
        setFoundNumberOfIcon( results?.length );
        setIcons( iconsPagination( results, perPage, pageNumber ) )
    },[ pageNumber, searchValue ] );

    // Change Page number for search result.
    useEffect( () => {
        setPageNumber( 1 );
    }, [ searchValue ] );

    // Debounce set icon based on icon set.
    useEffect( () => {

		clearTimeout( iconSetTimeout );
        setIsBusy( true );
		iconSetTimeout = setTimeout( () => {

            setPageNumber( 1 );
            setIcons( iconsPagination( iconsList[iconSet], perPage, pageNumber ) );
            setFoundNumberOfIcon( iconsList[iconSet]?.length );
            setIsBusy( false );

		}, 200 )

		return () => {
			clearTimeout( iconSetTimeout )
		}

	}, [ iconSet ] );

    // Busy Mode disable is only executed once.
    useEffect( () => {
        setIsBusy( false );
    },[]);

    // Handle Page number
    const handlePageNumber = ( type ) => {
        if( type === 'prev' ){
            setPageNumber( pageNumber - 1 );
        }else{
            setPageNumber( pageNumber + 1 );
        }
    }

    const generatePagination = () => {
        const foundIcons = foundNumberOfIcons;
        const hasIcons = Math.ceil(  foundIcons / perPage );
        return (
            <>
                <span className="htmega-selector-pages">
                    {`${pageNumber} / ${hasIcons} (${foundIcons})`}
                </span>
                <span className="htmega-next-prev-arrows">
                    <span className={`htmega-arrow-prev dashicons dashicons-arrow-left ${pageNumber === 1 ? 'disable' : ''}`} onClick={ () => handlePageNumber('prev') }></span>
                    <span className={`htmega-arrow-next dashicons dashicons-arrow-right ${hasIcons > pageNumber ? '' : 'disable'}`} onClick={ () => handlePageNumber('next') }></span>
                </span>
            </>
        );
    }

    // Icon Prefix
    const iconPrefix = iconSet === 'dashicon' ? 'dashicons' : 'fa';

    return (
        <PopoverIconControl
            label={props.label}
            icon={props.value}
            reset={props.allowReset}
            onReset={props.onReset}
        >
            <SelectControl
                value={ iconSet }
                options={ [
                    { label: __('FontAwesome', 'htmega-addons'), value: 'fontawesome' },
                    { label: __('Dashicon', 'htmega-addons'), value: 'dashicon' },
                ] }
                onChange={ ( newValue ) => setIconSet( newValue ) }
            />
            <TextControl
                className="htmega-icon-popover-input"
                value={ searchValue }
                onChange={ setSearchValue }
                placeholder={ __( 'Search for an icon', 'htmega-addons' ) }
            />
            {icons.length > 0 && <div className='htmega-icon-control-icon-wrapper'>
                { isBusy && <Spinner /> }
                { 
                    !isBusy && icons.map( ( { name, icon }, index ) => {
                        let iconValue = `${iconPrefix} ${iconPrefix}-${icon}`; 
                        return <Button
                            key={ index }
                            onClick={ () => props.onChange( iconValue !== props.value ? iconValue : props.value ) }
                            label={ name }
                            className={iconValue === props.value ? 'active' : ''}
                        >
                            <span class={iconValue}></span>
                        </Button>
                    })
                }
            </div>}
            
            {!isBusy && !icons.length &&
                <p className="htmega-icon-not-found-text">{ __( 'No Icons found !', 'htmega-addons' ) }</p>
            }
            
            <div className="htmega-icon-control-footer">
                { generatePagination() }
            </div>
        </PopoverIconControl>
    );

}

IconControl.defaultProps = {
    label: __( 'Icon', 'htmega-addons' ),
	value: '',
	defaultValue: '',
    onChange: () => {},
    allowReset: true,
    showReset: true,
	position: 'center',
}

export default memo( IconControl );