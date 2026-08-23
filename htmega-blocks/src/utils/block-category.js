import { HtMegaLogo } from './logo';

/**
 * WordPress dependencies
 */
 import { __ } from '@wordpress/i18n';
 import { setCategories, getCategories } from '@wordpress/blocks';
 import { Icon } from '@wordpress/components';
 
 setCategories( [
    {
        slug: 'htmega-blocks',
        title: __( 'HtMega', 'htmega-addons' ),
        icon: <Icon icon={ HtMegaLogo } />
    },
    ...getCategories().filter( ( { slug } ) => slug !== 'htmega-blocks' ),
 
 ] );
