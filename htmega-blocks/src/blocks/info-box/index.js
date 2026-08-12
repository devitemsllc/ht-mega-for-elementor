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
import { MdOutlineAssignment } from 'react-icons/md';

/**
 * Block constants
 */
const { name, category, example, attributes } = metadata;

const settings = {
    title: __( 'HT: Info Box', 'htmega-addons' ),
    description: __( 'Add image, title, text description and button using a single block.', 'htmega-addons' ),
    icon: <Icon icon={ MdOutlineAssignment } />,
    keywords: [
        __( 'service', 'htmega-addons' ),
        __( 'service box', 'htmega-addons' ),
        __( 'info', 'htmega-addons' ),
        __( 'info box', 'htmega-addons' ),
        __( 'icon', 'htmega-addons' ),
        __( 'icon box', 'htmega-addons' ),
        __( 'box', 'htmega-addons' ),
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