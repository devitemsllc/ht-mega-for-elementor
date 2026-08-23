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
import { MdGridView } from 'react-icons/md';

/**
 * Block constants
 */
const { name, category, example, attributes } = metadata;

const settings = {
    title: __( 'HT: Brand Logo', 'htmega-addons' ),
    description: __( 'Add brands/clients logo to your page.', 'htmega-addons' ),
    icon: <Icon icon={ MdGridView } />,
    keywords: [
        __( 'logo', 'htmega-addons' ),
        __( 'brand', 'htmega-addons' ),
        __( 'brand logo', 'htmega-addons' ),
        __( 'client logo', 'htmega-addons' ),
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