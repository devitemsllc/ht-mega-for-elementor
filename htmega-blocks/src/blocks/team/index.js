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

import { MdPersonOutline } from 'react-icons/md'

/**
 * Block constants
 */
const { name, category, example, attributes } = metadata;

const settings = {
    title: __( 'HT: Team', 'htmega-addons' ),
    description: __( 'Highlight your team members by showcasing their information and social media profiles.', 'htmega-addons' ),
    icon: <Icon icon={ MdPersonOutline } />,
    keywords: [
        __( 'team', 'htmega-addons' ),
        __( 'member', 'htmega-addons' ),
        __( 'agent', 'htmega-addons' ),
        __( 'htmega', 'htmega-addons' ),
    ],
    supports: {},
    example,
    attributes,
    edit
};

export { name, category, metadata, settings };