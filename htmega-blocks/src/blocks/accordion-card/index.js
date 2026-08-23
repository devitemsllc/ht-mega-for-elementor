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
import { InnerBlocks } from '@wordpress/block-editor';

import { MdOutlineViewStream } from 'react-icons/md'

/**
 * Block constants
 */
const { name, category, attributes } = metadata;

const settings = {
    title: __( 'HT: Accordion Card', 'htmega-addons' ),
    description: __( 'Add an accordion to display information.', 'htmega-addons' ),
    icon: <Icon icon={ MdOutlineViewStream } />,
    keywords: [
        __( 'accordion card', 'htmega-addons' ),
        __( 'htmega', 'htmega-addons' ),
    ],
    supports: {
      inserter: false,
    },
    attributes,
    edit,
    save: () => {
      return <InnerBlocks.Content />
    },
};

export { name, category, metadata, settings };