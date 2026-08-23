import { useSelect, createReduxStore, register } from '@wordpress/data';

export const useActiveTabSection = () => {
	const { blockTabName, blockSectionbName } = useSelect( select => {
		let blockTabName = '',
		    blockSectionbName = '';

		blockTabName = select( 'htmega/block-tabs' ).getBlockTabName();
		blockSectionbName = select( 'htmega/block-tabs' ).getBlockSectionName();

		return { blockTabName, blockSectionbName }

	}, [] );

	return {
        tabName: blockTabName || '',
        section: blockSectionbName || ''
    };
};

/**
 * Internal store for the device type. In case the editor doesn't have one.
 */
const STORE_ACTIONS = {
	setBlockTabName: tabName => {
		return { 
			type: 'SET_BLOCK_TAB_NAME', 
			tabName
		}
	},
	setBlockSectionName: sectionName => {
		return { 
			type: 'SET_BLOCK_SECTION_NAME', 
			section: sectionName
		}
	},
};

// Store Selectors
const STORE_SELECTORS = {
	getBlockTabName: state => state.tabname,
	getBlockSectionName: state => state.section,
};

// Initial State
const initialSate = {
    tabname: '',
    section: '',
};

// Store Reducer
const STORE_REDUCER = ( state = initialSate, action ) => {
	switch ( action.type ) {
		case 'SET_BLOCK_TAB_NAME': {
            return {
                ...state,
                tabname: action.tabName
            };
		};
		case 'SET_BLOCK_SECTION_NAME': {
            return {
                ...state,
                section: action.section
            };
		};
	}
	return state
};

// Subscribe to Redux store.
register( createReduxStore( 'htmega/block-tabs', {
	reducer: STORE_REDUCER,
	actions: STORE_ACTIONS,
	selectors: STORE_SELECTORS,
}));