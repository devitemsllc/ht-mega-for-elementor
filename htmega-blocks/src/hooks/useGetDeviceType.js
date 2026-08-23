import { useSelect, createReduxStore, register } from '@wordpress/data';

export const useGetDeviceType = () => {
	const { deviceType } = useSelect( select => {
		let deviceType = 'Desktop';

		// If there is no edit-post / preview device type. then we will store device type in our internal store.
		if ( select( 'core/edit-post' ) ) {
			deviceType = select( 'core/edit-post' ).__experimentalGetPreviewDeviceType();
		} else {
			deviceType = select( 'htmega/device-type' ).getDeviceType();
		}
		return { deviceType }

	}, [] );

	return deviceType || '';
};

/**
 * Internal store for the device type. In case the editor doesn't have one.
 */
const STORE_ACTIONS = {
	setDeviceType: deviceType => {
		return { 
			type: 'SET_DEVICE_TYPE', 
			deviceType
		}
	},
};

// Store Selectors
const STORE_SELECTORS = {
	getDeviceType: state => state,
};

// Store Reducer
const STORE_REDUCER = ( state = 'Desktop', action ) => {
	switch ( action.type ) {
		case 'SET_DEVICE_TYPE': {
			return action.deviceType
		}
	}
	return state
};

// Subscribe to Redux store.
register( createReduxStore( 'htmega/device-type', {
	reducer: STORE_REDUCER,
	actions: STORE_ACTIONS,
	selectors: STORE_SELECTORS,
}));