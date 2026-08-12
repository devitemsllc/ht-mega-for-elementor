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

import { MdOutlineTitle } from 'react-icons/md'

/**
 * Block constants
 */
const { name, category, example, attributes } = metadata;

const settings = {
    title: __( 'HT: Section Title', 'htmega-addons' ),
    description: __( 'This block allows you to add section title/heading to your page.', 'htmega-addons' ),
    icon: <Icon icon={ MdOutlineTitle } />,
    keywords: [
        __( 'heading', 'htmega-addons' ),
        __( 'title', 'htmega-addons' ),
        __( 'section', 'htmega-addons' ),
        __( 'section title', 'htmega-addons' ),
        __( 'htmega', 'htmega-addons' ),
    ],
    supports: {},
    example,
    attributes,
    edit
};

export { name, category, metadata, settings };