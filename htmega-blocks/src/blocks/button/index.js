/**
 * Internal dependencies
 */
import Edit from './edit';
import metadata from './block.json';
import './style.scss';

/**
 * WordPress dependencies
 */
import { __ } from '@wordpress/i18n';
import { Icon } from '@wordpress/components';
import { button } from '@wordpress/icons';

/**
 * Block constants
 */
const { name, category, attributes } = metadata;

const settings = {
    title: __( 'HT: Button', 'htmega-addons' ),
    description: __( 'This block allows you to style button.', 'htmega-addons' ),
    icon: <Icon icon={ button } />,
    keywords: [
        __( 'button', 'htmega-addons' ),
        __( 'htmega', 'htmega-addons' ),
    ],
    supports: {
      inserter: false,
    },
    attributes,
    edit: Edit
};

export { name, category, metadata, settings };