/**
 * WordPress dependencies
 */
import {
	dispatch, useSelect,
} from '@wordpress/data'
import { useBlockEditContext } from '@wordpress/block-editor'
import { useCallback } from '@wordpress/element'

import { sprintf } from '@wordpress/i18n'

/**
 * External dependencies
 */
 import {
	camelCase,
	upperFirst,
} from 'lodash'

/**
 * Attribute Handle
 */
export const useAttributeEditHandlers = ( attrNameTemplate = '%s' ) => {
	const { clientId } = useBlockEditContext()
	const { getBlockAttributes } = useSelect( select => ( {
		getBlockAttributes: select( 'core/block-editor' ).getBlockAttributes,
	} ), [ clientId ] )

    const getAttrName = ( attrNameTemplate = '%s', param1 = '', param2 = '' ) => {
        return camelCase( sprintf( attrNameTemplate, upperFirst( param1 ), upperFirst( param2 ) ) )
    }

	const getAttributeName = ( attrName, deviceType = 'desktop', hoverState = 'normal' ) => {
		const deviceAttrName = deviceType.toLowerCase() === 'desktop' ? '' : upperFirst( deviceType )
		const hoverAttrName =
			hoverState === 'normal' ? ''
				: hoverState === 'hover' ? 'Hover'
					: hoverState === 'collapsed' ? 'Collapsed'
						: 'ParentHover'
	
		// Follow format if supplied.
		if ( attrName?.includes( '%s' ) ) {
			return sprintf( attrName, `${ deviceAttrName }${ hoverAttrName }` )
		}
	
		return `${ attrName }${ deviceAttrName }${ hoverAttrName }`
	}

	const getAttribute = useCallback( ( attrName, device = 'desktop', state = 'normal' ) => {
		const getAttrName = getAttrNameFunction( attrNameTemplate )
		const attributes = getBlockAttributes( clientId ) || {}
		return attributes[ getAttributeName( getAttrName( attrName ), device, state ) ]
	}, [ clientId, attrNameTemplate, getBlockAttributes ] )

	const getAttrNameFunction = attrNameTemplate => ( param1 = '', param2 = '' ) => {
		return getAttrName( attrNameTemplate, param1, param2 )
	}

	const updateAttribute = useCallback( ( attrName, value, device = 'desktop', state = 'normal' ) => {
		const { updateBlockAttributes } = dispatch( 'core/block-editor' )
		const getAttrName = getAttrNameFunction( attrNameTemplate )
		return updateBlockAttributes( clientId, {
			[ getAttributeName( getAttrName( attrName ), device, state ) ]: value,
		} )
	}, [ clientId, attrNameTemplate ] )

	const updateAttributeHandler = useCallback( ( attrName, device = 'desktop', state = 'normal' ) => {
		return value => updateAttribute( attrName, value, device, state )
	}, [ clientId, attrNameTemplate ] )

	const updateAttributes = useCallback( values => {
		const attributes = Object.keys( values ).reduce( ( attributes, attrName ) => {
			attributes[ getAttrName( attrName ) ] = values[ attrName ]
			return attributes
		}, {} )
		const { updateBlockAttributes } = dispatch( 'core/block-editor' )
		updateBlockAttributes( clientId, attributes )
	}, [ clientId, attrNameTemplate ] )

	return {
		getAttrName,
		getAttribute,
		updateAttributeHandler,
		updateAttributes,
	}
}