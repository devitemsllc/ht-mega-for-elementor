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
import { MdOutlineInsertComment } from 'react-icons/md';

/**
 * Block constants
 */
const { name, category, example, attributes } = metadata;

const settings = {
    title: __( 'HT: Testimonial', 'htmega-addons' ),
    description: __( 'Showcase customer feedback in a creative and engaging manner.', 'htmega-addons' ),
    icon: <Icon icon={ MdOutlineInsertComment } />,
    keywords: [
        __( 'testimonial', 'htmega-addons' ),
        __( 'testimony', 'htmega-addons' ),
        __( 'feedback', 'htmega-addons' ),
        __( 'review', 'htmega-addons' ),
        __( 'htmega', 'htmega-addons' ),
    ],
    example,
    attributes,
    edit,
    save: () => {
      return null
    },
};

export { name, category, metadata, settings };