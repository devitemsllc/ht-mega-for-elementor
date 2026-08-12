/**
 * Internal dependencies
 */
import { useBlockAttributes } from "./useBlockAttribute";

 /**
  * WordPress dependencies
  */
import { useCallback } from '@wordpress/element';
import { useBlockEditContext } from '@wordpress/block-editor';
import { useDispatch } from '@wordpress/data';

const responsiveValue = ( newValue, oldValue, device ) => {
    const newValues = { ...oldValue };
    newValues[device] = newValue;
    return newValues;
};
 
export const useControlUpdate = ( attribute, device = null, valueCallback = null, changeCallback = null ) => {
    const { clientId } = useBlockEditContext();
    const { updateBlockAttributes } = useDispatch( 'core/block-editor' );
 
    const attributes = useBlockAttributes( clientId );
    const attrName = attribute;
 
    let originalValue = attributes ? attributes[ attrName ] : '';
    let value = attributes ? attributes[ attrName ] : '';

    // Has Device
    if( device !== null ){
        const newDimensions = { ...attributes[ attrName ] };
        if( newDimensions.hasOwnProperty( device ) ){
            originalValue = attributes ? attributes[ attrName ][ device ] : '';
            value = attributes ? attributes[ attrName ][ device ] : '';
        }
    }

    if ( valueCallback ) {
        value = valueCallback( value );
    }
 
    const onChange = useCallback( _value => {
        const value = changeCallback ? changeCallback( _value, originalValue ) : ( device !== null ? responsiveValue( _value, attributes[ attrName ], device ) : _value );
        updateBlockAttributes( clientId, { [ attrName ]: value } );
    }, [ clientId, attrName, attributes, changeCallback, originalValue, updateBlockAttributes ] );
 
    return [ value, onChange ];

};
 