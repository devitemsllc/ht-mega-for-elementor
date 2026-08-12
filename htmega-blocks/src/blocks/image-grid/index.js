/**
 * Internal dependencies
 */
import edit from './edit';
import metadata from './block.json';
import './style.scss';

/**
 * WordPress dependencies
 */
import { __ } from '@wordpress/i18n';
import { Icon } from '@wordpress/components';
import { IoIosImages  } from 'react-icons/io';

/**
 * Block constants
 */
const { name, category, example, attributes } = metadata;

const settings = {
    title: __( 'HT: Image Grid', 'htmega-addons' ),
    description: __( 'This block enables you to add an image gallery or grid to your page.', 'htmega-addons' ),
    icon: <Icon icon={ IoIosImages  } />,
    keywords: [
        __( 'image', 'htmega-addons' ),
        __( 'gallery', 'htmega-addons' ),
        __( 'grid', 'htmega-addons' ),
        __( 'htmega', 'htmega-addons' ),
    ],
    supports: {},
    example,
    attributes,
    edit,
    save: () => {
      return null
    },
};

export { name, category, metadata, settings };