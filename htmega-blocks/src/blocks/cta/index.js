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

import { TfiLayoutCtaLeft } from "react-icons/tfi";

/**
 * Block constants
 */
const { name, category, example, attributes } = metadata;

const settings = {
    title: __( 'HT: Call To Action', 'htmega-addons' ),
    description: __( 'Include a button along with a heading and description.', 'htmega-addons' ),
    icon: <Icon icon={ TfiLayoutCtaLeft } />,
    keywords: [
        __( 'cta', 'htmega-addons' ),
        __( 'call to action', 'htmega-addons' ),
        __( 'htmega', 'htmega-addons' ),
    ],
    supports: {
        align: [ 'wide', 'full' ]
    },
    example,
    attributes,
    edit
};

export { name, category, metadata, settings };